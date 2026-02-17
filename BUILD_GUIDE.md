# 🛠️ Weather Dashboard - Build From Scratch Guide

This guide teaches you how to build the **Weather Dashboard** project yourself, step by step. By the end, you'll have a fully functional weather app running on your own computer.

---

## **Phase 1: Install Required Tools**

### Step 1.1: Download and Install Node.js

Node.js is the JavaScript runtime that allows you to run JavaScript outside of a browser. It also includes npm, which is a package manager for downloading libraries.

1. Open your browser and go to: https://nodejs.org/
2. You'll see two download options:
   - **LTS (Long Term Support)** — Recommended for beginners
   - **Current** — Newer but less stable
3. Click the **LTS** button and download the Windows installer
4. Once downloaded, run the installer (.exe file)
5. Follow the installation wizard:
   - Click "Next" on each screen
   - Accept the license agreement
   - Keep the default installation location
   - **IMPORTANT:** On the "Tools for Native Modules" screen, check the box for "Automatically install the necessary tools"
   - Click "Install"
6. After installation, **restart your computer**

### Verify Node.js Installation

1. Open **Command Prompt** (search "cmd" in Windows)
2. Type these commands and press Enter after each:
   ```bash
   node --version
   npm --version
   ```
3. You should see version numbers (e.g., `v18.17.0`). If you see them, Node.js is installed correctly.

---

### Step 1.2: Download and Install VS Code

VS Code is a code editor where you'll write your project files.

1. Go to: https://code.visualstudio.com/
2. Click the download button (for Windows)
3. Run the installer
4. During installation:
   - **Check "Add to PATH"** (important!)
   - Check "Create a desktop icon" (optional)
   - Click "Install"
5. After installation, open VS Code

---

## **Phase 2: Create a New Vue.js Project**

### Step 2.1: Create the Project Folder

1. Open **Command Prompt**
2. Navigate to where you want your project. For example:
   ```bash
   cd Desktop
   ```
3. Create a new project using Vite (a fast build tool):
   ```bash
   npm create vite@latest weather-dashboard -- --template vue
   ```
4. When asked, choose:
   - Project name: `weather-dashboard`
   - Framework: Select `Vue`
   - Variant: Select `JavaScript`

5. Navigate into the project:
   ```bash
   cd weather-dashboard
   ```

---

### Step 2.2: Install Initial Dependencies

Run this command to install the base dependencies:

```bash
npm install
```

This downloads Vue.js and other necessary packages. It takes about 1-2 minutes.

---

## **Phase 3: Install Additional Libraries**

Your project needs these extra libraries for full functionality:

### Step 3.1: Install Pinia (State Management)

Pinia is used to store your weather data so all components can access it:

```bash
npm install pinia
```

### Step 3.2: Install Axios (HTTP Client)

Axios is used to fetch data from the OpenWeather API:

```bash
npm install axios
```

### Step 3.3: Install Tailwind CSS (Styling)

Tailwind CSS provides pre-made styles to make your app look nice:

```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

This creates two new files: `tailwind.config.js` and `postcss.config.js`

---

## **Phase 4: Configure Tailwind CSS**

### Step 4.1: Edit tailwind.config.js

1. In VS Code, open `tailwind.config.js`
2. Find the line that says `content: []`
3. Replace it with:
   ```javascript
   content: [
     "./index.html",
     "./src/**/*.{vue,js,ts,jsx,tsx}",
   ]
   ```
4. Save the file (Ctrl + S)

---

## **Phase 5: Set Up Project Structure**

### Step 5.1: Delete Unnecessary Files

In VS Code's file explorer (left side):
1. Delete the folder `src/components/` (we won't use HelloWorld)
2. Delete the folder `src/assets/` (we'll create our own)

### Step 5.2: Create New Folders

Right-click in the `src` folder and create these folders:
- `views`
- `stores`
- `router`
- `assets`

Your `src` folder should now look like:
```
src/
├── App.vue
├── main.js
├── style.css
├── assets/
├── views/
├── stores/
└── router/
```

---

## **Phase 6: Create Configuration Files**

### Step 6.1: Create vite.config.js

1. In the root folder (same level as `package.json`), create a new file: `vite.config.js`
2. Add this content:
   ```javascript
   import { defineConfig } from 'vite'
   import vue from '@vitejs/plugin-vue'

   export default defineConfig({
     plugins: [vue()],
     resolve: {
       alias: {
         '@src': new URL('./src', import.meta.url).pathname,
       },
     },
   })
   ```
3. Save the file

### Step 6.2: Create postcss.config.js

1. Create a new file: `postcss.config.js`
2. Add this content:
   ```javascript
   export default {
     plugins: {
       tailwindcss: {},
       autoprefixer: {},
     }
   }
   ```
3. Save the file

---

## **Phase 7: Update main.js (Entry Point)**

This is the file that starts your entire app.

1. Open `src/main.js`
2. Replace all content with:
   ```javascript
   import { createApp } from 'vue'
   import { createPinia } from 'pinia'
   import App from './App.vue'
   import router from './router'
   import './style.css'

   createApp(App)
     .use(createPinia())
     .use(router)
     .mount('#app')
   ```
3. Save the file

---

## **Phase 8: Update style.css (Global Styles)**

1. Open `src/style.css`
2. Replace all content with:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;

   * {
     margin: 0;
     padding: 0;
     box-sizing: border-box;
   }

   body {
     font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
     line-height: 1.5;
   }
   ```
