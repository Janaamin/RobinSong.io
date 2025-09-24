// Robin x GLSI Educators Interactive Activities
// Comprehensive Bird Learning Game with Gamification and Curriculum Alignment

class BirdLearningGame {
    constructor() {
        this.score = 0;
        this.xp = 0;
        this.streak = 0;
        this.badges = [];
        this.currentActivity = null;
        this.audioContext = null;
        this.soundMap = new Map();
        this.currentStep = 0;
        this.maxSteps = 5;
        this.hypothesisSubmitted = false;
        this.mysterySoundPlayed = false;
        this.currentComparisonAudio = null;
        
        // Randomization system
        this.currentMysteryBird = null;
        this.usedBirds = [];
        
        // Progress tracking for all activities
        this.lessonProgress = {
            birdsongDetective: { completed: false, score: 0, stepsCompleted: 0 },
            soundIdentification: { completed: false, score: 0, questionsAnswered: 0 },
            patternMatching: { completed: false, score: 0, patternsMatched: 0 },
            soundMapping: { completed: false, score: 0, soundsPlaced: 0 },
            habitatExplorer: { completed: false, score: 0, habitatsExplored: 0 }
        };
        
        // Enhanced bird data aligned with curriculum
        this.birdData = {
            robin: { 
                name: 'American Robin', 
                sound: 'robin-sound.mp3', 
                image: 'robin.png',
                color: '#FF6B6B', 
                habitat: 'forest',
                description: 'Cheerful, liquid song that sounds like "cheerily, cheer up, cheer up, cheerily, cheer up"',
                ecosystem: 'Forest edge and open woodlands',
                behavior: 'Ground forager, builds cup nests',
                frequency: [330, 392, 440, 392, 330]
            },
            cardinal: { 
                name: 'Northern Cardinal', 
                sound: 'cardinal-bird-call.mp3', 
                image: 'cardinal.png',
                color: '#C0483A', 
                habitat: 'forest',
                description: 'Clear, whistled song that sounds like "birdy, birdy, birdy"',
                ecosystem: 'Dense shrubs and forest understory',
                behavior: 'Territorial, male sings to defend territory',
                frequency: [440, 523, 659, 523, 440]
            },
            bluejay: { 
                name: 'Blue Jay', 
                sound: 'blue-jay-sounds.mp3', 
                image: 'bluejay.png',
                color: '#2196F3', 
                habitat: 'forest',
                description: 'Loud, harsh "jay jay jay" call',
                ecosystem: 'Mixed woodlands and suburban areas',
                behavior: 'Intelligent, mimics other birds',
                frequency: [523, 659, 784, 659, 523]
            },
            redwinged: { 
                name: 'Red-winged Blackbird', 
                sound: 'red-winged-blackbird-sound.mp3', 
                image: 'redwinged.png',
                color: '#4CAF50', 
                habitat: 'wetland',
                description: 'Distinctive "conk-la-ree" call with metallic trill',
                ecosystem: 'Wetlands, marshes, and cattail areas',
                behavior: 'Territorial, males display red shoulder patches',
                frequency: [330, 392, 440, 523, 659]
            },
            sparrow: { 
                name: 'House Sparrow', 
                sound: 'sparrow-sound-effect.mp3', 
                image: 'sparrow.png',
                color: '#96CEB4', 
                habitat: 'urban',
                description: 'Simple chirp and chatter',
                ecosystem: 'Urban areas and human settlements',
                behavior: 'Social, lives in flocks',
                frequency: [392, 440, 392, 440]
            },
            dove: { 
                name: 'Mourning Dove', 
                sound: 'dove-bird-call-sound.mp3', 
                image: 'dove.png',
                color: '#DDA0DD', 
                habitat: 'urban',
                description: 'Soft, mournful "coo-ah, coo, coo, coo"',
                ecosystem: 'Urban areas, parks, and open woodlands',
                behavior: 'Ground feeder, builds flimsy nests',
                frequency: [220, 247, 220, 247, 220]
            },
            goose: { 
                name: 'Canada Goose', 
                sound: 'goose-sounds.mp3', 
                image: 'goose.png',
                color: '#87CEEB', 
                habitat: 'wetland',
                description: 'Loud, honking calls in flight',
                ecosystem: 'Lakes, ponds, and open water areas',
                behavior: 'Migratory, forms V-shaped flocks',
                frequency: [220, 196, 220, 196, 220]
            },
            woodpecker: { 
                name: 'Woodpecker', 
                sound: 'woodpecker-sounds.mp3', 
                image: 'woodpecker.png',
                color: '#8B4513', 
                habitat: 'forest',
                description: 'Distinctive drumming and tapping sounds',
                ecosystem: 'Forests and wooded areas',
                behavior: 'Drills holes in trees for food and nesting',
                frequency: [220, 220, 220, 220, 220]
            },
            raven: { 
                name: 'Common Raven', 
                sound: 'raven-sounds.mp3', 
                image: 'raven.png',
                color: '#2C3E50', 
                habitat: 'forest',
                description: 'Deep, croaking calls and various vocalizations',
                ecosystem: 'Forests, mountains, and open areas',
                behavior: 'Highly intelligent, complex social behavior',
                frequency: [196, 220, 196, 220, 196]
            }
                };
        
        // Initialize bird keys for randomization
        this.allBirdKeys = Object.keys(this.birdData);
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadProgress();
        this.initAudioContext();
        this.createModalSystem();
        this.showProgressDisplay();
        console.log('BirdLearningGame initialized successfully');
    }
    
