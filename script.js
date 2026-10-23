/**
 * QuizPulse - Interactive Online Quiz Application
 * Complete Engine: Categories, Navigation, Timer, Sound Synthesizer, Confetti, and Result Analytics
 */

// Global State
const State = {
    selectedCategory: "web-tech",
    questionCountSetting: "10",
    quizMode: "exam",          // 'exam' or 'practice'
    timerSetting: "30",        // '30', '60', or 'none'
    studentName: "",

    activeQuestions: [],
    currentIndex: 0,
    userAnswers: [],           // array of option indices or null
    flaggedQuestions: new Set(),
    
    // Timer
    timerSeconds: 30,
    maxTimerSeconds: 30,
    timerInterval: null,
    quizStartTime: null,
    quizEndTime: null,

    // Audio & Theme
    soundEnabled: true,
    theme: "dark",

    // Quiz History
    history: []
};

/* ==========================================================================
   1. Audio Synthesizer (Web Audio API - 100% self-contained)
   ========================================================================== */
const SoundEffects = {
    audioCtx: null,

    init() {
        if (!this.audioCtx) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (AudioContextClass) {
                this.audioCtx = new AudioContextClass();
            }
        }
        if (this.audioCtx && this.audioCtx.state === 'suspended') {
            this.audioCtx.resume();
        }
    },

    playTone(freq, type, duration, gainValue = 0.1) {
        if (!State.soundEnabled) return;
        try {
            this.init();
            if (!this.audioCtx) return;

            const osc = this.audioCtx.createOscillator();
            const gainNode = this.audioCtx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);

            gainNode.gain.setValueAtTime(gainValue, this.audioCtx.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);

            osc.connect(gainNode);
            gainNode.connect(this.audioCtx.destination);

            osc.start();
            osc.stop(this.audioCtx.currentTime + duration);
        } catch (e) {
            // Audio context policy safe ignore
        }
    },

    click() {
        this.playTone(600, 'sine', 0.08, 0.06);
    },

    correct() {
        if (!State.soundEnabled) return;
        try {
            this.init();
            if (!this.audioCtx) return;
            const now = this.audioCtx.currentTime;
            
            // Pleasant ascending chime
            [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
                const osc = this.audioCtx.createOscillator();
                const gain = this.audioCtx.createGain();
                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now + idx * 0.07);
                gain.gain.setValueAtTime(0.08, now + idx * 0.07);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.25);
                osc.connect(gain);
                gain.connect(this.audioCtx.destination);
                osc.start(now + idx * 0.07);
                osc.stop(now + idx * 0.07 + 0.25);
            });
        } catch(e) {}
    },

    wrong() {
        if (!State.soundEnabled) return;
        try {
            this.init();
            if (!this.audioCtx) return;
            const now = this.audioCtx.currentTime;
            
            // Soft buzzer
            [260, 220].forEach((freq, idx) => {
                const osc = this.audioCtx.createOscillator();
                const gain = this.audioCtx.createGain();
                osc.type = 'sawtooth';
                osc.frequency.setValueAtTime(freq, now + idx * 0.1);
                gain.gain.setValueAtTime(0.07, now + idx * 0.1);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.1 + 0.2);
                osc.connect(gain);
                gain.connect(this.audioCtx.destination);
                osc.start(now + idx * 0.1);
                osc.stop(now + idx * 0.1 + 0.2);
            });
        } catch(e) {}
    },

    tick() {
        this.playTone(880, 'sine', 0.03, 0.03);
    },

    flag() {
        this.playTone(740, 'triangle', 0.12, 0.08);
    },

    celebrate() {
        if (!State.soundEnabled) return;
        try {
            this.init();
            if (!this.audioCtx) return;
            const now = this.audioCtx.currentTime;
            const notes = [523.25, 659.25, 783.99, 1046.50, 1318.51];
            notes.forEach((freq, i) => {
                const osc = this.audioCtx.createOscillator();
                const gain = this.audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + i * 0.12);
                gain.gain.setValueAtTime(0.1, now + i * 0.12);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.12 + 0.4);
                osc.connect(gain);
                gain.connect(this.audioCtx.destination);
                osc.start(now + i * 0.12);
                osc.stop(now + i * 0.12 + 0.4);
            });
        } catch(e) {}
    }
};

/* ==========================================================================
   2. Confetti Particle System
   ========================================================================== */
const Confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    animationId: null,

    init() {
        this.canvas = document.getElementById('confettiCanvas');
        if (this.canvas) {
            this.ctx = this.canvas.getContext('2d');
            this.resize();
            window.addEventListener('resize', () => this.resize());
        }
    },

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },

    burst(particleCount = 120) {
        if (!this.canvas || !this.ctx) return;
        this.resize();
        this.particles = [];
        const colors = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b', '#ec4899', '#38bdf8'];

        for (let i = 0; i < particleCount; i++) {
            this.particles.push({
                x: this.canvas.width / 2 + (Math.random() - 0.5) * 200,
                y: this.canvas.height / 2 - 50,
                radius: Math.random() * 6 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                vx: (Math.random() - 0.5) * 16,
                vy: (Math.random() - 1) * 14 - 4,
                gravity: 0.35,
                drag: 0.96,
                rotation: Math.random() * 360,
                rotationSpeed: (Math.random() - 0.5) * 12,
                opacity: 1
            });
        }

        if (this.animationId) cancelAnimationFrame(this.animationId);
        this.animate();
    },

    animate() {
        if (!this.ctx || !this.canvas) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        let activeParticles = 0;
        this.particles.forEach(p => {
            p.vx *= p.drag;
            p.vy *= p.drag;
            p.vy += p.gravity;
            p.x += p.vx;
            p.y += p.vy;
            p.rotation += p.rotationSpeed;
            p.opacity -= 0.007;

            if (p.opacity > 0 && p.y < this.canvas.height + 20) {
                activeParticles++;
                this.ctx.save();
                this.ctx.globalAlpha = Math.max(0, p.opacity);
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate((p.rotation * Math.PI) / 180);
                this.ctx.fillStyle = p.color;
                this.ctx.fillRect(-p.radius, -p.radius, p.radius * 2, p.radius * 1.5);
                this.ctx.restore();
            }
        });

        if (activeParticles > 0) {
            this.animationId = requestAnimationFrame(() => this.animate());
        } else {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
};

/* ==========================================================================
   3. Initialization & Setup
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    loadPreferences();
    renderCategories();
    renderHistory();
    setupEventListeners();
    Confetti.init();
    updateDashboardStats();
});

function loadPreferences() {
    // Theme
    const savedTheme = localStorage.getItem("quizpulse_theme") || "dark";
    State.theme = savedTheme;
    document.body.setAttribute("data-theme", savedTheme);
    updateThemeIcon();

    // Sound
    const savedSound = localStorage.getItem("quizpulse_sound");
    if (savedSound !== null) {
        State.soundEnabled = savedSound === "true";
    }
    updateSoundIcon();

    // Student Name
    const savedName = localStorage.getItem("quizpulse_name") || "";
    State.studentName = savedName;
    const nameInput = document.getElementById("studentNameInput");
    if (nameInput) nameInput.value = savedName;

    // History
    try {
        const historyJson = localStorage.getItem("quizpulse_history");
        if (historyJson) {
            State.history = JSON.parse(historyJson);
        }
    } catch(e) {
        State.history = [];
    }
}

function updateThemeIcon() {
    const icon = document.getElementById("themeIcon");
    if (icon) {
        icon.textContent = State.theme === "dark" ? "🌙" : "☀️";
    }
}

function updateSoundIcon() {
    const icon = document.getElementById("soundIcon");
    if (icon) {
        icon.textContent = State.soundEnabled ? "🔊" : "🔇";
    }
}

function updateDashboardStats() {
    let totalQuestionsCount = 0;
    Object.values(QUIZ_QUESTIONS).forEach(list => totalQuestionsCount += list.length);

    const statSubj = document.getElementById("statTotalSubjects");
    if (statSubj) statSubj.textContent = QUIZ_CATEGORIES.length;

    const statQ = document.getElementById("statTotalQuestions");
    if (statQ) statQ.textContent = `${totalQuestionsCount}+`;

    const statQuizzes = document.getElementById("statCompletedQuizzes");
    if (statQuizzes) statQuizzes.textContent = State.history.length;
}

/* ==========================================================================
   4. Render Categories & History
   ========================================================================== */
function renderCategories() {
    const grid = document.getElementById("categoryCardsGrid");
    if (!grid) return;

    grid.innerHTML = "";
    QUIZ_CATEGORIES.forEach(cat => {
        const qCount = QUIZ_QUESTIONS[cat.id] ? QUIZ_QUESTIONS[cat.id].length : 0;
        const card = document.createElement("div");
        card.className = `category-card ${cat.id === State.selectedCategory ? 'selected' : ''}`;
        card.setAttribute("data-id", cat.id);

        card.innerHTML = `
            <div class="category-icon-box" style="background: ${cat.color}22; color: ${cat.color};">
                ${cat.icon}
            </div>
            <div class="category-info">
                <div class="category-title-row">
                    <span class="category-title">${cat.name}</span>
                    <span class="category-badge" style="background: ${cat.color}25; color: ${cat.color};">${cat.badge}</span>
                </div>
                <div class="category-desc">${cat.description}</div>
                <div class="category-meta">
                    <span>📚 ${qCount} Questions</span>
                    <span>•</span>
                    <span>⭐ Difficulty: All Levels</span>
                </div>
            </div>
            <div class="category-select-indicator">✓</div>
        `;

        card.addEventListener("click", () => {
            selectCategory(cat.id);
            SoundEffects.click();
        });

        grid.appendChild(card);
    });
}

function selectCategory(categoryId) {
    State.selectedCategory = categoryId;
    document.querySelectorAll(".category-card").forEach(el => {
        if (el.getAttribute("data-id") === categoryId) {
            el.classList.add("selected");
        } else {
            el.classList.remove("selected");
        }
    });
}

function renderHistory() {
    const list = document.getElementById("historyList");
    if (!list) return;

    if (!State.history || State.history.length === 0) {
        list.innerHTML = `<p class="empty-state-text">No previous attempts yet. Take a quiz to see your track record!</p>`;
        return;
    }

    list.innerHTML = "";
    // Show last 5 attempts (most recent first)
    const recent = [...State.history].reverse().slice(0, 5);

    recent.forEach(item => {
        const cat = QUIZ_CATEGORIES.find(c => c.id === item.categoryId) || { name: item.categoryName, icon: "📝" };
        const scorePercent = Math.round((item.score / item.total) * 100);
        
        let scoreClass = "low";
        if (scorePercent >= 80) scoreClass = "high";
        else if (scorePercent >= 50) scoreClass = "mid";

        const row = document.createElement("div");
        row.className = "history-item";
        row.innerHTML = `
            <div>
                <div class="history-cat-name">${cat.icon} ${cat.name}</div>
                <div class="history-date">${item.date} • ${item.mode.toUpperCase()}</div>
            </div>
            <span class="history-score-badge ${scoreClass}">${item.score}/${item.total} (${scorePercent}%)</span>
        `;
        list.appendChild(row);
    });
}

function clearQuizHistory() {
    if (confirm("Are you sure you want to clear your quiz history?")) {
        State.history = [];
        localStorage.removeItem("quizpulse_history");
        renderHistory();
        updateDashboardStats();
        SoundEffects.click();
    }
}

/* ==========================================================================
   5. Event Listeners & Setup
   ========================================================================== */
function setupEventListeners() {
    // Theme toggle
    document.getElementById("themeToggleBtn").addEventListener("click", () => {
        State.theme = State.theme === "dark" ? "light" : "dark";
        document.body.setAttribute("data-theme", State.theme);
        localStorage.setItem("quizpulse_theme", State.theme);
        updateThemeIcon();
        SoundEffects.click();
    });

    // Sound toggle
    document.getElementById("soundToggleBtn").addEventListener("click", () => {
        State.soundEnabled = !State.soundEnabled;
        localStorage.setItem("quizpulse_sound", State.soundEnabled);
        updateSoundIcon();
        if (State.soundEnabled) SoundEffects.correct();
    });

    // Fullscreen toggle
    document.getElementById("fullscreenBtn").addEventListener("click", toggleFullscreen);

    // Question Count Radios
    document.querySelectorAll("input[name='questionCount']").forEach(input => {
        input.addEventListener("change", (e) => {
            State.questionCountSetting = e.target.value;
            SoundEffects.click();
        });
    });

    // Quiz Mode Cards
    document.querySelectorAll(".mode-card").forEach(card => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".mode-card").forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            const radio = card.querySelector("input[type='radio']");
            if (radio) {
                radio.checked = true;
                State.quizMode = radio.value;
            }
            SoundEffects.click();
        });
    });

    // Timer Chips
    document.querySelectorAll(".timer-chip").forEach(chip => {
        chip.addEventListener("click", () => {
            document.querySelectorAll(".timer-chip").forEach(c => c.classList.remove("active"));
            chip.classList.add("active");
            const radio = chip.querySelector("input[type='radio']");
            if (radio) {
                radio.checked = true;
                State.timerSetting = radio.value;
            }
            SoundEffects.click();
        });
    });

    // Student Name Input
    const nameInput = document.getElementById("studentNameInput");
    if (nameInput) {
        nameInput.addEventListener("input", (e) => {
            State.studentName = e.target.value.trim();
            localStorage.setItem("quizpulse_name", State.studentName);
        });
    }

    // Launch Quiz Button
    document.getElementById("startQuizBtn").addEventListener("click", () => {
        startQuizSession();
    });

    // Quiz Navigation Buttons
    document.getElementById("btnPrevQ").addEventListener("click", () => {
        if (State.currentIndex > 0) {
            navigateQuestion(State.currentIndex - 1);
            SoundEffects.click();
        }
    });

    document.getElementById("btnNextQ").addEventListener("click", () => {
        if (State.currentIndex < State.activeQuestions.length - 1) {
            navigateQuestion(State.currentIndex + 1);
            SoundEffects.click();
        } else {
            openSubmitModal();
        }
    });

    document.getElementById("btnClearChoice").addEventListener("click", () => {
        clearCurrentAnswer();
    });

    document.getElementById("flagCurrentQBtn").addEventListener("click", () => {
        toggleFlagCurrentQuestion();
    });

    document.getElementById("btnSubmitQuiz").addEventListener("click", () => {
        openSubmitModal();
    });

    document.getElementById("sidebarSubmitBtn").addEventListener("click", () => {
        openSubmitModal();
    });

    // Keyboard Shortcuts
    window.addEventListener("keydown", handleKeyboardShortcuts);
}

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
        document.getElementById("fullscreenIcon").textContent = "⛶";
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
            document.getElementById("fullscreenIcon").textContent = "⛶";
        }
    }
}

