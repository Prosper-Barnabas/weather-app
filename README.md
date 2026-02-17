# 🌤️ Weather Dashboard - Weather Forecasting Application
## Computer Science Group 2 Project

Weather Dashboard is an interactive weather app built with Vue.js 3. You can search any city worldwide and view the current weather along with a 5-day forecast.

---

## 🔥 **Want to Build This From Scratch?**

If you want to **learn how to create this project yourself** (recommended for understanding), read [BUILD_GUIDE.md](BUILD_GUIDE.md). It walks you through every step: downloading tools, creating files, writing code, and running it on your own computer.

For quick setup of an existing copy, use the instructions below.

---

## 🎯 Project Requirements ✅

| Requirement | Implementation | Status |
|-------------|-----------------|--------|
| **Frontend Framework** | Vue.js 3 with Composition API | ✅ Complete |
| **Design Pattern** | Single Page Application (SPA) | ✅ Complete |
| **Core Features** | Current Weather + 5-Day Forecast | ✅ Complete |

---

## ✨ Features

- 🔍 **Global City Search** - Search any city with autocomplete suggestions
- 🌡️ **Current Weather** - Real-time temperature, humidity, wind speed
- 📅 **5-Day Forecast** - Daily weather predictions
- 🔄 **Temperature Conversion** - Toggle Celsius/Fahrenheit
- 🌚 **Dark Mode** - Light and dark theme support
- ✨ **Interactive UI** - Smooth animations and hover effects
- 📱 **Responsive Design** - Works on all devices

---

## 🛠️ Tech Stack

```
Frontend: Vue.js 3 (Composition API)
State Management: Pinia
Styling: Tailwind CSS
HTTP Client: Axios
API: OpenWeather API
Build Tool: Vite
```

---

## � Complete Setup Guide (Step-by-Step)

### Prerequisites: What You Need

Before starting, make sure you have these installed on your computer:

1. **Node.js** — JavaScript runtime (includes npm package manager)
2. **VS Code** — Code editor (optional but recommended)

---

### Step 1: Download and Install Node.js

1. Visit https://nodejs.org/
2. Download the **LTS (Long Term Support)** version
3. Run the installer and follow the setup wizard
4. Accept all defaults and click "Finish"
5. Verify installation — Open Command Prompt and run:
```bash
node --version
npm --version
```
You should see version numbers (e.g., `v18.17.0` for Node).

---

### Step 2: Download and Install VS Code (Optional)

1. Visit https://code.visualstudio.com/
2. Download the installer for Windows
3. Run the installer and follow setup
4. Check "Add to PATH" during installation
5. Click "Finish"

---

### Step 3: Get the Project Files

**Option A: Clone from GitHub**
```bash
git clone https://github.com/CodedMoney-co/Weather-Dashboard.git
cd Weather-Dashboard
```

**Option B: Download as ZIP**
1. Go to https://github.com/CodedMoney-co/Weather-Dashboard
2. Click green "Code" button → "Download ZIP"
3. Extract the ZIP file
4. Open Command Prompt and navigate:
```bash
cd C:\Users\YourUsername\Downloads\Weather-Dashboard
```

---

### Step 4: Open Project in VS Code

1. Open VS Code
2. File → Open Folder
3. Select the Weather-Dashboard folder
4. Click "Select Folder"

---

### Step 5: Install Dependencies

Dependencies are libraries the project needs. Install them by running:

1. In VS Code, press **Ctrl + `** to open terminal
2. Run this command:
```bash
npm install
```
This downloads all required packages (takes 1-2 minutes).

---

### Step 6: Start the Development Server

In the same terminal, run:
```bash
npm run dev
```

You should see:
```
  VITE v7.3.1  ready in 2363 ms
  ➜  Local:   http://localhost:5173/