    initAudioContext() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            console.log('Audio context initialized');
        } catch (e) {
            console.log('Web Audio API not supported:', e);
        }
    }
    
    initWaveformVisualization() {
        const canvas = document.getElementById('waveformCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Draw static waveform
        ctx.strokeStyle = '#8FBC8F';
        ctx.lineWidth = 2;
        ctx.beginPath();
        
        const centerY = height / 2;
        const amplitude = 20;
        
        for (let x = 0; x < width; x += 2) {
            const frequency = 0.02;
            const y = centerY + Math.sin(x * frequency) * amplitude * Math.random();
            
            if (x === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.stroke();
    }
    
    animateWaveform() {
        const canvas = document.getElementById('waveformCanvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        let time = 0;
        
        const animate = () => {
            // Only animate if audio is playing
            if (!this.mysteryAudio || this.mysteryAudio.paused) {
                this.stopWaveformAnimation();
                return;
            }
            
            ctx.clearRect(0, 0, width, height);
            
            // Create bird-like sound wave pattern
            ctx.strokeStyle = '#2d5016';
            ctx.lineWidth = 2;
            ctx.beginPath();
            
            const centerY = height / 2;
            
            // Create multiple frequency components like real bird sounds
            for (let x = 0; x < width; x += 1) {
                let y = centerY;
                
                // Primary frequency (main melody)
                y += Math.sin((x * 0.03) + (time * 0.08)) * 25;
                
                // Secondary frequency (harmonics)
                y += Math.sin((x * 0.06) + (time * 0.12)) * 12;
                
                // Tertiary frequency (trill effect)
                y += Math.sin((x * 0.15) + (time * 0.25)) * 8;
                
                // Add some randomness for natural variation
                y += Math.sin((x * 0.01) + (time * 0.05)) * 5;
                
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            
            ctx.stroke();
            
            // Add subtle background pattern
            ctx.strokeStyle = 'rgba(45, 80, 22, 0.1)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for (let x = 0; x < width; x += 4) {
                const y = centerY + Math.sin((x * 0.02) + (time * 0.03)) * 15;
                if (x === 0) {
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.stroke();
            
            time += 0.1;
            this.waveformAnimation = requestAnimationFrame(animate);
        };
        
        animate();
    }
    
    stopWaveformAnimation() {
        if (this.waveformAnimation) {
            cancelAnimationFrame(this.waveformAnimation);
            this.waveformAnimation = null;
        }
        
        // Reset to static waveform
        this.initWaveformVisualization();
    }
    
    createModalSystem() {
        // Create modal if it doesn't exist
        if (!document.getElementById('activityModal')) {
            const modal = document.createElement('div');
            modal.id = 'activityModal';
            modal.className = 'modal-overlay';
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 id="modalTitle">Interactive Activity</h2>
                        <button class="modal-close" id="closeModal">&times;</button>
                    </div>
                    <div class="modal-body" id="modalBody">
                        <!-- Activity content goes here -->
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }
    }
    
    showProgressDisplay() {
        const progressDisplay = document.getElementById('progressDisplay');
        if (progressDisplay) {
            progressDisplay.classList.add('show');
            this.updateProgressDisplay();
        }
    }
    
    updateProgressDisplay() {
        const xpElement = document.querySelector('.xp-amount');
        const badgeElement = document.querySelector('.badge-count');
        
        if (xpElement) {
            xpElement.textContent = `${this.xp} XP`;
        }
        
        if (badgeElement) {
            badgeElement.textContent = `🏆 ${this.badges.length} badges`;
        }
    }
    
    setupEventListeners() {
        // Activity buttons
        document.querySelectorAll('.start-activity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const activity = e.target.closest('.start-activity-btn').getAttribute('data-activity');
                console.log('Activity clicked:', activity);
                this.startActivity(activity);
            });
        });
        
        // Modal close functionality
        document.addEventListener('click', (e) => {
            if (e.target.id === 'closeModal' || e.target.classList.contains('modal-overlay')) {
                this.closeModal();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }
    
    // Randomization methods
    selectNextMysteryBird() {
        // If we've used all birds, reset the used list
        if (this.usedBirds.length >= this.allBirdKeys.length) {
            this.usedBirds = [];
        }
        
        // Get available birds (not yet used)
        const availableBirds = this.allBirdKeys.filter(bird => !this.usedBirds.includes(bird));
        
        // Select a random bird from available ones
        const randomIndex = Math.floor(Math.random() * availableBirds.length);
        const selectedBird = availableBirds[randomIndex];
        
        // Mark this bird as used
        this.usedBirds.push(selectedBird);
        this.currentMysteryBird = selectedBird;
        
        console.log('🎯 Selected mystery bird:', selectedBird, 'Name:', this.birdData[selectedBird].name, 'Used birds:', this.usedBirds);
        return selectedBird;
    }
    
    getComparisonChoices() {
        if (!this.currentMysteryBird) return [];
        
        // Always include the correct answer
        const choices = [this.currentMysteryBird];
        
        // Get 3 more random birds (excluding the correct answer)
        const otherBirds = this.allBirdKeys.filter(bird => bird !== this.currentMysteryBird);
        const shuffledOthers = otherBirds.sort(() => 0.5 - Math.random());
        
        // Add 3 more choices
        for (let i = 0; i < 3 && i < shuffledOthers.length; i++) {
            choices.push(shuffledOthers[i]);
        }
        
        // Shuffle the final choices so correct answer isn't always first
        return choices.sort(() => 0.5 - Math.random());
    }
    
    // Removed getBirdEmoji method - now using bird images instead
    
    // Test method to verify all bird sounds work
    testAllBirdSounds() {
        console.log('🧪 Testing all bird sounds...');
        const birdKeys = Object.keys(this.birdData);
        
        birdKeys.forEach((birdKey, index) => {
            setTimeout(() => {
                const bird = this.birdData[birdKey];
                console.log(`🔊 Testing ${index + 1}/${birdKeys.length}: ${bird.name} (${bird.sound})`);
                
                const audio = new Audio(`assets/sounds/bird-sounds/${bird.sound}`);
                audio.preload = 'auto';
                
                audio.addEventListener('canplaythrough', () => {
                    console.log(`✅ ${bird.name} audio loaded successfully`);
                });
                
                audio.addEventListener('error', (e) => {
                    console.log(`❌ ${bird.name} audio failed to load:`, e);
                });
                
                audio.load();
            }, index * 1000); // Test each sound 1 second apart
        });
    }
    
    startActivity(activityType) {
        console.log('Starting activity:', activityType);
        this.currentActivity = activityType;
        
        switch(activityType) {
            case 'birdsong-detective':
                this.showBirdsongDetectiveActivity();
                break;
            case 'sound-identification':
                this.showSoundIdentificationActivity();
                break;
            case 'pattern-matching':
                this.showPatternMatchingActivity();
                break;
            case 'sound-mapping':
                this.showSoundMappingActivity();
                break;
            case 'habitat-explorer':
                this.showHabitatExplorerActivity();
                break;
        }
    }
    
    showBirdsongDetectiveActivity() {
        // Select a new mystery bird for this challenge
        this.selectNextMysteryBird();
        
        // Reset mystery audio for new challenge
        this.mysteryAudio = null;
        
        const modal = document.getElementById('activityModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        modalTitle.innerHTML = '<span style="color: #C0483A;">🎵 PHASE 2 ACTIVE - Birdsong Detectives Challenge</span>';
        modalBody.innerHTML = `
            <div class="birdsong-detective-activity">
                <div class="curriculum-info">
                    <div class="standard-badge">MS-LS1-8 & MS-LS2-2</div>
                    <div class="objective-text">Learning: Use scientific investigation to analyze sensory data and ecosystem patterns</div>
                </div>
                
                <div class="detective-intro">
                    <h3>Welcome, Detective!</h3>
                    <p>Your mission: Use your detective skills to identify birds by their sounds and solve the mystery of the missing songbird. This is a real scientific investigation following the scientific method!</p>
                </div>
                
                <div class="detective-mission">
                    <h4>Mission Briefing</h4>
                    <div class="mission-story">
                        <p><strong>Case:</strong> A rare songbird has been spotted in the area, but we need your help to identify it and understand its behavior patterns.</p>
                        <p><strong>Your Task:</strong> Follow the scientific method to gather evidence and solve this mystery!</p>
                    </div>
                    <ol>
                        <li><strong>Observe:</strong> Listen to the mystery bird sound</li>
                        <li><strong>Hypothesize:</strong> Make predictions about the bird's identity</li>
                        <li><strong>Investigate:</strong> Compare with known bird sounds</li>
                        <li><strong>Analyze:</strong> Record your findings in your detective journal</li>
                        <li><strong>Report:</strong> Submit your scientific conclusions</li>
                    </ol>
                </div>
                
                <div class="detective-tools">
                    <button class="detective-btn" onclick="game.startMission()">Start Investigation</button>
                    <button class="detective-btn" onclick="game.openJournal()">Detective Journal</button>
                </div>
                
                <div class="mission-progress" style="display: none;">
                    <h4>Investigation Progress</h4>
                    <div class="progress-steps">
                        <div class="step" id="step-observe">Listen to sound</div>
                        <div class="step" id="step-hypothesize">Form hypothesis</div>
                        <div class="step" id="step-investigate">Record findings</div>
                        <div class="step" id="step-analyze">Analyze data</div>
                        <div class="step" id="step-report">Submit report</div>
                    </div>
                    
                    <div class="mystery-sound-section">
                        <h5>Listen to the Evidence</h5>
                        <p class="sound-instructions">Listen carefully to this mystery bird sound. Pay attention to the pitch, rhythm, and any patterns you notice. You can pause, resume, or replay it as many times as you need!</p>
                        <div id="audioStatus" style="display: none; background: #fff3cd; border: 1px solid #ffeaa7; padding: 0.5rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.9rem;">
                            Using synthetic sound (audio file not found)
                        </div>
                        
                        <div class="audio-player">
                            <div class="waveform-visualization">
                                <canvas id="waveformCanvas" width="400" height="60"></canvas>
                            </div>
                            <div class="playback-controls">
                                <button class="play-mystery-sound" onclick="game.playMysterySound()">
                                    <span class="play-icon"></span>
                                    Play Mystery Sound
                                </button>
                                <div class="playback-time">00:00 / 00:00</div>
                            </div>
                        </div>
                        
                        <div class="hypothesis-form" style="display: none;" id="hypothesisForm">
                            <h6>Your Hypothesis</h6>
                            <p class="hypothesis-instructions">Based on what you heard, what do you think this bird is? Use your observation skills and describe what evidence supports your hypothesis.</p>
                            <textarea id="hypothesisInput" placeholder="What do you think this bird is? Why? What evidence supports your hypothesis? Consider: pitch, rhythm, complexity, and any patterns you notice." rows="4"></textarea>
                            <button class="submit-hypothesis" onclick="game.submitHypothesis()">Submit Hypothesis</button>
                        </div>
                        
                        <div class="hypothesis-feedback" style="display: none;" id="hypothesisFeedback">
                            <!-- Feedback will be populated here -->
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        modal.classList.add('show');
        modal.style.display = 'flex';
        console.log('Modal displayed for: birdsong-detective');
        
        // Initialize waveform visualization after modal is shown
        setTimeout(() => {
            this.initWaveformVisualization();
        }, 100);
        
        // Debug: Check if buttons are created
        setTimeout(() => {
            const playBtn = document.querySelector('.play-mystery-sound');
            const pauseBtn = document.querySelector('.pause-mystery-sound');
            const stopBtn = document.querySelector('.stop-mystery-sound');
            const replayBtn = document.querySelector('.replay-mystery-sound');
            console.log('Audio control buttons:', {playBtn, pauseBtn, stopBtn, replayBtn});
        }, 100);
    }
    
    startMission() {
        // Hide intro and show mission progress
        document.querySelector('.detective-intro').style.display = 'none';
        document.querySelector('.detective-mission').style.display = 'none';
        document.querySelector('.detective-tools').style.display = 'none';
        document.querySelector('.mission-progress').style.display = 'block';
        
        // Award XP for starting mission
        this.xp += 20;
        this.updateProgressDisplay();
        this.saveProgress();
        
        // Check for badge
        this.checkBadges();
    }
    
    playMysterySound() {
        const btn = document.querySelector('.play-mystery-sound');
        
        // Check if audio is currently playing
        if (this.mysteryAudio && !this.mysteryAudio.paused) {
            // Audio is playing, so pause it
            this.mysteryAudio.pause();
            btn.innerHTML = '<span class="play-icon"></span>Resume Evidence';
            btn.onclick = () => this.playMysterySound();
            
            // Stop waveform animation
            this.stopWaveformAnimation();
            return;
        }
        
        // Check if audio is paused
        if (this.mysteryAudio && this.mysteryAudio.paused && this.mysteryAudio.currentTime > 0) {
            // Audio is paused, so resume it
            this.mysteryAudio.play().then(() => {
                btn.innerHTML = '<span class="play-icon"></span>Pause Evidence';
                btn.onclick = () => this.playMysterySound();
                
                // Resume waveform animation
                this.animateWaveform();
            });
            return;
        }
        
        // Always initialize audio with current mystery bird
        if (!this.mysteryAudio) {
            console.log('Initializing mystery audio for bird:', this.currentMysteryBird);
            const birdData = this.birdData[this.currentMysteryBird];
            this.mysteryAudio = new Audio(`assets/sounds/bird-sounds/${birdData.sound}`);
            this.mysteryAudio.preload = 'auto';
            
            // Handle audio events
            this.mysteryAudio.addEventListener('ended', () => {
                console.log('Audio ended');
                this.onMysterySoundEnded();
            });
            
            // Add timeupdate event for timer
            this.mysteryAudio.addEventListener('timeupdate', () => {
                this.updateAudioTimer();
            });
            
            // Add loadedmetadata event to set duration
            this.mysteryAudio.addEventListener('loadedmetadata', () => {
                this.updateAudioTimer();
            });
            
            this.mysteryAudio.addEventListener('error', (e) => {
                console.log('Audio file not found, using fallback:', e);
                this.useFallbackSound();
            });
            
            this.mysteryAudio.addEventListener('canplaythrough', () => {
                console.log('Audio can play through');
            });
        }
        
        // Play the audio
        this.mysteryAudio.play().then(() => {
            btn.innerHTML = '<span class="play-icon"></span>Pause Evidence';
            btn.onclick = () => this.playMysterySound();
            
            // Start waveform animation
            this.animateWaveform();
            
            // Mark as completed and show hypothesis form
            this.mysterySoundPlayed = true;
            this.updateStep('step-observe');
            
            // Show hypothesis form
            document.getElementById('hypothesisForm').style.display = 'block';
            
            // Award XP
            this.xp += 15;
            this.updateProgressDisplay();
            this.saveProgress();
        }).catch((error) => {
            console.log('Audio play failed, using fallback:', error);
            this.useFallbackSound();
        });
    }
    
    pauseMysterySound() {
        if (this.mysteryAudio) {
            this.mysteryAudio.pause();
            const btn = document.querySelector('.play-mystery-sound');
            btn.innerHTML = '▶️ Resume Evidence';
            btn.onclick = () => this.resumeMysterySound();
        }
    }
    
    resumeMysterySound() {
        if (this.mysteryAudio) {
            this.mysteryAudio.play().then(() => {
                const btn = document.querySelector('.play-mystery-sound');
                btn.innerHTML = '⏸️ Pause Evidence';
                btn.onclick = () => this.pauseMysterySound();
            });
        }
    }
    
    stopMysterySound() {
        if (this.mysteryAudio) {
            this.mysteryAudio.pause();
            this.mysteryAudio.currentTime = 0;
            const btn = document.querySelector('.play-mystery-sound');
            btn.innerHTML = '🔊 Play Evidence';
            btn.onclick = () => this.playMysterySound();
            
            const pauseBtn = document.querySelector('.pause-mystery-sound');
            const stopBtn = document.querySelector('.stop-mystery-sound');
            pauseBtn.style.display = 'none';
            stopBtn.style.display = 'none';
        }
    }
    
    updateAudioTimer() {
        const timerElement = document.querySelector('.playback-time');
        if (timerElement && this.mysteryAudio) {
            const current = this.formatTime(this.mysteryAudio.currentTime);
            const duration = this.formatTime(this.mysteryAudio.duration || 0);
            timerElement.textContent = `${current} / ${duration}`;
        }
    }
    
    formatTime(seconds) {
        if (isNaN(seconds) || seconds === 0) return '00:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    
    onMysterySoundEnded() {
        const btn = document.querySelector('.play-mystery-sound');
        
        btn.innerHTML = '<span class="play-icon"></span>Replay Evidence';
        btn.onclick = () => this.playMysterySound();
        
        // Stop waveform animation
        this.stopWaveformAnimation();
        
        // Update timer to show completed state
        this.updateAudioTimer();
    }
    
    useFallbackSound() {
        // Fallback to synthetic sound if audio file is not available
        console.log('Using fallback sound system');
        const btn = document.querySelector('.play-mystery-sound');
        
        // Show status message
        const statusDiv = document.getElementById('audioStatus');
        if (statusDiv) {
            statusDiv.style.display = 'block';
        }
        
        btn.innerHTML = '🔊 Playing Evidence...';
        btn.disabled = true;
        
        // Mark as completed and show hypothesis form
        this.mysterySoundPlayed = true;
        this.updateStep('step-observe');
        
        // Show hypothesis form
        document.getElementById('hypothesisForm').style.display = 'block';
        
        // Award XP
        this.xp += 15;
        this.updateProgressDisplay();
        this.saveProgress();
        
        if (this.audioContext) {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            // Create a complex, mysterious sound pattern for current mystery bird
            const frequencies = this.birdData[this.currentMysteryBird].frequency;
            const duration = 0.5; // 0.5 seconds per note
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(frequencies[0], this.audioContext.currentTime);
            
            // Create a melodic pattern
            frequencies.forEach((freq, index) => {
                const startTime = this.audioContext.currentTime + (index * duration);
                oscillator.frequency.setValueAtTime(freq, startTime);
            });
            
            // Add some variation to make it more realistic
            oscillator.frequency.setValueAtTime(frequencies[0] + 50, this.audioContext.currentTime + 2);
            oscillator.frequency.setValueAtTime(frequencies[1] - 30, this.audioContext.currentTime + 2.5);
            oscillator.frequency.setValueAtTime(frequencies[2] + 20, this.audioContext.currentTime + 3);
            
            gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 4);
            
            oscillator.start();
            oscillator.stop(this.audioContext.currentTime + 4);
            
            setTimeout(() => {
                btn.innerHTML = '🔄 Replay Evidence';
                btn.disabled = false;
                btn.onclick = () => this.playMysterySound();
            }, 4000);
        } else {
            // Final fallback
        setTimeout(() => {
            btn.innerHTML = '🔄 Replay Evidence';
            btn.disabled = false;
            btn.onclick = () => this.playMysterySound();
            }, 3000);
        }
    }
    
    replayMysterySound() {
        this.playMysterySound();
    }
    
    updateStep(stepId) {
        const stepElement = document.getElementById(stepId);
        if (stepElement) {
            stepElement.classList.add('completed');
            // Update the icon
            const icon = stepElement.textContent.charAt(0);
            if (icon !== '✅') {
                stepElement.textContent = '✅' + stepElement.textContent.substring(1);
            }
        }
    }
    
    submitHypothesis() {
        const hypothesis = document.getElementById('hypothesisInput').value.trim();
        if (!hypothesis) {
            alert('Please enter your hypothesis before submitting! 🔬');
            return;
        }
        
        // Auto-pause mystery audio when moving to next step
        if (this.mysteryAudio && !this.mysteryAudio.paused) {
            this.mysteryAudio.pause();
            const btn = document.querySelector('.play-mystery-sound');
            btn.innerHTML = '▶️ Resume Evidence';
            btn.onclick = () => this.playMysterySound();
        }
        
        // Award XP for submitting hypothesis
        this.xp += 30;
        this.updateProgressDisplay();
        this.hypothesisSubmitted = true;
        this.updateStep('step-hypothesize');
        
        // Hide the form and show feedback
        document.getElementById('hypothesisForm').style.display = 'none';
        
        const feedback = document.getElementById('hypothesisFeedback');
        feedback.innerHTML = `
            <h6>🎉 Excellent Detective Work!</h6>
            <p><strong>Your Hypothesis:</strong> "${hypothesis}"</p>
            <p><strong>Scientific Analysis:</strong> Your observation skills are excellent! This sound pattern suggests a bird that uses complex vocalizations for territory marking and mate attraction.</p>
            <p><strong>Key Observations:</strong></p>
            <ul>
                <li>✅ Complex melodic pattern with rising and falling notes</li>
                <li>✅ Clear, liquid quality typical of thrush family birds</li>
                <li>✅ Repetitive structure suggesting territorial behavior</li>
            </ul>
            <p><strong>Possible Species:</strong> American Robin, Northern Cardinal, or Blue Jay</p>
            <p><strong>Next Steps:</strong> Let's investigate further to confirm your hypothesis!</p>
            <button class="continue-btn" onclick="game.proceedToInvestigation()">🔍 Continue Investigation</button>
        `;
        feedback.style.display = 'block';
        
        this.saveProgress();
        this.checkBadges();
    }
    
    proceedToInvestigation() {
        // Update progress
        this.updateStep('step-investigate');
        this.xp += 25;
        this.updateProgressDisplay();
        
        // Show investigation phase
        const feedback = document.getElementById('hypothesisFeedback');
        feedback.innerHTML += `
            <div class="investigation-phase">
                <h6>🔍 Investigation Phase</h6>
                <p>Based on your hypothesis, let's compare this mystery sound with known bird calls to identify it!</p>
                <div class="investigation-tools">
                    <button class="investigate-btn" onclick="game.compareSounds()">🎵 Compare with Known Birds</button>
                </div>
                <div class="investigation-results" style="display: none;" id="investigationResults">
                    <!-- Results will be populated here -->
                </div>
            </div>
        `;
        
        this.saveProgress();
    }
    
    // Removed identifyBird() method - using only compareSounds() now
    
    compareSounds() {
        // Auto-pause mystery audio when moving to comparison step
        if (this.mysteryAudio && !this.mysteryAudio.paused) {
            this.mysteryAudio.pause();
            const btn = document.querySelector('.play-mystery-sound');
            btn.innerHTML = '▶️ Resume Evidence';
            btn.onclick = () => this.playMysterySound();
        }
        
        const resultsDiv = document.getElementById('investigationResults');
        
        // Get randomized comparison choices (4 birds including the correct answer)
        const comparisonChoices = this.getComparisonChoices();
        
        // Generate HTML for comparison choices
        let comparisonHTML = '';
        comparisonChoices.forEach(birdKey => {
            const bird = this.birdData[birdKey];
            comparisonHTML += `
                <div class="sound-option">
                    <div class="bird-image-container">
                        <img src="assets/img/bird-images/${bird.image}" alt="${bird.name}" class="bird-image" />
                    </div>
                    <h5>${bird.name}</h5>
                    <button onclick="game.playComparisonSound('${birdKey}')">🔊 Play</button>
                    <p>${bird.description}</p>
                </div>
            `;
        });
        
        resultsDiv.innerHTML = `
            <h6>🎵 Sound Comparison Analysis</h6>
            <p>Listen to these known bird sounds and compare them to the mystery sound. Which one matches best?</p>
            <div class="sound-comparison">
                <div class="comparison-grid">
                    ${comparisonHTML}
                </div>
                <div class="comparison-conclusion">
                    <p><strong>Analysis:</strong> Compare the pitch, rhythm, and complexity of each sound to the mystery sound. Which bird's call matches most closely?</p>
                    <button class="conclusion-btn" onclick="game.revealAnswer()">🎯 Reveal the Answer</button>
                </div>
            </div>
        `;
        resultsDiv.style.display = 'block';
        
        this.updateStep('step-analyze');
        this.xp += 35;
        this.updateProgressDisplay();
        this.saveProgress();
    }
    
    playComparisonSound(birdType) {
        // Stop any currently playing comparison sound
        if (this.currentComparisonAudio) {
            this.currentComparisonAudio.pause();
            this.currentComparisonAudio.currentTime = 0;
        }
        
        const birdData = this.birdData[birdType];
        if (!birdData) {
            console.log('❌ Bird data not found for:', birdType);
            return;
        }
        
        console.log('🔊 Playing comparison sound for:', birdData.name, 'File:', birdData.sound, 'Type:', birdType);
        
        // Create audio element for this bird sound
        const audio = new Audio(`assets/sounds/bird-sounds/${birdData.sound}`);
        audio.preload = 'auto';
        
        // Store reference to current audio for stopping later
        this.currentComparisonAudio = audio;
        
        // Handle audio events
        audio.addEventListener('error', (e) => {
            console.log('❌ Audio file not found for', birdData.name, 'File:', birdData.sound, 'Error:', e);
            this.playComparisonFallback(birdType);
        });
        
        audio.addEventListener('ended', () => {
            console.log('Comparison sound ended for', birdData.name);
            this.currentComparisonAudio = null;
        });
        
        // Play the audio
        audio.play().then(() => {
            console.log('✅ Successfully started playing', birdData.name, 'sound');
            // Stop the audio after 5 seconds
        setTimeout(() => {
                if (audio === this.currentComparisonAudio) {
                    audio.pause();
                    audio.currentTime = 0;
                    this.currentComparisonAudio = null;
                    console.log('⏹️ Comparison sound stopped after 5 seconds for', birdData.name);
                }
            }, 5000);
        }).catch((error) => {
            console.log('❌ Audio play failed for', birdData.name, 'using fallback:', error);
            this.playComparisonFallback(birdType);
        });
    }
    
    playComparisonFallback(birdType) {
        // Stop any currently playing comparison sound
        if (this.currentComparisonAudio) {
            this.currentComparisonAudio.pause();
            this.currentComparisonAudio.currentTime = 0;
        }
        
        // Fallback to synthetic sound if audio file is not available
        if (!this.audioContext) return;
        
        const birdData = this.birdData[birdType];
        if (!birdData) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        const frequencies = birdData.frequency;
        
        oscillator.type = 'sine';
        frequencies.forEach((freq, index) => {
            const startTime = this.audioContext.currentTime + (index * 0.3);
            oscillator.frequency.setValueAtTime(freq, startTime);
        });
        
        gainNode.gain.setValueAtTime(0.15, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 5);
        
        oscillator.start();
        oscillator.stop(this.audioContext.currentTime + 5);
        
        console.log('Playing fallback sound for', birdData.name, 'for 5 seconds');
    }
    
    revealAnswer() {
        const resultsDiv = document.getElementById('investigationResults');
        const birdData = this.birdData[this.currentMysteryBird];
        
        console.log('🎯 Revealing answer for mystery bird:', this.currentMysteryBird, 'Name:', birdData.name);
        
        resultsDiv.innerHTML += `
            <div class="answer-reveal">
                <div class="answer-bird-image">
                    <img src="assets/img/bird-images/${birdData.image}" alt="${birdData.name}" class="bird-image-large" />
                </div>
                <h6>🎯 The Answer: ${birdData.name}!</h6>
                <div class="answer-explanation">
                    <p><strong>Correct Identification:</strong> The mystery sound was a ${birdData.name}!</p>
                    <p><strong>Why it's a ${birdData.name}:</strong></p>
                    <ul>
                        <li>✅ ${birdData.description}</li>
                        <li>✅ Found in ${birdData.ecosystem}</li>
                        <li>✅ ${birdData.behavior}</li>
                        <li>✅ Distinctive sound pattern that matches this species</li>
                    </ul>
                    <p><strong>Scientific Connection:</strong> ${birdData.name}s use their songs to establish territory and communicate with other birds. The complex melody helps them share information about their location and presence in the ecosystem.</p>
                    <button class="final-report-btn" onclick="game.submitFinalReport()">📤 Submit Final Report</button>
                </div>
            </div>
        `;
        
        this.xp += 40;
        this.updateProgressDisplay();
        this.saveProgress();
    }
    
    submitFinalReport() {
        this.updateStep('step-report');
        this.xp += 50;
        this.lessonProgress.birdsongDetective.completed = true;
        this.lessonProgress.birdsongDetective.score = this.xp;
        
        // Show completion message
        const feedback = document.getElementById('hypothesisFeedback');
        feedback.innerHTML += `
            <div class="completion-celebration">
                <h6>🎉 Investigation Complete!</h6>
                <div class="completion-stats">
                    <div class="stat-item">
                        <span class="stat-label">XP Earned:</span>
                        <span class="stat-value">${this.xp}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Species Identified:</span>
                        <span class="stat-value">American Robin</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Scientific Method:</span>
                        <span class="stat-value">✅ Complete</span>
                    </div>
                </div>
                <div class="completion-message">
                    <p>🏆 Congratulations, Detective! You've successfully completed the Birdsong Detective Challenge using the scientific method. You've demonstrated excellent observation skills, hypothesis formation, and data analysis abilities.</p>
                    <p><strong>Learning Achievement:</strong> You've mastered MS-LS1-8 and MS-LS2-2 standards by applying scientific investigation to analyze sensory data and understand ecosystem patterns.</p>
                </div>
                <button class="continue-btn" onclick="game.closeModal()">✅ Mission Complete</button>
            </div>
        `;
        
        this.updateProgressDisplay();
        this.saveProgress();
        this.checkBadges();
    }
    
    openJournal() {
        // This would open the reflection journal activity
        this.showReflectionJournal();
    }
    
    showReflectionJournal() {
        const modal = document.getElementById('activityModal');
        const modalTitle = document.getElementById('modalTitle');
        const modalBody = document.getElementById('modalBody');
        
        modalTitle.innerHTML = '📝 <span style="color: #4CAF50;">Reflection Journal</span>';
        modalBody.innerHTML = `
            <div class="reflection-journal">
                <div class="curriculum-info">
                    <div class="standard-badge">📚 MS-LS1-8</div>
                    <div class="objective-text">Learning: Reflect on sensory observations and scientific thinking</div>
                </div>
                
                <div class="journal-header">
                    <h3>📖 Your Bird Learning Journal</h3>
                    <p>Take a moment to reflect on what you've learned about birds and their sounds! This helps you think like a scientist.</p>
                </div>
                
                <div class="journal-prompts">
                    <div class="prompt-item">
                        <h4>🤔 What did you hear that surprised you?</h4>
                        <textarea placeholder="Share your thoughts about the bird sounds you heard..." rows="3"></textarea>
                    </div>
                    <div class="prompt-item">
                        <h4>❤️ Which bird sound was your favorite and why?</h4>
                        <textarea placeholder="Describe your favorite sound and what made it special..." rows="3"></textarea>
                    </div>
                    <div class="prompt-item">
                        <h4>🔍 Did you notice any patterns in the bird sounds?</h4>
                        <textarea placeholder="What patterns did you observe? Were some sounds similar?" rows="3"></textarea>
                    </div>
                    <div class="prompt-item">
                        <h4>🔬 How do you think scientists use bird sounds to study ecosystems?</h4>
                        <textarea placeholder="Think about the scientific applications of bird sound research..." rows="3"></textarea>
                    </div>
                </div>
                
                <div class="journal-actions">
                    <button class="save-journal-btn" onclick="game.saveJournal()">💾 Save Journal</button>
                    <button class="submit-journal-btn" onclick="game.submitJournal()">📤 Submit to Teacher</button>
                </div>
                
                <div class="word-count">
                    <span>📊 Word count: <span id="word-count">0</span></span>
                </div>
            </div>
        `;
        
        modal.classList.add('show');
        modal.style.display = 'flex';
        
        // Setup word count tracking
        document.querySelectorAll('textarea').forEach(textarea => {
            textarea.addEventListener('input', () => {
                this.updateWordCount();
            });
        });
    }
    
    updateWordCount() {
        const textareas = document.querySelectorAll('textarea');
        let totalWords = 0;
        
        textareas.forEach(textarea => {
            const words = textarea.value.trim().split(/\s+/).filter(word => word.length > 0);
            totalWords += words.length;
        });
        
        const wordCountElement = document.getElementById('word-count');
        if (wordCountElement) {
            wordCountElement.textContent = totalWords;
        }
    }
    
    saveJournal() {
        const textareas = document.querySelectorAll('textarea');
        const journalData = Array.from(textareas).map(textarea => textarea.value);
        
        localStorage.setItem('birdJournal', JSON.stringify(journalData));
        
        // Show save confirmation
        const btn = document.querySelector('.save-journal-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '✅ Saved!';
        btn.style.backgroundColor = '#4CAF50';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
        }, 2000);
    }
    
    submitJournal() {
        const wordCount = parseInt(document.getElementById('word-count').textContent);
        
        if (wordCount < 10) {
            alert('Please write at least 10 words before submitting! 📝');
            return;
        }
        
        // Show submission confirmation
        const btn = document.querySelector('.submit-journal-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '✅ Submitted!';
        btn.style.backgroundColor = '#4CAF50';
        
        this.xp += 30;
        this.updateProgressDisplay();
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
        }, 2000);
    }
    
    checkBadges() {
        const newBadges = [];
        
        // Detective badge
        if (this.lessonProgress.birdsongDetective.completed && !this.badges.includes('detective')) {
            newBadges.push('detective');
        }
        
        // XP badges
        if (this.xp >= 100 && !this.badges.includes('century')) {
            newBadges.push('century');
        }
        
        if (this.xp >= 250 && !this.badges.includes('quarter-mil')) {
            newBadges.push('quarter-mil');
        }
        
        // Add new badges
        newBadges.forEach(badge => {
            this.badges.push(badge);
            this.showBadgeNotification(badge);
        });
        
        this.updateProgressDisplay();
    }
    
    showBadgeNotification(badge) {
        const badgeNames = {
            'detective': '🕵️ Detective Badge',
            'century': '💯 Century Club',
            'quarter-mil': '🏆 Quarter Million XP'
        };
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'badge-notification';
        notification.innerHTML = `
            <div class="badge-content">
                <span class="badge-icon">🏆</span>
                <div class="badge-text">
                    <h4>Badge Unlocked!</h4>
                    <p>${badgeNames[badge]}</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hide notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
    
    // Placeholder methods for other activities
    showSoundIdentificationActivity() {
        this.closeModal();
        alert('Sound Identification Challenge coming soon! 🎵');
    }
    
    showPatternMatchingActivity() {
        this.closeModal();
        alert('Pattern Matching Exercise coming soon! 📊');
    }
    
    showSoundMappingActivity() {
        this.closeModal();
        alert('Interactive Sound Map coming soon! 🗺️');
    }
    
    showHabitatExplorerActivity() {
        this.closeModal();
        alert('Habitat Explorer Adventure coming soon! 🌲');
    }
    
    closeModal() {
        // Stop all audio when closing modal
        if (this.mysteryAudio) {
            this.mysteryAudio.pause();
            this.mysteryAudio.currentTime = 0;
        }
        
        if (this.currentComparisonAudio) {
            this.currentComparisonAudio.pause();
            this.currentComparisonAudio.currentTime = 0;
            this.currentComparisonAudio = null;
        }
        
        // Stop waveform animation
        this.stopWaveformAnimation();
        
        const modal = document.getElementById('activityModal');
        modal.classList.remove('show');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
        
        // Reset challenge state for next time
        this.mysterySoundPlayed = false;
        this.hypothesisSubmitted = false;
        this.currentStep = 0;
        
        console.log('Modal closed - all sounds stopped, challenge state reset');
    }
    
    saveProgress() {
        const progress = {
            score: this.score,
            xp: this.xp,
            streak: this.streak,
            badges: this.badges,
            lessonProgress: this.lessonProgress,
            currentStep: this.currentStep,
            hypothesisSubmitted: this.hypothesisSubmitted,
            mysterySoundPlayed: this.mysterySoundPlayed,
            timestamp: Date.now()
        };
        
        localStorage.setItem('birdGameProgress', JSON.stringify(progress));
        console.log('Progress saved:', progress);
    }
    
    loadProgress() {
        const saved = localStorage.getItem('birdGameProgress');
        if (saved) {
            try {
            const progress = JSON.parse(saved);
            this.score = progress.score || 0;
            this.xp = progress.xp || 0;
            this.streak = progress.streak || 0;
            this.badges = progress.badges || [];
            this.lessonProgress = progress.lessonProgress || this.lessonProgress;
                this.currentStep = progress.currentStep || 0;
                this.hypothesisSubmitted = progress.hypothesisSubmitted || false;
                this.mysterySoundPlayed = progress.mysterySoundPlayed || false;
                
                console.log('Progress loaded:', progress);
            } catch (e) {
                console.error('Error loading progress:', e);
            }
        }
    }
}

// Initialize the game
let game;

document.addEventListener('DOMContentLoaded', function() {
    game = new BirdLearningGame();
    
    // Make test function globally accessible
    window.testBirdSounds = () => {
        game.testAllBirdSounds();
    };
    
    console.log('🎮 Educators page loaded successfully');
    console.log('🧪 Run testBirdSounds() in console to test all audio files');
    
    // Add some CSS for badge notifications and activity styles
    const style = document.createElement('style');
    style.textContent = `
        .badge-notification {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%) translateY(-100px);
            background: linear-gradient(135deg, #FFD700, #FFA500);
            color: #333;
            padding: 1rem 2rem;
            border-radius: 50px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 1001;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .badge-notification.show {
            transform: translateX(-50%) translateY(0);
        }
        
        .badge-content {
            display: flex;
            align-items: center;
            gap: 1rem;
        }
        
        .badge-icon {
            font-size: 2rem;
        }
        
        .badge-text h4 {
            margin: 0;
            font-size: 1.1rem;
            font-weight: 700;
        }
        
        .badge-text p {
            margin: 0;
            font-size: 0.9rem;
            opacity: 0.8;
        }
        
        .investigation-phase {
            margin-top: 2rem;
            padding: 2rem;
            background: var(--background-color);
            border-radius: var(--radius);
            border: 1px solid var(--border-color);
        }
        
        .investigation-tools {
            display: flex;
            gap: 1rem;
            margin: 1rem 0;
            flex-wrap: wrap;
        }
        
        .investigate-btn {
            background: var(--info-color);
            color: white;
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 25px;
            font-weight: 600;
            cursor: pointer;
            transition: all var(--transition);
        }
        
        .investigate-btn:hover {
            background: #1976d2;
            transform: translateY(-2px);
        }
        
        .ai-results {
            background: var(--surface-color);
            padding: 1.5rem;
            border-radius: var(--radius);
            border: 1px solid var(--border-color);
        }
        
        .confidence-score {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
            padding: 1rem;
            background: var(--success-color);
            color: white;
            border-radius: var(--radius);
        }
        
        .score-value {
            font-size: 1.5rem;
            font-weight: 700;
        }
        
        .sound-comparison {
            background: var(--surface-color);
            padding: 1.5rem;
            border-radius: var(--radius);
            border: 1px solid var(--border-color);
        }
        
        .comparison-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 1.5rem;
        }
        
        .sound-option {
            padding: 1rem;
            background: var(--background-color);
            border-radius: var(--radius);
            border: 1px solid var(--border-color);
            text-align: center;
        }
        
        .sound-option h5 {
            margin-bottom: 0.5rem;
            color: var(--text-color);
        }
        
        .sound-option button {
            background: var(--primary-color);
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-weight: 600;
            cursor: pointer;
            margin-bottom: 0.5rem;
            transition: all var(--transition);
        }
        
        .sound-option button:hover {
            background: var(--primary-dark);
            transform: translateY(-2px);
        }
        
        .completion-celebration {
            margin-top: 2rem;
            padding: 2rem;
            background: linear-gradient(135deg, var(--success-color), #66BB6A);
            color: white;
            border-radius: var(--radius);
        }
        
        .completion-stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin: 1.5rem 0;
        }
        
        .stat-item {
            background: rgba(255, 255, 255, 0.2);
            padding: 1rem;
            border-radius: var(--radius);
            text-align: center;
        }
        
        .stat-label {
            display: block;
            font-size: 0.9rem;
            opacity: 0.8;
            margin-bottom: 0.5rem;
        }
        
        .stat-value {
            display: block;
            font-size: 1.2rem;
            font-weight: 700;
        }
        
        .completion-message {
            margin: 1.5rem 0;
            line-height: 1.6;
        }
    `;
    document.head.appendChild(style);
});
/* Cache bust: Tue Sep 23 20:27:24 EDT 2025 */
