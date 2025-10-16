/**
 * PATTERN MATCHING CHALLENGE V2
 * 
 * Professional, Educational, Beautiful
 * Teaches pattern recognition through spectrograms and audio analysis
 * 
 * @author RobinSong.io Team
 * @version 2.0
 */

class PatternMatchingV2 {
    constructor(game) {
        this.game = game;
        
        // State management
        this.state = {
            currentPhase: 'learning',      // learning | practice | mastery | results
            currentQuestion: 0,
            score: 0,
            correctAnswers: 0,
            totalQuestions: 0,
            phaseStartTime: Date.now(),
            answers: [],
            playsRemaining: 3,
            timeRemaining: 45,
            timerInterval: null
        };
        
        // ALL available birds with pattern characteristics
        this.allAvailableBirds = [
            { 
                key: 'robin', 
                name: 'American Robin',
                image: 'robin.png',
                sound: 'robin-sound.mp3',
                patternType: 'Rising & Falling Phrases',
                description: 'Watch for multiple discrete bursts that rise and fall in pitch - like a cheerful warble going up and down',
                spectrogramPattern: [30, 50, 70, 60, 40, 25, 35, 55, 75, 80, 60, 45, 30, 50, 70, 85, 75, 55, 35, 25]
            },
            { 
                key: 'cardinal', 
                name: 'Northern Cardinal',
                image: 'cardinal.png',
                sound: 'cardinal-bird-call.mp3',
                patternType: 'Clear Whistled Tones',
                description: 'Look for distinct horizontal bands showing pure tones - like clear whistle notes in a row',
                spectrogramPattern: [70, 70, 70, 30, 30, 75, 75, 75, 30, 30, 80, 80, 80, 30, 30, 70, 70, 70, 30, 30]
            },
            { 
                key: 'dove', 
                name: 'Mourning Dove',
                image: 'dove.png',
                sound: 'dove-bird-call-sound.mp3',
                patternType: 'Repeated Cooing',
                description: 'Notice low frequency, consistent pattern - like a gentle, repeating coo sound at the same pitch',
                spectrogramPattern: [40, 45, 50, 45, 40, 20, 40, 45, 50, 45, 40, 20, 40, 45, 50, 45, 40, 20, 40, 20]
            },
            { 
                key: 'sparrow', 
                name: 'House Sparrow',
                image: 'sparrow.png',
                sound: 'sparrow-sound-effect.mp3',
                patternType: 'Short Chirps',
                description: 'See brief vertical marks - quick chirps that don\'t last long, like "cheep cheep cheep"',
                spectrogramPattern: [60, 40, 20, 10, 65, 45, 20, 10, 70, 50, 20, 10, 60, 40, 20, 10, 65, 45, 20, 10]
            },
            { 
                key: 'bluejay', 
                name: 'Blue Jay',
                image: 'bluejay.png',
                sound: 'blue-jay-sounds.mp3',
                patternType: 'Harsh Varied Calls',
                description: 'Notice wide frequency range with complex patterns - loud, harsh calls that cover lots of pitches',
                spectrogramPattern: [40, 60, 85, 90, 70, 50, 30, 45, 70, 95, 85, 60, 35, 50, 80, 90, 75, 50, 30, 20]
            },
            { 
                key: 'redwinged', 
                name: 'Red-winged Blackbird',
                image: 'redwinged.png',
                sound: 'red-winged-blackbird-sound.mp3',
                patternType: 'Metallic Trill',
                description: 'Look for complex harmonics - multiple layers of sound creating a metallic, buzzy quality',
                spectrogramPattern: [50, 55, 60, 65, 70, 75, 80, 85, 90, 85, 80, 75, 70, 65, 60, 55, 50, 45, 40, 35]
            },
            { 
                key: 'woodpecker', 
                name: 'Downy Woodpecker',
                image: 'woodpecker.png',
                sound: 'woodpecker-sounds.mp3',
                patternType: 'Drumming Rhythm',
                description: 'See regular intervals - evenly spaced sounds like tapping on wood in a steady beat',
                spectrogramPattern: [80, 20, 10, 10, 80, 20, 10, 10, 80, 20, 10, 10, 80, 20, 10, 10, 80, 20, 10, 10]
            },
            { 
                key: 'raven', 
                name: 'Common Raven',
                image: 'raven.png',
                sound: 'raven-sounds.mp3',
                patternType: 'Deep Croaks',
                description: 'Notice low, thick bands - deep sounds that show up mostly at the bottom of the spectrogram',
                spectrogramPattern: [30, 35, 40, 35, 30, 25, 30, 35, 40, 35, 30, 25, 30, 35, 40, 35, 30, 25, 20, 15]
            },
            { 
                key: 'goose', 
                name: 'Canada Goose',
                image: 'goose.png',
                sound: 'goose-sounds.mp3',
                patternType: 'Honking Pulses',
                description: 'Look for medium frequency pulses - distinct bursts of sound like "honk" calls',
                spectrogramPattern: [55, 60, 65, 60, 55, 30, 20, 55, 60, 65, 60, 55, 30, 20, 55, 60, 65, 60, 55, 30]
            }
        ];
        
        // Randomly select 4 birds for this session
        this.sessionBirds = this.selectRandomBirds(4);
        console.log('🎨 Pattern Matching - Selected birds:', this.sessionBirds.map(b => b.name));
        
        // Questions for each phase
        this.learningQuestions = [];
        this.practiceQuestions = [];
        this.masteryQuestions = [];
        
        // Audio management
        this.audioPlayers = new Map();
        this.currentAudio = null;
    }
    
