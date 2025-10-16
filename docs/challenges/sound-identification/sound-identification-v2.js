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
        
        // ALL available birds with correct image/sound/description mapping
        this.allAvailableBirds = [
            { 
                key: 'robin', 
                name: 'American Robin',
                image: 'robin.png',
                sound: 'robin-sound.mp3',
                description: 'Listen for cheerful, liquid warbling phrases like "cheerily, cheer-up, cheerio" - sounds happy and melodious, often heard at dawn',
                frequency: [300, 500, 700, 600, 400]
            },
            { 
                key: 'cardinal', 
                name: 'Northern Cardinal',
                image: 'cardinal.png',
                sound: 'cardinal-bird-call.mp3',
                description: 'Clear, loud whistled phrases like "birdy-birdy-birdy" or "cheer-cheer-cheer" - sharp and distinct, often from tree tops',
                frequency: [400, 600, 800, 700, 500]
            },
            { 
                key: 'dove', 
                name: 'Mourning Dove',
                image: 'dove.png',
                sound: 'dove-bird-call-sound.mp3',
                description: 'Soft, mournful cooing "coo-OO-oo-oo-oo" - gentle and peaceful, sounds sad but soothing, like a lullaby',
                frequency: [200, 300, 350, 300, 250]
            },
            { 
                key: 'sparrow', 
                name: 'House Sparrow',
                image: 'sparrow.png',
                sound: 'sparrow-sound-effect.mp3',
                description: 'Simple chirping "cheep-cheep-cheep" sounds - short, repetitive notes you hear in cities and neighborhoods',
                frequency: [350, 550, 650, 550, 400]
            },
            { 
                key: 'bluejay', 
                name: 'Blue Jay',
                image: 'bluejay.png',
                sound: 'blue-jay-sounds.mp3',
                description: 'Loud, harsh "jay-jay-jay" calls - sounds almost like screaming or scolding, very noisy and attention-grabbing',
                frequency: [500, 700, 900, 800, 600]
            },
            { 
                key: 'redwinged', 
                name: 'Red-winged Blackbird',
                image: 'redwinged.png',
                sound: 'red-winged-blackbird-sound.mp3',
                description: 'Metallic "konk-la-ree" or "oak-a-lee" call - sounds like a rusty gate, often heard near water or marshes',
                frequency: [400, 650, 850, 700, 500]
            },
            { 
                key: 'woodpecker', 
                name: 'Downy Woodpecker',
                image: 'woodpecker.png',
                sound: 'woodpecker-sounds.mp3',
                description: 'Rapid drumming on trees "rat-a-tat-tat" and sharp "pik" calls - sounds like knocking or tapping on wood',
                frequency: [600, 800, 1000, 900, 700]
            },
            { 
                key: 'raven', 
                name: 'Common Raven',
                image: 'raven.png',
                sound: 'raven-sounds.mp3',
                description: 'Deep, resonant "croak" or "gronk-gronk" - sounds low and guttural, like a hoarse voice or croaking frog',
                frequency: [150, 250, 300, 250, 200]
            },
            { 
                key: 'goose', 
                name: 'Canada Goose',
                image: 'goose.png',
                sound: 'goose-sounds.mp3',
                description: 'Loud honking "ah-honk" calls - sounds like a car horn, especially when flying in V-formation',
                frequency: [250, 400, 500, 400, 300]
            }
        ];
        
        // Randomly select 4 birds for this session (rotates each time)
        this.sessionBirds = this.selectRandomBirds(4);
        console.log('🎲 Selected birds for this session:', this.sessionBirds.map(b => b.name));
        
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
        
        // Always start fresh - reset any saved state
        this.clearState();
        this.generateQuestions();
        console.log('🔄 Starting fresh challenge (auto-reset)');
        
        // Build UI
        this.buildUI();
        
        // Preload audio in background (don't wait for it)
        this.preloadAudio();
        
        // Always start with learning phase immediately
        this.state.currentPhase = 'learning';
        this.startCurrentPhase();
        
        console.log('✅ Challenge initialized - Fresh start');
    }
    
    /**
     * Randomly select N birds from all available birds
     */
    selectRandomBirds(count) {
        const shuffled = [...this.allAvailableBirds].sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }
    
    /**
     * Get bird data by key - ensures correct image/sound mapping
     */
    getBirdData(birdKey) {
        // First check session birds
        let bird = this.sessionBirds.find(b => b.key === birdKey);
        
        // If not in session, check all available (for variety in practice/mastery)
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
        
        // Learning phase: Show each of the 4 session birds once
        this.learningQuestions = this.shuffle([...sessionBirdKeys]);
        
        // Practice phase: Use session birds with varied difficulty (6 questions)
        this.practiceQuestions = [
            { bird: sessionBirdKeys[0], difficulty: 'easy' },
            { bird: sessionBirdKeys[1], difficulty: 'easy' },
            { bird: sessionBirdKeys[2], difficulty: 'medium' },
            { bird: sessionBirdKeys[3], difficulty: 'medium' },
            { bird: sessionBirdKeys[0], difficulty: 'medium' },
            { bird: sessionBirdKeys[1], difficulty: 'medium' }
        ];
        this.practiceQuestions = this.shuffle(this.practiceQuestions);
        
        // Mastery phase: Session birds + 1 random new bird for extra challenge (5 questions)
        const newBird = this.allAvailableBirds.find(b => !sessionBirdKeys.includes(b.key));
        this.masteryQuestions = [
            { bird: sessionBirdKeys[0], difficulty: 'hard' },
            { bird: sessionBirdKeys[1], difficulty: 'hard' },
            { bird: sessionBirdKeys[2], difficulty: 'hard' },
            { bird: sessionBirdKeys[3], difficulty: 'hard' },
            { bird: newBird ? newBird.key : sessionBirdKeys[0], difficulty: 'hard' }
        ];
        this.masteryQuestions = this.shuffle(this.masteryQuestions);
        
        console.log('📝 Questions generated:', {
            learning: this.learningQuestions,
            practice: this.practiceQuestions.map(q => q.bird),
            mastery: this.masteryQuestions.map(q => q.bird)
        });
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
        
        // Hide default modal elements
        const defaultCloseBtn = document.getElementById('closeModal');
        if (defaultCloseBtn) {
            defaultCloseBtn.style.display = 'none';
        }
        
        const modalHeader = modal.querySelector('.modal-header');
        if (modalHeader) {
            modalHeader.style.display = 'none';
        }
        
        // Remove any default padding from modal content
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
                <div class="sound-identification-challenge">
                    <!-- Top Navigation Bar (matching Birdsong Detective) -->
                    <div class="detective-modal-nav">
                        <div class="detective-modal-brand">
                            <div class="detective-modal-brand-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" style="color: #2C5530;">
                                    <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
                                    <circle cx="10.5" cy="16.5" r="1.5" fill="#3d7545"/>
                                </svg>
                            </div>
                            <div class="detective-modal-brand-text">
                                <div class="detective-modal-brand-title">Sound Identification</div>
                                <div class="detective-modal-brand-subtitle">Bird Call Master</div>
                            </div>
                        </div>
                        
                        <div class="detective-modal-stats">
                            <div class="detective-stat-item">
                                <div class="detective-stat-label">Progress</div>
                                <div class="detective-stat-value" id="soundProgressText">0%</div>
                            </div>
                        </div>
                        
                        <div class="detective-modal-actions">
                            <button class="detective-close-btn" onclick="window.soundIdentificationV2.closeChallenge()" title="Exit Challenge">
                                ×
                            </button>
                        </div>
                        
                        <!-- Mini Progress Bar -->
                        <div class="detective-mini-progress">
                            <div class="detective-mini-progress-fill" id="soundProgressFill" style="width: 0%;"></div>
                        </div>
                    </div>
                    
                    <!-- Scrollable Content Area -->
                    <div class="detective-modal-content">
                        <div class="detective-content-wrapper" id="soundContent">
                            <!-- Content will be dynamically inserted here -->
                        </div>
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
        const bird = this.getBirdData(birdKey);
        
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
        // Bird-specific soundwave patterns based on actual characteristics
        const birdWaveforms = {
            robin: [20, 45, 70, 85, 75, 60, 40, 25, 35, 55, 80, 90, 80, 55, 30, 20, 40, 65, 75, 65, 45, 25],
            cardinal: [30, 60, 85, 95, 90, 70, 40, 20, 35, 70, 90, 95, 85, 60, 35, 25, 50, 80, 90, 75, 45, 20],
            dove: [40, 50, 55, 60, 65, 70, 75, 70, 65, 60, 55, 50, 45, 50, 55, 60, 55, 50, 45, 40, 35, 30],
            sparrow: [25, 55, 75, 70, 55, 35, 25, 45, 70, 80, 70, 50, 30, 20, 50, 75, 85, 75, 50, 25, 20, 15],
            bluejay: [15, 35, 65, 90, 95, 85, 55, 25, 15, 40, 75, 95, 90, 65, 30, 15, 35, 70, 90, 80, 45, 15],
            redwinged: [30, 50, 70, 85, 90, 85, 70, 50, 35, 55, 80, 95, 90, 75, 50, 30, 45, 70, 80, 70, 45, 25]
        };
        
        // Use bird-specific pattern if frequencies match, otherwise create from input
        let pattern = frequencies && frequencies.length > 0 ? frequencies : [30, 50, 70, 50, 30, 40, 60, 45, 35, 55, 65, 50, 40, 60, 50];
        
        // Try to match to a bird pattern
        if (frequencies && frequencies.length <= 6) {
            // This is from bird.frequency data - use a realistic pattern
            const avgFreq = frequencies.reduce((a, b) => a + b, 0) / frequencies.length;
            if (avgFreq > 500) pattern = birdWaveforms.bluejay || birdWaveforms.cardinal;
            else if (avgFreq > 400) pattern = birdWaveforms.robin || birdWaveforms.redwinged;
            else if (avgFreq > 300) pattern = birdWaveforms.sparrow || birdWaveforms.cardinal;
            else pattern = birdWaveforms.dove;
        }
        
        return pattern.map(height => `
            <div class="sound-waveform-bar" style="height: ${Math.min(height, 100)}%"></div>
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
        const bird = this.getBirdData(birdKey);
        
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
        
        // Get all birds used in this session (excluding the correct one)
        const sessionBirdKeys = this.sessionBirds.map(b => b.key);
        const masteryBirdKeys = this.masteryQuestions.map(q => q.bird);
        const allBirdKeys = [...new Set([...sessionBirdKeys, ...masteryBirdKeys])];
        const otherBirds = allBirdKeys.filter(b => b !== correctBird);
        
        // Add random other birds
        while (options.length < count && otherBirds.length > 0) {
            const randomIndex = Math.floor(Math.random() * otherBirds.length);
            options.push(otherBirds.splice(randomIndex, 1)[0]);
        }
        
        return this.shuffle(options);
    }
    
    generateGenericWaveform() {
        // Generic mystery bird waveform - varied pattern
        const heights = [25, 50, 75, 85, 90, 80, 60, 35, 20, 45, 70, 90, 95, 85, 60, 30, 25, 55, 80, 90, 75, 45, 20];
        return heights.map(height => `
            <div class="sound-waveform-bar" style="height: ${Math.min(height, 100)}%"></div>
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
    
    showFeedback(isCorrect, correctBird, selectedBird) {
        const bird = this.getBirdData(correctBird);
        const selectedBirdData = this.getBirdData(selectedBird);
        
        const modal = document.createElement('div');
        modal.className = 'sound-feedback-modal';
        modal.innerHTML = `
            <div class="sound-feedback-content">
                <div class="sound-feedback-icon">${isCorrect ? '✅' : '❌'}</div>
                <h3 class="sound-feedback-title ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? 'Correct!' : 'Not Quite'}
                </h3>
                <p class="sound-feedback-message">
                    ${isCorrect ? 
                        `Great job! That's the ${bird.name}!` : 
                        `That was the ${bird.name}, not the ${selectedBirdData.name}.`
                    }
                </p>
                
                <div class="sound-feedback-details">
                    <strong>${bird.name} Key Features:</strong>
                    <ul>
                        <li>${bird.description}</li>
                        <li>Found in: ${bird.ecosystem}</li>
                        <li>${bird.behavior}</li>
                    </ul>
                </div>
                
                <button class="sound-btn sound-btn-primary" onclick="window.soundIdentificationV2.closeFeedback()">
                    ${this.state.currentQuestion < this.practiceQuestions.length - 1 ? 'Next Question →' : 'Continue to Mastery →'}
                </button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Add celebration confetti for correct answers
        if (isCorrect && window.ConfettiCelebration) {
            new ConfettiCelebration().celebrate();
        }
    }
    
    closeFeedback() {
        const modal = document.querySelector('.sound-feedback-modal');
        if (modal) {
            modal.remove();
        }
        
        // Move to next question or phase
        this.state.currentQuestion++;
        
        if (this.state.currentQuestion < this.practiceQuestions.length) {
            this.saveState();
            this.renderPracticeQuestion();
            this.updateProgress();
            this.scrollToTop();
        } else {
            // Practice complete, move to mastery
            this.state.phase = 'mastery';
            this.state.currentQuestion = 0;
            this.saveState();
            this.startMasteryPhase();
        }
    }
    
    // ===========================================
    // PHASE 3: MASTERY MODE
    // ===========================================
    
    startMasteryPhase() {
        console.log('🏆 Starting Mastery Phase');
        this.state.phase = 'mastery';
        this.state.phaseStartTime = Date.now();
        this.state.playsRemaining = 3; // Limited plays in mastery
        
        this.renderMasteryQuestion();
        this.updateProgress();
    }
    
    renderMasteryQuestion() {
        const content = document.getElementById('soundContent');
        const questionData = this.masteryQuestions[this.state.currentQuestion];
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.masteryQuestions.length;
        
        // Generate 4 random options including correct answer
        const options = this.generateOptions(questionData.bird, 4);
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="sound-phase-indicator" style="background: linear-gradient(135deg, #FFB347 0%, #FF8C42 100%);">
                <div class="sound-phase-badge">Phase 3 of 3 - Final Challenge</div>
                <h3 class="sound-phase-title">Mastery Mode</h3>
                <p class="sound-phase-description">
                    Test your knowledge! Limited plays and timed questions. Show what you've learned!
                </p>
            </div>
            
            <!-- Question Card -->
            <div class="sound-question-card">
                <div class="sound-question-number">Question ${questionNum} of ${totalQuestions}</div>
                <div class="sound-question-text">Identify this bird call!</div>
                
                <!-- Timer -->
                <div style="text-align: center; margin-bottom: var(--sound-space-lg);">
                    <div style="font-size: 2rem; font-weight: 700; color: var(--sound-accent);" id="masteryTimer">30</div>
                    <div style="font-size: 0.875rem; color: #666;">seconds remaining</div>
                </div>
                
                <!-- Audio Player -->
                <div class="sound-audio-player">
                    <div class="sound-audio-title">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 3v9.28c-.47-.17-.97-.28-1.5-.28C8.01 12 6 14.01 6 16.5S8.01 21 10.5 21c2.31 0 4.2-1.75 4.45-4H15V6h4V3h-7z"/>
                        </svg>
                        Challenge Sound
                    </div>
                    
                    <div class="sound-waveform" id="soundWaveform">
                        ${this.generateGenericWaveform()}
                    </div>
                    
                    <div class="sound-audio-controls">
                        <button class="sound-audio-btn" id="playMasterySound">
                            <span>▶️</span> Play Sound
                        </button>
                    </div>
                    <div class="sound-plays-remaining">
                        Plays remaining: <span id="playsCount">${this.state.playsRemaining}</span>/3
                    </div>
                </div>
                
                <!-- Bird Options -->
                <div class="sound-bird-grid" id="birdOptions">
                    ${options.map(birdKey => this.renderBirdOption(birdKey)).join('')}
                </div>
            </div>
        `;
        
        // Start timer
        this.startMasteryTimer();
        
        // Attach listeners
        setTimeout(() => {
            this.attachMasteryAudio(questionData.bird);
            this.attachMasteryOptionListeners(questionData.bird);
        }, 100);
    }
    
    startMasteryTimer() {
        let timeLeft = 30;
        const timerEl = document.getElementById('masteryTimer');
        
        this.masteryTimer = setInterval(() => {
            timeLeft--;
            if (timerEl) {
                timerEl.textContent = timeLeft;
                
                // Color changes as time runs out
                if (timeLeft <= 10) {
                    timerEl.style.color = 'var(--sound-error)';
                } else if (timeLeft <= 20) {
                    timerEl.style.color = 'var(--sound-accent)';
                }
            }
            
            if (timeLeft <= 0) {
                clearInterval(this.masteryTimer);
                this.checkMasteryAnswer(null, this.masteryQuestions[this.state.currentQuestion].bird);
            }
        }, 1000);
    }
    
    attachMasteryAudio(birdKey) {
        const btn = document.getElementById('playMasterySound');
        const waveform = document.getElementById('soundWaveform');
        const playsCount = document.getElementById('playsCount');
        
        if (!btn) return;
        
        btn.onclick = async () => {
            try {
                if (this.state.playsRemaining <= 0) {
                    alert('No plays remaining!');
                    return;
                }
                
                if (this.currentAudio && !this.currentAudio.paused) {
                    this.currentAudio.pause();
                    this.currentAudio.currentTime = 0;
                    btn.innerHTML = '<span>▶️</span> Play Sound';
                    waveform.classList.remove('playing');
                    return;
                }
                
                const audio = await this.getAudio(birdKey);
                this.currentAudio = audio;
                
                this.state.playsRemaining--;
                if (playsCount) playsCount.textContent = this.state.playsRemaining;
                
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
    
    attachMasteryOptionListeners(correctBird) {
        const cards = document.querySelectorAll('.sound-bird-card');
        
        cards.forEach(card => {
            card.onclick = () => {
                const selected = card.dataset.bird;
                
                // Stop timer
                if (this.masteryTimer) {
                    clearInterval(this.masteryTimer);
                }
                
                this.checkMasteryAnswer(selected, correctBird);
            };
        });
    }
    
    checkMasteryAnswer(selected, correct) {
        const isCorrect = selected === correct;
        const timeSpent = Date.now() - this.state.phaseStartTime;
        
        // Store attempt
        this.state.attempts.push({
            phase: 'mastery',
            bird: correct,
            selected: selected,
            correct: isCorrect,
            timeSpent: timeSpent,
            playsUsed: 3 - this.state.playsRemaining
        });
        
        // Calculate points
        let points = 0;
        if (isCorrect) {
            points = 20; // Base points
            
            // Bonus for speed (< 15 seconds)
            if (timeSpent < 15000) {
                points += 5;
            }
            
            // Bonus for efficiency (≤ 1 play)
            if (3 - this.state.playsRemaining <= 1) {
                points += 5;
            }
            
            this.state.masteryScore += points;
            this.state.score += points;
        }
        
        // Show feedback
        this.showMasteryFeedback(isCorrect, correct, selected, points);
    }
    
    showMasteryFeedback(isCorrect, correctBird, selectedBird, points) {
        const bird = this.getBirdData(correctBird);
        const selectedBirdData = selectedBird ? this.getBirdData(selectedBird) : null;
        
        const modal = document.createElement('div');
        modal.className = 'sound-feedback-modal';
        modal.innerHTML = `
            <div class="sound-feedback-content">
                <div class="sound-feedback-icon">${isCorrect ? '🏆' : '⏰'}</div>
                <h3 class="sound-feedback-title ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? `Excellent! +${points} points` : selectedBird ? 'Incorrect' : 'Time\'s Up!'}
                </h3>
                <p class="sound-feedback-message">
                    ${isCorrect ? 
                        `Perfect! That's the ${bird.name}!` : 
                        selectedBird ? 
                            `That was the ${bird.name}, not the ${selectedBirdData.name}.` :
                            `Time ran out! The correct answer was ${bird.name}.`
                    }
                </p>
                
                <button class="sound-btn sound-btn-primary" onclick="window.soundIdentificationV2.closeMasteryFeedback()">
                    ${this.state.currentQuestion < this.masteryQuestions.length - 1 ? 'Next Challenge →' : 'See Results →'}
                </button>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        if (isCorrect && window.ConfettiCelebration) {
            new ConfettiCelebration().celebrate();
        }
    }
    
    closeMasteryFeedback() {
        const modal = document.querySelector('.sound-feedback-modal');
        if (modal) {
            modal.remove();
        }
        
        // Move to next question or results
        this.state.currentQuestion++;
        
        if (this.state.currentQuestion < this.masteryQuestions.length) {
            this.state.playsRemaining = 3; // Reset plays for next question
            this.saveState();
            this.renderMasteryQuestion();
            this.updateProgress();
            this.scrollToTop();
        } else {
            // Challenge complete!
            this.state.phase = 'results';
            this.saveState();
            this.showResults();
        }
    }
    
    // ===========================================
    // PHASE 4: RESULTS
    // ===========================================
    
    showResults() {
        console.log('📊 Showing results');
        this.state.phase = 'results';
        
        const totalTime = Date.now() - this.state.timeStarted;
        const totalMinutes = Math.floor(totalTime / 60000);
        const totalSeconds = Math.floor((totalTime % 60000) / 1000);
        
        const totalPossible = 185;
        const percentage = Math.round((this.state.score / totalPossible) * 100);
        
        const level = this.getPerformanceLevel(this.state.score);
        
        const content = document.getElementById('soundContent');
        content.innerHTML = `
            <!-- Success Banner -->
            <div class="sound-phase-indicator" style="background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%);">
                <div class="sound-phase-badge">Challenge Complete!</div>
                <h3 class="sound-phase-title">🎉 Congratulations!</h3>
                <p class="sound-phase-description">
                    You've completed the Sound Identification Master challenge!
                </p>
            </div>
            
            <!-- Results Card -->
            <div class="sound-question-card">
                <h3 style="text-align: center; color: var(--sound-primary); font-family: var(--sound-font-heading); margin-bottom: var(--sound-space-xl);">
                    Your Results
                </h3>
                
                <!-- Score Display -->
                <div style="text-align: center; margin-bottom: var(--sound-space-xl);">
                    <div style="font-size: 4rem; font-weight: 800; color: var(--sound-primary); line-height: 1;">
                        ${this.state.score}
                    </div>
                    <div style="font-size: 1.25rem; color: #666; margin-top: var(--sound-space-sm);">
                        out of ${totalPossible} points (${percentage}%)
                    </div>
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--sound-accent); margin-top: var(--sound-space-md);">
                        ${level.name}
                    </div>
                    <div style="color: #666; margin-top: var(--sound-space-sm);">
                        ${level.message}
                    </div>
                </div>
                
                <!-- Phase Breakdown -->
                <div style="background: rgba(74, 144, 226, 0.05); padding: var(--sound-space-lg); border-radius: 12px; margin-bottom: var(--sound-space-lg);">
                    <h4 style="color: var(--sound-primary); margin-top: 0;">Phase Breakdown</h4>
                    
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: var(--sound-space-md); margin-top: var(--sound-space-md);">
                        <div style="text-align: center; padding: var(--sound-space-md); background: white; border-radius: 8px;">
                            <div style="font-size: 0.875rem; color: #666;">Practice Phase</div>
                            <div style="font-size: 1.75rem; font-weight: 700; color: var(--sound-secondary);">${this.state.practiceScore}</div>
                            <div style="font-size: 0.75rem; color: #999;">out of 60</div>
                        </div>
                        
                        <div style="text-align: center; padding: var(--sound-space-md); background: white; border-radius: 8px;">
                            <div style="font-size: 0.875rem; color: #666;">Mastery Phase</div>
                            <div style="font-size: 1.75rem; font-weight: 700; color: var(--sound-accent);">${this.state.masteryScore}</div>
                            <div style="font-size: 0.75rem; color: #999;">out of 125</div>
                        </div>
                        
                        <div style="text-align: center; padding: var(--sound-space-md); background: white; border-radius: 8px;">
                            <div style="font-size: 0.875rem; color: #666;">Time Spent</div>
                            <div style="font-size: 1.75rem; font-weight: 700; color: var(--sound-primary);">${totalMinutes}:${totalSeconds.toString().padStart(2, '0')}</div>
                            <div style="font-size: 0.75rem; color: #999;">minutes</div>
                        </div>
                    </div>
                </div>
                
                <!-- Bird Performance -->
                ${this.renderBirdPerformance()}
            </div>
            
            <!-- Action Buttons -->
            <div class="sound-btn-container">
                <button class="sound-btn sound-btn-secondary" onclick="window.soundIdentificationV2.retryChallenge()">
                    🔄 Try Again
                </button>
                <button class="sound-btn sound-btn-primary" onclick="window.soundIdentificationV2.downloadReport()">
                    📥 Download Certificate
                </button>
                <button class="sound-btn sound-btn-primary" onclick="window.soundIdentificationV2.closeChallenge()">
                    ✓ Complete
                </button>
            </div>
        `;
        
        this.updateProgress();
        this.scrollToTop();
        
        // Celebration!
        if (window.ConfettiCelebration) {
            setTimeout(() => {
                new ConfettiCelebration().celebrate();
            }, 500);
        }
    }
    
    getPerformanceLevel(score) {
        if (score >= 166) return { name: '🏆 Master', message: 'Outstanding! You have mastered bird sound identification!' };
        if (score >= 141) return { name: '⭐ Expert', message: 'Excellent work! You have expert-level knowledge!' };
        if (score >= 111) return { name: '✨ Proficient', message: 'Great job! You are proficient in bird identification!' };
        if (score >= 61) return { name: '📚 Learner', message: 'Good effort! Keep practicing to improve!' };
        return { name: '🌱 Novice', message: 'Nice start! Try the challenge again to learn more!' };
    }
    
    renderBirdPerformance() {
        const birdStats = {};
        
        // Analyze attempts
        this.state.attempts.forEach(attempt => {
            if (!birdStats[attempt.bird]) {
                birdStats[attempt.bird] = { correct: 0, total: 0 };
            }
            birdStats[attempt.bird].total++;
            if (attempt.correct) {
                birdStats[attempt.bird].correct++;
            }
        });
        
        // Find strengths and weaknesses
        const strengths = [];
        const weaknesses = [];
        
        Object.keys(birdStats).forEach(birdKey => {
            const bird = this.getBirdData(birdKey);
            const stats = birdStats[birdKey];
            const accuracy = stats.total > 0 ? (stats.correct / stats.total) * 100 : 0;
            
            if (accuracy === 100) {
                strengths.push(bird.name);
            } else if (accuracy < 50) {
                weaknesses.push(bird.name);
            }
        });
        
        return `
            <div style="background: rgba(76, 175, 80, 0.05); padding: var(--sound-space-lg); border-radius: 12px;">
                <h4 style="color: var(--sound-primary); margin-top: 0;">Performance Analysis</h4>
                
                ${strengths.length > 0 ? `
                    <div style="margin-bottom: var(--sound-space-md);">
                        <div style="font-weight: 600; color: var(--sound-success); margin-bottom: var(--sound-space-xs);">
                            ✓ Strengths:
                        </div>
                        <div style="color: #666;">
                            You perfectly identified: ${strengths.join(', ')}
                        </div>
                    </div>
                ` : ''}
                
                ${weaknesses.length > 0 ? `
                    <div>
                        <div style="font-weight: 600; color: var(--sound-accent); margin-bottom: var(--sound-space-xs);">
                            💡 Practice Recommended:
                        </div>
                        <div style="color: #666;">
                            Try listening more to: ${weaknesses.join(', ')}
                        </div>
                    </div>
                ` : `
                    <div style="color: var(--sound-success); font-weight: 600;">
                        🌟 Perfect! You identified all birds correctly!
                    </div>
                `}
            </div>
        `;
    }
    
    downloadReport() {
        const level = this.getPerformanceLevel(this.state.score);
        const totalTime = Date.now() - this.state.timeStarted;
        const totalMinutes = Math.floor(totalTime / 60000);
        const totalSeconds = Math.floor((totalTime % 60000) / 1000);
        
        const reportHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Sound Identification Certificate</title>
    <style>
        @page { size: letter; margin: 0.5in; }
        body { font-family: 'Arial', sans-serif; line-height: 1.4; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; }
        .header { text-align: center; border-bottom: 3px solid #2C5530; padding-bottom: 15px; margin-bottom: 20px; }
        .title { font-size: 24px; font-weight: bold; color: #2C5530; margin: 0; }
        .subtitle { font-size: 14px; color: #666; margin: 5px 0 0 0; }
        .certificate { background: linear-gradient(135deg, #E8F5E9 0%, #F8F9FA 100%); border: 2px solid #2C5530; border-radius: 8px; padding: 20px; margin: 20px 0; text-align: center; }
        .achievement { font-size: 32px; font-weight: bold; color: #2C5530; margin: 10px 0; }
        .score { font-size: 48px; font-weight: 800; color: #4A90E2; margin: 10px 0; }
        .level { font-size: 20px; color: #FFB347; font-weight: bold; margin: 10px 0; }
        .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin: 15px 0; }
        .stat-box { background: white; border: 1px solid #E0E0E0; border-radius: 6px; padding: 12px; text-align: center; }
        .stat-label { font-size: 11px; color: #666; margin-bottom: 5px; }
        .stat-value { font-size: 20px; font-weight: bold; color: #2C5530; }
        .footer { margin-top: 20px; padding-top: 15px; border-top: 1px solid #E0E0E0; text-align: center; font-size: 11px; color: #999; }
        .date { margin-top: 10px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="header">
        <h1 class="title">🎵 Bird Sound Identification Master</h1>
        <p class="subtitle">Robin x GLSI Educational Challenge Certificate</p>
    </div>
    
    <div class="certificate">
        <div class="achievement">Certificate of Achievement</div>
        <div class="score">${this.state.score} / 185</div>
        <div class="level">${level.name}</div>
        <p style="margin: 15px 0; color: #666;">${level.message}</p>
        <div class="date">Completed: ${new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
    </div>
    
    <h3 style="color: #2C5530; border-bottom: 2px solid #E0E0E0; padding-bottom: 8px;">Performance Summary</h3>
    
    <div class="grid">
        <div class="stat-box">
            <div class="stat-label">Practice Score</div>
            <div class="stat-value">${this.state.practiceScore}/60</div>
        </div>
        <div class="stat-box">
            <div class="stat-label">Mastery Score</div>
            <div class="stat-value">${this.state.masteryScore}/125</div>
        </div>
        <div class="stat-box">
            <div class="stat-label">Time Spent</div>
            <div class="stat-value">${totalMinutes}:${totalSeconds.toString().padStart(2, '0')}</div>
        </div>
    </div>
    
    <h3 style="color: #2C5530; border-bottom: 2px solid #E0E0E0; padding-bottom: 8px; margin-top: 20px;">Learning Phases Completed</h3>
    <ul style="margin: 10px 0; padding-left: 25px;">
        <li><strong>Phase 1 - Learning Mode:</strong> Studied ${this.learningQuestions.length} bird species</li>
        <li><strong>Phase 2 - Practice Mode:</strong> Completed ${this.practiceQuestions.length} identification challenges</li>
        <li><strong>Phase 3 - Mastery Mode:</strong> Successfully completed ${this.masteryQuestions.length} timed challenges</li>
    </ul>
    
    <div class="footer">
        <p><strong>Robin x Great Lakes Stewardship Initiative</strong></p>
        <p>This certificate recognizes successful completion of the Bird Sound Identification educational challenge, demonstrating understanding of avian species recognition and auditory discrimination skills.</p>
    </div>
</body>
</html>
        `;
        
        // Open print dialog
        const printWindow = window.open('', '_blank');
        printWindow.document.write(reportHTML);
        printWindow.document.close();
        
        setTimeout(() => {
            printWindow.print();
        }, 250);
    }
    
    retryChallenge() {
        if (confirm('Start a new challenge? Your current progress will be reset.')) {
            this.clearState();
            this.state = {
                phase: 'learning',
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
            this.generateQuestions();
            this.startLearningPhase();
        }
    }
    
    scrollToTop() {
        const content = document.getElementById('soundContent');
        if (content) {
            content.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
    
    /**
     * Preload audio files
     */
    async preloadAudio() {
        console.log('📥 Preloading audio...');
        
        // Get all unique birds used in this session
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
    
    /**
     * Get audio for a bird
     */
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

