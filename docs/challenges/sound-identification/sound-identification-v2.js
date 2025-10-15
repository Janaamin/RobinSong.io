/**
 * =====================================================
 * SOUND IDENTIFICATION CHALLENGE V2
 * Comprehensive Audio Learning Experience
 * =====================================================
 * 
 * Educational Focus: Auditory discrimination, species identification
 * Target Audience: Grades 3-8
 * Duration: 10-15 minutes
 * NGSS Alignment: LS1.D, LS4.D
 * 
 * @author Robin Education Team
 * @version 2.0.0
 */

class SoundIdentificationV2 {
    constructor(gameInstance) {
        this.game = gameInstance;
        
        // Challenge state
        this.state = {
            phase: 'learning', // 'learning', 'practice', 'mastery', 'results'
            currentQuestion: 0,
            score: 0,
            practiceScore: 0,
            masteryScore: 0,
            attempts: [],
            learningBirds: [],
            selectedBird: null,
            playsRemaining: 3,
            timeStarted: Date.now(),
            phaseStartTime: Date.now()
        };
        
        // Birds for this challenge
        this.allBirds = ['robin', 'cardinal', 'dove', 'sparrow', 'bluejay', 'redwinged'];
        this.learningBirds = ['robin', 'cardinal', 'dove', 'sparrow'];
        this.practiceBirds = ['robin', 'cardinal', 'dove', 'sparrow', 'bluejay', 'redwinged'];
        
        // Questions for each phase
        this.learningQuestions = [];
        this.practiceQuestions = [];
        this.masteryQuestions = [];
        
        // Audio management
        this.audioPlayers = new Map();
        this.currentAudio = null;
        
        console.log('🎵 Sound Identification Challenge V2 initialized');
    }
    
    /**
     * Initialize the challenge
     */
    async initialize() {
        console.log('🚀 Initializing Sound Identification Challenge...');
        
        // Load saved state if exists
        const savedState = this.loadState();
        if (savedState) {
            this.state = { ...this.state, ...savedState };
            console.log('📂 Resuming from saved state');
        } else {
            // Generate questions
            this.generateQuestions();
        }
        
        // Build UI
        this.buildUI();
        
        // Preload audio
        await this.preloadAudio();
        
        // Start appropriate phase
        this.startCurrentPhase();
        
        console.log('✅ Challenge initialized');
    }
    
    /**
     * Generate questions for all phases
     */
    generateQuestions() {
        // Learning phase: Show each bird once
        this.learningQuestions = this.shuffle([...this.learningBirds]);
        
        // Practice phase: Mix of easy and medium
        this.practiceQuestions = [
            { bird: 'robin', difficulty: 'easy' },
            { bird: 'cardinal', difficulty: 'easy' },
            { bird: 'dove', difficulty: 'easy' },
            { bird: 'bluejay', difficulty: 'medium' },
            { bird: 'redwinged', difficulty: 'medium' },
            { bird: 'sparrow', difficulty: 'medium' }
        ];
        this.practiceQuestions = this.shuffle(this.practiceQuestions);
        
        // Mastery phase: All birds, challenging
        this.masteryQuestions = [
            { bird: 'robin', difficulty: 'hard' },
            { bird: 'cardinal', difficulty: 'hard' },
            { bird: 'bluejay', difficulty: 'hard' },
            { bird: 'redwinged', difficulty: 'hard' },
            { bird: 'dove', difficulty: 'hard' }
        ];
        this.masteryQuestions = this.shuffle(this.masteryQuestions);
    }
    
    /**
     * Build main UI structure
     */
    buildUI() {
        const modal = document.getElementById('activityModal');
        if (!modal) {
            console.error('❌ Modal not found');
            return;
        }
        
        // Set modal title
        const modalTitle = document.getElementById('modalTitle');
        if (modalTitle) {
            modalTitle.innerHTML = '🎵 Bird Sound Identification Master';
        }
        
        // Create content container
        const modalBody = document.getElementById('modalBody');
        if (modalBody) {
            modalBody.innerHTML = `
                <div class="sound-identification-challenge">
                    <!-- Header with progress -->
                    <div class="sound-challenge-header">
                        <h2 class="sound-challenge-title">
                            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                            </svg>
                            Sound Identification Master
                        </h2>
                        <button class="sound-close-btn" onclick="window.soundIdentificationV2.closeChallenge()">×</button>
                    </div>
                    
                    <!-- Progress Bar -->
                    <div class="sound-progress-container">
                        <div class="sound-progress-label">
                            <span>Progress</span>
                            <span id="soundProgressText">0%</span>
                        </div>
                        <div class="sound-progress-bar">
                            <div class="sound-progress-fill" id="soundProgressFill" style="width: 0%"></div>
                        </div>
                    </div>
                    
                    <!-- Content Area -->
                    <div class="sound-content" id="soundContent">
                        <!-- Content will be dynamically inserted here -->
                    </div>
                </div>
            `;
        }
        
        // Show modal
        modal.classList.add('show');
        modal.style.display = 'flex';
        
        console.log('✅ UI built');
    }
    
