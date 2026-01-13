<template>
  <div class="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
    <!-- 顶部导航 -->
    <nav class="bg-gray-800/50 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex items-center justify-between h-16">
          <div class="flex items-center space-x-3">
            <svg class="w-8 h-8 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg>
            <h1 class="text-xl font-bold text-white">GitHub 项目分析器</h1>
          </div>
          <div class="flex items-center space-x-4">
            <span class="text-sm text-gray-400">已分析: {{ analyzedProjects.length }} / {{ projectCount }}</span>
          </div>
        </div>
      </div>
    </nav>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <!-- 控制面板 -->
      <div class="bg-gray-800/50 backdrop-blur-sm rounded-lg p-6 mb-8 border border-gray-700">
        <div class="flex flex-wrap items-center justify-between gap-4">
          <div class="flex items-center space-x-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">最小星标数</label>
              <input
                v-model="minStars"
                type="number"
                class="bg-gray-700 text-white rounded-lg px-4 py-2 border border-gray-600 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 w-32"
                placeholder="10000"
              />
            </div>
            <button
              @click="fetchProjects"
              :disabled="loading"
              class="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white font-medium px-6 py-2 rounded-lg transition-all flex items-center space-x-2 disabled:cursor-not-allowed"
            >
              <svg v-if="loading" class="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>{{ loading ? '加载中...' : '搜索项目' }}</span>
            </button>
          </div>

          <div class="flex items-center space-x-4">
            <button
              @click="analyzeAllProjects"
              :disabled="analyzing || projects.length === 0"
              class="bg-green-600 hover:bg-green-700 disabled:bg-green-600/50 text-white font-medium px-6 py-2 rounded-lg transition-all flex items-center space-x-2 disabled:cursor-not-allowed"
            >
              <svg v-if="analyzing" class="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>{{ analyzing ? '分析中...' : '分析全部项目' }}</span>
            </button>
            <button
              @click="loadCachedAnalyses"
              class="bg-gray-600 hover:bg-gray-700 text-white font-medium px-6 py-2 rounded-lg transition-all"
            >
              加载缓存
            </button>
          </div>
        </div>

        <!-- 错误提示 -->
        <div v-if="error" class="mt-4 bg-red-900/30 border border-red-500 rounded-lg p-4">
          <p class="text-red-400">{{ error }}</p>
        </div>
      </div>

      <!-- 项目列表 -->
      <div v-if="projects.length > 0" class="space-y-6">
        <div class="flex items-center justify-between">
          <h2 class="text-2xl font-bold text-white">找到 {{ projects.length }} 个项目</h2>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- 项目卡片 -->
          <div
            v-for="project in projects"
            :key="project.id"
            class="bg-gray-800/50 backdrop-blur-sm rounded-lg border border-gray-700 overflow-hidden hover:border-blue-500/50 transition-all group"
          >
            <div class="p-6">
              <div class="flex items-start justify-between mb-4">
                <div class="flex-1">
                  <a
                    :href="project.url"
                    target="_blank"
                    class="text-xl font-bold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    {{ project.name }}
                  </a>
                  <p class="text-sm text-gray-400 mt-1">{{ project.fullName }}</p>
                </div>
                <div class="flex items-center space-x-2 text-yellow-500">
                  <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                  </svg>
                  <span class="font-semibold">{{ project.stars.toLocaleString() }}</span>
                </div>
              </div>

              <p class="text-gray-300 mb-4 line-clamp-2">{{ project.description || '暂无描述' }}</p>

              <div class="flex flex-wrap items-center gap-3 mb-4">
                <span v-if="project.language" class="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">
                  {{ project.language }}
                </span>
                <div class="flex items-center text-gray-400 text-sm">
                  <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M12.316 3.051a1 1 0 01.633 1.265l-4 12a1 1 0 11-1.898-.632l4-12a1 1 0 011.265-.633zM5.707 6.293a1 1 0 010 1.414L3.414 10l2.293 2.293a1 1 0 11-1.414 1.414l-3-3a1 1 0 010-1.414l3-3a1 1 0 011.414 0zm8.586 0a1 1 0 011.414 0l3 3a1 1 0 010 1.414l-3 3a1 1 0 11-1.414-1.414L16.586 10l-2.293-2.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
                  </svg>
                  {{ project.forks.toLocaleString() }} forks
                </div>
              </div>

              <!-- 话题标签 -->
              <div v-if="project.topics.length > 0" class="flex flex-wrap gap-2 mb-4">
                <span
                  v-for="topic in project.topics.slice(0, 5)"
                  :key="topic"
                  class="px-2 py-1 bg-gray-700 text-gray-300 rounded text-xs"
                >
                  {{ topic }}
                </span>
              </div>

              <!-- 操作按钮 -->
              <div class="flex items-center space-x-3">
                <button
                  @click="selectAndAnalyze(project)"
                  :disabled="analyzing"
                  class="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/50 text-white font-medium px-4 py-2 rounded-lg transition-all flex items-center justify-center space-x-2"
                >
                  <svg v-if="analyzing && analyzingProjectId === project.id" class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>{{ analysisResults[project.id] ? '重新分析' : '分析项目' }}</span>
                </button>
                <button
                  v-if="analysisResults[project.id]"
                  @click="showAnalysis(project)"
                  class="flex-1 bg-green-600 hover:bg-green-700 text-white font-medium px-4 py-2 rounded-lg transition-all"
                >
                  查看分析
                </button>
              </div>

              <!-- 分析状态指示器 -->
              <div v-if="analysisResults[project.id]" class="mt-3 flex items-center text-green-400 text-sm">
                <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
                </svg>
                已分析
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-else-if="!loading" class="text-center py-16">
        <svg class="w-24 h-24 text-gray-600 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
        </svg>
        <h3 class="text-xl font-semibold text-gray-400 mb-2">暂无项目数据</h3>
        <p class="text-gray-500">点击"搜索项目"按钮开始查询 GitHub 项目</p>
      </div>

      <!-- 分析结果模态框 -->
      <div
        v-if="showAnalysisModal"
        class="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
        @click.self="closeAnalysis"
      >
        <div class="bg-gray-800 rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden border border-gray-700">
          <div class="flex items-center justify-between p-4 border-b border-gray-700">
            <h3 class="text-xl font-bold text-white">{{ currentProject?.name }} - 项目分析</h3>
            <button
              @click="closeAnalysis"
              class="text-gray-400 hover:text-white transition-colors"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          <div class="p-6 overflow-y-auto max-h-[calc(90vh-8rem)]">
            <div
              v-if="currentAnalysis"
              class="prose prose-invert max-w-none"
              v-html="renderedMarkdown"
            ></div>
            <div v-else class="text-center py-8 text-gray-400">
              暂无分析结果
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useGitHubStore } from './stores/github'
import { marked } from 'marked'