3. Save the file

---

## **Phase 9: Create the Router**

The router handles navigation between pages.

### Step 9.1: Create src/router/index.js

1. Create a new file: `src/router/index.js`
2. Add this content:
   ```javascript
   import { createRouter, createWebHashHistory } from 'vue-router'
   import HomeView from '@src/views/HomeView.vue'

   const routes = [
     {
       path: '/',
       name: 'Home',
       component: HomeView
     }
   ]

   const router = createRouter({
     history: createWebHashHistory(),
     routes
   })

   export default router
   ```
3. Save the file

---

## **Phase 10: Create the Pinia Store**

The store manages your weather data.

### Step 10.1: Create src/stores/weather.js

1. Create a new file: `src/stores/weather.js`
2. Add this content:
   ```javascript
   import { defineStore } from 'pinia'
   import { ref } from 'vue'
   import axios from 'axios'

   export const useWeatherStore = defineStore('weather', () => {
     // API key for OpenWeather API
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

         // Process forecast data to get one per day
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
       // Re-fetch with new unit if a city is selected
       if (current.value?.name) {
         await fetchWeather(current.value.name)
       }
     }

     return { current, forecast, loading, error, unit, fetchWeather, setUnit }
   })
   ```
3. Save the file

---

## **Phase 11: Create App.vue (Main Component)**

This is the main layout component.

1. Open or create `src/App.vue`
2. Replace all content with:
   ```vue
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
   header { 
     box-shadow: 0 1px 0 rgba(0,0,0,0.04); 
   }

   :deep(.dark) {
     color-scheme: dark;
   }
   </style>
   ```
3. Save the file

---

## **Phase 12: Create HomeView.vue (Weather Page)**

This is the main page where users see weather data.

1. Create a new file: `src/views/HomeView.vue`
2. Add this content:
   ```vue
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
   ```
3. Save the file

---

## **Phase 13: Create Public Assets**

These files go in the `public` folder (which is at the root level, same as `src`).

### Step 13.1: Create cities.json