```

---

### Step 7: Open the App in Browser

1. Open your web browser
2. Go to: **http://localhost:5173/**
3. You should see the Weather Dashboard app!

---

### Step 8: Test the Features

- **Search:** Type a city name and press Enter
- **Autocomplete:** Type part of a city name to see suggestions
- **Temperature Units:** Click "°C" or "°F" buttons
- **Dark Mode:** Click the moon icon in the top-right
- **Forecast:** Hover over the 5-day cards

---

### Troubleshooting

**"npm is not recognized"**
- Node.js not installed or not in PATH
- Solution: Reinstall Node.js, check "Add to PATH" option

**"Module not found"**
- Dependencies not installed
- Solution: Run `npm install` first

**"Port 5173 is already in use"**
- Another app using the same port
- Solution: Run `npm run dev -- --port 5174`

**App loads but no styles/looks broken**
- Solution: Wait a few seconds, then refresh the page (Ctrl + R)

---

## 🚀 Quick Start

### Installation
```bash
npm install
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
src/
├── App.vue              # Main layout with dark mode toggle
├── main.js              # Application entry point
├── style.css            # Global styles + Tailwind
├── views/
│   └── HomeView.vue     # Weather display page
├── stores/
│   └── weather.js       # Pinia store (data & API logic)
└── router/
    └── index.js         # Route configuration
```

---

## 🎨 Key Components

**App.vue**
- Header with navigation and dark mode button
- Main content area with router-view
- Footer with credits

**HomeView.vue**
- Search bar with city autocomplete
- Temperature unit selector (°C/°F)
- Current weather card
- 5-day forecast grid with hover effects

**weather.js (Pinia Store)**
- `fetchWeather(city)` - Fetch data from OpenWeather API
- `setUnit(unit)` - Switch temperature units
- State: current, forecast, loading, error, unit

---

## 🌐 How It Works

1. **User searches for a city** → Autocomplete filters suggestions
2. **User clicks search** → API fetches real weather data
3. **Data is stored in Pinia** → Vue components automatically update
4. **Weather is displayed** → User sees current temp and 5-day forecast
5. **User can toggle units** → App re-fetches data and updates display

---

## 💡 Vue.js Concepts Demonstrated

```javascript
// Reactive State
const isDark = ref(false)

// Computed Properties
const displayTemp = computed(() => Math.round(temp) + unit)

// Event Handling
@click="toggleDarkMode"

// Two-way Binding
v-model="searchInput"

// Conditional Rendering
v-if="store.current"

// List Rendering
v-for="(day, i) in forecast"
```

---

## 📚 Documentation Files

For detailed explanation, see:
- **PROJECT_EXPLANATION.md** - Complete code walkthrough (detailed)
- **DEFENSE_CHEAT_SHEET.md** - Quick reference for presentation

---

## 🧪 Testing the App

1. ✅ Search Port Harcourt (default city)
2. ✅ Try autocomplete (type "Lond..." → see London)
3. ✅ Search any worldwide city
4. ✅ Toggle between °C and °F
5. ✅ Click moon icon to toggle dark mode
6. ✅ Hover over forecast cards (they grow)
7. ✅ Try searching invalid city (error shown)

---

## 📊 API Integration

**OpenWeather API Endpoints:**
- Current weather: `/data/2.5/weather?q={city}&units={units}&appid={apiKey}`
- 5-day forecast: `/data/2.5/forecast?q={city}&units={units}&appid={apiKey}`

Data is processed and displayed in a clean, user-friendly format.

---

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ Vue.js 3 Composition API usage
- ✅ Component-based architecture
- ✅ State management with Pinia
- ✅ REST API integration with Axios
- ✅ Responsive design with Tailwind CSS
- ✅ Error handling and loading states
- ✅ Dark mode implementation
- ✅ Event handling and data binding

---

## 📝 Notes

**Project Details:**
- **Team:** Group 2
- **Course:** Computer Science (200L)
- **Assignment:** Dashboard with Current Weather and 5-Day Forecast
- **Status:** ✅ Complete and Functional

**Why This Approach:**
- Vue.js was chosen for requirement compliance and ease of learning
- Composition API represents modern Vue.js practices
- Pinia provides clean state management
- Tailwind CSS enables rapid, responsive styling
- Real API integration demonstrates practical skills

---

## ❓ FAQ

**Q: Why Vue.js?**
A: Required by assignment, and it's beginner-friendly with reactive data binding.

**Q: How does dark mode work?**
A: Toggle adds/removes "dark" class on HTML element; Tailwind automatically switches colors.

**Q: Can I search any city?**
A: Yes! The app works worldwide by using just the city name (no country restriction).

**Q: How do temperatures update when I switch units?**
A: The app re-fetches data with the new unit (metric or imperial) from the API.

**Q: Is the data real?**
A: Yes! We use the OpenWeather API for genuine real-time weather data.

---

**Built with Vue.js ❤️ by Group 2**
