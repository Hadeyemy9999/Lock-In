/* ===================================
   TIMER MODULE
   Handles focus timer functionality
   =================================== */

let timerInterval = null;
let timeRemaining = 0;
let isRunning = false;
let startTime = 0;

function startTimer() {
    if (isRunning) return;

    const duration = parseInt(document.getElementById('focusDuration').value) * 60; // Convert to seconds
    timeRemaining = duration;
    startTime = Date.now();
    isRunning = true;

    // Update UI
    document.getElementById('startBtn').style.display = 'none';
    document.getElementById('pauseBtn').style.display = 'inline-block';
    document.getElementById('stopBtn').style.display = 'inline-block';

    // Start timer
    timerInterval = setInterval(updateTimer, 1000);
}

function pauseTimer() {
    if (!isRunning) return;

    isRunning = false;
    clearInterval(timerInterval);

    // Update UI
    document.getElementById('pauseBtn').innerText = 'Resume';
    document.getElementById('pauseBtn').onclick = resumeTimer;
}

function resumeTimer() {
    isRunning = true;
    startTime = Date.now();

    document.getElementById('pauseBtn').innerText = 'Pause';
    document.getElementById('pauseBtn').onclick = pauseTimer;

    timerInterval = setInterval(updateTimer, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    const elapsedSeconds = Math.floor((Date.now() - startTime) / 1000);

    // Save session
    const notes = document.getElementById('focusNotes').value;
    storage.saveTimerSession(elapsedSeconds, notes);

    // Reset UI
    document.getElementById('timerText').innerText = '00:00';
    document.getElementById('startBtn').style.display = 'inline-block';
    document.getElementById('pauseBtn').style.display = 'none';
    document.getElementById('stopBtn').style.display = 'none';
    document.getElementById('pauseBtn').innerText = 'Pause';
    document.getElementById('pauseBtn').onclick = pauseTimer;

    alert('✅ Focus session saved!');
    timeRemaining = 0;
}

function updateTimer() {
    timeRemaining--;

    if (timeRemaining <= 0) {
        clearInterval(timerInterval);
        isRunning = false;

        // Timer finished - show notification
        playNotification();
        alert('⏱️ Time\'s up! Great focus session!');

        stopTimer();
        return;
    }

    // Display time
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timerText').innerText = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function playNotification() {
    // Simple beep using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 1000;
    oscillator.type = 'sine';

    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}