    /**
     * Start the current phase based on state
     */
    startCurrentPhase() {
        switch(this.state.phase) {
            case 'learning':
                this.startLearningPhase();
                break;
            case 'practice':
                this.startPracticePhase();
                break;
            case 'mastery':
                this.startMasteryPhase();
                break;
            case 'results':
                this.showResults();
                break;
        }
    }
    
    // ===========================================
    // PHASE 1: LEARNING MODE
    // ===========================================
    
    startLearningPhase() {
        console.log('📚 Starting Learning Phase');
        this.state.phase = 'learning';
        this.state.currentQuestion = this.state.currentQuestion || 0;
        this.state.phaseStartTime = Date.now();
        
        this.renderLearningMode();
        this.updateProgress();
    }
    
    renderLearningMode() {
        const content = document.getElementById('soundContent');
        const birdKey = this.learningQuestions[this.state.currentQuestion];
        const bird = this.game.birdData[birdKey];
        
        if (!bird) {
            console.error('Bird not found:', birdKey);
            return;
        }
        
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.learningQuestions.length;
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="sound-phase-indicator">
                <div class="sound-phase-badge">Phase 1 of 3</div>
                <h3 class="sound-phase-title">Learning Mode</h3>
                <p class="sound-phase-description">
                    Listen carefully to each bird's call. Take your time to learn the unique characteristics of each sound.
                </p>
            </div>
            
            <!-- Learning Card -->
            <div class="sound-question-card">
                <div class="sound-question-number">Bird ${questionNum} of ${totalQuestions}</div>
                <div class="sound-question-text">Meet the ${bird.name}</div>
                
                <!-- Bird Image -->
                <div style="text-align: center; margin-bottom: var(--sound-space-lg);">
                    <img src="assets/img/bird-images/${bird.image}" alt="${bird.name}" style="max-width: 300px; height: 250px; object-fit: contain; border-radius: 12px;">
                </div>
                
                <!-- Audio Player -->
                <div class="sound-audio-player">
                    <div class="sound-audio-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                        </svg>
                        Listen to the ${bird.name}
                    </div>
                    
                    <!-- Waveform Visualization -->
                    <div class="sound-waveform" id="soundWaveform">
                        ${this.generateWaveform(bird.frequency)}
                    </div>
                    
                    <div class="sound-audio-controls">
                        <button class="sound-audio-btn" id="playLearningSound">
                            <span>▶️</span> Play Sound
                        </button>
                    </div>
                </div>
                
                <!-- Bird Description -->
                <div style="background: rgba(74, 144, 226, 0.05); padding: var(--sound-space-lg); border-radius: 12px; border-left: 4px solid var(--sound-secondary);">
                    <h4 style="color: var(--sound-primary); margin-top: 0;">Listen for these characteristics:</h4>
                    <p style="margin: var(--sound-space-sm) 0;"><strong>Sound Description:</strong> ${bird.description}</p>
                    <p style="margin: var(--sound-space-sm) 0;"><strong>Habitat:</strong> ${bird.ecosystem}</p>
                    <p style="margin: var(--sound-space-sm) 0 0 0;"><strong>Behavior:</strong> ${bird.behavior}</p>
                </div>
            </div>
            
            <!-- Navigation -->
            <div class="sound-btn-container">
                ${questionNum < totalQuestions ? 
                    `<button class="sound-btn sound-btn-primary" onclick="window.soundIdentificationV2.nextLearningBird()">
                        Next Bird →
                    </button>` :
                    `<button class="sound-btn sound-btn-primary" onclick="window.soundIdentificationV2.completeLearningPhase()">
                        Start Practice Mode →
                    </button>`
                }
            </div>
        `;
        
        // Attach audio player
        setTimeout(() => {
            this.attachLearningAudio(birdKey);
        }, 100);
    }
    
    generateWaveform(frequencies) {
        if (!frequencies || frequencies.length === 0) {
            frequencies = [30, 50, 70, 50, 30];
        }
        
        return frequencies.map(height => `
            <div class="sound-waveform-bar" style="height: ${height}%"></div>
        `).join('');
    }
    
    attachLearningAudio(birdKey) {
        const btn = document.getElementById('playLearningSound');
        const waveform = document.getElementById('soundWaveform');
        
        if (!btn) return;
        
        btn.onclick = async () => {
            try {
                if (this.currentAudio && !this.currentAudio.paused) {
                    this.currentAudio.pause();
                    this.currentAudio.currentTime = 0;
                    btn.innerHTML = '<span>▶️</span> Play Sound';
                    waveform.classList.remove('playing');
                    return;
                }
                
                const audio = await this.getAudio(birdKey);
                this.currentAudio = audio;
                
                audio.onplay = () => {
                    btn.innerHTML = '<span>⏸</span> Pause';
                    waveform.classList.add('playing');
                };
                
                audio.onended = () => {
                    btn.innerHTML = '<span>▶️</span> Play Again';
                    waveform.classList.remove('playing');
                };
                
                await audio.play();
            } catch (error) {
                console.error('Error playing audio:', error);
                alert('Could not play audio. Please try again.');
            }
        };
    }
    
    nextLearningBird() {
        this.state.currentQuestion++;
        this.saveState();
        this.renderLearningMode();
        this.updateProgress();
        
        // Scroll to top
        const content = document.getElementById('soundContent');
        if (content) {
            content.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    completeLearningPhase() {
        this.state.phase = 'practice';
        this.state.currentQuestion = 0;
        this.saveState();
        this.startPracticePhase();
    }
    
    // ===========================================
    // PHASE 2: PRACTICE MODE  
    // ===========================================
    
    startPracticePhase() {
        console.log('🎯 Starting Practice Phase');
        this.state.phase = 'practice';
        this.state.phaseStartTime = Date.now();
        this.state.playsRemaining = 999; // Unlimited in practice
        
        this.renderPracticeQuestion();
        this.updateProgress();
    }
    
    renderPracticeQuestion() {
        const content = document.getElementById('soundContent');
        const questionData = this.practiceQuestions[this.state.currentQuestion];
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.practiceQuestions.length;
        
        // Generate 4 random options including correct answer
        const options = this.generateOptions(questionData.bird, 4);
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="sound-phase-indicator">
                <div class="sound-phase-badge">Phase 2 of 3</div>
                <h3 class="sound-phase-title">Practice Mode</h3>
                <p class="sound-phase-description">
                    Identify each bird by its call. You'll get immediate feedback to help you learn!
                </p>
            </div>
            
            <!-- Question Card -->
            <div class="sound-question-card">
                <div class="sound-question-number">Question ${questionNum} of ${totalQuestions}</div>
                <div class="sound-question-text">Which bird is making this call?</div>
                
                <!-- Audio Player -->
                <div class="sound-audio-player">
                    <div class="sound-audio-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
                        </svg>
                        Mystery Bird Call
                    </div>
                    
                    <div class="sound-waveform" id="soundWaveform">
                        ${this.generateGenericWaveform()}
                    </div>
                    
                    <div class="sound-audio-controls">
                        <button class="sound-audio-btn" id="playPracticeSound">
                            <span>▶️</span> Play Sound
                        </button>
                    </div>
                    <div class="sound-plays-remaining">
                        <span>💡 Tip: You can replay as many times as you need</span>
                    </div>
                </div>
                
                <!-- Bird Options -->
                <div class="sound-bird-grid" id="birdOptions">
                    ${options.map(birdKey => this.renderBirdOption(birdKey)).join('')}
                </div>
            </div>
        `;
        
        // Attach listeners
        setTimeout(() => {
            this.attachPracticeAudio(questionData.bird);
            this.attachOptionListeners(questionData.bird);
        }, 100);
    }
    
