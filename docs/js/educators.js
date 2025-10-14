// Robin x GLSI Educators Interactive Activities
// Comprehensive Bird Learning Game with Gamification and Curriculum Alignment
// Enhanced with professional UX and accessibility features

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
        this.setupAccessibilityFeatures();
        this.setupAnimations();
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
    
    createModalSystem() {
        // Create modal if it doesn't exist
        if (!document.getElementById('activityModal')) {
            const modal = document.createElement('div');
            modal.id = 'activityModal';
            modal.className = 'modal-overlay';
            modal.setAttribute('role', 'dialog');
            modal.setAttribute('aria-modal', 'true');
            modal.setAttribute('aria-labelledby', 'modalTitle');
            modal.innerHTML = `
                <div class="modal-content">
                    <div class="modal-header">
                        <h2 id="modalTitle">Interactive Activity</h2>
                        <button class="modal-close" id="closeModal" aria-label="Close modal">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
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
            badgeElement.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21l-1.5.65c-.5.23-1.03.23-1.53 0l-1.5-.65C4.47 17.98 4 17.55 4 17v-2.34"></path><path d="M20 14.66V17c0 .55.47.98.97 1.21l1.5.65c.5.23 1.03.23 1.53 0l1.5-.65C26.53 17.98 27 17.55 27 17v-2.34"></path><path d="M12 14.66V17c0 .55.47.98.97 1.21l1.5.65c.5.23 1.03.23 1.53 0l1.5-.65C17.53 17.98 18 17.55 18 17v-2.34"></path><path d="M12 14.66V7c0-.55-.47-.98-.97-1.21l-1.5-.65c-.5-.23-1.03-.23-1.53 0l-1.5.65C5.47 5.02 5 5.45 5 6v7.66"></path><path d="M12 14.66V7c0-.55.47-.98.97-1.21l1.5-.65c.5-.23 1.03-.23 1.53 0l1.5.65C18.53 5.02 19 5.45 19 6v7.66"></path></svg> ${this.badges.length} badges`;
        }
    }
    
    setupEventListeners() {
        // Activity buttons with enhanced UX
        document.querySelectorAll('.start-activity-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const activity = e.target.closest('.start-activity-btn').getAttribute('data-activity');
                console.log('Activity clicked:', activity);
                this.startActivity(activity);
            });
            
            // Add loading state on click
            btn.addEventListener('click', (e) => {
                const originalText = e.target.innerHTML;
                e.target.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg> Loading...';
                e.target.disabled = true;
                
                setTimeout(() => {
                    e.target.innerHTML = originalText;
                    e.target.disabled = false;
                }, 1000);
            });
        });
        
        // Modal close functionality
        document.addEventListener('click', (e) => {
            if (e.target.id === 'closeModal' || e.target.classList.contains('modal-overlay')) {
                this.closeModal();
            }
        });
        
        // Enhanced keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
            
            // Accessibility: Tab navigation for activity cards
            if (e.key === 'Enter' && e.target.classList.contains('activity-card')) {
                const button = e.target.querySelector('.start-activity-btn');
                if (button) {
                    button.click();
                }
            }
        });
        
        // Add focus management for better accessibility
        document.addEventListener('focusin', (e) => {
            if (e.target.closest('.modal-overlay')) {
                this.trapFocus(e.target.closest('.modal-overlay'));
            }
        });
    }
    
    setupAccessibilityFeatures() {
        // Add ARIA labels and roles
        document.querySelectorAll('.activity-card').forEach((card, index) => {
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.setAttribute('aria-label', `Start ${card.querySelector('h3').textContent} activity`);
        });
        
        // Add skip links for keyboard navigation
        const skipLink = document.createElement('a');
        skipLink.href = '#activities';
        skipLink.textContent = 'Skip to main activities';
        skipLink.className = 'skip-link';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--primary-color);
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 1000;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
        
        // Add loading indicators for better UX
        this.addLoadingStates();
    }
    
    setupAnimations() {
        // Intersection Observer for scroll animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);
        
        // Observe all cards and sections
        document.querySelectorAll('.benefit-card, .activity-card, .resource-category, .step, .story-card').forEach(el => {
            observer.observe(el);
        });
        
        // Add CSS for animations
        const style = document.createElement('style');
        style.textContent = `
            .benefit-card, .activity-card, .resource-category, .step, .story-card {
                opacity: 0;
                transform: translateY(30px);
                transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
            }
            
            .benefit-card.animate-in, .activity-card.animate-in, 
            .resource-category.animate-in, .step.animate-in, 
            .story-card.animate-in {
                opacity: 1;
                transform: translateY(0);
            }
            
            .skip-link:focus {
                top: 6px !important;
            }
            
            @media (prefers-reduced-motion: reduce) {
                .benefit-card, .activity-card, .resource-category, .step, .story-card {
                    opacity: 1;
                    transform: none;
                    transition: none;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    addLoadingStates() {
        // Add loading states to buttons
        document.querySelectorAll('.start-activity-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const originalContent = this.innerHTML;
                this.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg> Loading...';
                this.disabled = true;
                
                setTimeout(() => {
                    this.innerHTML = originalContent;
                    this.disabled = false;
                }, 1500);
            });
        });
    }
    
    trapFocus(element) {
        const focusableElements = element.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];
        
        element.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        lastElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        firstElement.focus();
                        e.preventDefault();
                    }
                }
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
        
        console.log('Selected mystery bird:', selectedBird, 'Name:', this.birdData[selectedBird].name, 'Used birds:', this.usedBirds);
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
                    console.log(`${bird.name} audio loaded successfully`);
                });
                
                audio.addEventListener('error', (e) => {
                    console.log(`${bird.name} audio failed to load:`, e);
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
        
        modalTitle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg> <span style="color: #C0483A;">Birdsong Detectives Challenge</span>';
        modalBody.innerHTML = `
            <div class="birdsong-detective-activity">
                <div class="curriculum-info">
                    <div class="standard-badge">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        MS-LS1-8 & MS-LS2-2
                    </div>
                    <div class="objective-text">Learning: Use scientific investigation to analyze sensory data and ecosystem patterns</div>
                </div>
                
                <div class="detective-intro">
                    <h3>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                            <path d="M2 17l10 5 10-5"></path>
                            <path d="M2 12l10 5 10-5"></path>
                        </svg>
                        Welcome, Detective!
                    </h3>
                    <p>Your mission: Use your detective skills to identify birds by their sounds and solve the mystery of the missing songbird. This is a real scientific investigation following the scientific method!</p>
                </div>
                
                <div class="detective-mission">
                    <h4>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 11H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-4"></path>
                            <polyline points="9,11 12,14 15,11"></polyline>
                            <path d="M12 2v12"></path>
                        </svg>
                        Mission Briefing
                    </h4>
                    <div class="mission-story">
                        <p><strong>Case:</strong> A rare songbird has been spotted in the area, but we need your help to identify it and understand its behavior patterns.</p>
                        <p><strong>Your Task:</strong> Follow the scientific method to gather evidence and solve this mystery!</p>
                    </div>
                    <ol>
                        <li>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M9 18V5l12-2v13"></path>
                                <circle cx="6" cy="18" r="3"></circle>
                                <circle cx="18" cy="16" r="3"></circle>
                            </svg>
                            <strong>Observe:</strong> Listen to the mystery bird sound
                        </li>
                        <li>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="M21 21l-4.35-4.35"></path>
                            </svg>
                            <strong>Hypothesize:</strong> Make predictions about the bird's identity
                        </li>
                        <li>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14,2 14,8 20,8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10,9 9,9 8,9"></polyline>
                            </svg>
                            <strong>Investigate:</strong> Use Robin to identify the species
                        </li>
                        <li>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M3 3v18h18"></path>
                                <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
                            </svg>
                            <strong>Analyze:</strong> Record your findings in your detective journal
                        </li>
                        <li>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7,10 12,15 17,10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            <strong>Report:</strong> Submit your scientific conclusions
                        </li>
                    </ol>
                </div>
                
                <div class="detective-tools">
                    <button class="detective-btn" onclick="game.startMission()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="5,3 19,12 5,21 5,3"></polygon>
                        </svg>
                        Start Investigation
                    </button>
                    <button class="detective-btn" onclick="game.openJournal()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        Detective Journal
                    </button>
                </div>
                
                <div class="mission-progress" style="display: none;">
                    <h4>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polygon points="10,8 16,12 10,16 10,8"></polygon>
                        </svg>
                        Investigation Progress
                    </h4>
                    <div class="progress-steps">
                        <div class="step" id="step-observe">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M9 18V5l12-2v13"></path>
                                <circle cx="6" cy="18" r="3"></circle>
                                <circle cx="18" cy="16" r="3"></circle>
                            </svg>
                            Listen to sound
                        </div>
                        <div class="step" id="step-hypothesize">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="M21 21l-4.35-4.35"></path>
                            </svg>
                            Form hypothesis
                        </div>
                        <div class="step" id="step-investigate">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                <polyline points="14,2 14,8 20,8"></polyline>
                                <line x1="16" y1="13" x2="8" y2="13"></line>
                                <line x1="16" y1="17" x2="8" y2="17"></line>
                                <polyline points="10,9 9,9 8,9"></polyline>
                            </svg>
                            Record findings
                        </div>
                        <div class="step" id="step-analyze">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M3 3v18h18"></path>
                                <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path>
                            </svg>
                            Analyze data
                        </div>
                        <div class="step" id="step-report">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                <polyline points="7,10 12,15 17,10"></polyline>
                                <line x1="12" y1="15" x2="12" y2="3"></line>
                            </svg>
                            Submit report
                        </div>
                    </div>
                    
                    <div class="mystery-sound-section">
                        <h5>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M9 18V5l12-2v13"></path>
                                <circle cx="6" cy="18" r="3"></circle>
                                <circle cx="18" cy="16" r="3"></circle>
                            </svg>
                            Mystery Sound Evidence
                        </h5>
                        <p class="sound-instructions">Listen carefully to this mystery bird sound. Pay attention to the pitch, rhythm, and any patterns you notice. You can pause, resume, or replay it as many times as you need!</p>
                        <div id="audioStatus" style="display: none; background: #fff3cd; border: 1px solid #ffeaa7; padding: 0.5rem; border-radius: 4px; margin-bottom: 1rem; font-size: 0.9rem;">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M9 18V5l12-2v13"></path>
                                <circle cx="6" cy="18" r="3"></circle>
                                <circle cx="18" cy="16" r="3"></circle>
                            </svg>
                            Using synthetic sound (audio file not found)
                        </div>
                        <div class="audio-controls">
                        <button class="play-mystery-sound" onclick="game.playMysterySound()">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M9 18V5l12-2v13"></path>
                                <circle cx="6" cy="18" r="3"></circle>
                                <circle cx="18" cy="16" r="3"></circle>
                            </svg>
                            Play Evidence
                        </button>
                        </div>
                        
                        <div class="hypothesis-form" style="display: none;" id="hypothesisForm">
                            <h6>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 14 18.469V19a2 2 0 1 1-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
                                </svg>
                                Your Hypothesis:
                            </h6>
                            <p class="hypothesis-instructions">Based on what you heard, what do you think this bird is? Use your observation skills and describe what evidence supports your hypothesis.</p>
                            <textarea id="hypothesisInput" placeholder="What do you think this bird is? Why? What evidence supports your hypothesis? Consider: pitch, rhythm, complexity, and any patterns you notice." rows="4"></textarea>
                            <button class="submit-hypothesis" onclick="game.submitHypothesis()">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14,2 14,8 20,8"></polyline>
                                    <line x1="16" y1="13" x2="8" y2="13"></line>
                                    <line x1="16" y1="17" x2="8" y2="17"></line>
                                    <polyline points="10,9 9,9 8,9"></polyline>
                                </svg>
                                Submit Hypothesis
                            </button>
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
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5,3 19,12 5,21 5,3"></polygon></svg> Resume Evidence';
            btn.onclick = () => this.playMysterySound();
            return;
        }
        
        // Check if audio is paused
        if (this.mysteryAudio && this.mysteryAudio.paused && this.mysteryAudio.currentTime > 0) {
            // Audio is paused, so resume it
            this.mysteryAudio.play().then(() => {
                btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg> Pause Evidence';
                btn.onclick = () => this.playMysterySound();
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
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg> Pause Evidence';
            btn.onclick = () => this.playMysterySound();
            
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
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5,3 19,12 5,21 5,3"></polygon></svg> Resume Evidence';
            btn.onclick = () => this.resumeMysterySound();
        }
    }
    
    resumeMysterySound() {
        if (this.mysteryAudio) {
            this.mysteryAudio.play().then(() => {
                const btn = document.querySelector('.play-mystery-sound');
                btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg> Pause Evidence';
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
    
    onMysterySoundEnded() {
        const btn = document.querySelector('.play-mystery-sound');
        
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg> Replay Evidence';
        btn.onclick = () => this.playMysterySound();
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
                btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg> Replay Evidence';
                btn.disabled = false;
                btn.onclick = () => this.playMysterySound();
            }, 4000);
        } else {
            // Final fallback
        setTimeout(() => {
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23,4 23,10 17,10"></polyline><polyline points="1,20 1,14 7,14"></polyline><path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path></svg> Replay Evidence';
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
            if (icon !== '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg>') {
                stepElement.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg>' + stepElement.textContent.substring(1);
            }
        }
    }
    
    submitHypothesis() {
        const hypothesis = document.getElementById('hypothesisInput').value.trim();
        if (!hypothesis) {
            alert('Please enter your hypothesis before submitting!');
            return;
        }
        
        // Auto-pause mystery audio when moving to next step
        if (this.mysteryAudio && !this.mysteryAudio.paused) {
            this.mysteryAudio.pause();
            const btn = document.querySelector('.play-mystery-sound');
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5,3 19,12 5,21 5,3"></polygon></svg> Resume Evidence';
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
            <h6>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
                Excellent Detective Work!
            </h6>
            <p><strong>Your Hypothesis:</strong> "${hypothesis}"</p>
            <p><strong>Scientific Analysis:</strong> Your observation skills are excellent! This sound pattern suggests a bird that uses complex vocalizations for territory marking and mate attraction.</p>
            <p><strong>Key Observations:</strong></p>
            <ul>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> Complex melodic pattern with rising and falling notes</li>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> Clear, liquid quality typical of thrush family birds</li>
                <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> Repetitive structure suggesting territorial behavior</li>
            </ul>
            <p><strong>Possible Species:</strong> American Robin, Northern Cardinal, or Blue Jay</p>
            <p><strong>Next Steps:</strong> Let's investigate further to confirm your hypothesis!</p>
            <button class="continue-btn" onclick="game.proceedToInvestigation()">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="M21 21l-4.35-4.35"></path>
                </svg>
                Continue Investigation
            </button>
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
                <h6>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="M21 21l-4.35-4.35"></path>
                    </svg>
                    Investigation Phase
                </h6>
                <p>Based on your hypothesis, let's compare this mystery sound with known bird calls to identify it!</p>
                <div class="investigation-tools">
                    <button class="investigate-btn" onclick="game.compareSounds()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 18V5l12-2v13"></path>
                            <circle cx="6" cy="18" r="3"></circle>
                            <circle cx="18" cy="16" r="3"></circle>
                        </svg>
                        Compare with Known Birds
                    </button>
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
            btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="5,3 19,12 5,21 5,3"></polygon></svg> Resume Evidence';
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
            <h6>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M9 18V5l12-2v13"></path>
                    <circle cx="6" cy="18" r="3"></circle>
                    <circle cx="18" cy="16" r="3"></circle>
                </svg>
                Sound Comparison Analysis
            </h6>
            <p>Listen to these known bird sounds and compare them to the mystery sound. Which one matches best?</p>
            <div class="sound-comparison">
                <div class="comparison-grid">
                    ${comparisonHTML}
                </div>
                <div class="comparison-conclusion">
                    <p><strong>Analysis:</strong> Compare the pitch, rhythm, and complexity of each sound to the mystery sound. Which bird's call matches most closely?</p>
                    <button class="conclusion-btn" onclick="game.revealAnswer()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polygon points="10,8 16,12 10,16 10,8"></polygon>
                        </svg>
                        Reveal the Answer
                    </button>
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
            console.log('Bird data not found for:', birdType);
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
            console.log('Audio file not found for', birdData.name, 'File:', birdData.sound, 'Error:', e);
            this.playComparisonFallback(birdType);
        });
        
        audio.addEventListener('ended', () => {
            console.log('Comparison sound ended for', birdData.name);
            this.currentComparisonAudio = null;
        });
        
        // Play the audio
        audio.play().then(() => {
            console.log('Successfully started playing', birdData.name, 'sound');
            // Stop the audio after 5 seconds
        setTimeout(() => {
                if (audio === this.currentComparisonAudio) {
                    audio.pause();
                    audio.currentTime = 0;
                    this.currentComparisonAudio = null;
                    console.log('Comparison sound stopped after 5 seconds for', birdData.name);
                }
            }, 5000);
        }).catch((error) => {
            console.log('Audio play failed for', birdData.name, 'using fallback:', error);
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
        
        console.log('Revealing answer for mystery bird:', this.currentMysteryBird, 'Name:', birdData.name);
        
        resultsDiv.innerHTML += `
            <div class="answer-reveal">
                <div class="answer-bird-image">
                    <img src="assets/img/bird-images/${birdData.image}" alt="${birdData.name}" class="bird-image-large" />
                </div>
                <h6>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polygon points="10,8 16,12 10,16 10,8"></polygon>
                    </svg>
                    The Answer: ${birdData.name}!
                </h6>
                <div class="answer-explanation">
                    <p><strong>Correct Identification:</strong> The mystery sound was a ${birdData.name}!</p>
                    <p><strong>Why it's a ${birdData.name}:</strong></p>
                    <ul>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> ${birdData.description}</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> Found in ${birdData.ecosystem}</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> ${birdData.behavior}</li>
                        <li><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> Distinctive sound pattern that matches this species</li>
                    </ul>
                    <p><strong>Scientific Connection:</strong> ${birdData.name}s use their songs to establish territory and communicate with other birds. The complex melody helps them share information about their location and presence in the ecosystem.</p>
                    <button class="final-report-btn" onclick="game.submitFinalReport()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7,10 12,15 17,10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        Submit Final Report
                    </button>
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
                <h6>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                    </svg>
                    Investigation Complete!
                </h6>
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
                        <span class="stat-value"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> Complete</span>
                    </div>
                </div>
                <div class="completion-message">
                    <p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21l-1.5.65c-.5.23-1.03.23-1.53 0l-1.5-.65C4.47 17.98 4 17.55 4 17v-2.34"></path><path d="M20 14.66V17c0 .55.47.98.97 1.21l1.5.65c.5.23 1.03.23 1.53 0l1.5-.65C26.53 17.98 27 17.55 27 17v-2.34"></path><path d="M12 14.66V17c0 .55.47.98.97 1.21l1.5.65c.5.23 1.03.23 1.53 0l1.5-.65C17.53 17.98 18 17.55 18 17v-2.34"></path><path d="M12 14.66V7c0-.55-.47-.98-.97-1.21l-1.5-.65c-.5-.23-1.03-.23-1.53 0l-1.5.65C5.47 5.02 5 5.45 5 6v7.66"></path><path d="M12 14.66V7c0-.55.47-.98.97-1.21l1.5-.65c.5-.23 1.03-.23 1.53 0l1.5.65C18.53 5.02 19 5.45 19 6v7.66"></path></svg> Congratulations, Detective! You've successfully completed the Birdsong Detective Challenge using the scientific method. You've demonstrated excellent observation skills, hypothesis formation, and data analysis abilities.</p>
                    <p><strong>Learning Achievement:</strong> You've mastered MS-LS1-8 and MS-LS2-2 standards by applying scientific investigation to analyze sensory data and understand ecosystem patterns.</p>
                </div>
                <button class="continue-btn" onclick="game.closeModal()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20,6 9,17 4,12"></polyline>
                    </svg>
                    Mission Complete
                </button>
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
        
        modalTitle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14,2 14,8 20,8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10,9 9,9 8,9"></polyline></svg> <span style="color: #4CAF50;">Reflection Journal</span>';
        modalBody.innerHTML = `
            <div class="reflection-journal">
                <div class="curriculum-info">
                    <div class="standard-badge">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        MS-LS1-8
                    </div>
                    <div class="objective-text">Learning: Reflect on sensory observations and scientific thinking</div>
                </div>
                
                <div class="journal-header">
                    <h3>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
                        </svg>
                        Your Bird Learning Journal
                    </h3>
                    <p>Take a moment to reflect on what you've learned about birds and their sounds! This helps you think like a scientist.</p>
                </div>
                
                <div class="journal-prompts">
                    <div class="prompt-item">
                        <h4>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                                <line x1="12" y1="17" x2="12.01" y2="17"></line>
                            </svg>
                            What did you hear that surprised you?
                        </h4>
                        <textarea placeholder="Share your thoughts about the bird sounds you heard..." rows="3"></textarea>
                    </div>
                    <div class="prompt-item">
                        <h4>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                            </svg>
                            Which bird sound was your favorite and why?
                        </h4>
                        <textarea placeholder="Describe your favorite sound and what made it special..." rows="3"></textarea>
                    </div>
                    <div class="prompt-item">
                        <h4>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="M21 21l-4.35-4.35"></path>
                            </svg>
                            Did you notice any patterns in the bird sounds?
                        </h4>
                        <textarea placeholder="What patterns did you observe? Were some sounds similar?" rows="3"></textarea>
                    </div>
                    <div class="prompt-item">
                        <h4>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="M21 21l-4.35-4.35"></path>
                            </svg>
                            How do you think scientists use bird sounds to study ecosystems?
                        </h4>
                        <textarea placeholder="Think about the scientific applications of bird sound research..." rows="3"></textarea>
                    </div>
                </div>
                
                <div class="journal-actions">
                    <button class="save-journal-btn" onclick="game.saveJournal()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
                            <polyline points="17,21 17,13 7,13 7,21"></polyline>
                            <polyline points="7,3 7,8 15,8"></polyline>
                        </svg>
                        Save Journal
                    </button>
                    <button class="submit-journal-btn" onclick="game.submitJournal()">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7,10 12,15 17,10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                        Submit to Teacher
                    </button>
                </div>
                
                <div class="word-count">
                    <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3v18h18"></path><path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3"></path></svg> Word count: <span id="word-count">0</span></span>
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
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> Saved!';
        btn.style.backgroundColor = '#4CAF50';
        
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
        }, 2000);
    }
    
    submitJournal() {
        const wordCount = parseInt(document.getElementById('word-count').textContent);
        
        if (wordCount < 10) {
            alert('Please write at least 10 words before submitting!');
            return;
        }
        
        // Show submission confirmation
        const btn = document.querySelector('.submit-journal-btn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20,6 9,17 4,12"></polyline></svg> Submitted!';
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
            'detective': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 6v6l4 2"></path></svg> Detective Badge',
            'century': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 12l2 2 4-4"></path><circle cx="12" cy="12" r="10"></circle></svg> Century Club',
            'quarter-mil': '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21l-1.5.65c-.5.23-1.03.23-1.53 0l-1.5-.65C4.47 17.98 4 17.55 4 17v-2.34"></path><path d="M20 14.66V17c0 .55.47.98.97 1.21l1.5.65c.5.23 1.03.23 1.53 0l1.5-.65C26.53 17.98 27 17.55 27 17v-2.34"></path><path d="M12 14.66V17c0 .55.47.98.97 1.21l1.5.65c.5.23 1.03.23 1.53 0l1.5-.65C17.53 17.98 18 17.55 18 17v-2.34"></path><path d="M12 14.66V7c0-.55-.47-.98-.97-1.21l-1.5-.65c-.5-.23-1.03-.23-1.53 0l-1.5.65C5.47 5.02 5 5.45 5 6v7.66"></path><path d="M12 14.66V7c0-.55.47-.98.97-1.21l1.5-.65c.5-.23 1.03-.23 1.53 0l1.5.65C18.53 5.02 19 5.45 19 6v7.66"></path></svg> Quarter Million XP'
        };
        
        // Create notification
        const notification = document.createElement('div');
        notification.className = 'badge-notification';
        notification.innerHTML = `
            <div class="badge-content">
                <span class="badge-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21l-1.5.65c-.5.23-1.03.23-1.53 0l-1.5-.65C4.47 17.98 4 17.55 4 17v-2.34"></path><path d="M20 14.66V17c0 .55.47.98.97 1.21l1.5.65c.5.23 1.03.23 1.53 0l1.5-.65C26.53 17.98 27 17.55 27 17v-2.34"></path><path d="M12 14.66V17c0 .55.47.98.97 1.21l1.5.65c.5.23 1.03.23 1.53 0l1.5-.65C17.53 17.98 18 17.55 18 17v-2.34"></path><path d="M12 14.66V7c0-.55-.47-.98-.97-1.21l-1.5-.65c-.5-.23-1.03-.23-1.53 0l-1.5.65C5.47 5.02 5 5.45 5 6v7.66"></path><path d="M12 14.66V7c0-.55.47-.98.97-1.21l1.5-.65c.5-.23 1.03-.23 1.53 0l1.5.65C18.53 5.02 19 5.45 19 6v7.66"></path></svg></span>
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
        alert('Sound Identification Challenge coming soon!');
    }
    
    showPatternMatchingActivity() {
        this.closeModal();
        alert('Pattern Matching Exercise coming soon!');
    }
    
    showSoundMappingActivity() {
        this.closeModal();
        alert('Interactive Sound Map coming soon!');
    }
    
    showHabitatExplorerActivity() {
        this.closeModal();
        alert('Habitat Explorer Adventure coming soon!');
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
    
    console.log('Educators page loaded successfully');
    console.log('Run testBirdSounds() in console to test all audio files');
    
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