1. In the `public` folder, create a new file: `cities.json`
2. Add this content (list of Nigerian cities and states):
   ```json
   [
     { "name": "Lagos", "state": "Lagos" },
     { "name": "Abuja", "state": "FCT" },
     { "name": "Port Harcourt", "state": "Rivers" },
     { "name": "Kano", "state": "Kano" },
     { "name": "Ibadan", "state": "Oyo" },
     { "name": "Enugu", "state": "Enugu" },
     { "name": "Kaduna", "state": "Kaduna" },
     { "name": "Benin City", "state": "Edo" },
     { "name": "Jos", "state": "Plateau" },
     { "name": "Maiduguri", "state": "Borno" },
     { "name": "Abia", "state": "Abia" },
     { "name": "Adamawa", "state": "Adamawa" },
     { "name": "Akwa Ibom", "state": "Akwa Ibom" },
     { "name": "Anambra", "state": "Anambra" },
     { "name": "Bauchi", "state": "Bauchi" },
     { "name": "Bayelsa", "state": "Bayelsa" },
     { "name": "Benue", "state": "Benue" },
     { "name": "Cross River", "state": "Cross River" },
     { "name": "Delta", "state": "Delta" },
     { "name": "Ebonyi", "state": "Ebonyi" },
     { "name": "Ekiti", "state": "Ekiti" },
     { "name": "Gombe", "state": "Gombe" },
     { "name": "Imo", "state": "Imo" },
     { "name": "Jigawa", "state": "Jigawa" },
     { "name": "Katsina", "state": "Katsina" },
     { "name": "Kebbi", "state": "Kebbi" },
     { "name": "Kogi", "state": "Kogi" },
     { "name": "Kwara", "state": "Kwara" },
     { "name": "Nasarawa", "state": "Nasarawa" },
     { "name": "Niger", "state": "Niger" },
     { "name": "Ogun", "state": "Ogun" },
     { "name": "Ondo", "state": "Ondo" },
     { "name": "Osun", "state": "Osun" },
     { "name": "Sokoto", "state": "Sokoto" },
     { "name": "Taraba", "state": "Taraba" },
     { "name": "Yobe", "state": "Yobe" },
     { "name": "Zamfara", "state": "Zamfara" }
   ]
   ```
3. Save the file

### Step 13.2: Add Background Image

For the background image:
1. Download any weather-related background image from the internet
2. Save it as `bg.jpg` in the `public` folder

OR

If you don't have a background image, comment out the background-image style in `HomeView.vue`:
- Find the line: `style="background-image: url('/bg.jpg');"`
- Change it to: `style="background-color: #87CEEB;"`

---

## **Phase 14: Run Your Project**

Now it's time to see your app in action!

### Step 14.1: Start the Development Server

1. In VS Code, open the terminal (Ctrl + `)
2. Make sure you're in the project folder (you should see `weather-dashboard` in the path)
3. Run this command:
   ```bash
   npm run dev
   ```

### Step 14.2: See the Output

You should see output like:
```
  VITE v7.3.1  ready in 2363 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h + enter to show help
```

**Note:** The port number might be different on your computer (could be 5174, 5175, etc.) if 5173 is already in use. Just use whatever port number the terminal shows.

### Step 14.3: Open in Browser

1. Copy the local URL from the terminal (e.g., `http://localhost:5173/`)
2. Open your web browser
3. Paste the URL in the address bar
4. Press Enter

You should now see the **Weather Dashboard app** running on your computer!

---

## **Phase 15: Test All Features**

Make sure everything works:

1. **Search for a city:** Type "Lagos" and press Enter
   - Expected: Current weather for Lagos appears
2. **Try autocomplete:** Type "La" in the search box
   - Expected: Suggestions dropdown appears with cities starting with "La"
3. **Check states:** Type "Lagos" (the state)
   - Expected: State suggestions appear
4. **Toggle temperature units:** Click "°F" button
   - Expected: Temperature changes to Fahrenheit
5. **Dark mode:** Click the moon icon
   - Expected: App colors change to dark theme
6. **View 5-day forecast:** Scroll down
   - Expected: Five cards showing next 5 days of weather
7. **Hover on forecast cards:** Move your mouse over a card
   - Expected: Card grows slightly

If all features work, congratulations! You've successfully built the Weather Dashboard!

---

## **Troubleshooting**

### Port Already in Use
If you see "port 5173 is already in use":
```bash
npm run dev -- --port 5174
```
Then visit `http://localhost:5174/`

### Module Not Found Errors
This means you forgot to install dependencies. Run:
```bash
npm install
```

### Tailwind Styles Not Showing
Wait 10 seconds for Tailwind to compile. If still not showing:
1. Stop the dev server (Ctrl + C)
2. Run: `npm install`
3. Run: `npm run dev` again

### API Not Working (No Weather Data)
This could mean:
- Internet connection is down
- OpenWeather API is temporarily unavailable
- Check the browser console for error messages (F12 → Console)

### bg.jpg Image Not Showing
The background image file might be missing. Either:
1. Add a `bg.jpg` file to the `public` folder
2. Or change the background-color instead of background-image in HomeView.vue

---

## **Next Steps**

Once you have the basic app running, you can:
- Customize the colors in `tailwind.config.js`
- Add more cities to `cities.json`
- Modify the layout in `HomeView.vue`
- Add new features (like weather alerts, history, etc.)

Happy coding! 🎉