/* ==========================================================================
   6. Quiz Session Lifecycle
   ========================================================================== */
function startQuizSession() {
    SoundEffects.init();
    SoundEffects.click();

    // Check category questions
    const pool = QUIZ_QUESTIONS[State.selectedCategory];
    if (!pool || pool.length === 0) {
        alert("No questions found for this category.");
        return;
    }

    // Shuffle and pick questions based on setting
    const shuffled = [...pool].sort(() => 0.5 - Math.random());
    let count = shuffled.length;
    if (State.questionCountSetting === "5") count = Math.min(5, shuffled.length);
    else if (State.questionCountSetting === "10") count = Math.min(10, shuffled.length);

    State.activeQuestions = shuffled.slice(0, count);
    State.currentIndex = 0;
    State.userAnswers = new Array(State.activeQuestions.length).fill(null);
    State.flaggedQuestions.clear();
    State.quizStartTime = new Date();
    State.quizEndTime = null;

    // Timer config
    if (State.timerSetting === "none") {
        State.maxTimerSeconds = 0;
        State.timerSeconds = 0;
    } else {
        const sec = parseInt(State.timerSetting, 10);
        State.maxTimerSeconds = sec;
        State.timerSeconds = sec;
    }

    // Update Header
    const categoryObj = QUIZ_CATEGORIES.find(c => c.id === State.selectedCategory);
    document.getElementById("headerCategoryIcon").textContent = categoryObj ? categoryObj.icon : "📚";
    document.getElementById("headerCategoryName").textContent = categoryObj ? categoryObj.name : "Quiz";
    document.getElementById("quizHeaderStatus").style.display = "flex";

    // Switch Views
    switchView("viewQuiz");

    // Render palette and first question
    renderPalette();
    renderCurrentQuestion();

    // Start timer if enabled
    if (State.timerSetting !== "none") {
        startTimer();
    } else {
        document.getElementById("quizTimerBadge").style.display = "none";
        document.getElementById("headerTimerPill").style.display = "none";
    }
}