const store = useGitHubStore()

// 响应式状态
const minStars = ref(10000)
const showAnalysisModal = ref(false)
const currentProject = ref(null)
const currentAnalysis = ref(null)
const analyzingProjectId = ref(null)

// 计算属性
const { projects, loading, analyzing, analysisResults, error, analyzedProjects, projectCount } = store

// 渲染 Markdown
const renderedMarkdown = computed(() => {
  if (!currentAnalysis.value) return ''
  return marked.parse(currentAnalysis.value)
})

// 获取项目
const fetchProjects = async () => {
  await store.fetchProjects(minStars.value)
}

// 加载缓存
const loadCachedAnalyses = async () => {
  await store.loadCachedAnalyses()
}

// 分析单个项目
const selectAndAnalyze = async (project) => {
  analyzingProjectId.value = project.id
  try {
    await store.analyzeProject(project)
  } finally {
    analyzingProjectId.value = null
  }
}

// 批量分析
const analyzeAllProjects = async () => {
  await store.analyzeAllProjects()
}

// 显示分析结果
const showAnalysis = (project) => {
  currentProject.value = project
  currentAnalysis.value = analysisResults.value[project.id]?.markdown || ''
  showAnalysisModal.value = true
}

// 关闭分析结果
const closeAnalysis = () => {
  showAnalysisModal.value = false
  currentProject.value = null
  currentAnalysis.value = null
}

// 组件挂载时加载缓存
onMounted(() => {
  loadCachedAnalyses()
})
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