    /**
     * Initialize the challenge
     */
    async initialize() {
        console.log('🎨 Initializing Pattern Matching Challenge...');
        
        // Always start fresh
        this.clearState();
        this.generateQuestions();
        console.log('🔄 Starting fresh challenge (auto-reset)');
        
        // Build UI
        this.buildUI();
        
        // Preload audio
        await this.preloadAudio();
        
        // Start with learning phase
        this.state.currentPhase = 'learning';
        this.startCurrentPhase();
        
        console.log('✅ Challenge initialized - Fresh start');
    }
    
    /**
     * Randomly select N birds
     */
    selectRandomBirds(count) {
        const shuffled = [...this.allAvailableBirds].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }
    
    /**
     * Get bird data by key
     */
    getBirdData(birdKey) {
        let bird = this.sessionBirds.find(b => b.key === birdKey);
        if (!bird) {
            bird = this.allAvailableBirds.find(b => b.key === birdKey);
        }
        if (!bird) {
            console.error('❌ Bird not found:', birdKey);
            return null;
        }
        return bird;
    }
    
    /**
     * Generate questions for all phases
     */
    generateQuestions() {
        const sessionBirdKeys = this.sessionBirds.map(b => b.key);
        
        // Learning: Show each of the 4 session birds
        this.learningQuestions = this.shuffle([...sessionBirdKeys]);
        
        // Practice: 6 questions with varied difficulty
        this.practiceQuestions = [
            { bird: sessionBirdKeys[0], difficulty: 'easy' },
            { bird: sessionBirdKeys[1], difficulty: 'easy' },
            { bird: sessionBirdKeys[2], difficulty: 'medium' },
            { bird: sessionBirdKeys[3], difficulty: 'medium' },
            { bird: sessionBirdKeys[0], difficulty: 'hard' },
            { bird: sessionBirdKeys[1], difficulty: 'hard' }
        ];
        this.practiceQuestions = this.shuffle(this.practiceQuestions);
        
        // Mastery: Session birds + 1 new bird
        const newBird = this.allAvailableBirds.find(b => !sessionBirdKeys.includes(b.key));
        this.masteryQuestions = [
            { bird: sessionBirdKeys[0], difficulty: 'hard' },
            { bird: sessionBirdKeys[1], difficulty: 'hard' },
            { bird: sessionBirdKeys[2], difficulty: 'hard' },
            { bird: sessionBirdKeys[3], difficulty: 'hard' },
            { bird: newBird ? newBird.key : sessionBirdKeys[0], difficulty: 'hard' }
        ];
        this.masteryQuestions = this.shuffle(this.masteryQuestions);
        
        console.log('📝 Pattern questions generated');
    }
    
    /**
     * Build main UI
     */
    buildUI() {
        const modal = document.getElementById('activityModal');
        if (!modal) {
            console.error('❌ Modal not found');
            return;
        }
        
        // Hide default modal elements
        const defaultCloseBtn = document.getElementById('closeModal');
        if (defaultCloseBtn) defaultCloseBtn.style.display = 'none';
        
        const modalHeader = modal.querySelector('.modal-header');
        if (modalHeader) modalHeader.style.display = 'none';
        
        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            modalContent.style.padding = '0';
            modalContent.style.maxWidth = 'none';
            modalContent.style.width = '100%';
            modalContent.style.height = '100%';
            modalContent.style.background = 'transparent';
        }
        
        // Create content container
        const modalBody = document.getElementById('modalBody');
        if (modalBody) {
            modalBody.style.padding = '0';
            modalBody.innerHTML = `
                <div class="pattern-matching-challenge">
                    <!-- Top Navigation Bar -->
                    <div class="detective-modal-nav">
                        <div class="detective-modal-brand">
                            <div class="detective-modal-brand-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" style="color: #9C27B0;">
                                    <path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/>
                                </svg>
                            </div>
                            <div class="detective-modal-brand-text">
                                <div class="detective-modal-brand-title">Pattern Matching</div>
                                <div class="detective-modal-brand-subtitle">Spectrogram Master</div>
                            </div>
                        </div>
                        
                        <div class="detective-modal-stats">
                            <div class="detective-stat-item">
                                <div class="detective-stat-label">Progress</div>
                                <div class="detective-stat-value" id="patternProgressText">0%</div>
                            </div>
                            <div class="detective-stat-item">
                                <div class="detective-stat-label">Score</div>
                                <div class="detective-stat-value" id="patternScoreText">0</div>
                            </div>
                        </div>
                        
                        <div class="detective-modal-actions">
                            <button class="detective-close-btn" onclick="window.patternMatchingV2.closeChallenge()" title="Exit Challenge">
                                ×
                            </button>
                        </div>
                        
                        <!-- Mini Progress Bar -->
                        <div class="detective-mini-progress">
                            <div class="detective-mini-progress-fill" id="patternProgressFill" style="width: 0%;"></div>
                        </div>
                    </div>
                    
                    <!-- Scrollable Content Area -->
                    <div class="detective-modal-content">
                        <div class="detective-content-wrapper" id="patternContent">
                            <!-- Content will be dynamically inserted here -->
                        </div>
                    </div>
                </div>
            `;
        }
        