function switchView(viewId) {
    document.querySelectorAll(".view-section").forEach(sec => {
        sec.classList.remove("active");
    });
    const target = document.getElementById(viewId);
    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function navigateToHome() {
    if (State.timerInterval) clearInterval(State.timerInterval);
    document.getElementById("quizHeaderStatus").style.display = "none";
    switchView("viewCategory");
    renderHistory();
    updateDashboardStats();
    SoundEffects.click();
}

/* ==========================================================================
   7. Timer Engine
   ========================================================================== */
function startTimer() {
    if (State.timerInterval) clearInterval(State.timerInterval);
    State.timerSeconds = State.maxTimerSeconds;
    updateTimerVisuals();

    document.getElementById("quizTimerBadge").style.display = "flex";
    document.getElementById("headerTimerPill").style.display = "flex";

    State.timerInterval = setInterval(() => {
        State.timerSeconds--;
        updateTimerVisuals();

        // Audio tick and urgency colors
        if (State.timerSeconds <= 5 && State.timerSeconds > 0) {
            SoundEffects.tick();
        }

        // Time up for question
        if (State.timerSeconds <= 0) {
            handleTimerExpiry();
        }
    }, 1000);
}

function resetTimerForNextQuestion() {
    if (State.timerSetting !== "none") {
        startTimer();
    }
}

function updateTimerVisuals() {
    const sec = State.timerSeconds;
    const badge = document.getElementById("quizTimerBadge");
    const headerPill = document.getElementById("headerTimerPill");
    const digits = document.getElementById("quizTimerDigits");
    const headerText = document.getElementById("headerTimerText");
    const path = document.getElementById("timerRingPath");

    // Format MM:SS or SSs
    const mm = String(Math.floor(sec / 60)).padStart(2, '0');
    const ss = String(sec % 60).padStart(2, '0');
    const displayStr = `${mm}:${ss}`;

    if (digits) digits.textContent = `${sec}s`;
    if (headerText) headerText.textContent = displayStr;

    // SVG Ring stroke dash
    if (path && State.maxTimerSeconds > 0) {
        const percent = (sec / State.maxTimerSeconds) * 100;
        path.setAttribute("stroke-dasharray", `${percent}, 100`);
    }

    // State styling
    [badge, headerPill].forEach(el => {
        if (!el) return;
        el.classList.remove("warning", "danger");
        if (sec <= 5) {
            el.classList.add("danger");
        } else if (sec <= 10) {
            el.classList.add("warning");
        }
    });
}

function handleTimerExpiry() {
    if (State.timerInterval) clearInterval(State.timerInterval);

    // Auto-advance or finish
    if (State.currentIndex < State.activeQuestions.length - 1) {
        navigateQuestion(State.currentIndex + 1);
    } else {
        // Automatically submit quiz on final question expiry
        finalizeQuizSubmission();
    }
}

/* ==========================================================================
   8. Question Rendering & Interaction
   ========================================================================== */
function renderCurrentQuestion() {
    const q = State.activeQuestions[State.currentIndex];
    if (!q) return;

    // Meta row
    const diffBadge = document.getElementById("qDifficultyBadge");
    diffBadge.textContent = q.difficulty || "General";
    diffBadge.className = `q-badge-difficulty ${(q.difficulty || "medium").toLowerCase()}`;

    const catObj = QUIZ_CATEGORIES.find(c => c.id === State.selectedCategory);
    document.getElementById("qCategoryBadge").textContent = catObj ? catObj.name : "Quiz";

    // Question Counter & Progress
    const total = State.activeQuestions.length;
    const currentNum = State.currentIndex + 1;
    document.getElementById("currentQIndexLabel").textContent = currentNum;
    document.getElementById("totalQCountLabel").textContent = total;

    const progressPct = Math.round((currentNum / total) * 100);
    document.getElementById("progressPercentLabel").textContent = `${progressPct}%`;
    document.getElementById("quizProgressBar").style.width = `${progressPct}%`;

    // Flagged status
    const isFlagged = State.flaggedQuestions.has(State.currentIndex);
    const flagBtn = document.getElementById("flagCurrentQBtn");
    const bookmarkIndicator = document.getElementById("qBookmarkIndicator");
    if (flagBtn) flagBtn.classList.toggle("flagged", isFlagged);
    if (bookmarkIndicator) bookmarkIndicator.style.display = isFlagged ? "inline-block" : "none";

    // Question text (support basic code tags if typed with backticks)
    const formattedText = q.question.replace(/`([^`]+)`/g, '<code>$1</code>');
    document.getElementById("qText").innerHTML = formattedText;

    // Options Container
    const container = document.getElementById("optionsContainer");
    container.innerHTML = "";

    const userSelected = State.userAnswers[State.currentIndex];
    const optionLetters = ["A", "B", "C", "D"];

    q.options.forEach((optText, idx) => {
        const optionCard = document.createElement("div");
        optionCard.className = "option-card";
        optionCard.setAttribute("data-index", idx);

        if (userSelected === idx) {
            optionCard.classList.add("selected");
        }

        // If in practice mode and user has answered
        if (State.quizMode === "practice" && userSelected !== null) {
            optionCard.classList.add("disabled");
            if (idx === q.correct) {
                optionCard.classList.add("correct");
            } else if (userSelected === idx && idx !== q.correct) {
                optionCard.classList.add("incorrect");
            }
        }

        optionCard.innerHTML = `
            <div class="option-key">${optionLetters[idx]}</div>
            <div class="option-text">${optText}</div>
            <div class="option-indicator">${userSelected === idx ? '●' : '○'}</div>
        `;

        optionCard.addEventListener("click", () => {
            handleOptionSelect(idx);
        });

        container.appendChild(optionCard);
    });

    // Instant Feedback Box (Practice Mode)
    const feedbackBox = document.getElementById("instantFeedbackBox");
    if (State.quizMode === "practice" && userSelected !== null) {
        feedbackBox.style.display = "block";
        const isCorrect = userSelected === q.correct;
        const statusEl = document.getElementById("feedbackStatus");
        statusEl.className = `feedback-status ${isCorrect ? 'correct' : 'incorrect'}`;
        document.getElementById("feedbackIcon").textContent = isCorrect ? "✅" : "❌";
        document.getElementById("feedbackTitle").textContent = isCorrect ? "Correct Choice!" : "Incorrect Choice";
        document.getElementById("feedbackExplanation").innerHTML = q.explanation || "No explanation provided.";
    } else {
        feedbackBox.style.display = "none";
    }

    // Navigation buttons state
    const prevBtn = document.getElementById("btnPrevQ");
    const nextBtn = document.getElementById("btnNextQ");
    const submitBtn = document.getElementById("btnSubmitQuiz");

    prevBtn.disabled = State.currentIndex === 0;

    if (State.currentIndex === State.activeQuestions.length - 1) {
        nextBtn.style.display = "none";
        submitBtn.style.display = "inline-flex";
    } else {
        nextBtn.style.display = "inline-flex";
        submitBtn.style.display = "none";
    }

    updatePaletteState();
}

function handleOptionSelect(optionIdx) {
    const q = State.activeQuestions[State.currentIndex];
    
    // In practice mode, lock once selected
    if (State.quizMode === "practice" && State.userAnswers[State.currentIndex] !== null) {
        return;
    }

    State.userAnswers[State.currentIndex] = optionIdx;

    if (State.quizMode === "practice") {
        if (optionIdx === q.correct) {
            SoundEffects.correct();
        } else {
            SoundEffects.wrong();
        }
    } else {
        SoundEffects.click();
    }

    renderCurrentQuestion();
    updatePaletteState();
}

function clearCurrentAnswer() {
    if (State.quizMode === "practice") return; // cannot clear in practice mode once locked
    State.userAnswers[State.currentIndex] = null;
    SoundEffects.click();
    renderCurrentQuestion();
    updatePaletteState();
}

function toggleFlagCurrentQuestion() {
    if (State.flaggedQuestions.has(State.currentIndex)) {
        State.flaggedQuestions.delete(State.currentIndex);
    } else {
        State.flaggedQuestions.add(State.currentIndex);
        SoundEffects.flag();
    }
    renderCurrentQuestion();
    updatePaletteState();
}

function navigateQuestion(index) {
    if (index >= 0 && index < State.activeQuestions.length) {
        State.currentIndex = index;
        resetTimerForNextQuestion();
        renderCurrentQuestion();
    }
}

/* ==========================================================================
   9. Palette Sidebar Navigation
   ========================================================================== */
function renderPalette() {
    const grid = document.getElementById("paletteGrid");
    if (!grid) return;
    grid.innerHTML = "";

    State.activeQuestions.forEach((_, idx) => {
        const btn = document.createElement("button");
        btn.className = "palette-btn";
        btn.id = `palette-btn-${idx}`;
        btn.textContent = idx + 1;
        btn.setAttribute("data-index", idx);

        btn.addEventListener("click", () => {
            navigateQuestion(idx);
            SoundEffects.click();
        });

        grid.appendChild(btn);
    });

    updatePaletteState();
}

function updatePaletteState() {
    let answeredCount = 0;
    const total = State.activeQuestions.length;

    State.activeQuestions.forEach((_, idx) => {
        const btn = document.getElementById(`palette-btn-${idx}`);
        if (!btn) return;

        btn.className = "palette-btn";

        const isAnswered = State.userAnswers[idx] !== null;
        const isFlagged = State.flaggedQuestions.has(idx);
        const isCurrent = State.currentIndex === idx;

        if (isAnswered) {
            btn.classList.add("answered");
            answeredCount++;
        }
        if (isFlagged) {
            btn.classList.add("flagged");
        }
        if (isCurrent) {
            btn.classList.add("current");
        }
    });

    // Counts
    const flaggedCount = State.flaggedQuestions.size;
    const remainingCount = total - answeredCount;

    const answeredLabel = document.getElementById("paletteAnsweredCount");
    if (answeredLabel) answeredLabel.textContent = `${answeredCount}/${total} Answered`;

    const statAns = document.getElementById("statCountAnswered");
    if (statAns) statAns.textContent = answeredCount;

    const statFlag = document.getElementById("statCountFlagged");
    if (statFlag) statFlag.textContent = flaggedCount;

    const statRem = document.getElementById("statCountRemaining");
    if (statRem) statRem.textContent = remainingCount;
}

/* ==========================================================================
   10. Keyboard Shortcut Handler
   ========================================================================== */
function handleKeyboardShortcuts(e) {
    // Only active during quiz view
    const quizView = document.getElementById("viewQuiz");
    if (!quizView || !quizView.classList.contains("active")) return;

    // Ignore if typing inside input
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    // Options 1-4 or A-D
    const key = e.key.toUpperCase();
    if (["1", "2", "3", "4"].includes(key)) {
        const optIdx = parseInt(key, 10) - 1;
        handleOptionSelect(optIdx);
    } else if (["A", "B", "C", "D"].includes(key)) {
        const map = { "A": 0, "B": 1, "C": 2, "D": 3 };
        handleOptionSelect(map[key]);
    } else if (e.key === "ArrowRight") {
        if (State.currentIndex < State.activeQuestions.length - 1) {
            navigateQuestion(State.currentIndex + 1);
            SoundEffects.click();
        }
    } else if (e.key === "ArrowLeft") {
        if (State.currentIndex > 0) {
            navigateQuestion(State.currentIndex - 1);
            SoundEffects.click();
        }
    } else if (key === "F") {
        toggleFlagCurrentQuestion();
    }
}

/* ==========================================================================
   11. Submission Modal & Finalization
   ========================================================================== */
function openSubmitModal() {
    SoundEffects.click();
    const modal = document.getElementById("submitConfirmModal");
    if (!modal) return;

    let answered = 0;
    State.userAnswers.forEach(ans => {
        if (ans !== null) answered++;
    });
    const total = State.activeQuestions.length;
    const flagged = State.flaggedQuestions.size;
    const unanswered = total - answered;

    document.getElementById("modalTotalQ").textContent = total;
    document.getElementById("modalAnsweredQ").textContent = answered;
    document.getElementById("modalFlaggedQ").textContent = flagged;
    document.getElementById("modalUnansweredQ").textContent = unanswered;

    const warning = document.getElementById("modalUnansweredWarning");
    if (warning) {
        warning.style.display = unanswered > 0 ? "block" : "none";
    }

    modal.style.display = "flex";
}

function closeSubmitModal() {
    const modal = document.getElementById("submitConfirmModal");
    if (modal) modal.style.display = "none";
    SoundEffects.click();
}

function confirmFinalSubmit() {
    closeSubmitModal();
    finalizeQuizSubmission();
}

function finalizeQuizSubmission() {
    if (State.timerInterval) clearInterval(State.timerInterval);
    State.quizEndTime = new Date();
    document.getElementById("quizHeaderStatus").style.display = "none";

    // Calculate Scores & Metrics
    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    State.activeQuestions.forEach((q, idx) => {
        const chosen = State.userAnswers[idx];
        if (chosen === null) {
            skippedCount++;
        } else if (chosen === q.correct) {
            correctCount++;
        } else {
            wrongCount++;
        }
    });

    const total = State.activeQuestions.length;
    const percentage = Math.round((correctCount / total) * 100);

    // Elapsed Time
    let totalSec = 0;
    if (State.quizStartTime && State.quizEndTime) {
        totalSec = Math.floor((State.quizEndTime - State.quizStartTime) / 1000);
    }
    const mm = String(Math.floor(totalSec / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');
    const durationFormatted = `${mm}:${ss}`;

    // Record in History
    const categoryObj = QUIZ_CATEGORIES.find(c => c.id === State.selectedCategory) || { name: "Quiz" };
    const attemptRecord = {
        categoryId: State.selectedCategory,
        categoryName: categoryObj.name,
        date: new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
        score: correctCount,
        total: total,
        mode: State.quizMode,
        time: durationFormatted
    };

    State.history.push(attemptRecord);
    try {
        localStorage.setItem("quizpulse_history", JSON.stringify(State.history));
    } catch(e) {}

    // Populate Results View
    populateResultView({
        total,
        correctCount,
        wrongCount,
        skippedCount,
        percentage,
        durationFormatted,
        categoryName: categoryObj.name
    });

    // Switch view
    switchView("viewResult");

    // Audio & Confetti
    if (percentage >= 60) {
        SoundEffects.celebrate();
        setTimeout(() => Confetti.burst(140), 300);
    } else {
        SoundEffects.correct();
    }
}

/* ==========================================================================
   12. Result View & Question Review
   ========================================================================== */
function populateResultView(results) {
    const { total, correctCount, wrongCount, skippedCount, percentage, durationFormatted, categoryName } = results;

    // Greeting Title
    const greetTitle = document.getElementById("resultGreetTitle");
    const student = State.studentName ? `${State.studentName}` : "Student";
    greetTitle.textContent = `${student}'s Performance Summary`;

    // Percentage & Fraction
    document.getElementById("resultPercentage").textContent = `${percentage}%`;
    document.getElementById("resultFraction").textContent = `${correctCount} of ${total} Questions Correct`;

    // SVG Circle Fill Animation
    const circle = document.getElementById("scoreCircleFill");
    if (circle) {
        const circumference = 2 * Math.PI * 70; // r=70 => ~439.8
        const offset = circumference - (circumference * percentage) / 100;
        circle.style.strokeDasharray = `${circumference}`;
        circle.style.strokeDashoffset = `${circumference}`;
        
        // Color gradient according to grade
        if (percentage >= 80) circle.style.stroke = "var(--success)";
        else if (percentage >= 50) circle.style.stroke = "var(--primary)";
        else circle.style.stroke = "var(--danger)";

        setTimeout(() => {
            circle.style.strokeDashoffset = `${offset}`;
        }, 150);
    }

    // Grade Badge & Performance Description
    const gradeBadge = document.getElementById("resultGradeBadge");
    const perfIcon = document.getElementById("perfIcon");
    const perfDesc = document.getElementById("perfDesc");

    if (percentage >= 90) {
        gradeBadge.textContent = "🏆 Outstanding Mastery!";
        perfIcon.textContent = "🌟";
        perfDesc.textContent = "Exceptional conceptual clarity and flawless execution. Top tier performance!";
    } else if (percentage >= 70) {
        gradeBadge.textContent = "🌟 Great Performance!";
        perfIcon.textContent = "✨";
        perfDesc.textContent = "Strong grasp over the subject. With minor revision you will achieve perfection!";
    } else if (percentage >= 50) {
        gradeBadge.textContent = "👍 Good Effort!";
        perfIcon.textContent = "📚";
        perfDesc.textContent = "Satisfactory progress. Review the detailed explanations below to strengthen weak areas.";
    } else {
        gradeBadge.textContent = "💡 Room For Improvement";
        perfIcon.textContent = "🎯";
        perfDesc.textContent = "Keep practicing! Carefully inspect the questions you missed and retry the quiz.";
    }

    // Metrics Grid
    document.getElementById("metricCorrect").textContent = correctCount;
    document.getElementById("metricWrong").textContent = wrongCount;
    document.getElementById("metricSkipped").textContent = skippedCount;
    document.getElementById("metricTime").textContent = durationFormatted;
    document.getElementById("metricAccuracy").textContent = `${percentage}%`;
    document.getElementById("metricCategoryName").textContent = categoryName;

    // Filter counts
    document.getElementById("countFilterAll").textContent = total;
    document.getElementById("countFilterCorrect").textContent = correctCount;
    document.getElementById("countFilterIncorrect").textContent = wrongCount;
    document.getElementById("countFilterSkipped").textContent = skippedCount;

    // Render review items
    renderReviewList("all");
}

