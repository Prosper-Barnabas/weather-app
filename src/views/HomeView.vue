<script setup>
import { ref, onMounted, computed } from 'vue'
import { useWeatherStore } from '@src/stores/weather'

const store = useWeatherStore()
const searchInput = ref('')
const suggestions = ref([])
const cities = ref([])
const showSuggestions = ref(false)

onMounted(async () => {
  await store.fetchWeather()
  // Load local list of cities used for search suggestions
  try {
    const res = await fetch('/cities.json')
    cities.value = await res.json()
  } catch (e) {
    // If the cities file isn't available, continue without local suggestions
    cities.value = []
  }
})

const handleSearch = () => {
  if (searchInput.value.trim()) {
    store.fetchWeather(searchInput.value.trim())
    searchInput.value = ''
    showSuggestions.value = false
  }
}

const onInput = (e) => {
  const q = e.target.value.trim().toLowerCase()
  if (!q) {
    suggestions.value = []
    showSuggestions.value = false
    return
  }
  suggestions.value = cities.value.filter(c => c.name.toLowerCase().startsWith(q) || (c.state && c.state.toLowerCase().startsWith(q))).slice(0, 6)
  showSuggestions.value = suggestions.value.length > 0
}

const pickSuggestion = (name) => {
  searchInput.value = name
  showSuggestions.value = false
  store.fetchWeather(name)
}

const setUnit = (u) => store.setUnit(u)

const tempUnitLabel = computed(() => store.unit === 'metric' ? '°C' : '°F')
const displayTemp = computed(() => {
  if (!store.current) return '—'
  return Math.round(store.current.main.temp) + (store.unit === 'metric' ? '°C' : '°F')
})
</script>

<template>
  <div class="min-h-screen bg-cover bg-center bg-fixed flex flex-col items-center p-6 relative" style="background-image: url('/bg.jpg');">
    <div class="absolute inset-0 bg-blue-500/15 pointer-events-none"></div>

    <div class="w-full max-w-3xl relative z-10">
      <!-- Search Bar -->
      <div class="relative mb-4">
        <div class="flex gap-3 items-center">
          <div class="flex-1 relative w-full">
            <input
              v-model="searchInput"
              @input="onInput"
              type="text"
              placeholder="Enter city name (search worldwide)..."
              class="w-full py-4 px-6 pr-16 rounded-full text-lg bg-white/95 shadow-lg focus:outline-none focus:ring-4 focus:ring-green-400/50 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
              @keyup.enter="handleSearch"
              @focus="onInput($event)"
            />
            <ul v-if="showSuggestions" class="absolute left-0 right-0 mt-2 bg-white dark:bg-gray-700 rounded-md shadow-lg z-20 max-h-52 overflow-auto">
              <li v-for="(s, i) in suggestions" :key="i" @click="pickSuggestion(s.name)" class="px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer text-gray-900 dark:text-white">
                <span class="font-medium">{{ s.name }}</span>
                <span class="text-xs text-gray-500 dark:text-gray-400 ml-2">{{ s.state || '' }}</span>
              </li>
            </ul>
          </div>

          <button
            @click="handleSearch"
            class="bg-green-500 text-white p-3 rounded-full shadow-md hover:bg-green-600 transition transform hover:scale-110"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Temperature Unit Selector -->
      <div class="flex justify-center gap-3 mb-8">
        <button 
          @click="setUnit('metric')" 
          :class="[
            'px-6 py-3 rounded-full font-semibold transition',
            store.unit==='metric' 
              ? 'bg-green-500 text-white shadow-lg' 
              : 'bg-white/90 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-white'
          ]"
        >
          °C (Celsius)
        </button>
        <button 
          @click="setUnit('imperial')" 
          :class="[
            'px-6 py-3 rounded-full font-semibold transition',
            store.unit==='imperial' 
              ? 'bg-green-500 text-white shadow-lg' 
              : 'bg-white/90 dark:bg-gray-700 text-gray-900 dark:text-white hover:bg-white'
          ]"
        >
          °F (Fahrenheit)
        </button>
      </div>

      <!-- Loading State -->
      <div v-if="store.loading" class="text-white text-2xl text-center animate-pulse">Loading...</div>
      
      <!-- Error State -->
      <div v-if="store.error" class="text-red-200 bg-red-900/60 px-8 py-5 rounded-2xl text-center max-w-lg mx-auto mb-6">
        {{ store.error }}
      </div>

      <!-- Current Weather Card -->
      <div v-if="store.current" class="bg-white/95 dark:bg-gray-800/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 mb-10 transition">
        <h2 class="text-2xl font-bold text-gray-800 dark:text-white mb-6 text-center">Current Weather</h2>
        <div class="flex flex-col md:flex-row items-center justify-center gap-8">
          <div class="text-center">
            <img
              :src="`https://openweathermap.org/img/wn/${store.current.weather[0].icon}@4x.png`"
              class="w-48 h-48 mx-auto drop-shadow-lg"
              alt="weather icon"
            />
            <p class="text-6xl font-extrabold text-gray-900 dark:text-white mt-2">
              {{ displayTemp }}
            </p>
            <p class="text-2xl capitalize text-gray-700 dark:text-gray-300 mt-1">
              {{ store.current.weather[0].description }}
            </p>
          </div>
          <div class="text-center md:text-left">
            <h3 class="text-4xl font-bold text-gray-900 dark:text-white">
              {{ store.current.name }}{{ store.current.sys?.country ? `, ${store.current.sys.country}` : '' }}
            </h3>
            <p class="text-xl text-gray-600 dark:text-gray-400 mt-4">
              Humidity: {{ store.current.main.humidity }}% | Wind: {{ store.unit === 'metric' ? Math.round(store.current.wind.speed * 3.6) : Math.round(store.current.wind.speed * 2.237) }} {{ store.unit === 'metric' ? 'km/h' : 'mph' }}
            </p>
            <p class="text-lg text-gray-600 dark:text-gray-400 mt-2">
              Feels like: {{ Math.round(store.current.main.feels_like) }}{{ store.unit === 'metric' ? '°C' : '°F' }} | Pressure: {{ store.current.main.pressure }} hPa
            </p>
          </div>
        </div>
      </div>

      <!-- 5-Day Forecast -->
      <div v-if="store.forecast.length">
        <h2 class="text-3xl font-bold text-white mb-8 text-center">5-Day Forecast</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-5">
          <div v-for="(day, i) in store.forecast" :key="i"
               class="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md rounded-2xl shadow-xl p-5 text-center cursor-pointer transform transition duration-300 hover:scale-105 hover:shadow-2xl hover:bg-white dark:hover:bg-gray-700"
          >
            <p class="font-bold text-lg text-gray-800 dark:text-white">
              {{ new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' }) }}
            </p>
            <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">
              {{ new Date(day.dt * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }}
            </p>
            <img
              :src="`https://openweathermap.org/img/wn/${day.weather[0].icon}@2x.png`"
              class="w-20 h-20 mx-auto my-2 drop-shadow"
              alt="forecast icon"
            />
            <p class="text-3xl font-bold text-gray-900 dark:text-white">
              {{ Math.round(day.main.temp) }}{{ store.unit === 'metric' ? '°C' : '°F' }}
            </p>
            <p class="text-base capitalize text-gray-700 dark:text-gray-300 mt-1">
              {{ day.weather[0].description }}
            </p>
            <div class="text-xs text-gray-600 dark:text-gray-400 mt-3 pt-3 border-t border-gray-300 dark:border-gray-600">
              <p>💧 {{ day.main.humidity }}%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>