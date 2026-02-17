import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const useWeatherStore = defineStore('weather', () => {
  // Pinia store: keeps current weather, 5-day forecast, and UI state
  const apiKey = '90f4b3c76b92712c077416cf50ce5067'
  const current = ref(null)
  const forecast = ref([])
  const loading = ref(false)
  const error = ref(null)
  const unit = ref('metric') // 'metric' = °C, 'imperial' = °F

  const fetchWeather = async (city = 'Port Harcourt') => {
    loading.value = true
    error.value = null
    try {
      const units = unit.value
      const currentRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=${units}&appid=${apiKey}`
      )
      current.value = currentRes.data

      const forecastRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=${units}&appid=${apiKey}`
      )

      const daily = {}
      forecastRes.data.list.forEach(item => {
        const date = item.dt_txt.split(' ')[0]
        if (!daily[date] && item.dt_txt.includes('12:00:00')) {
          daily[date] = item
        }
      })
      forecast.value = Object.values(daily).slice(0, 5)
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to load weather.'
    } finally {
      loading.value = false
    }
  }

  const setUnit = async (newUnit) => {
    if (newUnit !== 'metric' && newUnit !== 'imperial') return
    if (unit.value === newUnit) return
    unit.value = newUnit
    // If a city is currently selected, re-fetch its data after changing units
    if (current.value?.name) {
      await fetchWeather(current.value.name)
    }
  }

  return { current, forecast, loading, error, unit, fetchWeather, setUnit }
})