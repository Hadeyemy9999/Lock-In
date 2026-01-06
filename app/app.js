/* ===================================
   MAIN APP LOGIC
   Core functionality & UI management
   =================================== */

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Lock-In App Started');
    
    // Setup event listeners
    setupMenuToggle();
    setupNavigation();
    loadTodayStatus();
    loadCurrentStats();
    
    // Load today's data
    const today = new Date().toISOString().split('T')[0];
    console.log(`📅 Today: ${today}`);
});

// ===== MENU TOGGLE =====
function setupMenuToggle() {
    const menuBtn = document.getElementById('menuBtn');
    const navMenu = document.getElementById('navMenu');

    menuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });

    // Close menu when link clicked
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
}

// ===== NAVIGATION =====
function setupNavigation() {
    document.querySelectorAll('.nav-menu a, .btn[onclick*="switchView"]').forEach(element => {
        if (element.hasAttribute('data-view')) {
            element.addEventListener('click', function(e) {
                e.preventDefault();
                const view = this.getAttribute('data-view');
                switchView(view);
            });
        }
    });
}

function switchView(viewName) {
    // Hide all views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });

    // Show selected view
    const selectedView = document.getElementById(viewName);
    if (selectedView) {
        selectedView.classList.add('active');
        
        // Run view-specific setup
        if (viewName === 'plan') {
            loadPlanView();
        } else if (viewName === 'prove') {
            loadProveView();
        } else if (viewName === 'stats') {
            loadStatsView();
        }
    }
}

// ===== PLAN FUNCTIONS =====
function loadPlanView() {
    const plan = storage.getTodayPlan();
    
    if (plan) {
        // Show previous plan
        const html = `
            <h3>Your Today's Targets</h3>
            <ul>
                <li>${plan.targets[0] || 'No target 1'}</li>
                <li>${plan.targets[1] || 'No target 2'}</li>
                <li>${plan.targets[2] || 'No target 3'}</li>
            </ul>
            <p class="small-text">Focus Duration: ${plan.duration} minutes</p>
            <button class="btn btn-secondary" onclick="resetPlan()">Reset Plan</button>
        `;
        document.getElementById('planDisplay').innerHTML = html;
    } else {
        document.getElementById('planDisplay').innerHTML = '<p class="text-warning">No plan created yet</p>';
    }
}

function savePlan() {
    const target1 = document.getElementById('target1').value.trim();
    const target2 = document.getElementById('target2').value.trim();
    const target3 = document.getElementById('target3').value.trim();
    const duration = document.getElementById('focusDuration').value;

    if (!target1) {
        alert('⚠️ Please enter at least Target 1');
        return;
    }

    storage.savePlan([target1, target2, target3], duration);
    
    alert('✅ Plan saved! Now go execute!');
    loadPlanView();
    updateStatus('plan', '✅');
}

function resetPlan() {
    if (confirm('Reset today\'s plan?')) {
        document.getElementById('target1').value = '';
        document.getElementById('target2').value = '';
        document.getElementById('target3').value = '';
    }
}

// ===== EXECUTE FUNCTIONS =====
function saveNotes() {
    const notes = document.getElementById('focusNotes').value;
    if (notes) {
        // Save in localStorage
        const today = new Date().toISOString().split('T')[0];
        localStorage.setItem(`focus_notes_${today}`, notes);
        alert('✅ Notes saved!');
        updateStatus('execute', '✅');
    }
}

// ===== PROVE FUNCTIONS =====
function loadProveView() {
    const proofs = storage.getTodayProofs();
    
    // Show submitted proofs for today
    if (proofs.length > 0) {
        let html = '<h3>Your Proofs Today</h3>';
        proofs.forEach((proof, idx) => {
            html += `
                <div class="proof-item">
                    <p><strong>${proof.target}</strong></p>
                    <p>Status: ${proof.status}</p>
                    <p>${proof.notes}</p>
                    <small>${proof.link}</small>
                </div>
            `;
        });
        document.getElementById('proofFeed').innerHTML = html;
    }

    // Load community feed
    loadCommunityFeed();
}

function submitProof() {
    const status = document.getElementById('target1Status').value;
    const notes = document.getElementById('proofNotes').value.trim();
    const link = document.getElementById('proofLink').value.trim();

    if (!status || !notes) {
        alert('⚠️ Please fill in status and proof notes');
        return;
    }

    storage.submitProof('Target 1', status, notes, link);
    
    alert('✅ Proof submitted!');
    document.getElementById('proofNotes').value = '';
    document.getElementById('proofLink').value = '';
    document.getElementById('target1Status').value = '';
    
    updateStatus('prove', '✅');
    loadProveView();
}

