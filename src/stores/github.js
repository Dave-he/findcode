import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useGitHubStore = defineStore('github', () => {
  const projects = ref([])
  const loading = ref(false)
  const analyzing = ref(false)
  const selectedProject = ref(null)
  const analysisResults = ref({})
  const error = ref(null)

  // 计算属性
  const analyzedProjects = computed(() => {
    return projects.value.filter(p => analysisResults.value[p.id])
  })

  const projectCount = computed(() => projects.value.length)

  // 获取 GitHub 项目
  const fetchProjects = async (minStars = 10000) => {
    loading.value = true
    error.value = null

    try {
      const response = await fetch(
        `https://api.github.com/search/repositories?q=stars:>${minStars}&sort=stars&order=desc&per_page=20`
      )

      if (!response.ok) {
        throw new Error('GitHub API 请求失败')
      }

      const data = await response.json()
      projects.value = data.items.map(item => ({
        id: item.id,
        name: item.name,
        fullName: item.full_name,
        description: item.description,
        stars: item.stargazers_count,
        forks: item.forks_count,
        language: item.language,
        url: item.html_url,
        homepage: item.homepage,
        topics: item.topics || [],
        createdAt: item.created_at,
        updatedAt: item.updated_at
      }))

      return projects.value
    } catch (err) {
      error.value = err.message
      console.error('获取 GitHub 项目失败:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // 使用 Ollama 分析项目
  const analyzeProject = async (project) => {
    analyzing.value = true
    error.value = null

    try {
      // 构建项目信息
      const projectInfo = `
项目名称: ${project.fullName}
描述: ${project.description}
星标数: ${project.stars}
语言: ${project.language}
主页: ${project.homepage || '无'}
GitHub URL: ${project.url}
话题: ${project.topics.join(', ') || '无'}
`.trim()

      const prompt = `请分析以下 GitHub 项目，用中文回答，格式为 Markdown：

${projectInfo}

请提供以下信息：
1. 项目的主要功能和用途
2. 这个项目为什么出名
3. 项目的核心特性
4. 适用场景和用户群体

请详细说明，帮助用户理解这个项目的价值。`

      const response = await fetch('/ollama/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'codellama:7b', // 或者使用 'deepseek-coder', 'starcoder2' 等
          prompt: prompt,
          stream: false
        })
      })

      if (!response.ok) {
        throw new Error('Ollama 请求失败，请确保 Ollama 已启动并安装了 codellama 模型')
      }

      const data = await response.json()
      const analysis = data.response

      // 保存分析结果
      analysisResults.value[project.id] = {
        markdown: analysis,
        timestamp: new Date().toISOString()
      }

      // 保存到 Supabase
      await saveAnalysisToSupabase(project, analysis)

      return analysis
    } catch (err) {
      error.value = err.message
      console.error('分析项目失败:', err)
      throw err
    } finally {
      analyzing.value = false
    }
  }

  // 批量分析所有项目
  const analyzeAllProjects = async () => {
    const results = []
    for (const project of projects.value) {
      if (!analysisResults.value[project.id]) {
        try {
          const result = await analyzeProject(project)
          results.push({ project, result })
          // 避免请求过快，添加延迟
          await new Promise(resolve => setTimeout(resolve, 1000))
        } catch (err) {
          console.error(`分析项目 ${project.name} 失败:`, err)
        }
      }
    }
    return results
  }

  // 保存分析结果到 Supabase
  const saveAnalysisToSupabase = async (project, analysis) => {
    try {
      const { supabase } = await import('../config/supabase.js')
      
      const { data, error } = await supabase
        .from('project_analyses')
        .upsert({
          github_id: project.id,
          project_name: project.fullName,
          project_url: project.url,
          analysis_markdown: analysis,
          stars: project.stars,
          language: project.language,
          analyzed_at: new Date().toISOString()
        }, {
          onConflict: 'github_id'
        })

      if (error) {
        console.error('保存到 Supabase 失败:', error)
      }
    } catch (err) {
      console.error('Supabase 操作失败:', err)
    }
  }

  // 从 Supabase 加载缓存的分析结果
  const loadCachedAnalyses = async () => {
    try {
      const { supabase } = await import('../config/supabase.js')
      
      const { data, error } = await supabase
        .from('project_analyses')
        .select('*')
        .order('analyzed_at', { ascending: false })
        .limit(100)

      if (error) {
        console.error('加载缓存失败:', error)
        return
      }

      if (data) {
        data.forEach(record => {
          analysisResults.value[record.github_id] = {
            markdown: record.analysis_markdown,
            timestamp: record.analyzed_at
          }
        })
      }
    } catch (err) {
      console.error('加载缓存失败:', err)
    }
  }

  // 选择项目
  const selectProject = (project) => {
    selectedProject.value = project
  }

  // 清除错误
  const clearError = () => {
    error.value = null
  }

  return {
    // State
    projects,
    loading,
    analyzing,
    selectedProject,
    analysisResults,
    error,
    // Computed
    analyzedProjects,
    projectCount,
    // Actions
    fetchProjects,
    analyzeProject,
    analyzeAllProjects,
    saveAnalysisToSupabase,
    loadCachedAnalyses,
    selectProject,
    clearError
  }
})