        // Show modal
        modal.classList.add('show');
        modal.style.display = 'flex';
    }
    
    /**
     * Start current phase
     */
    startCurrentPhase() {
        this.state.phaseStartTime = Date.now();
        
        switch (this.state.currentPhase) {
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
    
    /**
     * PHASE 1: LEARNING
     */
    startLearningPhase() {
        this.state.currentQuestion = 0;
        this.renderLearningMode();
        this.updateProgress();
    }
    
    renderLearningMode() {
        const content = document.getElementById('patternContent');
        const birdKey = this.learningQuestions[this.state.currentQuestion];
        const bird = this.getBirdData(birdKey);
        
        if (!bird) {
            console.error('Bird not found:', birdKey);
            return;
        }
        
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.learningQuestions.length;
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="pattern-phase-indicator">
                <div class="pattern-phase-badge">Phase 1 of 4 - Learning (${questionNum}/${totalQuestions})</div>
                <h3 class="pattern-phase-title">Learn the Patterns</h3>
                <p class="pattern-phase-description">
                    Study each bird's unique sound pattern. Look at the spectrogram while listening!
                </p>
            </div>
            
            <!-- Bird Learning Card -->
            <div class="pattern-learning-card">
                <div class="pattern-bird-header">
                    <img src="assets/img/bird-images/${bird.image}" alt="${bird.name}" class="pattern-bird-image">
                    <div class="pattern-bird-info">
                        <h4 class="pattern-bird-name">${bird.name}</h4>
                        <span class="pattern-bird-pattern-type">${bird.patternType}</span>
                    </div>
                </div>
                
                <!-- Spectrogram Visualization -->
                <div class="pattern-spectrogram-container">
                    <div class="pattern-spectrogram-label">
                        <span>Frequency (Hz)</span>
                        <span>Time (seconds)</span>
                    </div>
                    <div class="pattern-spectrogram" id="learningSpectrogram">
                        ${this.generateSpectrogram(bird.spectrogramPattern)}
                    </div>
                    <div class="pattern-time-axis">
                        <span>0s</span>
                        <span>1s</span>
                        <span>2s</span>
                        <span>3s</span>
                        <span>4s</span>
                        <span>5s</span>
                    </div>
                </div>
                
                <!-- Pattern Description -->
                <div class="pattern-description-box">
                    <div class="pattern-description-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                        </svg>
                        What to Listen For
                    </div>
                    <p class="pattern-description-text">${bird.description}</p>
                </div>
                
                <!-- Audio Player -->
                <div class="pattern-audio-player">
                    <button class="pattern-play-btn" id="playLearningSound">
                        ▶
                    </button>
                    <div class="pattern-waveform" id="learningWaveform">
                        ${this.generateWaveform(bird.spectrogramPattern)}
                    </div>
                </div>
                
                <!-- Navigation -->
                <div style="display: flex; justify-content: space-between; margin-top: var(--pattern-space-xl);">
                    ${questionNum > 1 ? `
                        <button class="pattern-btn pattern-btn-secondary" onclick="window.patternMatchingV2.prevLearningBird()">
                            ← Previous Bird
                        </button>
                    ` : '<div></div>'}
                    
                    <button class="pattern-btn pattern-btn-primary" onclick="window.patternMatchingV2.nextLearningBird()">
                        ${questionNum < totalQuestions ? 'Next Bird →' : 'Start Practice →'}
                    </button>
                </div>
            </div>
        `;
        
        // Attach audio functionality
        setTimeout(() => {
            this.attachLearningAudio(birdKey);
        }, 100);
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    generateSpectrogram(pattern) {
        return pattern.map((height, index) => `
            <div class="pattern-spectrogram-bar" data-index="${index}" style="height: ${Math.min(height, 100)}%"></div>
        `).join('');
    }
    
    generateWaveform(pattern) {
        const simplified = pattern.filter((_, i) => i % 2 === 0); // Use every other value
        return simplified.map(height => `
            <div class="pattern-waveform-bar" style="height: ${Math.min(height, 100)}%"></div>
        `).join('');
    }
    
    attachLearningAudio(birdKey) {
        const btn = document.getElementById('playLearningSound');
        const waveform = document.getElementById('learningWaveform');
        const spectrogram = document.getElementById('learningSpectrogram');
        
        if (!btn) return;
        
        btn.addEventListener('click', async () => {
            const audio = await this.getAudio(birdKey);
            
            if (this.currentAudio && this.currentAudio !== audio) {
                this.currentAudio.pause();
                this.currentAudio.currentTime = 0;
            }
            
            if (audio.paused) {
                audio.play();
                btn.textContent = '⏸';
                btn.classList.add('playing');
                this.currentAudio = audio;
                
                // Animate waveform and spectrogram
                if (waveform) {
                    const bars = waveform.querySelectorAll('.pattern-waveform-bar');
                    bars.forEach((bar, i) => {
                        setTimeout(() => {
                            bar.classList.add('playing');
                            setTimeout(() => bar.classList.remove('playing'), 300);
                        }, i * 100);
                    });
                }
                
                if (spectrogram) {
                    const bars = spectrogram.querySelectorAll('.pattern-spectrogram-bar');
                    const duration = audio.duration || 5;
                    bars.forEach((bar, i) => {
                        setTimeout(() => {
                            bar.classList.add('active');
                            setTimeout(() => bar.classList.remove('active'), 200);
                        }, (i / bars.length) * duration * 1000);
                    });
                }
            } else {
                audio.pause();
                btn.textContent = '▶';
                btn.classList.remove('playing');
            }
            
            audio.onended = () => {
                btn.textContent = '▶';
                btn.classList.remove('playing');
            };
        });
    }
    
    nextLearningBird() {
        if (this.state.currentQuestion < this.learningQuestions.length - 1) {
            this.state.currentQuestion++;
            this.renderLearningMode();
            this.updateProgress();
        } else {
            // Move to practice phase
            this.state.currentPhase = 'practice';
            this.state.currentQuestion = 0;
            this.startCurrentPhase();
        }
    }
    
    prevLearningBird() {
        if (this.state.currentQuestion > 0) {
            this.state.currentQuestion--;
            this.renderLearningMode();
            this.updateProgress();
        }
    }
    
    /**
     * PHASE 2: PRACTICE
     */
    startPracticePhase() {
        this.state.currentQuestion = 0;
        this.state.phaseStartTime = Date.now();
        this.renderPracticeQuestion();
        this.updateProgress();
    }
    
    renderPracticeQuestion() {
        const content = document.getElementById('patternContent');
        const questionData = this.practiceQuestions[this.state.currentQuestion];
        const correctBird = this.getBirdData(questionData.bird);
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.practiceQuestions.length;
        
        // Generate 4 options (correct + 3 random)
        const options = this.generateOptions(questionData.bird, 4);
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="pattern-phase-indicator">
                <div class="pattern-phase-badge">Phase 2 of 4 - Practice (${questionNum}/${totalQuestions})</div>
                <h3 class="pattern-phase-title">Match the Pattern</h3>
                <p class="pattern-phase-description">
                    Listen to the bird sound, then select the matching spectrogram pattern!
                </p>
            </div>
            
            <!-- Question Card -->
            <div class="pattern-question-card">
                <div class="pattern-question-header">
                    <div class="pattern-question-number">Question ${questionNum} of ${totalQuestions}</div>
                </div>
                
                <!-- Audio Player -->
                <div class="pattern-audio-player">
                    <button class="pattern-play-btn" id="playPracticeSound">
                        ▶
                    </button>
                    <div class="pattern-waveform" id="practiceWaveform">
                        ${this.generateWaveform(correctBird.spectrogramPattern)}
                    </div>
                    <div class="pattern-play-count">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                        Unlimited Plays
                    </div>
                </div>
                
                <!-- Options Grid -->
                <div class="pattern-options-grid" id="practiceOptions">
                    ${options.map((birdKey, index) => this.renderPatternOption(birdKey, index)).join('')}
                </div>
            </div>
        `;
        
        // Attach audio and click handlers
        setTimeout(() => {
            this.attachPracticeAudio(questionData.bird);
            this.attachPracticeOptionListeners(questionData.bird);
        }, 100);
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    renderPatternOption(birdKey, index) {
        const bird = this.getBirdData(birdKey);
        const labels = ['A', 'B', 'C', 'D'];
        
        return `
            <div class="pattern-option-card" data-bird="${birdKey}">
                <div class="pattern-option-label">${labels[index]}</div>
                <div class="pattern-spectrogram-container" style="margin: 0;">
                    <div class="pattern-spectrogram" style="height: 150px;">
                        ${this.generateSpectrogram(bird.spectrogramPattern)}
                    </div>
                </div>
            </div>
        `;
    }
    
    attachPracticeAudio(birdKey) {
        const btn = document.getElementById('playPracticeSound');
        if (!btn) return;
        
        btn.addEventListener('click', async () => {
            const audio = await this.getAudio(birdKey);
            
            if (this.currentAudio && this.currentAudio !== audio) {
                this.currentAudio.pause();
                this.currentAudio.currentTime = 0;
            }
            
            if (audio.paused) {
                audio.play();
                btn.textContent = '⏸';
                btn.classList.add('playing');
                this.currentAudio = audio;
            } else {
                audio.pause();
                btn.textContent = '▶';
                btn.classList.remove('playing');
            }
            
            audio.onended = () => {
                btn.textContent = '▶';
                btn.classList.remove('playing');
            };
        });
    }
    
    attachPracticeOptionListeners(correctBird) {
        const options = document.querySelectorAll('.pattern-option-card');
        
        options.forEach(option => {
            option.addEventListener('click', () => {
                const selectedBird = option.dataset.bird;
                
                // Visual selection
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
                
                // Check answer after brief delay
                setTimeout(() => {
                    this.checkPracticeAnswer(correctBird, selectedBird);
                }, 500);
            });
        });
    }
    
    checkPracticeAnswer(correct, selected) {
        const isCorrect = correct === selected;
        
        // Update stats
        this.state.totalQuestions++;
        if (isCorrect) {
            this.state.correctAnswers++;
            this.state.score += 50;
        }
        
        this.state.answers.push({
            phase: 'practice',
            correct,
            selected,
            isCorrect,
            points: isCorrect ? 50 : 0
        });
        
        // Show feedback
        this.showPracticeFeedback(isCorrect, correct, selected);
        
        // Update score display
        this.updateProgress();
    }
    
    showPracticeFeedback(isCorrect, correctBird, selectedBird) {
        const correctData = this.getBirdData(correctBird);
        const selectedData = this.getBirdData(selectedBird);
        
        const modal = document.createElement('div');
        modal.className = 'pattern-feedback-modal';
        modal.innerHTML = `
            <div class="pattern-feedback-content">
                <div class="pattern-feedback-icon">${isCorrect ? '🎉' : '💭'}</div>
                <h3 class="pattern-feedback-title ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? 'Excellent!' : 'Not Quite'}
                </h3>
                <p class="pattern-feedback-message">
                    ${isCorrect 
                        ? `You correctly identified the ${correctData.name}! Great pattern recognition!`
                        : `That was the ${selectedData.name}, but the correct answer was ${correctData.name}.`
                    }
                </p>
                
                ${!isCorrect ? `
                    <div class="pattern-comparison">
                        <div class="pattern-comparison-item">
                            <div class="pattern-comparison-label">Your Selection</div>
                            <div class="pattern-spectrogram-container" style="margin-top: 8px;">
                                <div class="pattern-spectrogram" style="height: 120px;">
                                    ${this.generateSpectrogram(selectedData.spectrogramPattern)}
                                </div>
                            </div>
                            <p style="margin-top: 8px; font-size: 0.85rem; color: #666;">
                                ${selectedData.name}
                            </p>
                        </div>
                        <div class="pattern-comparison-item">
                            <div class="pattern-comparison-label">Correct Answer</div>
                            <div class="pattern-spectrogram-container" style="margin-top: 8px;">
                                <div class="pattern-spectrogram" style="height: 120px;">
                                    ${this.generateSpectrogram(correctData.spectrogramPattern)}
                                </div>
                            </div>
                            <p style="margin-top: 8px; font-size: 0.85rem; color: #666;">
                                ${correctData.name}
                            </p>
                        </div>
                    </div>
                ` : ''}
                
                <div style="text-align: center; margin-top: var(--pattern-space-xl);">
                    <button class="pattern-btn pattern-btn-primary" onclick="this.closest('.pattern-feedback-modal').remove(); window.patternMatchingV2.nextPracticeQuestion();">
                        ${this.state.currentQuestion < this.practiceQuestions.length - 1 ? 'Next Question' : 'Continue to Mastery'}
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Confetti for correct answers
        if (isCorrect && window.ConfettiCelebration) {
            new window.ConfettiCelebration().celebrate();
        }
    }
    
    nextPracticeQuestion() {
        if (this.state.currentQuestion < this.practiceQuestions.length - 1) {
            this.state.currentQuestion++;
            this.renderPracticeQuestion();
        } else {
            // Move to mastery phase
            this.state.currentPhase = 'mastery';
            this.state.currentQuestion = 0;
            this.startCurrentPhase();
        }
    }
    
    /**
     * PHASE 3: MASTERY
     * (Similar structure to practice but with timer and limited plays)
     */
    startMasteryPhase() {
        this.state.currentQuestion = 0;
        this.state.playsRemaining = 3;
        this.state.timeRemaining = 45;
        this.renderMasteryQuestion();
        this.updateProgress();
    }
    
    renderMasteryQuestion() {
        const content = document.getElementById('patternContent');
        const questionData = this.masteryQuestions[this.state.currentQuestion];
        const correctBird = this.getBirdData(questionData.bird);
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.masteryQuestions.length;
        
        // Reset for new question
        this.state.playsRemaining = 3;
        this.state.timeRemaining = 45;
        
        // Generate 4 options
        const options = this.generateOptions(questionData.bird, 4);
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="pattern-phase-indicator" style="background: linear-gradient(135deg, #FF6F00 0%, #FF8C42 100%);">
                <div class="pattern-phase-badge">Phase 3 of 4 - Mastery (${questionNum}/${totalQuestions})</div>
                <h3 class="pattern-phase-title">Pattern Detective</h3>
                <p class="pattern-phase-description">
                    Advanced challenge! Limited plays and time. Show what you've learned!
                </p>
            </div>
            
            <!-- Question Card -->
            <div class="pattern-question-card">
                <div class="pattern-question-header">
                    <div class="pattern-question-number">Challenge ${questionNum} of ${totalQuestions}</div>
                    <div class="pattern-timer" id="masteryTimer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/>
                        </svg>
                        <span id="timerDisplay">0:45</span>
                    </div>
                </div>
                
                <!-- Audio Player -->
                <div class="pattern-audio-player">
                    <button class="pattern-play-btn" id="playMasterySound">
                        ▶
                    </button>
                    <div class="pattern-waveform" id="masteryWaveform">
                        ${this.generateWaveform(correctBird.spectrogramPattern)}
                    </div>
                    <div class="pattern-play-count" id="playsCounter">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                        <span id="playsText">3 plays left</span>
                    </div>
                </div>
                
                <!-- Options Grid -->
                <div class="pattern-options-grid" id="masteryOptions">
                    ${options.map((birdKey, index) => this.renderPatternOption(birdKey, index)).join('')}
                </div>
            </div>
        `;
        
        // Start timer
        this.startMasteryTimer();
        
        // Attach audio and click handlers
        setTimeout(() => {
            this.attachMasteryAudio(questionData.bird);
            this.attachMasteryOptionListeners(questionData.bird);
        }, 100);
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    startMasteryTimer() {
        if (this.state.timerInterval) {
            clearInterval(this.state.timerInterval);
        }
        
        this.state.timerInterval = setInterval(() => {
            this.state.timeRemaining--;
            
            const minutes = Math.floor(this.state.timeRemaining / 60);
            const seconds = this.state.timeRemaining % 60;
            const display = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            
            const timerDisplay = document.getElementById('timerDisplay');
            const timerEl = document.getElementById('masteryTimer');
            
            if (timerDisplay) {
                timerDisplay.textContent = display;
            }
            
            if (this.state.timeRemaining <= 10 && timerEl) {
                timerEl.classList.add('warning');
            }
            
            if (this.state.timeRemaining <= 0) {
                clearInterval(this.state.timerInterval);
                // Auto-submit with no answer
                this.checkMasteryAnswer(this.masteryQuestions[this.state.currentQuestion].bird, null);
            }
        }, 1000);
    }
    
    attachMasteryAudio(birdKey) {
        const btn = document.getElementById('playMasterySound');
        const playsText = document.getElementById('playsText');
        
        if (!btn) return;
        
        btn.addEventListener('click', async () => {
            if (this.state.playsRemaining <= 0) {
                alert('No plays remaining!');
                return;
            }
            
            const audio = await this.getAudio(birdKey);
            
            if (this.currentAudio && this.currentAudio !== audio) {
                this.currentAudio.pause();
                this.currentAudio.currentTime = 0;
            }
            
            if (audio.paused) {
                this.state.playsRemaining--;
                if (playsText) {
                    playsText.textContent = `${this.state.playsRemaining} ${this.state.playsRemaining === 1 ? 'play' : 'plays'} left`;
                }
                
                audio.play();
                btn.textContent = '⏸';
                btn.classList.add('playing');
                this.currentAudio = audio;
            } else {
                audio.pause();
                btn.textContent = '▶';
                btn.classList.remove('playing');
            }
            
            audio.onended = () => {
                btn.textContent = '▶';
                btn.classList.remove('playing');
            };
        });
    }
    
    attachMasteryOptionListeners(correctBird) {
        const options = document.querySelectorAll('.pattern-option-card');
        
        options.forEach(option => {
            option.addEventListener('click', () => {
                const selectedBird = option.dataset.bird;
                
                // Visual selection
                options.forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
                
                // Stop timer
                if (this.state.timerInterval) {
                    clearInterval(this.state.timerInterval);
                }
                
                // Check answer
                setTimeout(() => {
                    this.checkMasteryAnswer(correctBird, selectedBird);
                }, 500);
            });
        });
    }
    
    checkMasteryAnswer(correct, selected) {
        const isCorrect = correct === selected;
        const timeTaken = 45 - this.state.timeRemaining;
        const playsUsed = 3 - this.state.playsRemaining;
        
        // Calculate points with bonuses
        let points = 0;
        if (isCorrect) {
            points = 100; // Base points
            if (timeTaken < 20) points += 50; // Speed bonus
            if (playsUsed === 1) points += 30; // Efficiency bonus
        }
        
        // Update stats
        this.state.totalQuestions++;
        if (isCorrect) {
            this.state.correctAnswers++;
            this.state.score += points;
        }
        
        this.state.answers.push({
            phase: 'mastery',
            correct,
            selected,
            isCorrect,
            points,
            timeTaken,
            playsUsed
        });
        
        // Show feedback
        this.showMasteryFeedback(isCorrect, correct, selected, points);
        
        // Update score
        this.updateProgress();
    }
    
    showMasteryFeedback(isCorrect, correctBird, selectedBird, points) {
        const correctData = this.getBirdData(correctBird);
        const selectedData = selectedBird ? this.getBirdData(selectedBird) : null;
        
        const modal = document.createElement('div');
        modal.className = 'pattern-feedback-modal';
        modal.innerHTML = `
            <div class="pattern-feedback-content">
                <div class="pattern-feedback-icon">${isCorrect ? '🎯' : '⏱️'}</div>
                <h3 class="pattern-feedback-title ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? `Amazing! +${points} points` : 'Time to Learn'}
                </h3>
                <p class="pattern-feedback-message">
                    ${isCorrect 
                        ? `Perfect pattern matching! You identified the ${correctData.name}.`
                        : selectedData 
                            ? `You selected ${selectedData.name}, but it was ${correctData.name}.`
                            : `Time ran out! The correct answer was ${correctData.name}.`
                    }
                </p>
                
                <div style="text-align: center; margin-top: var(--pattern-space-xl);">
                    <button class="pattern-btn pattern-btn-primary" onclick="this.closest('.pattern-feedback-modal').remove(); window.patternMatchingV2.nextMasteryQuestion();">
                        ${this.state.currentQuestion < this.masteryQuestions.length - 1 ? 'Next Challenge' : 'See Results'}
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Confetti for correct answers
        if (isCorrect && window.ConfettiCelebration) {
            new window.ConfettiCelebration().celebrate();
        }
    }
    
    nextMasteryQuestion() {
        if (this.state.currentQuestion < this.masteryQuestions.length - 1) {
            this.state.currentQuestion++;
            this.renderMasteryQuestion();
        } else {
            // Move to results
            this.state.currentPhase = 'results';
            this.showResults();
        }
    }
    
    /**
     * PHASE 4: RESULTS
     */
    showResults() {
        const content = document.getElementById('patternContent');
        
        // Calculate statistics
        const accuracy = this.state.totalQuestions > 0 
            ? Math.round((this.state.correctAnswers / this.state.totalQuestions) * 100) 
            : 0;
        
        const level = this.getPerformanceLevel(this.state.score);
        
        // Per-bird breakdown
        const birdStats = {};
        this.state.answers.forEach(answer => {
            if (!birdStats[answer.correct]) {
                birdStats[answer.correct] = { correct: 0, total: 0 };
            }
            birdStats[answer.correct].total++;
            if (answer.isCorrect) {
                birdStats[answer.correct].correct++;
            }
        });
        
        content.innerHTML = `
            <div class="pattern-results-container">
                <div class="pattern-results-header">
                    <div class="pattern-results-icon">🏆</div>
                    <h2 class="pattern-results-title">Challenge Complete!</h2>
                    <div class="pattern-results-score">${this.state.score}</div>
                    <div class="pattern-results-level">${level}</div>
                </div>
                
                <div class="pattern-stats-grid">
                    <div class="pattern-stat-card">
                        <div class="pattern-stat-value">${accuracy}%</div>
                        <div class="pattern-stat-label">Accuracy</div>
                    </div>
                    <div class="pattern-stat-card">
                        <div class="pattern-stat-value">${this.state.correctAnswers}/${this.state.totalQuestions}</div>
                        <div class="pattern-stat-label">Correct Answers</div>
                    </div>
                    <div class="pattern-stat-card">
                        <div class="pattern-stat-value">${this.state.score}</div>
                        <div class="pattern-stat-label">Total Points</div>
                    </div>
                </div>
                
                ${Object.keys(birdStats).length > 0 ? `
                    <div class="pattern-learning-card">
                        <h3 style="font-family: var(--pattern-font-heading); color: var(--pattern-secondary); margin-bottom: var(--pattern-space-lg);">
                            Bird Performance Breakdown
                        </h3>
                        ${Object.keys(birdStats).map(birdKey => {
                            const bird = this.getBirdData(birdKey);
                            const stats = birdStats[birdKey];
                            const acc = Math.round((stats.correct / stats.total) * 100);
                            return `
                                <div style="display: flex; align-items: center; gap: var(--pattern-space-md); margin-bottom: var(--pattern-space-md); padding: var(--pattern-space-md); background: #F5F5F5; border-radius: 12px;">
                                    <img src="assets/img/bird-images/${bird.image}" style="width: 50px; height: 50px; object-fit: contain; border-radius: 8px;">
                                    <div style="flex: 1;">
                                        <div style="font-weight: 700; margin-bottom: 4px;">${bird.name}</div>
                                        <div style="font-size: 0.85rem; color: #666;">${stats.correct}/${stats.total} correct (${acc}%)</div>
                                    </div>
                                    <div style="font-size: 1.5rem;">${acc >= 75 ? '✅' : acc >= 50 ? '📊' : '📝'}</div>
                                </div>
                            `;
                        }).join('')}
                    </div>
                ` : ''}
                
                <div style="display: flex; justify-content: center; gap: var(--pattern-space-lg); margin-top: var(--pattern-space-xl);">
                    <button class="pattern-btn pattern-btn-secondary" onclick="window.patternMatchingV2.closeChallenge()">
                        Exit Challenge
                    </button>
                    <button class="pattern-btn pattern-btn-primary" onclick="window.patternMatchingV2.downloadCertificate()">
                        Download Certificate
                    </button>
                    <button class="pattern-btn pattern-btn-primary" onclick="window.patternMatchingV2.retryChallenge()">
                        Try Again
                    </button>
                </div>
            </div>
        `;
        
        this.updateProgress();
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Clear state after showing results
        setTimeout(() => this.clearState(), 100);
    }
    
    getPerformanceLevel(score) {
        if (score >= 1051) return '🌟 Pattern Master';
        if (score >= 901) return '⭐ Pattern Expert';
        if (score >= 701) return '✨ Skilled Matcher';
        if (score >= 401) return '📚 Learner';
        return '🌱 Novice';
    }
    
    downloadCertificate() {
        const accuracy = this.state.totalQuestions > 0 
            ? Math.round((this.state.correctAnswers / this.state.totalQuestions) * 100) 
            : 0;
        const level = this.getPerformanceLevel(this.state.score);
        const date = new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        // Per-bird breakdown for report
        const birdStats = {};
        this.state.answers.forEach(answer => {
            if (!birdStats[answer.correct]) {
                birdStats[answer.correct] = { correct: 0, total: 0 };
            }
            birdStats[answer.correct].total++;
            if (answer.isCorrect) {
                birdStats[answer.correct].correct++;
            }
        });
        
        // Generate professional certificate HTML
        const certificateHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Pattern Matching Master Certificate</title>
    <style>
        @page { 
            margin: 0.5in; 
            size: letter;
        }
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
            line-height: 1.3;
            color: #333;
            max-width: 100%;
            margin: 0;
            padding: 20px 30px;
            font-size: 11px;
        }
        .header {
            text-align: center;
            border-bottom: 2px solid #9C27B0;
            padding-bottom: 8px;
            margin-bottom: 12px;
        }
        .header h1 {
            color: #9C27B0;
            margin: 0;
            font-size: 20px;
        }
        .header .subtitle {
            color: #666;
            margin-top: 2px;
            font-size: 10px;
        }
        .section {
            margin: 12px 0;
            padding: 8px 12px;
            background: #F9F9F9;
            border-left: 3px solid #9C27B0;
        }
        .section h2 {
            color: #9C27B0;
            font-size: 13px;
            margin: 0 0 6px 0;
        }
        .section p {
            margin: 4px 0;
            font-size: 10px;
        }
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            margin: 10px 0;
        }
        .stat-box {
            background: linear-gradient(135deg, #F3E5F5 0%, #FCE4EC 100%);
            padding: 8px;
            text-align: center;
            border-radius: 6px;
            border: 1px solid #E1BEE7;
        }
        .stat-value {
            font-size: 16px;
            font-weight: bold;
            color: #9C27B0;
            margin-bottom: 2px;
        }
        .stat-label {
            font-size: 9px;
            color: #666;
        }
        .bird-performance {
            margin: 8px 0;
        }
        .bird-row {
            display: flex;
            justify-content: space-between;
            padding: 4px 8px;
            margin: 2px 0;
            background: white;
            border-radius: 4px;
            border: 1px solid #E0E0E0;
            font-size: 10px;
        }
        .achievement-badge {
            background: linear-gradient(135deg, #9C27B0 0%, #E91E63 100%);
            color: white;
            padding: 10px 20px;
            border-radius: 8px;
            text-align: center;
            margin: 12px 0;
            font-size: 14px;
            font-weight: bold;
        }
        .footer {
            text-align: center;
            margin-top: 16px;
            padding-top: 8px;
            border-top: 1px solid #DDD;
            font-size: 9px;
            color: #999;
        }
        .skills-list {
            display: grid;
            grid-template-columns: repeat(2, 1fr);
            gap: 6px;
            margin: 8px 0;
        }
        .skill-item {
            background: white;
            padding: 6px;
            border-radius: 4px;
            border: 1px solid #E1BEE7;
            font-size: 9px;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🎨 Pattern Matching Master - Performance Report</h1>
        <div class="subtitle">Bird Song Pattern Recognition Challenge • ${date}</div>
    </div>
    
    <div class="achievement-badge">
        ${level}
    </div>
    
    <div class="stats-grid">
        <div class="stat-box">
            <div class="stat-value">${this.state.score}</div>
            <div class="stat-label">Total Points</div>
        </div>
        <div class="stat-box">
            <div class="stat-value">${accuracy}%</div>
            <div class="stat-label">Accuracy</div>
        </div>
        <div class="stat-box">
            <div class="stat-value">${this.state.correctAnswers}/${this.state.totalQuestions}</div>
            <div class="stat-label">Correct Answers</div>
        </div>
    </div>
    
    <div class="section">
        <h2>📊 Challenge Summary</h2>
        <p><strong>Total Questions:</strong> ${this.state.totalQuestions} (${this.practiceQuestions.length} Practice + ${this.masteryQuestions.length} Mastery)</p>
        <p><strong>Correct Answers:</strong> ${this.state.correctAnswers}</p>
        <p><strong>Final Score:</strong> ${this.state.score} points</p>
        <p><strong>Performance Level:</strong> ${level}</p>
    </div>
    
    ${Object.keys(birdStats).length > 0 ? `
        <div class="section">
            <h2>🦜 Bird-Specific Performance</h2>
            <div class="bird-performance">
                ${Object.keys(birdStats).map(birdKey => {
                    const bird = this.getBirdData(birdKey);
                    const stats = birdStats[birdKey];
                    const acc = Math.round((stats.correct / stats.total) * 100);
                    return `
                        <div class="bird-row">
                            <span><strong>${bird.name}</strong></span>
                            <span>${stats.correct}/${stats.total} correct (${acc}%)</span>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    ` : ''}
    
    <div class="section">
        <h2>🎯 Skills Demonstrated</h2>
        <div class="skills-list">
            <div class="skill-item">✓ Spectrogram Analysis</div>
            <div class="skill-item">✓ Pattern Recognition</div>
            <div class="skill-item">✓ Auditory Processing</div>
            <div class="skill-item">✓ Visual-Audio Correlation</div>
            <div class="skill-item">✓ Frequency Discrimination</div>
            <div class="skill-item">✓ Temporal Pattern Analysis</div>
        </div>
    </div>
    
    <div class="section">
        <h2>📚 Learning Outcomes Achieved</h2>
        <p>✓ Recognized unique sound patterns in bird vocalizations</p>
        <p>✓ Interpreted spectrogram visualizations of bird calls</p>
        <p>✓ Distinguished between similar vocal patterns</p>
        <p>✓ Applied pattern matching skills under time constraints</p>
        <p>✓ Demonstrated mastery of frequency-time analysis</p>
    </div>
    
    <div class="footer">
        <strong>RobinSong.io Educational Platform</strong><br>
        Pattern Matching Challenge • Certificate of Completion<br>
        This document certifies successful completion of the bird song pattern recognition challenge
    </div>
</body>
</html>
        `;
        
        // Open in new window for printing
        const printWindow = window.open('', '_blank');
        printWindow.document.write(certificateHTML);
        printWindow.document.close();
        
        setTimeout(() => {
            printWindow.print();
        }, 250);
    }
    
    retryChallenge() {
        this.initialize();
    }
    
    /**
     * Helper: Generate options
     */
    generateOptions(correctBird, count) {
        const options = [correctBird];
        const sessionBirdKeys = this.sessionBirds.map(b => b.key);
        const masteryBirdKeys = this.masteryQuestions.map(q => q.bird);
        const allBirdKeys = [...new Set([...sessionBirdKeys, ...masteryBirdKeys])];
        const otherBirds = allBirdKeys.filter(b => b !== correctBird);
        
        while (options.length < count && otherBirds.length > 0) {
            const randomIndex = Math.floor(Math.random() * otherBirds.length);
            options.push(otherBirds.splice(randomIndex, 1)[0]);
        }
        
        return this.shuffle(options);
    }
    
    /**
     * Audio management
     */
    async preloadAudio() {
        console.log('📥 Preloading audio...');
        const allUsedBirds = new Set([
            ...this.learningQuestions,
            ...this.practiceQuestions.map(q => q.bird),
            ...this.masteryQuestions.map(q => q.bird)
        ]);
        
        const promises = Array.from(allUsedBirds).map(async (birdKey) => {
            try {
                const bird = this.getBirdData(birdKey);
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
    
    async getAudio(birdKey) {
        if (this.audioPlayers.has(birdKey)) {
            const audio = this.audioPlayers.get(birdKey);
            audio.currentTime = 0;
            return audio;
        }
        
        const bird = this.getBirdData(birdKey);
        const audio = new Audio(`assets/sounds/bird-sounds/${bird.sound}`);
        this.audioPlayers.set(birdKey, audio);
        return audio;
    }
    
    /**
     * Progress tracking
     */
    updateProgress() {
        // Calculate overall progress (0-100%)
        const totalSteps = 4 + 6 + 5 + 1; // learning + practice + mastery + results
        let completedSteps = 0;
        
        if (this.state.currentPhase === 'learning') {
            completedSteps = this.state.currentQuestion;
        } else if (this.state.currentPhase === 'practice') {
            completedSteps = 4 + this.state.currentQuestion;
        } else if (this.state.currentPhase === 'mastery') {
            completedSteps = 10 + this.state.currentQuestion;
        } else if (this.state.currentPhase === 'results') {
            completedSteps = 16;
        }
        
        const progress = Math.round((completedSteps / totalSteps) * 100);
        
        // Update UI
        const progressText = document.getElementById('patternProgressText');
        const progressFill = document.getElementById('patternProgressFill');
        const scoreText = document.getElementById('patternScoreText');
        
        if (progressText) progressText.textContent = `${progress}%`;
        if (progressFill) progressFill.style.width = `${progress}%`;
        if (scoreText) scoreText.textContent = this.state.score;
    }
    
    /**
     * State management
     */
    saveState() {
        // Optional: Could save progress
    }
    
    loadState() {
        // Optional: Could load saved progress
    }
    
    clearState() {
        localStorage.removeItem('patternMatchingState');
        
        // Reset internal state
        this.state = {
            currentPhase: 'learning',
            currentQuestion: 0,
            score: 0,
            correctAnswers: 0,
            totalQuestions: 0,
            phaseStartTime: Date.now(),
            answers: [],
            playsRemaining: 3,
            timeRemaining: 45,
            timerInterval: null
        };
    }
    
    /**
     * Close challenge
     */
    closeChallenge() {
        if (confirm('Are you sure you want to exit? Your progress will not be saved.')) {
            // Stop any playing audio
            if (this.currentAudio) {
                this.currentAudio.pause();
                this.currentAudio = null;
            }
            
            // Clear timer
            if (this.state.timerInterval) {
                clearInterval(this.state.timerInterval);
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
     * Utility: Shuffle array
     */
    shuffle(array) {
        const newArray = [...array];
        for (let i = newArray.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
        }
        return newArray;
    }
}

// Expose to global scope
window.PatternMatchingV2 = PatternMatchingV2;
console.log('✅ Pattern Matching V2 module loaded');