    renderBirdOption(birdKey) {
        const bird = this.game.birdData[birdKey];
        
        return `
            <div class="sound-bird-card" data-bird="${birdKey}">
                <img src="assets/img/bird-images/${bird.image}" alt="${bird.name}" class="sound-bird-image">
                <div class="sound-bird-name">${bird.name}</div>
                <div class="sound-bird-hint">"${this.getShortHint(bird.description)}"</div>
            </div>
        `;
    }
    
    getShortHint(description) {
        // Extract first few words
        const words = description.split(' ').slice(0, 3).join(' ');
        return words + '...';
    }
    
    generateOptions(correctBird, count) {
        const options = [correctBird];
        const otherBirds = this.practiceBirds.filter(b => b !== correctBird);
        
        // Add random other birds
        while (options.length < count && otherBirds.length > 0) {
            const randomIndex = Math.floor(Math.random() * otherBirds.length);
            options.push(otherBirds.splice(randomIndex, 1)[0]);
        }
        
        return this.shuffle(options);
    }
    
    generateGenericWaveform() {
        const heights = [40, 60, 80, 70, 50, 60, 75, 55, 45];
        return heights.map(height => `
            <div class="sound-waveform-bar" style="height: ${height}%"></div>
        `).join('');
    }
    
    attachPracticeAudio(birdKey) {
        const btn = document.getElementById('playPracticeSound');
        const waveform = document.getElementById('soundWaveform');
        
        if (!btn) return;
        
        btn.onclick = async () => {
            try {
                if (this.currentAudio && !this.currentAudio.paused) {
                    this.currentAudio.pause();
                    this.currentAudio.currentTime = 0;
                    btn.innerHTML = '<span>▶️</span> Play Sound';
                    waveform.classList.remove('playing');
                    return;
                }
                
                const audio = await this.getAudio(birdKey);
                this.currentAudio = audio;
                
                audio.onplay = () => {
                    btn.innerHTML = '<span>⏸</span> Pause';
                    waveform.classList.add('playing');
                };
                
                audio.onended = () => {
                    btn.innerHTML = '<span>▶️</span> Play Again';
                    waveform.classList.remove('playing');
                };
                
                await audio.play();
            } catch (error) {
                console.error('Error playing audio:', error);
            }
        };
    }
    
