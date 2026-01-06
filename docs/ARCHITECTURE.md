# Architecture

This document explains the design decisions and architecture of Lock-In.

---

## Philosophy

Lock-In is designed around these core principles:

1. **Simplicity First** - Plain JavaScript, no frameworks
2. **User Privacy** - All data local, never sent anywhere
3. **Modularity** - Each file has one responsibility
4. **Accessibility** - Works on any device, any browser
5. **Extensibility** - Easy to add features

---

## High-Level Architecture

```
┌─────────────────────────────────────────┐
│         User Interface (HTML)           │
│      index.html (278 lines)             │
└────────────────┬────────────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
┌───────▼────────┐  ┌─────▼──────────┐
│   Styling      │  │   Event Logic  │
│  style.css     │  │    app.js      │
│  (450+ lines)  │  │  (480+ lines)  │
└────────────────┘  └────────┬───────┘
                             │
                    ┌────────┴──────────┐
                    │                   │
            ┌───────▼─────┐  ┌──────────▼────┐
            │   Timer     │  │  Data Storage │
            │  timer.js   │  │  storage.js   │
            │  (90 lines) │  │  (180 lines)  │
            └─────────────┘  └────────┬──────┘
                                      │
                          ┌───────────▼───────────┐
                          │  Browser LocalStorage │
                          │   (Data Persistence)  │
                          └───────────────────────┘
```

---

## Module Responsibilities

### 1. index.html (View Layer)
**Purpose:** Define all UI elements

**Responsibilities:**
- HTML structure for 6 views
- Form inputs and controls
- Display elements
- Navigation menu

**Does NOT:**
- Store data
- Calculate logic
- Handle events (except links to JS)

**Key Sections:**
```
<head>
  - Links to CSS
  - Meta tags
  - Mobile viewport
  
<body>
  - Navigation header
  - 6 view divs:
    • Dashboard
    • Planning
    • Execution
    • Proof
    • Reflection
    • Statistics
  - Footer
  - Script imports (bottom)
```

### 2. style.css (Style Layer)
**Purpose:** All visual styling and layout

**Responsibilities:**
- Color scheme (CSS variables)
- Layout (Flexbox, Grid)
- Responsive design
- Animations & transitions
- Mobile-first approach

**Key Features:**
```css
:root {
  /* Define all colors as variables */
  --primary: #2563eb;
  --secondary: #7c3aed;
  /* 10+ color variables */
}

@media (max-width: 768px) {
  /* Mobile-first adjustments */
}

@media (min-width: 1024px) {
  /* Desktop enhancements */
}
```

**Design Pattern:**
- Mobile layout is default
- Tablet and desktop are enhancements
- Prevents duplicate code

### 3. app.js (Controller Layer)
**Purpose:** All application logic and navigation

**Responsibilities:**
- Navigation between views
- Event listeners for buttons
- Form submission handling
- Feature logic orchestration
- Calling storage functions
- Updating UI based on data

**Key Functions:**
```javascript
switchView(viewName)      // Navigate views
savePlan()                // Save daily targets
startTimer()              // Begin focus session
pauseTimer()              // Pause timer
stopTimer()               // End timer session
submitProof()             // Submit work proof
saveReflection()          // Save end-of-day reflection
loadStatsView()           // Load and display stats
exportData()              // Download as JSON
clearAllData()            // Delete everything
```

**Event Flow:**
```
User clicks button
    ↓
Event listener in app.js fires
    ↓
Validate input
    ↓
Call storage function if needed
    ↓
Update UI to show result
```

### 4. storage.js (Model Layer)
**Purpose:** All data management and persistence

**Responsibilities:**
- Save/load/delete data
- Data validation
- Calculate statistics
- Work with LocalStorage API

**Key Concept - DataStorage Class:**
```javascript
class DataStorage {
  // All storage methods in one class
  // Single source of truth for data
  // Consistent error handling
}

// Global instance
const storage = new DataStorage();
```

**Data Keys:**
```javascript
lockIn_todayPlan           // Today's plan
lockIn_planHistory         // All past plans
lockIn_timerSessions       // All timer sessions
lockIn_proofHistory        // All proofs submitted
lockIn_reflections         // All reflections
lockIn_userStats           // Calculated statistics
```

**Methods by Category:**

**Plan Management:**
- `savePlan(targets)` - Save 3 targets
- `getPlanHistory()` - Get all plans
- `getTodayPlan()` - Get today's plan

**Timer Sessions:**
- `saveTimerSession(duration, sessionData)` - Save completed timer
- `getTimerHistory()` - Get all sessions

