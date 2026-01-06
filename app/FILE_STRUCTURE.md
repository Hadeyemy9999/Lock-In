# 🏗️ Lock-In App - Complete File Structure

## 📂 Your Complete App

```
Lock-in/
├── docs.md                          ← Development documentation
├── app/                             ← THE WEB APP (READY TO USE!)
│   ├── 📄 index.html               ← OPEN THIS FILE!
│   ├── 🎨 style.css                ← All styling
│   ├── ⚙️ app.js                   ← Main app logic
│   ├── 💾 storage.js               ← Data management
│   ├── ⏱️ timer.js                 ← Focus timer
│   ├── 📖 README.md                ← Full documentation
│   └── 🚀 QUICK_START.md           ← This file
└── manual.txt                       ← (Optional) Extracted manual

```

---

## 📄 File Descriptions

### `index.html` (278 lines)
**What it is:** The main page of your app - the skeleton

**Contains:**
- HTML structure
- All buttons and inputs
- Navigation menu
- 6 different views (Dashboard, Plan, Execute, Prove, Reflect, Stats)

**How it works:**
- When you click a button, it calls JavaScript functions
- Functions change what's displayed
- All data flows through here

**To customize:**
- Change text labels
- Add new buttons
- Modify form inputs
- Change page structure

---

### `style.css` (450+ lines)
**What it is:** All the visual styling - the skin

**Contains:**
- Color scheme (defined at top as variables)
- Layout and spacing
- Button styles
- Card styling
- Mobile responsiveness
- Animations

**How it works:**
- CSS selects HTML elements
- Applies styles (colors, sizes, spacing)
- Media queries handle mobile vs desktop

**To customize:**
- Change `:root` colors at top
- Modify button sizes
- Adjust spacing/padding
- Add new animations

---

### `app.js` (480+ lines)
**What it is:** The main logic and brain - controls everything

**Key Functions:**
```javascript
// Navigation & UI
switchView(viewName)          // Switch between sections
setupNavigation()             // Setup menu clicks
setupMenuToggle()             // Mobile menu

// Planning
savePlan()                    // Save user's targets
loadPlanView()                // Display saved plan

// Proof Submission
submitProof()                 // Save proof of work
loadProveView()               // Show proofs
loadCommunityFeed()           // Show others' work

// Reflection
saveReflection()              // Save end-of-day reflection
updateDisciplineDisplay()     // Update score slider

// Statistics
loadStatsView()               // Show progress stats
generateWeeklySummary()       // Create weekly view

// Data
exportData()                  // Export as JSON
clearAllData()                // Delete all data
```

**How it works:**
1. User interacts (clicks button, types text)
2. JavaScript detects action
3. Function processes it
4. Data saved to storage
5. UI updated to show results

**Structure:**
- Organized by feature (Plan, Execute, Prove, Reflect)
- Each feature has related functions grouped together
- Well-commented for easy reading

---

### `storage.js` (180 lines)
**What it is:** The data management system - the vault

**Main Class: `DataStorage`**

**Methods:**
```javascript
// Plan
savePlan(targets, duration)    // Store targets
getTodayPlan()                 // Get today's plan
getPlanHistory()               // Get all plans

// Proof
submitProof(...)               // Store proof
getProofHistory()              // Get all proofs
reactToProof(idx, reaction)    // Add reaction

// Reflection
saveReflection(...)            // Store reflection
getTodayReflection()           // Get today's reflection

// Stats
calculateStats()               // Calculate achievements
calculateStreak()              // Count consecutive days

// Export
exportData()                   // Download as JSON
```