    attachOptionListeners(correctBird) {
        const cards = document.querySelectorAll('.sound-bird-card');
        
        cards.forEach(card => {
            card.onclick = () => {
                const selected = card.dataset.bird;
                this.checkPracticeAnswer(selected, correctBird);
            };
        });
    }
    
    checkPracticeAnswer(selected, correct) {
        const isCorrect = selected === correct;
        
        // Store attempt
        this.state.attempts.push({
            phase: 'practice',
            bird: correct,
            selected: selected,
            correct: isCorrect,
            timeSpent: Date.now() - this.state.phaseStartTime
        });
        
        if (isCorrect) {
            this.state.practiceScore += 10;
            this.state.score += 10;
        }
        
        // Show feedback
        this.showFeedback(isCorrect, correct, selected);
    }
    
    // Continuing in next message due to length...
    
    /**
     * Preload audio files
     */
    async preloadAudio() {
        console.log('📥 Preloading audio...');
        const promises = this.allBirds.map(async (birdKey) => {
            try {
                const bird = this.game.birdData[birdKey];
                const audio = new Audio(`assets/sounds/bird-sounds/${bird.sound}`);
                await audio.load();
                this.audioPlayers.set(birdKey, audio);
            } catch (error) {
                console.error(`Failed to load ${birdKey}:`, error);
            }
        });
        
        await Promise.all(promises);
        console.log('✅ Audio preloaded');
    }
    
    /**
     * Get audio for a bird
     */
    async getAudio(birdKey) {
        if (this.audioPlayers.has(birdKey)) {
            const audio = this.audioPlayers.get(birdKey);
            audio.currentTime = 0;
            return audio;
        }
        
        const bird = this.game.birdData[birdKey];
        const audio = new Audio(`assets/sounds/bird-sounds/${bird.sound}`);
        this.audioPlayers.set(birdKey, audio);
        return audio;
    }
    
    /**
     * Utility: Shuffle array
     */
    shuffle(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }
    
    /**
     * Update progress bar
     */
    updateProgress() {
        let progress = 0;
        const totalSteps = this.learningQuestions.length + this.practiceQuestions.length + this.masteryQuestions.length;
        let completedSteps = 0;
        
        if (this.state.phase === 'learning') {
            completedSteps = this.state.currentQuestion;
        } else if (this.state.phase === 'practice') {
            completedSteps = this.learningQuestions.length + this.state.currentQuestion;
        } else if (this.state.phase === 'mastery') {
            completedSteps = this.learningQuestions.length + this.practiceQuestions.length + this.state.currentQuestion;
        } else if (this.state.phase === 'results') {
            completedSteps = totalSteps;
        }
        
        progress = (completedSteps / totalSteps) * 100;
        
        const fill = document.getElementById('soundProgressFill');
        const text = document.getElementById('soundProgressText');
        
        if (fill) fill.style.width = `${progress}%`;
        if (text) text.textContent = `${Math.round(progress)}%`;
    }
    
    /**
     * Close challenge
     */
    closeChallenge() {
        if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
            // Stop audio
            if (this.currentAudio) {
                this.currentAudio.pause();
                this.currentAudio.currentTime = 0;
            }
            
            // Clear state
            this.clearState();
            
            // Close modal
            const modal = document.getElementById('activityModal');
            if (modal) {
                modal.classList.remove('show');
                modal.style.display = 'none';
            }
        }
    }
    
    /**
     * State management
     */
    saveState() {
        try {
            localStorage.setItem('soundIdentificationV2_state', JSON.stringify(this.state));
        } catch (error) {
            console.error('Failed to save state:', error);
        }
    }
    
    loadState() {
        try {
            const saved = localStorage.getItem('soundIdentificationV2_state');
            return saved ? JSON.parse(saved) : null;
        } catch (error) {
            console.error('Failed to load state:', error);
            return null;
        }
    }
    
    clearState() {
        try {
            localStorage.removeItem('soundIdentificationV2_state');
        } catch (error) {
            console.error('Failed to clear state:', error);
        }
    }
}

// Export to global scope
window.SoundIdentificationV2 = SoundIdentificationV2;
console.log('✅ Sound Identification V2 module loaded');