function loadCommunityFeed() {
    const proofs = storage.getProofHistory();
    const recentProofs = proofs.slice(-5).reverse();

    let html = '<h3>Community Feed (Recent Proofs)</h3>';
    
    if (recentProofs.length === 0) {
        html += '<p class="small-text">No proofs yet. Be first!</p>';
    } else {
        recentProofs.forEach((proof, idx) => {
            html += `
                <div class="proof-item slide-in">
                    <p><strong>${proof.target}</strong></p>
                    <p>${proof.notes}</p>
                    <div class="proof-reactions">
                        <button class="btn btn-secondary" onclick="reactToProof(${idx}, '👍')">👍 ${proof.reactions ? proof.reactions.length : 0}</button>
                    </div>
                </div>
            `;
        });
    }

    document.getElementById('proofList').innerHTML = html;
}

function reactToProof(idx, reaction) {
    storage.reactToProof(idx, reaction);
    loadCommunityFeed();
}

// ===== REFLECT FUNCTIONS =====
function updateDisciplineDisplay() {
    const value = document.getElementById('disciplineSlider').value;
    document.getElementById('disciplineValue').innerText = value;
}

function saveReflection() {
    const score = parseInt(document.getElementById('disciplineSlider').value);
    const wins = document.getElementById('winNotes').value.trim();
    const improvements = document.getElementById('failureNotes').value.trim();
    const identity = document.getElementById('identityNotes').value.trim();

    if (!wins || !improvements) {
        alert('⚠️ Please fill in wins and improvements');
        return;
    }

    storage.saveReflection(score, wins, improvements, identity);
    
    alert('✅ Reflection saved! Great day!');
    updateStatus('reflect', '✅');
}

// ===== STATS FUNCTIONS =====
function loadStatsView() {
    const stats = storage.calculateStats();
    const reflections = storage.getReflectionHistory();

    // Update stat boxes
    document.getElementById('daysCompleted').innerText = stats.totalDays;
    document.getElementById('avgScore').innerText = stats.averageScore;
    document.getElementById('bestStreak').innerText = stats.currentStreak;
    
    // Calculate total hours from timer sessions
    const totalSeconds = storage.getTotalFocusTime();
    const hours = (totalSeconds / 3600).toFixed(1);
    document.getElementById('totalHours').innerText = hours;

    // Generate weekly summary
    generateWeeklySummary(reflections);
}

function generateWeeklySummary(reflections) {
    const summary = {};
    
    reflections.forEach(r => {
        const date = r.date;
        summary[date] = r.disciplineScore;
    });

    let html = '<ul>';
    Object.entries(summary).slice(-7).forEach(([date, score]) => {
        const stars = '⭐'.repeat(Math.round(score / 2));
        html += `<li>${date}: ${score}/10 ${stars}</li>`;
    });
    html += '</ul>';

    document.getElementById('weeklySummary').innerHTML = html;
}

// ===== STATUS UPDATES =====
function loadTodayStatus() {
    const planExists = storage.getTodayPlan() !== null;
    const proveExists = storage.getTodayProofs().length > 0;
    const reflectionExists = storage.getTodayReflection() !== null;

    updateStatus('plan', planExists ? '✅' : '⭕');
    updateStatus('execute', planExists ? '✅' : '⭕');
    updateStatus('prove', proveExists ? '✅' : '⭕');
    updateStatus('reflect', reflectionExists ? '✅' : '⭕');
}

function updateStatus(pillar, status) {
    document.getElementById(`${pillar}Status`).innerText = status;
}

// ===== CURRENT STATS =====
function loadCurrentStats() {
    const reflection = storage.getTodayReflection();
    
    if (reflection) {
        document.getElementById('disciplineScore').innerText = reflection.disciplineScore;
    } else {
        document.getElementById('disciplineScore').innerText = '0';
    }

    // Update streak
    const stats = storage.calculateStats();
    console.log(`📊 Current Stats:`, stats);
}

// ===== EXPORT/CLEAR FUNCTIONS =====
function exportData() {
    storage.exportData();
}

function clearAllData() {
    storage.clearAllData();
}

// ===== UTILITY FUNCTIONS =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 6px;
        z-index: 1000;
        animation: slideInLeft 0.3s ease-out;
    `;
    notification.innerText = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

// ===== TIME FORMATTING =====
function formatTime(seconds) {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
}

// ===== LOG STARTUP MESSAGE =====
console.log('%c🔒 LOCK-IN APP v1.0', 'font-size: 20px; font-weight: bold; color: #2563eb;');
console.log('%cThe Sovereignty System', 'font-size: 14px; color: #64748b;');
console.log('%cModular • Scalable • Simple', 'font-size: 12px; color: #10b981;');
