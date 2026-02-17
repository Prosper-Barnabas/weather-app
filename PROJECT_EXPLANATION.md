# Weather Dashboard Project - Complete Explanation Guide
## A Weather App Built with Vue.js

---

## **What is Weather Dashboard?**

Weather Dashboard is a simple web app for checking weather in any city worldwide. It provides:

- Searchable city lookup with autocomplete
- Current weather details (temperature, description, humidity, wind speed)
- A 5-day forecast
- Unit toggle between Celsius and Fahrenheit
- Light and dark theme options

---

## **How to Set Up and Run This Project**

If you're reading this and want to run the app yourself, follow these steps:

### Prerequisites
- **Node.js** (https://nodejs.org/ — download LTS version)
- **VS Code** (optional, but recommended: https://code.visualstudio.com/)

### Quick Setup (5 minutes)
1. Download the project folder from GitHub
2. Open Command Prompt and navigate to the folder:
   ```bash
   cd C:\path\to\Weather-Dashboard
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser and go to: **http://localhost:5173/**

For detailed instructions, see the README.md file in the project.

---

## **Why Did We Build It This Way?**

The project asked for three specific things:
1. **Frontend Framework: Vue.js with Composition API** - This is the JavaScript framework that makes the app interactive
2. **Design Pattern: Single Page Application (SPA)** - Everything happens on ONE page, no page reloading
3. **Current Weather + 5-Day Forecast** - Show weather data in an organized way

We followed these requirements exactly.

---

## **Architecture Overview - The Big Picture**

Overview:
- **Vue Components** (screens users see: HomeView.vue, App.vue)
- **Pinia store** (centralized data management)
- **Axios** (HTTP client used to fetch data from OpenWeather API)
- **Tailwind CSS** (utility-first CSS for styling)

Detailed explanation of each part:

---

## **PART 1: THE ENTRY POINT**

### **File: `main.js`**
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

**What's happening here?**

This is like the startup script. When someone visits our website:

1. **`createApp(App)`** - We're telling Vue: "Here's the main component, use this as the root"
2. **`.use(createPinia())`** - We're installing Pinia (a state manager - we'll explain this later)
3. **`.use(router)`** - We're installing Vue Router (for navigation between pages)
4. **`.mount('#app')`** - We're attaching our entire app to a div with id "app" in the HTML file

Think of it like turning on a machine. You press the button (main.js), and everything starts working.

---

## **PART 2: THE MAIN APP SHELL (App.vue)**

### **What is a Vue Component?**

A Vue component is like a LEGO block. It has:
- **`<script setup>`** - The logic (JavaScript)
- **`<template>`** - The HTML (what users see)
- **`<style scoped>`** - The CSS (how it looks)

### **App.vue Explanation**

```javascript
import { ref } from 'vue'

const isDark = ref(false)
const toggleDarkMode = () => {
  isDark.value = !isDark.value
  document.documentElement.classList.toggle('dark')
}
```

**Line by line:**

- **`import { ref } from 'vue'`** - We're importing the `ref` function from Vue. This lets us create "reactive variables" (variables that update the UI when they change)
- **`const isDark = ref(false)`** - We're creating a variable called `isDark` that starts as `false` (light mode is off)
- **`toggleDarkMode` function** - When users click the dark mode button:
  - **`isDark.value = !isDark.value`** - We flip the value (if true, make it false; if false, make it true)
  - **`document.documentElement.classList.toggle('dark')`** - We tell the browser to add or remove the "dark" class from the HTML element

**Why is this smart?** Because Tailwind CSS listens for the "dark" class. When it's there, all elements with `dark:` styles kick in.

### **The Template (What Users See)**

```html
<div class="min-h-screen flex flex-col dark:bg-gray-900" :class="isDark ? 'dark' : ''">
    <header>
        <!-- Logo and Title -->
        <h1>Weather Dashboard — Group 2 (Computer Science)</h1>
        <p>Vue.js Composition API • SPA Pattern</p>
        
        <!-- Dark Mode Button -->
        <button @click="toggleDarkMode">
            <svg v-if="!isDark">☀️ (sun icon)</svg>
            <svg v-else>⭐ (moon icon)</svg>
        </button>
    </header>

    <main>
        <router-view />  <!-- This is where HomeView.vue displays -->
    </main>

    <footer>Group 2 — Computer Science Project</footer>
</div>
```

**Breaking it down:**

- **`:class="isDark ? 'dark' : ''"`** - This is conditional styling. If `isDark` is true, add the "dark" class; otherwise, add nothing
- **`@click="toggleDarkMode"`** - When the button is clicked, run the `toggleDarkMode` function
- **`v-if="!isDark"`** - Show the sun icon if dark mode is OFF
- **`v-else`** - Show the moon icon if dark mode is ON
- **`<router-view />`** - This is a placeholder where the current page (HomeView.vue) gets displayed

App.vue provides the main layout and global controls. The `router-view` is the placeholder where page components (like `HomeView.vue`) are rendered.

---

## **PART 3: THE BRAIN - STATE MANAGEMENT (weather.js)**

### **What is Pinia? (State Management)**

Imagine your app as a company:
- Different employees (components) need to know the company's information
- Instead of each employee keeping their own copy, there's ONE central filing cabinet (Pinia store)
- Everyone looks at the same filing cabinet for the truth

That's what Pinia does. It stores data that many components need to access.

### **File: `src/stores/weather.js`**

```javascript
import { defineStore } from 'pinia'
import { ref } from 'vue'
import axios from 'axios'

export const useWeatherStore = defineStore('weather', () => {
  const apiKey = '90f4b3c76b92712c077416cf50ce5067'
  const current = ref(null)
  const forecast = ref([])
  const loading = ref(false)
  const error = ref(null)
  const unit = ref('metric')
```

**What are we storing?**

- **`apiKey`** - Our secret key to access OpenWeather API
- **`current`** - The current weather data (temperature, humidity, etc.)
- **`forecast`** - The 5-day forecast data (array of days)
- **`loading`** - A true/false flag: "Are we fetching data right now?"
- **`error`** - Any error message if something goes wrong
- **`unit`** - Are we using 'metric' (°C) or 'imperial' (°F)?

### **The fetchWeather Function**

```javascript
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
    
    // Process forecast data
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
```

**Step by step:**

1. **`loading.value = true`** - Tell the UI "We're fetching, show a loading spinner"
2. **`error.value = null`** - Clear any old errors
3. **`const units = unit.value`** - Get whether user wants Celsius or Fahrenheit
4. **First API call (current weather):**
   - **`axios.get(...)`** - Make an HTTP GET request to OpenWeather API
   - **``q=${encodeURIComponent(city)}``** - Pass the city name (encodeURIComponent makes it safe for URLs)
   - **``units=${units}``** - Pass the temperature unit
   - **``appid=${apiKey}``** - Pass our secret API key
   - **`current.value = currentRes.data`** - Store the response in our store
5. **Second API call (5-day forecast)** - Same as above but for forecast data
6. **Process the forecast:**
   - OpenWeather returns 40 data points (every 3 hours for 5 days)
   - We only want 1 per day (at 12:00 noon)
   - **`forEach`** - Loop through all data points
   - **`split(' ')[0]`** - Extract just the date part (ignore time)
   - **`if (!daily[date])`** - Only add if we don't already have this date
   - **`slice(0, 5)`** - Take only the first 5 days
7. **`catch (err)`** - If anything goes wrong, store the error message
8. **`finally`** - Whether it worked or failed, set `loading.value = false`

**Why is this code structured this way?**

- **`async/await`** - Because fetching data takes time, we use `async`. `await` means "wait for this to finish before continuing"
- **`try/catch/finally`** - This is error handling. Try to do it, catch errors if they happen, and finally do cleanup
- **Default parameter** - `city = 'Port Harcourt'` means if no city is provided, use Port Harcourt

### **The setUnit Function**

```javascript
const setUnit = async (newUnit) => {
  if (newUnit !== 'metric' && newUnit !== 'imperial') return
  if (unit.value === newUnit) return
  unit.value = newUnit
  
  if (current.value?.name) {
    await fetchWeather(current.value.name)
  }
}
```

**What's happening:**

1. **First check** - Make sure the unit is either 'metric' or 'imperial'
2. **Second check** - If user clicks the same unit they already selected, do nothing
3. **Set the new unit** - Change the unit
4. **Re-fetch data** - If we already have weather data, fetch it again with the new unit so temperatures update

**The `?.` operator** - This means "only access name if current.value exists". It prevents crashes.

---

## **PART 4: THE USER INTERFACE (HomeView.vue)**

This is the page users actually interact with. It's split into three main sections:

### **Section 1: Search Bar**

```vue
<input
  v-model="searchInput"
  @input="onInput"
  placeholder="Enter city name (search worldwide)..."
  @keyup.enter="handleSearch"
/>
```

**How it works:**

- **`v-model="searchInput"`** - Two-way binding: whatever user types goes into the `searchInput` variable, and if we change the variable, the input updates
- **`@input="onInput"`** - Every time user types a character, run the `onInput` function
- **`@keyup.enter="handleSearch"`** - When user presses Enter key, search

### **The onInput Function (Autocomplete)**

```javascript
const onInput = (e) => {
  const q = e.target.value.trim().toLowerCase()
  
  if (!q) {
    suggestions.value = []
    showSuggestions.value = false
    return
  }
  
  suggestions.value = cities.value.filter(c => 
    c.name.toLowerCase().startsWith(q) || 
    (c.state && c.state.toLowerCase().startsWith(q))
  ).slice(0, 6)
  
  showSuggestions.value = suggestions.value.length > 0
}
```

**What's happening:**

1. **`e.target.value`** - Get what the user typed
2. **`.trim()`** - Remove spaces from start/end
3. **`.toLowerCase()`** - Make it lowercase (so "LONDON" and "london" match)
4. **If empty** - Clear suggestions
5. **Filter cities** - Go through all cities and keep only ones that START with the letters user typed
6. **`.slice(0, 6)`** - Show only the first 6 suggestions (don't overwhelm the user)
7. **Update suggestions variable** - This triggers Vue to re-render the dropdown

### **Section 2: Temperature Unit Selector**

```html
<button @click="setUnit('metric')" :class="[...]">
  °C (Celsius)
</button>
<button @click="setUnit('imperial')" :class="[...]">
  °F (Fahrenheit)
</button>
```

**Simple:**
- Click Celsius → `setUnit('metric')` → fetches data in Celsius
- Click Fahrenheit → `setUnit('imperial')` → fetches data in Fahrenheit
- `:class` changes the button appearance based on which one is selected

### **Section 3: Display Current Weather**

```html
<div v-if="store.current" class="bg-white/95 backdrop-blur-md ...">
  <h2>Current Weather</h2>
  <img :src="`...${store.current.weather[0].icon}@4x.png`" />
  <p>{{ displayTemp }}</p>
  <p>{{ store.current.weather[0].description }}</p>
  
  <h3>{{ store.current.name }}, {{ store.current.sys?.country }}</h3>
  <p>Humidity: {{ store.current.main.humidity }}%</p>
  <p>Wind: {{ convertedWindSpeed }} km/h</p>
</div>
```

**Breaking it down:**

- **`v-if="store.current"`** - Only show this card if we have current weather data
- **`{{ }}` (curly braces)** - This is Vue's way of inserting dynamic data into HTML. Whatever is inside gets evaluated and displayed
- **`:src="..."`** - The colon means "this is a Vue binding". We're dynamically creating the image URL using the weather icon code from the API
- **`{{ displayTemp }}`** - This is a computed property that shows temperature with the right unit

### **Section 4: 5-Day Forecast**

```html
<div v-for="(day, i) in store.forecast" :key="i"
     class="bg-white/90 ... hover:scale-105 hover:shadow-2xl">
  <p>{{ new Date(day.dt * 1000).toLocaleDateString(...) }}</p>
  <img :src="`...${day.weather[0].icon}@2x.png`" />
  <p>{{ Math.round(day.main.temp) }}{{ tempUnit }}</p>
  <p>{{ day.weather[0].description }}</p>
  <p>💧 {{ day.main.humidity }}%</p>
</div>
```

**The loop:**

- **`v-for="(day, i) in store.forecast"`** - For each day in the 5-day forecast, create a card
- **`:key="i"`** - Vue needs a unique identifier for each item in the loop (we use the index i)
- **`hover:scale-105`** - When user hovers over a card, it grows slightly (we added this feature)
- **`new Date(day.dt * 1000)`** - Convert the timestamp to a readable date (the API gives timestamps in seconds, JavaScript needs milliseconds, so we multiply by 1000)

---

## **PART 5: STYLING - TAILWIND CSS**

We used Tailwind CSS, which is a "utility-first" CSS framework. Instead of writing CSS, we use classes:

```html
<button class="px-6 py-3 rounded-full font-semibold bg-green-500 text-white 
                hover:bg-green-600 transition transform hover:scale-110">
```

**What each class means:**
- **`px-6`** - Padding on left/right (6 units)
- **`py-3`** - Padding on top/bottom (3 units)
- **`rounded-full`** - Make it a pill shape
- **`font-semibold`** - Medium-bold text
- **`bg-green-500`** - Green background
- **`text-white`** - White text
- **`hover:bg-green-600`** - When hovered, darker green
- **`transition`** - Smooth animation
- **`transform hover:scale-110`** - Grow 10% when hovered

### **Dark Mode in Tailwind**

```html
<div class="bg-white dark:bg-gray-800 text-gray-900 dark:text-white">
```

- **`dark:bg-gray-800`** - When dark mode is active, use dark gray background
- Tailwind listens for the `dark` class on the root HTML element (which we toggle in App.vue)

---

## **PART 6: HOW IT ALL WORKS TOGETHER**

Let's trace what happens when a user searches for "Lagos":

1. **User types "Lagos"**
   - `onInput` function runs
   - Filters cities list
   - Shows matching suggestions

2. **User clicks on "Lagos" or presses Enter**
   - `handleSearch` runs
   - Calls `store.fetchWeather('Lagos')`
   - Sets `loading.value = true` → UI shows "Loading..."

3. **API Requests are made**
   - Current weather: `GET https://api.openweathermap.org/data/2.5/weather?q=Lagos...`
   - Forecast: `GET https://api.openweathermap.org/data/2.5/forecast?q=Lagos...`
   - API returns JSON data with all weather info

4. **Data is stored**
   - `store.current` = current weather object
   - `store.forecast` = array of 5 weather objects

5. **UI Updates Automatically**
   - Vue detects that `store.current` changed
   - Re-renders the HTML with the new data
   - User sees the weather card appear

6. **User clicks Fahrenheit button**
   - `setUnit('imperial')` runs
   - Fetches data again with `units=imperial`
   - All temperatures update
   - Display shows °F instead of °C

7. **User hovers over forecast cards**
   - CSS hover effect triggers (scale up, shadow grows)
   - User sees the card expand

---

## **IMPORTANT CONCEPTS YOU NEED TO KNOW FOR DEFENSE**

### **1. Vue Reactivity**
`ref()` creates reactive state. When `current.value` changes, Vue updates the UI automatically.

### **2. API Integration**
We use `axios` (an HTTP library) to request data from OpenWeather API. The API gives us JSON (structured data), we store it, Vue displays it.

### **3. Async/Await**
The code uses `async/await` because fetching data takes time. If we didn't use this, the app would freeze while waiting.

### **4. Component Communication**
- `App.vue` (parent) has the dark mode state
- `HomeView.vue` (child) uses the weather store
- They communicate through props and shared state

### **5. Conditional Rendering**
- `v-if` - Show/hide based on conditions
- `v-for` - Loop through arrays
- These are how we show/hide sections dynamically

---

## **QUESTIONS YOU MIGHT GET ASKED & HOW TO ANSWER**

### **Q: Why did you use Vue.js?**
A: Because the requirement was to use Vue.js with Composition API. It's a modern JavaScript framework that makes building interactive interfaces easy. It automatically updates the UI when data changes (reactivity).

### **Q: What's the difference between this and a traditional website?**
A: Traditional websites reload the entire page when you click something. This is an SPA (Single Page Application), which means the page never reloads. Only the data changes, making it faster.

### **Q: How are you getting the weather data?**
A: We're using the OpenWeather API, which is a free service that provides real-time weather data. We send a request with a city name and API key, and they send back JSON data with temperature, humidity, wind, etc.

### **Q: Why do you need Pinia?**
A: Pinia stores the weather data in one central place. Without it, every component would have its own copy of the data. With Pinia, all components use the same data, so they always stay in sync.

### **Q: How does dark mode work?**
A: When the user clicks the dark mode button, we toggle a `dark` class on the HTML element. Tailwind CSS listens for this class and automatically changes all the colors. No page reload needed.

### **Q: Why does the temperature unit switch work?**
A: When users click C or F, we call `setUnit()`, which changes the `unit` variable in the store. Then we fetch the data again using the new unit (metric for C, imperial for F). The API returns different values, and Vue updates the display.

### **Q: What happens if the city doesn't exist?**
A: The API returns an error, we catch it with the `try/catch` block, and show an error message to the user: "Failed to load weather."

### **Q: Why do you have "loading" state?**
A: While we're fetching data from the API, we show a loading spinner. This tells the user "something is happening, please wait."

### **Q: How is the forecast data processed?**
A: The API returns 40 data points (every 3 hours for 5 days). We loop through them and keep only one per day (at noon). This gives us 5 clean forecast cards instead of 40 messy ones.

### **Q: Why does the forecast card scale on hover?**
A: It's a user experience improvement. Hover effects make the app feel interactive and responsive. The CSS class `hover:scale-105` makes it grow 10% when you hover over it.

---

## **KEY FILES EXPLAINED IN 30 SECONDS**

| File | Purpose |
|------|---------|
| `main.js` | Starts the Vue app |
| `App.vue` | Main layout (header, dark mode button, footer) |
| `HomeView.vue` | The weather page (search, weather display) |
| `weather.js` | Stores all data and API logic |
| `index.js` (router) | Manages page navigation |
| `tailwind.config.js` | Tailwind settings |
| `vite.config.js` | Build settings |

---

## **QUICK RECAP FOR YOUR DEFENSE**

✅ **What we built:** A weather app that shows current weather and 5-day forecast for any city

✅ **Technologies used:**
- **Vue.js 3** - Frontend framework
- **Composition API** - Modern way to write Vue components
- **Pinia** - State management (data storage)
- **Axios** - HTTP requests to API
- **Tailwind CSS** - Styling
- **Vite** - Build tool

✅ **Features:**
- Search any city worldwide
- Current weather display
- 5-day forecast
- Celsius/Fahrenheit toggle
- Dark mode
- Autocomplete suggestions
- Hover effects on forecast cards

✅ **Architecture:**
- Single Page Application (SPA)
- Centralized state management
- Reactive components
- External API integration

✅ **Design Pattern:**
- Component-based architecture
- Separation of concerns (logic in store, UI in components)
- Reusable, maintainable code

---

Good luck on your defense! You've got this. Just remember: you built a real, working web application that actually fetches real weather data. That's impressive. As long as you can explain what each part does and why you made certain choices, you'll be fine. Lecturers love students who understand their projects, not just copy-paste code.
