/* ===================================
   STORAGE MODULE
   Handles all data saving & loading
   =================================== */

// All data is stored in browser's localStorage
// Keys used: userPlan, userProof, userReflections, userStats

class DataStorage {
    constructor() {
        this.planKey = 'lock_in_plan';
        this.proofKey = 'lock_in_proofs';
        this.reflectionKey = 'lock_in_reflections';
        this.statsKey = 'lock_in_stats';
        this.timerKey = 'lock_in_timer';
    }

    // ===== PLAN OPERATIONS =====
    savePlan(targets, duration) {
        const plan = {
            date: new Date().toISOString().split('T')[0],
            targets: targets,
            duration: duration,
            timestamp: Date.now()
        };

        let plans = this.getPlanHistory();
        plans.push(plan);
        localStorage.setItem(this.planKey, JSON.stringify(plans));
        return plan;
    }

    getTodayPlan() {
        let plans = this.getPlanHistory();
        const today = new Date().toISOString().split('T')[0];
        return plans.find(p => p.date === today) || null;
    }

    getPlanHistory() {
        const data = localStorage.getItem(this.planKey);
        return data ? JSON.parse(data) : [];
    }

    // ===== PROOF OPERATIONS =====
    submitProof(target, status, notes, link) {
        const proof = {
            date: new Date().toISOString().split('T')[0],
            target: target,
            status: status,
            notes: notes,
            link: link,
            reactions: [],
            timestamp: Date.now()
        };

        let proofs = this.getProofHistory();
        proofs.push(proof);
        localStorage.setItem(this.proofKey, JSON.stringify(proofs));
        return proof;
    }

    getProofHistory() {
        const data = localStorage.getItem(this.proofKey);
        return data ? JSON.parse(data) : [];
    }

    getTodayProofs() {
        let proofs = this.getProofHistory();
        const today = new Date().toISOString().split('T')[0];
        return proofs.filter(p => p.date === today);
    }

    reactToProof(proofIndex, reaction) {
        let proofs = this.getProofHistory();
        if (proofs[proofIndex]) {
            proofs[proofIndex].reactions.push(reaction);
            localStorage.setItem(this.proofKey, JSON.stringify(proofs));
        }
    }

    // ===== REFLECTION OPERATIONS =====
    saveReflection(disciplineScore, wins, improvements, identity) {
        const reflection = {
            date: new Date().toISOString().split('T')[0],
            disciplineScore: disciplineScore,
            wins: wins,
            improvements: improvements,
            identity: identity,
            timestamp: Date.now()
        };

        let reflections = this.getReflectionHistory();
        reflections.push(reflection);
        localStorage.setItem(this.reflectionKey, JSON.stringify(reflections));
        return reflection;
    }

    getTodayReflection() {
        let reflections = this.getReflectionHistory();
        const today = new Date().toISOString().split('T')[0];
        return reflections.find(r => r.date === today) || null;
    }

    getReflectionHistory() {
        const data = localStorage.getItem(this.reflectionKey);
        return data ? JSON.parse(data) : [];
    }

    // ===== STATISTICS OPERATIONS =====
    calculateStats() {
        let reflections = this.getReflectionHistory();
        let proofs = this.getProofHistory();

        const stats = {
            totalDays: reflections.length,
            averageScore: reflections.length > 0 
                ? (reflections.reduce((sum, r) => sum + r.disciplineScore, 0) / reflections.length).toFixed(1)
                : 0,
            bestScore: reflections.length > 0
                ? Math.max(...reflections.map(r => r.disciplineScore))
                : 0,
            completedProofs: proofs.filter(p => p.status === 'completed').length,
            currentStreak: this.calculateStreak(reflections)
        };

        return stats;
    }

    calculateStreak(reflections) {
        if (reflections.length === 0) return 0;

        let streak = 1;
        reflections.reverse();

        const today = new Date().toISOString().split('T')[0];
        const todayReflection = reflections.find(r => r.date === today);

        if (!todayReflection) {
            return 0; // Streak broken if no reflection today
        }

        for (let i = 1; i < reflections.length; i++) {
            const current = new Date(reflections[i].date);
            const previous = new Date(reflections[i - 1].date);
            const diff = (previous - current) / (1000 * 60 * 60 * 24);

            if (diff === 1) {
                streak++;
            } else {
                break;
            }
        }

        return streak;
    }

    // ===== EXPORT & IMPORT =====
    exportData() {
        const allData = {
            plans: this.getPlanHistory(),
            proofs: this.getProofHistory(),
            reflections: this.getReflectionHistory(),
            exportDate: new Date().toISOString()
        };

        const dataStr = JSON.stringify(allData, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `lock-in-data-${Date.now()}.json`;
        link.click();
    }

    clearAllData() {
        if (confirm('Are you sure? This will delete ALL your data permanently.')) {
            localStorage.removeItem(this.planKey);
            localStorage.removeItem(this.proofKey);
            localStorage.removeItem(this.reflectionKey);
            localStorage.removeItem(this.timerKey);
            alert('All data cleared.');
            location.reload();
        }
    }

    // ===== TIMER DATA =====
    saveTimerSession(duration, notes) {
        const session = {
            date: new Date().toISOString(),
            duration: duration,
            notes: notes
        };

        let sessions = this.getTimerSessions();
        sessions.push(session);
        localStorage.setItem(this.timerKey, JSON.stringify(sessions));
    }

    getTimerSessions() {
        const data = localStorage.getItem(this.timerKey);
        return data ? JSON.parse(data) : [];
    }

    getTotalFocusTime() {
        let sessions = this.getTimerSessions();
        return sessions.reduce((total, session) => total + session.duration, 0);
    }
}

// Create global instance
const storage = new DataStorage();