function renderReviewList(filterType = "all") {
    const list = document.getElementById("reviewList");
    if (!list) return;
    list.innerHTML = "";

    const optionLetters = ["A", "B", "C", "D"];

    State.activeQuestions.forEach((q, idx) => {
        const chosen = State.userAnswers[idx];
        const isCorrect = chosen === q.correct;
        const isSkipped = chosen === null;
        const isWrong = !isSkipped && !isCorrect;

        // Apply Filter
        if (filterType === "correct" && !isCorrect) return;
        if (filterType === "incorrect" && !isWrong) return;
        if (filterType === "skipped" && !isSkipped) return;

        let cardClass = "is-correct";
        let statusPill = `<span class="review-status-pill pill-correct">✅ Correct</span>`;
        if (isSkipped) {
            cardClass = "is-skipped";
            statusPill = `<span class="review-status-pill pill-skipped">⏭️ Skipped</span>`;
        } else if (isWrong) {
            cardClass = "is-wrong";
            statusPill = `<span class="review-status-pill pill-wrong">❌ Incorrect</span>`;
        }

        const card = document.createElement("div");
        card.className = `review-item-card ${cardClass}`;

        let optionsHtml = "";
        q.options.forEach((optText, optIdx) => {
            let optClass = "";
            let marker = "";

            if (optIdx === q.correct) {
                optClass = "opt-correct-answer";
                marker = "✓ (Correct Answer)";
            } else if (chosen === optIdx && !isCorrect) {
                optClass = "opt-user-selected-wrong";
                marker = "✗ (Your Choice)";
            }

            optionsHtml += `
                <div class="review-opt ${optClass}">
                    <span><strong>${optionLetters[optIdx]}.</strong> ${optText}</span>
                    <span>${marker}</span>
                </div>
            `;
        });

        card.innerHTML = `
            <div class="review-card-header">
                <span class="review-q-num">Question ${idx + 1} of ${State.activeQuestions.length}</span>
                ${statusPill}
            </div>
            <div class="review-q-text">${q.question}</div>
            <div class="review-options-grid">
                ${optionsHtml}
            </div>
            <div class="review-explanation-box">
                <strong>💡 Detailed Explanation:</strong> ${q.explanation || "No explanation available."}
            </div>
        `;

        list.appendChild(card);
    });
}

function filterReviewQuestions(type) {
    document.querySelectorAll(".filter-btn").forEach(btn => {
        if (btn.getAttribute("data-filter") === type) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    renderReviewList(type);
    SoundEffects.click();
}

function retakeCurrentQuiz() {
    startQuizSession();
}

function printScorecard() {
    SoundEffects.click();
    window.print();
}
