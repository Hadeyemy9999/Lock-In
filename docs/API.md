# API Reference

Complete function and method documentation for Lock-In developers.

---

## Quick Navigation

- [app.js Functions](#appjs-functions)
- [storage.js Methods](#storagejs-methods)
- [timer.js Functions](#timerjs-functions)
- [Data Structures](#data-structures)
- [Events](#events)

---

## app.js Functions

All application logic and feature orchestration.

### Navigation

#### `switchView(viewName)`
Navigate between different views.

```javascript
// Parameters
viewName: string  // 'dashboard' | 'plan' | 'execute' | 'prove' | 'reflect' | 'stats'

// Example
switchView('plan');        // Shows planning view
switchView('execute');     // Shows timer view
switchView('dashboard');   // Shows dashboard

// Internally
- Hides all views
- Shows selected view
- Loads view-specific data if needed
```

---

### Planning Module

#### `savePlan()`
Save daily planning targets and focus duration.

```javascript
// Input (from HTML form)
- document.getElementById('target1').value
- document.getElementById('target2').value
- document.getElementById('target3').value
- document.getElementById('focusDuration').value

// Process
1. Validate all targets are filled
2. Get today's date
3. Call storage.savePlan()
4. Show success message
5. Update UI

// Example
savePlan();  // Reads form, saves to storage

// Returns
Nothing (updates storage and UI)
```

#### `loadPlanView()`
Load and display today's plan.

```javascript
// Process
1. Get today's plan from storage
2. Populate form fields
3. Show targets in dashboard

// Example
loadPlanView();  // Called when viewing plan/dashboard

// Returns
Nothing (updates UI)
```

---

### Execution Module (Timer)

#### `startTimer()`
Begin a focus timer session.

```javascript
// Input (from HTML form)
- document.getElementById('focusDuration').value  // 25, 45, or 90

// Process
1. Get duration from dropdown
2. Call timer.startTimer()
3. Disable start button
4. Show pause button
5. Update display every second

// Example
startTimer();  // Begins countdown

// Returns
Nothing (starts timer)
```

#### `pauseTimer()`
Pause the running timer.

```javascript
// Process
1. Call timer.pauseTimer()
2. Hide pause button
3. Show resume button

// Example
pauseTimer();  // Freezes time

// Returns
Nothing (pauses timer)
```

#### `resumeTimer()`
Resume a paused timer.

```javascript
// Process
1. Call timer.resumeTimer()
2. Hide resume button
3. Show pause button
4. Continue countdown

// Example
resumeTimer();  // Continues from where paused

// Returns
Nothing (resumes timer)
```

#### `stopTimer()`
End the current timer session.

```javascript
// Process
1. Call timer.stopTimer()
2. Show confirmation message
3. Save session to storage
4. Update stats display
5. Enable start button

// Example
stopTimer();  // Ends current session

// Returns
Nothing (ends timer)
```

---

### Proof Module

#### `submitProof()`
Submit completed work to the proof system.

```javascript
// Input (from HTML form)
- document.getElementById('proofText').value  // Description
- Optional: file upload

// Process
1. Validate text is not empty
2. Create proof object with timestamp
3. Call storage.submitProof()
4. Clear form
5. Load community feed
6. Show success

// Example
submitProof();  // Saves work to proof history

// Returns
Nothing (updates storage and UI)
```

#### `loadCommunityFeed()`
Display all submitted proofs.

```javascript
// Process
1. Get proof history from storage
2. Sort by newest first
3. Display each proof with:
   - Author (anonymous for privacy)
   - Description
   - Timestamp
   - Reaction buttons
4. Add "react" functionality

// Example
loadCommunityFeed();  // Shows all proofs

// Returns
Nothing (updates UI with proofs)
```

#### `reactToProof(proofId, reaction)`
Add a reaction (emoji) to someone's work.

```javascript
// Parameters
proofId: string        // Unique proof identifier
reaction: string       // 'like' | 'great' | 'awesome' | 'inspiring'

// Process
1. Get proof from storage
2. Increment reaction count
3. Save updated proof
4. Update display

// Example
reactToProof('proof_123', 'great');  // Give a reaction

// Returns
Nothing (updates storage and UI)
```

---

### Reflection Module

#### `saveReflection()`
Save end-of-day reflection and journaling.

```javascript
// Input (from HTML form)
- document.getElementById('disciplineScore').value  // 1-10
- document.getElementById('wins').value             // Text
- document.getElementById('improvements').value     // Text
- document.getElementById('identity').value         // Text

// Process
1. Validate discipline score is 1-10
2. Create reflection object
3. Call storage.saveReflection()
4. Show success message
5. Update statistics

// Example
saveReflection();  // Saves daily reflection

// Returns
Nothing (updates storage and UI)
```

#### `loadReflectionView()`
Load today's reflection if it exists.

```javascript
// Process
1. Get today's reflection from storage
2. Pre-fill form with existing data (if any)
3. Show reflection view

// Example
loadReflectionView();  // Shows reflection form

// Returns
Nothing (updates UI)
```

---

### Statistics Module

#### `loadStatsView()`
Load and display user statistics.

```javascript
// Process
1. Call storage.calculateStats()
2. Receive stats object
3. Populate statistics display:
   - Days completed
   - Average discipline score
   - Current streak
   - Total focus hours
4. Show data visualization

// Example
loadStatsView();  // Shows stats dashboard

// Returns
Nothing (updates UI)
```

#### `calculateTotalHours()`
Calculate total focus time.

```javascript
// Process
1. Get all timer sessions
2. Sum durations in minutes
3. Convert to hours

// Example
let hours = calculateTotalHours();  // Returns number

// Returns
Number (hours as decimal, e.g., 42.5)
```

---

### Data Management

#### `exportData()`
Download all user data as JSON file.

```javascript
// Process
1. Get all data from storage
2. Create JSON string
3. Create Blob
4. Generate download link
5. Trigger browser download
6. File: lock-in-export-[date].json

// Example
exportData();  // Downloads data file

// Returns
Nothing (triggers download)
```

#### `clearAllData()`
Permanently delete all data (irreversible).

```javascript
// Process
1. Show confirmation dialog
2. If confirmed:
   - Call storage.clearAllData()
   - Delete all LocalStorage items
   - Reset UI to initial state
3. If cancelled:
   - Do nothing

// Example
clearAllData();  // Deletes everything (after confirmation)

// Returns
Nothing (clears storage and UI)
```

---

## storage.js Methods

All data persistence and management.

### Class: DataStorage

```javascript
// Create instance
const storage = new DataStorage();

// Use anywhere in app
storage.savePlan(targets);
storage.calculateStats();
```

---

### Planning Methods

#### `savePlan(targets)`
Save daily planning targets.

```javascript
// Parameters
targets: array  // [target1, target2, target3]

// Example
storage.savePlan([
  'Write documentation',
  'Review pull requests',
  'Deploy features'
]);

// Stores
{
  date: "2026-01-06",
  targets: [...],
  focusDuration: 25
}

// Returns
Nothing (saves to LocalStorage)
```

#### `getPlanHistory()`
Retrieve all saved plans.

```javascript
// Example
const allPlans = storage.getPlanHistory();

// Returns
[
  {
    date: "2026-01-06",
    targets: ["Target 1", "Target 2", "Target 3"],
    focusDuration: 25
  },
  {
    date: "2026-01-05",
    targets: ["Target 1", "Target 2", "Target 3"],
    focusDuration: 45
  }
  // ... more plans
]
```

#### `getTodayPlan()`
Get today's plan specifically.

```javascript
// Example
const todayPlan = storage.getTodayPlan();

// Returns
{
  date: "2026-01-06",
  targets: ["Target 1", "Target 2", "Target 3"],
  focusDuration: 25
} 
// Or null if no plan for today
```

---

### Timer Methods

#### `saveTimerSession(duration, sessionData)`
Save a completed timer session.

```javascript
// Parameters
duration: number        // Minutes (25, 45, 90, etc.)
sessionData: object     // { completed: true/false, notes: "..." }

// Example
storage.saveTimerSession(25, {
  completed: true,
  notes: "Good focus session"
});

// Stores
{
  date: "2026-01-06",
  duration: 25,
  completed: true,
  notes: "Good focus session"
}

// Returns
Nothing (saves to LocalStorage)
```

#### `getTimerHistory()`
Retrieve all timer sessions.

```javascript
// Example
const sessions = storage.getTimerHistory();

// Returns
[
  { date: "2026-01-06", duration: 25, completed: true },
  { date: "2026-01-06", duration: 45, completed: true },
  { date: "2026-01-05", duration: 25, completed: false }
  // ... more sessions
]
```

---

### Proof Methods

#### `submitProof(proofText)`
Submit work proof to community feed.

```javascript
// Parameters
proofText: string  // Description of completed work

// Example
storage.submitProof(
  "Completed user authentication system with JWT"
);

// Stores
{
  id: "proof_1704542400000",
  date: "2026-01-06",
  text: "Completed user authentication...",
  reactions: { like: 0, great: 0, awesome: 0, inspiring: 0 }
}

// Returns
Nothing (saves to LocalStorage)
```

#### `getProofHistory()`
Retrieve all submitted proofs.

```javascript
// Example
const allProofs = storage.getProofHistory();

// Returns
[
  {
    id: "proof_1",
    date: "2026-01-06",
    text: "Completed dashboard redesign",
    reactions: { like: 5, great: 2, awesome: 0 }
  },
  {
    id: "proof_2",
    date: "2026-01-05",
    text: "Fixed bug in authentication",
    reactions: { like: 3, great: 1, awesome: 2 }
  }
  // ... more proofs
]
```

#### `reactToProof(proofId, reaction)`
Add reaction to someone's work.

```javascript
// Parameters
proofId: string       // ID of proof to react to
reaction: string      // 'like' | 'great' | 'awesome' | 'inspiring'

// Example
storage.reactToProof('proof_1', 'great');

// Effect
proof.reactions.great += 1;

// Returns
Nothing (updates storage)
```

---

### Reflection Methods

#### `saveReflection(reflectionData)`
Save daily reflection and journaling.

```javascript
// Parameters
reflectionData: object  // See structure below

// Example
storage.saveReflection({
  discipline: 8,
  wins: "Completed all 3 targets",
  improvements: "Need more breaks",
  identity: "I am disciplined and focused"
});

// Stores
{
  date: "2026-01-06",
  discipline: 8,
  wins: "Completed all 3 targets",
  improvements: "Need more breaks",
  identity: "I am disciplined and focused"
}

// Returns
Nothing (saves to LocalStorage)
```

#### `getTodayReflection()`
Get today's reflection.

```javascript
// Example
const todayReflection = storage.getTodayReflection();

// Returns
{
  date: "2026-01-06",
  discipline: 8,
  wins: "Completed all 3 targets",
  improvements: "Need more breaks",
  identity: "I am disciplined and focused"
}
// Or null if no reflection for today
```

#### `getReflectionHistory()`
Get all past reflections.

```javascript
// Example
const allReflections = storage.getReflectionHistory();

// Returns
[
  {
    date: "2026-01-06",
    discipline: 8,
    wins: "...",
    improvements: "..."
  },
  {
    date: "2026-01-05",
    discipline: 7,
    wins: "...",
    improvements: "..."
  }
  // ... more reflections
]
```

---

### Statistics Methods

#### `calculateStats()`
Calculate all user statistics.

```javascript
// Example
const stats = storage.calculateStats();

// Returns
{
  daysCompleted: 42,
  avgDiscipline: 7.5,
  currentStreak: 5,
  bestStreak: 12,
  totalFocusHours: 52.5,
  totalSessions: 150,
  completionRate: 0.95
}
```

#### `calculateStreak()`
Get current consecutive days.

```javascript
// Example
const streak = storage.calculateStreak();

// Returns
Number (e.g., 5 for 5 consecutive days)
```

---

### Data Management Methods

#### `exportData()`
Prepare all data for export.

```javascript
// Example
const dataExport = storage.exportData();

// Returns
{
  exportDate: "2026-01-06",
  version: "1.0",
  planHistory: [...],
  timerSessions: [...],
  proofHistory: [...],
  reflections: [...]
}

// Note: app.js handles creating file/download
```

#### `clearAllData()`
Delete all stored data permanently.

```javascript
// Example
storage.clearAllData();

// Effect
Deletes all lockIn_* keys from LocalStorage

// Returns
Nothing (clears everything)
```

---

## timer.js Functions

All timer-related functionality.

### Timer Control

#### `startTimer()`
Begin a focus timer countdown.

```javascript
// Reads from HTML
- document.getElementById('focusDuration').value

// Process
1. Convert duration to seconds
2. Set timeRemaining = duration * 60
3. Set isRunning = true
4. Start interval: updateTimer() every 1000ms
5. Update UI

// Example
startTimer();  // 25 minutes = 1500 seconds

// Side Effects
- Updates timer display every second
- Plays sound when done
- Shows "Session complete!"
```

#### `pauseTimer()`
Pause the running timer.

```javascript
// Process
1. Set isRunning = false
2. Set isPaused = true
3. Clear interval
4. Keep timeRemaining

// Example
pauseTimer();  // Freezes countdown

// Returns
Nothing (pauses timer)
```

#### `resumeTimer()`
Resume a paused timer.

```javascript
// Process
1. Set isRunning = true
2. Set isPaused = false
3. Restart interval with remaining time

// Example
resumeTimer();  // Continues from pause point

// Returns
Nothing (resumes timer)
```

#### `stopTimer()`
End the current timer session.

```javascript
// Process
1. Set isRunning = false
2. Clear interval
3. Reset display to "00:00"
4. Call storage.saveTimerSession()
5. Show "Session saved!" message

// Example
stopTimer();  // Ends session

// Returns
Nothing (ends timer)
```

### Timer Display

#### `updateTimer()`
Update the timer display (called every second).

```javascript
// Process (Called automatically)
1. Decrease timeRemaining by 1
2. Format as MM:SS
3. Update display element
4. Check if time is up
5. If done:
   - playNotification()
   - stopTimer()

// Example
// Called automatically: setInterval(updateTimer, 1000)

// Returns
Nothing (updates display)
```

### Audio Feedback

#### `playNotification()`
Play sound when timer completes.

```javascript
// Process
1. Create Web Audio API context
2. Generate beep sound (frequency: 800Hz)
3. Play 0.2 seconds
4. Fade out

// Example
playNotification();  // Beeps when done

// Returns
Nothing (plays sound)

// Browser Support
All modern browsers with Web Audio API
```

---

## Data Structures

### Plan Object
```javascript
{
  date: "2026-01-06",           // ISO date string
  targets: [                     // Array of 3 strings
    "Target 1",
    "Target 2",
    "Target 3"
  ],
  focusDuration: 25              // Minutes (25, 45, or 90)
}
```

### Timer Session Object
```javascript
{
  date: "2026-01-06",
  duration: 25,                  // Minutes
  completed: true,               // Boolean
  startTime: 1704542400000,      // Timestamp
  endTime: 1704542400000,        // Timestamp
  notes: "Good focus"            // Optional
}
```

### Proof Object
```javascript
{
  id: "proof_1704542400000",     // Unique ID (timestamp-based)
  date: "2026-01-06",
  text: "Completed...",          // User's work description
  reactions: {                   // Reaction counts
    like: 5,
    great: 2,
    awesome: 1,
    inspiring: 0
  }
}
```

### Reflection Object
```javascript
{
  date: "2026-01-06",
  discipline: 8,                 // 1-10 score
  wins: "All targets completed", // User's wins
  improvements: "Take breaks",   // Areas to improve
  identity: "I am focused"       // Identity affirmation
}
```

### Stats Object
```javascript
{
  daysCompleted: 42,
  avgDiscipline: 7.5,            // Average score 1-10
  currentStreak: 5,              // Days in a row
  bestStreak: 12,
  totalFocusHours: 52.5,
  totalSessions: 150,
  completionRate: 0.95           // 0-1 (0-100%)
}
```

---

## Events

All HTML elements have event listeners in app.js.

### Button Events
```javascript
// Navigation buttons
document.getElementById('dashboardBtn').addEventListener('click', () => switchView('dashboard'));
document.getElementById('planBtn').addEventListener('click', () => switchView('plan'));
document.getElementById('executeBtn').addEventListener('click', () => switchView('execute'));
// ... etc

// Feature buttons
document.getElementById('savePlanBtn').addEventListener('click', savePlan);
document.getElementById('startBtn').addEventListener('click', startTimer);
document.getElementById('pauseBtn').addEventListener('click', pauseTimer);
document.getElementById('stopBtn').addEventListener('click', stopTimer);
// ... etc
```

### Form Events
```javascript
// When form is submitted (e.g., proof submission)
document.getElementById('proofForm').addEventListener('submit', (e) => {
  e.preventDefault();
  submitProof();
});
```

### Timer Events
```javascript
// Timer updates automatically every second when running
// updateTimer() is called by setInterval(updateTimer, 1000);

// Notification plays automatically when timer reaches 0
// playNotification() is called from updateTimer()
```

---

## Error Handling

### Validation
```javascript
// Plan validation (app.js)
if (!targets.every(t => t.trim())) {
  showError('All targets required');
  return;
}

// Storage validation (storage.js)
if (!reflectionData.discipline || 
    reflectionData.discipline < 1 || 
    reflectionData.discipline > 10) {
  throw new Error('Invalid discipline score');
}
```

### Try-Catch
```javascript
// Used in storage methods
try {
  const data = JSON.parse(localStorage.getItem(key));
  return data;
} catch (error) {
  console.error('Storage error:', error);
  return null;
}
```

---

## Usage Examples

### Complete Planning Example
```javascript
// User fills form and clicks save
savePlan();

// Inside savePlan():
const targets = [
  document.getElementById('target1').value,
  document.getElementById('target2').value,
  document.getElementById('target3').value
];

// Validate
if (!targets.every(t => t.trim())) {
  showError('All targets required');
  return;
}

// Save
storage.savePlan(targets);

// Update UI
switchView('dashboard');
showSuccess('Plan saved!');
```

### Complete Timer Example
```javascript
// User clicks "Start Timer"
startTimer();

// Timer runs
// updateTimer() updates display every second
// "25:00" → "24:59" → "24:58" ... → "00:01" → "00:00"

// When done:
playNotification();  // Beep!
stopTimer();
storage.saveTimerSession(25, { completed: true });
showSuccess('Session complete!');
```

---

## Constants

### Storage Keys
```javascript
const STORAGE_KEYS = {
  TODAY_PLAN: 'lockIn_todayPlan',
  PLAN_HISTORY: 'lockIn_planHistory',
  TIMER_SESSIONS: 'lockIn_timerSessions',
  PROOF_HISTORY: 'lockIn_proofHistory',
  TODAY_REFLECTION: 'lockIn_todayReflection',
  ALL_REFLECTIONS: 'lockIn_reflections'
};
```

### Timer Durations
```javascript
const TIMER_OPTIONS = [25, 45, 90];  // Minutes
```

### Reactions
```javascript
const REACTIONS = ['like', 'great', 'awesome', 'inspiring'];
```

---

## Questions?

- **Need clarification?** [GitHub Discussions](../../discussions)
- **Found a bug?** [GitHub Issues](../../issues)
- **Want to contribute?** [CONTRIBUTING.md](../CONTRIBUTING.md)

---

**Last Updated:** January 6, 2026
