<script setup>
// Weather Dashboard application main layout
// Simple app shell: dark mode toggle, header, and router outlet
// Purpose: display weather information and allow city search
import { ref } from 'vue'

const isDark = ref(false)
const toggleDarkMode = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark')
}
</script>

<template>
  <div class="min-h-screen flex flex-col dark:bg-gray-900" :class="isDark ? 'dark' : ''">
    <header class="flex items-center justify-between p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-md transition-colors">
      <div class="flex items-center gap-4">
        <div class="flex flex-col">
          <h1 class="text-lg font-semibold text-gray-900 dark:text-white">Weather Dashboard — Group 2 (Computer Science)</h1>
          <p class="text-xs text-gray-600 dark:text-gray-400">Vue.js Composition API • SPA Pattern</p>
        </div>
      </div>
      <nav>
        <button
          @click="toggleDarkMode"
          class="px-4 py-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          :title="isDark ? 'Light mode' : 'Dark mode'"
        >
          <svg v-if="!isDark" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"></path>
          </svg>
          <svg v-else class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1h1zm4.22 1.78a1 1 0 011.415 0l.707.707a1 1 0 11-1.414 1.414l-.707-.707a1 1 0 010-1.415zm2.828 2.828a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.415zm2.828 2.829a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.415zM10 7a3 3 0 100 6 3 3 0 000-6zm0 1a2 2 0 110 4 2 2 0 010-4zm4.22 5.22a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.415zm2.828 2.829a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.415zm2.828 2.828a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.415zM10 19a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm-4.22-1.78a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.415zm-2.828-2.829a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.415zm-2.828-2.828a1 1 0 011.415 0l.707.707a1 1 0 01-1.414 1.414l-.707-.707a1 1 0 010-1.415zM3 10a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zm7-7a1 1 0 110 2 1 1 0 010-2z" clip-rule="evenodd"></path>
          </svg>
        </button>
      </nav>
    </header>

    <main class="flex-1">
      <router-view />
    </main>

    <footer class="text-center text-sm text-gray-600 dark:text-gray-400 p-3">Group 2 — Computer Science Project | Built with Vue.js</footer>
  </div>
</template>

<style scoped>
/* minimal header/footer styles kept scoped */
header { 
  box-shadow: 0 1px 0 rgba(0,0,0,0.04); 
}

:deep(.dark) {
  color-scheme: dark;
}
</style>