**How it works:**
- Uses `localStorage` (browser's built-in storage)
- Converts data to JSON (text format)
- Stores with unique keys
- Retrieves and parses when needed

**Data structure example:**
```javascript
{
  id: 1,
  date: "2026-01-06",
  targets: ["Target 1", "Target 2", "Target 3"],
  duration: 45,
  timestamp: 1736000000000
}
```

---

### `timer.js` (90 lines)
**What it is:** Focus timer logic - the stopwatch

**Key Functions:**
```javascript
startTimer()          // Begin countdown
pauseTimer()          // Pause timer
resumeTimer()         // Resume from pause
stopTimer()           // Stop and save
updateTimer()         // Update display every second
playNotification()    // Beep when done
```

**How it works:**
1. User sets duration (25/45/90 min)
2. Clicks "Start"
3. Timer counts down
4. Shows remaining time
5. Beeps when done
6. Saves session to storage

**Variables:**
```javascript
timerInterval    // The countdown interval
timeRemaining    // Seconds left
isRunning        // Is timer active?
startTime        // When timer started
```

---

## 🔄 Data Flow

```
User Action (Click Button)
        ↓
JavaScript Detects (Event Listener)
        ↓
Function Executes (app.js)
        ↓
Data Processed
        ↓
Storage.js Saves (localStorage)
        ↓
UI Updated (style.css shows changes)
        ↓
User Sees Result
```

---

## 📊 Local Storage Keys

Data is stored in browser under these keys:

| Key | Contains |
|-----|----------|
| `lock_in_plan` | Daily targets & duration |
| `lock_in_proofs` | Work submissions |
| `lock_in_reflections` | End-of-day reflections |
| `lock_in_stats` | Statistics data |
| `lock_in_timer` | Timer sessions |
| `focus_notes_{date}` | Execution notes |

---

## 🎯 How Functions Connect

### When User Clicks "Save Plan":
```
1. HTML: Button calls savePlan()
2. app.js: savePlan() reads inputs
3. storage.js: storage.savePlan() saves to localStorage
4. app.js: Updates UI to show confirmation
5. HTML: Displays "Plan saved!" message
```

### When User Clicks "View Stats":
```
1. HTML: Button calls switchView('stats')
2. app.js: switchView() hides other views, shows stats
3. app.js: loadStatsView() is called
4. storage.js: calculateStats() computes results
5. app.js: Updates HTML with stats
6. HTML/CSS: Displays stats in grid layout
```

---

## 🔧 Code Organization

### app.js sections:
```javascript
// ===== INITIALIZATION =====
// Runs when page loads

// ===== MENU TOGGLE =====
// Mobile menu functionality

// ===== NAVIGATION =====
// Switch between views

// ===== PLAN FUNCTIONS =====
// All planning features

// ===== EXECUTE FUNCTIONS =====
// All timer & execution features

// ===== PROVE FUNCTIONS =====
// All proof & community features

// ===== REFLECT FUNCTIONS =====
// All reflection features

// ===== STATS FUNCTIONS =====
// All statistics features

// ===== UTILITY FUNCTIONS =====
// Helper functions
```

---

## 💡 Key Concepts

### Modular Design
Each file has ONE main job:
- `index.html` → Structure
- `style.css` → Styling
- `app.js` → Logic
- `storage.js` → Data
- `timer.js` → Timer

**Why?** Easy to find things, easy to fix bugs, easy to add features.

### Reusable Functions
Functions don't repeat code:
```javascript
// Instead of:
document.getElementById('view1').style.display = 'none';
document.getElementById('view2').style.display = 'none';
document.getElementById('view3').style.display = 'none';

// We use:
function switchView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(viewName).classList.add('active');
}
```

### Single Source of Truth
Data is stored ONE place (localStorage):
- Multiple functions read from it
- No duplicate data
- Changes sync everywhere

---

## 📈 Adding New Features

### To Add a New View:

1. **Add HTML in `index.html`:**
```html
<section id="newFeature" class="view">
  <!-- Your content -->
</section>
```

2. **Add styling in `style.css`:**
```css
#newFeature {
  /* Your styles */
}
```

3. **Add function in `app.js`:**
```javascript
function newFeatureFunction() {
  // Your logic
}
```

4. **Add button to navigate:**
```html
<button onclick="switchView('newFeature')">New Feature</button>
```

---

## 🚀 Deployment Notes

### Files Needed for Deployment:
- ✅ `index.html`
- ✅ `style.css`
- ✅ `app.js`
- ✅ `storage.js`
- ✅ `timer.js`

### Files NOT Needed:
- ❌ `README.md` (optional, for users)
- ❌ `QUICK_START.md` (optional, for users)
- ❌ `docs.md` (development only)

### Deployment Steps:
1. Zip the `app` folder
2. Upload to Netlify/Vercel/GitHub Pages
3. Share the URL
4. Done!

---

## 🐛 Debugging Tips

### Open Developer Tools (F12)
Shows:
- **Console** - Error messages
- **Elements** - HTML structure
- **Sources** - Code files
- **Application** - LocalStorage

### Common Issues:
```javascript
// Error: "Cannot read property..."
// → Variable doesn't exist or is null

// Error: "Function is not defined"
// → Function name misspelled or not loaded

// Data not saving
// → Check localStorage is enabled
// → Check console for errors

// Timer not working
// → Check browser allows audio
// → Check JavaScript is enabled
```

---

## 📝 Code Comments

Every section has comments explaining what code does:

```javascript
// ===== TIMER FUNCTIONS =====
// Comments like this explain sections

function startTimer() {
    // This comment explains the line below
    const duration = parseInt(document.getElementById('focusDuration').value) * 60;
    
    // Comments help you understand code
    timeRemaining = duration;
}
```

---

## ✨ Summary

Your app is built as **5 focused modules**:

| Module | File | Lines | Purpose |
|--------|------|-------|---------|
| Structure | index.html | 278 | HTML layout |
| Styling | style.css | 450+ | Looks & feels |
| Logic | app.js | 480+ | Features & control |
| Data | storage.js | 180 | Save & retrieve |
| Timer | timer.js | 90 | Focus countdown |

**Total: ~1500 lines of clean, documented, beginner-friendly code**

---

## 🎯 Next: Deploy & Share!

Your app is ready to:
1. ✅ Work locally
2. ✅ Save data
3. ✅ Deploy online
4. ✅ Scale with features

**Pick Netlify and have it live in 5 minutes!**

---

*Lock-In © 2026 - The Sovereignty System*