**Proof System:**
- `submitProof(proofData)` - Submit work proof
- `getProofHistory()` - Get all proofs
- `reactToProof(proofId, reaction)` - React to others' work

**Reflection:**
- `saveReflection(reflectionData)` - Save daily reflection
- `getTodayReflection()` - Get today's reflection

**Statistics:**
- `calculateStats()` - Compute all metrics
- `calculateStreak()` - Current streak count

**Data Management:**
- `exportData()` - Download as JSON
- `clearAllData()` - Delete everything

### 5. timer.js (Timer Logic)
**Purpose:** Pomodoro-style focus timer

**Responsibilities:**
- Start/pause/resume/stop timer
- Update display countdown
- Play notification sound
- Save session to storage

**Key Functions:**
```javascript
startTimer()              // Begin countdown
pauseTimer()              // Pause (resume available)
resumeTimer()             // Continue after pause
stopTimer()               // End and save
updateTimer()             // Called every second
playNotification()        // Beep when done
```

**Timer State:**
```javascript
let timeRemaining = 0;    // Seconds left
let isRunning = false;    // Is timer active?
let isPaused = false;     // Is timer paused?
let timerInterval = null; // Interval ID
```

---

## Data Model

### LocalStorage Structure

```javascript
{
  // Today's plan (string: JSON)
  lockIn_todayPlan: {
    date: "2026-01-06",
    targets: ["Target 1", "Target 2", "Target 3"],
    focusDuration: 25
  }
  
  // All plans (string: JSON array)
  lockIn_planHistory: [
    { date: "2026-01-06", targets: [...], focusDuration: 25 },
    { date: "2026-01-05", targets: [...], focusDuration: 45 },
    // ... more plans
  ]
  
  // All timer sessions (string: JSON array)
  lockIn_timerSessions: [
    { date: "2026-01-06", duration: 25, completed: true },
    { date: "2026-01-06", duration: 45, completed: false },
    // ... more sessions
  ]
  
  // All proofs (string: JSON array)
  lockIn_proofHistory: [
    {
      id: "proof_1",
      date: "2026-01-06",
      text: "Completed user dashboard",
      reactions: { like: 5, great: 2 }
    },
    // ... more proofs
  ]
  
  // Today's reflection (string: JSON)
  lockIn_todayReflection: {
    date: "2026-01-06",
    discipline: 8,
    wins: "Completed all 3 targets",
    improvements: "Take more breaks",
    identity: "I am disciplined"
  }
}
```

---

## Data Flow Examples

### Example 1: User Saves Plan

```
User fills form:
  Target 1: Write documentation
  Target 2: Review code
  Target 3: Deploy feature
  Duration: 45 minutes

User clicks "Save Plan"
  ↓
app.js: savePlan() triggered
  ↓
Validates: All 3 targets filled?
  ↓
storage.js: savePlan() called
  ↓
DataStorage creates object:
  {
    date: "2026-01-06",
    targets: ["Write documentation", ...],
    focusDuration: 45
  }
  ↓
Save to LocalStorage:
  lockIn_todayPlan = JSON.stringify(object)
  ↓
Return success
  ↓
app.js: Update UI
  Show "Plan saved!"
  Switch to Dashboard view
  ↓
User sees confirmation
```

### Example 2: User Checks Statistics

```
User clicks "Stats" button
  ↓
app.js: loadStatsView() triggered
  ↓
storage.js: calculateStats() called
  ↓
DataStorage reads all data from LocalStorage:
  lockIn_planHistory
  lockIn_timerSessions
  lockIn_reflections
  ↓
Calculate metrics:
  Days completed: count unique dates
  Average score: mean of all reflections
  Current streak: consecutive days
  Total hours: sum of durations
  ↓
Return stats object:
  {
    daysCompleted: 15,
    avgScore: 7.8,
    streak: 3,
    totalHours: 42
  }
  ↓
app.js: Update UI
  Display numbers in Stats view
  ↓
User sees progress dashboard
```

### Example 3: Timer Countdown

```
User clicks "Start Timer" (25 min)
  ↓
app.js: startTimer() in timer.js
  ↓
timer.js: startTimer()
  - Set timeRemaining = 1500 (25 * 60)
  - Set isRunning = true
  - Start interval: updateTimer() every 1000ms
  ↓
updateTimer() executes every 1 second:
  - Decrease timeRemaining by 1
  - Update display: "24:59", "24:58", etc.
  - UI updates in real-time
  ↓
After 25 minutes (1500 seconds):
  - timeRemaining = 0
  - Clear interval
  - playNotification() (beep sound)
  - timer.js: stopTimer()
  ↓
stopTimer():
  - Show "Session complete!" message
  - storage.saveTimerSession() saves session
  - app.js: Update dashboard
  ↓
User confirms session saved
```

---

## Design Patterns Used

### 1. Module Pattern
Each file is self-contained:
```javascript
// timer.js
let timeRemaining = 0;  // Private
let isRunning = false;  // Private

function startTimer() { ... }  // Public
function stopTimer() { ... }   // Public
```

### 2. Revealing Module Pattern
DataStorage class exports specific methods:
```javascript
class DataStorage {
  #privateData = {};
  
  public_method() { ... }
  #private_method() { ... }
}
```

### 3. Observer Pattern
Events trigger UI updates:
```javascript
button.addEventListener('click', () => {
  storage.save(data);
  updateUI();
});
```

### 4. Singleton Pattern
One global storage instance:
```javascript
const storage = new DataStorage();
// Used everywhere, never creates new instances
```

---

## Scalability Considerations

### Current Limits
- **Storage:** ~10MB per browser (LocalStorage limit)
- **Data size:** Can store ~5 years of daily data
- **Performance:** Fast for <10,000 records

### Scaling Strategy

**Stage 1 (Current - Local Only)**
- LocalStorage only
- Good for personal use

**Stage 2 (Future - Cloud Sync)**
- Add server backend (Node.js/Firebase)
- Sync LocalStorage to cloud
- Keep offline capability

**Stage 3 (Future - Advanced)**
- Multi-device sync
- Shared goals/teams
- API for integrations
- Mobile app

---

## Technology Choices & Justification

| Choice | Why | Alternative | Why Not |
|--------|-----|-------------|---------|
| Vanilla JS | Minimal dependencies, easy to learn | React/Vue | Overkill for small app |
| LocalStorage | Fast, simple, private | Database | Requires server |
| CSS Flexbox | Responsive, modern | Bootstrap | Heavy framework |
| HTML5 | Semantic, accessible | Jade/HAML | Unnecessary abstraction |
| No build tool | Zero setup | Webpack/Vite | Too complex for this |

---

## Browser Compatibility

```
Feature              Chrome  Firefox  Safari  Edge
JavaScript ES6+      ✓       ✓       ✓       ✓
LocalStorage API      ✓       ✓       ✓       ✓
CSS Grid              ✓       ✓       ✓       ✓
Web Audio API         ✓       ✓       ✓       ✓
Fetch API             ✓       ✓       ✓       ✓
Promise               ✓       ✓       ✓       ✓
```

---

## Performance Considerations

### Optimizations
1. **Minimal JavaScript** - Only ~1500 lines total
2. **CSS Variables** - Single-pass style calculations
3. **Event Delegation** - Reduce event listeners
4. **LocalStorage** - No network calls
5. **Lazy Loading** - Load data on demand

### Bottlenecks (None Currently)
- Storage reads: <1ms per read
- UI renders: <50ms for updates
- Timer: Accurate to 100ms

---

## Security

### No Security Risks
1. **No authentication** - Local use only
2. **No network** - Data never leaves browser
3. **No SQL** - No database injection
4. **No user data** - No PII collected
5. **HTTPS not required** - But recommended for deployment

### Best Practices
- Input validation (before saving)
- No eval() usage
- No DOM innerHTML for user input
- Regular backups (export feature)

---

## Future Architecture

### Potential Version 2.0

```
┌─────────────────────────────────────────┐
│     Lock-In Web App (Current)           │
│     + Cloud Sync Module (New)           │
└────────────┬────────────────────────────┘
             │
    ┌────────┴──────────┐
    │                   │
    ▼                   ▼
LocalStorage      Cloud Backend
(Offline)         (Firebase/Node)
    │                   │
    └───────┬───────────┘
            │
      ┌─────▼──────┐
      │ Mobile App │
      │ (React Native)
      └────────────┘
```

---

## Contributing to Architecture

When adding features:

1. **Keep modules focused** - One responsibility per file
2. **Use DataStorage** - Don't access LocalStorage directly
3. **Update documentation** - Keep this file current
4. **Test on multiple devices** - Mobile, tablet, desktop
5. **Check browser compatibility** - Ensure broad support

---

## Questions?

- Need clarification? [GitHub Discussions](../../discussions)
- Want to contribute? [CONTRIBUTING.md](../CONTRIBUTING.md)
- Report bugs? [GitHub Issues](../../issues)

---

**Last Updated:** January 6, 2026
