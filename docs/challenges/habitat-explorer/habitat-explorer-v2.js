/**
 * HABITAT EXPLORER CHALLENGE V2
 * 
 * Professional, Educational, Immersive Ecosystem Discovery
 * Teaches bird-habitat relationships, food webs, and adaptations
 * 
 * @author RobinSong.io Team
 * @version 2.0
 */

class HabitatExplorerV2 {
    constructor(game) {
        this.game = game;
        
        // State management
        this.state = {
            currentPhase: 'discovery',    // discovery | foodweb | adaptation | results
            currentQuestion: 0,
            score: 0,
            correctAnswers: 0,
            totalQuestions: 0,
            exploredHabitats: [],
            foodwebAnswers: [],
            adaptationAnswers: [],
            timeRemaining: 60,
            timerInterval: null
        };
        
        // Habitat definitions
        this.habitats = {
            forest: {
                name: 'Forest Ecosystem',
                icon: '🌲',
                color: '#4CAF50',
                description: 'Dense woodland with layered canopy, understory, and forest floor providing diverse niches for wildlife.',
                features: [
                    '🌳 Dense tree canopy for shelter',
                    '🍒 Berry-producing shrubs and plants',
                    '🪲 Abundant insects in bark and leaves',
                    '🥜 Acorns and tree seeds for food'
                ],
                birds: ['robin', 'cardinal', 'bluejay', 'woodpecker'],
                fact: 'Forests provide nesting sites for over 60% of North American bird species!'
            },
            wetland: {
                name: 'Wetland Ecosystem',
                icon: '💧',
                color: '#0288D1',
                description: 'Water bodies and marshes with reeds, cattails, and aquatic life creating rich feeding grounds.',
                features: [
                    '💦 Water bodies for swimming and fishing',
                    '🌿 Reeds and cattails for nesting',
                    '🐟 Fish and aquatic insects',
                    '🦆 Waterfowl-friendly environment'
                ],
                birds: ['redwinged', 'goose'],
                fact: 'Wetlands are nature\'s water filters and support incredible biodiversity!'
            },
            urban: {
                name: 'Urban Ecosystem',
                icon: '🏙️',
                color: '#757575',
                description: 'City parks, gardens, and buildings offering year-round resources for adaptable bird species.',
                features: [
                    '🏢 Buildings provide nesting sites',
                    '🌺 Parks and gardens offer food',
                    '🍎 Human-provided food sources',
                    '🌳 Adaptable year-round habitat'
                ],
                birds: ['sparrow', 'dove', 'cardinal'],
                fact: 'Well-designed city parks can support 50+ bird species!'
            },
            grassland: {
                name: 'Grassland Ecosystem',
                icon: '🌾',
                color: '#F9A825',
                description: 'Open fields with low vegetation providing seeds and ground-level feeding opportunities.',
                features: [
                    '🌾 Abundant grass seeds',
                    '🦗 Ground-dwelling insects',
                    '🌻 Open space for foraging',
                    '🌱 Low vegetation for ground nests'
                ],
                birds: ['sparrow', 'dove', 'goose'],
                fact: 'Grasslands once covered 40% of North America and are critical habitats!'
            }
        };
        
        // ALL available birds with detailed information
        this.allAvailableBirds = [
            {
                key: 'robin',
                name: 'American Robin',
                image: 'robin.png',
                sound: 'robin-sound.mp3',
                habitat: 'forest',
                diet: ['berries', 'insects', 'worms'],
                adaptation: {
                    beak: 'Medium-length beak perfect for catching worms and picking berries',
                    feet: 'Strong perching feet for hopping on ground and branches',
                    behavior: 'Forages on ground, listens for worms underground'
                },
                foodChain: 'berries → robin',
                fact: 'Robins can eat up to 14 feet of earthworms per day!'
            },
            {
                key: 'cardinal',
                name: 'Northern Cardinal',
                image: 'cardinal.png',
                sound: 'cardinal-bird-call.mp3',
                habitat: 'forest',
                diet: ['seeds', 'berries', 'insects'],
                adaptation: {
                    beak: 'Thick, strong beak designed for cracking tough seeds',
                    feet: 'Grasping feet for perching on branches',
                    behavior: 'Year-round resident, doesn\'t migrate'
                },
                foodChain: 'seeds → cardinal',
                fact: 'Cardinals mate for life and sing together in duets!'
            },
            {
                key: 'bluejay',
                name: 'Blue Jay',
                image: 'bluejay.png',
                sound: 'blue-jay-sounds.mp3',
                habitat: 'forest',
                diet: ['acorns', 'nuts', 'insects'],
                adaptation: {
                    beak: 'Strong, pointed beak for opening nuts and acorns',
                    feet: 'Powerful feet for holding food while eating',
                    behavior: 'Intelligent, caches food for winter'
                },
                foodChain: 'acorns → blue jay',
                fact: 'Blue Jays help plant forests by burying thousands of acorns!'
            },
            {
                key: 'woodpecker',
                name: 'Downy Woodpecker',
                image: 'woodpecker.png',
                sound: 'woodpecker-sounds.mp3',
                habitat: 'forest',
                diet: ['insects', 'larvae', 'berries'],
                adaptation: {
                    beak: 'Chisel-shaped beak for drilling into bark',
                    feet: 'Zygodactyl feet (two toes forward, two back) for climbing',
                    behavior: 'Drums on trees to communicate and find food'
                },
                foodChain: 'bark insects → woodpecker',
                fact: 'Woodpeckers have shock-absorbing skulls to protect their brains!'
            },
            {
                key: 'redwinged',
                name: 'Red-winged Blackbird',
                image: 'redwinged.png',
                sound: 'red-winged-blackbird-sound.mp3',
                habitat: 'wetland',
                diet: ['insects', 'seeds', 'aquatic plants'],
                adaptation: {
                    beak: 'Pointed beak for catching insects and eating seeds',
                    feet: 'Long toes for gripping reeds and cattails',
                    behavior: 'Territorial, nests in marsh vegetation'
                },
                foodChain: 'water insects → red-winged blackbird',
                fact: 'Male Red-winged Blackbirds can have up to 15 mates in one season!'
            },
            {
                key: 'goose',
                name: 'Canada Goose',
                image: 'goose.png',
                sound: 'goose-sounds.mp3',
                habitat: 'wetland',
                diet: ['grass', 'aquatic plants', 'seeds'],
                adaptation: {
                    beak: 'Serrated bill for grazing on grass and plants',
                    feet: 'Webbed feet for swimming efficiently',
                    behavior: 'Migrates in V-formation to save energy'
                },
                foodChain: 'grass → goose',
                fact: 'Canada Geese can fly over 1,500 miles in just 24 hours during migration!'
            },
            {
                key: 'sparrow',
                name: 'House Sparrow',
                image: 'sparrow.png',
                sound: 'sparrow-sound-effect.mp3',
                habitat: 'urban',
                diet: ['seeds', 'insects', 'grain'],
                adaptation: {
                    beak: 'Short, conical beak perfect for eating seeds',
                    feet: 'Strong feet for ground hopping',
                    behavior: 'Highly social, lives in flocks near humans'
                },
                foodChain: 'seeds → sparrow',
                fact: 'House Sparrows were introduced to North America in the 1850s!'
            },
            {
                key: 'dove',
                name: 'Mourning Dove',
                image: 'dove.png',
                sound: 'dove-bird-call-sound.mp3',
                habitat: 'urban',
                diet: ['seeds', 'grain', 'insects'],
                adaptation: {
                    beak: 'Small beak for picking up seeds from ground',
                    feet: 'Short legs for walking on ground',
                    behavior: 'Gentle, produces "milk" for young'
                },
                foodChain: 'grain → dove',
                fact: 'Mourning Doves are one of the most abundant birds in North America!'
            },
            {
                key: 'raven',
                name: 'Common Raven',
                image: 'raven.png',
                sound: 'raven-sounds.mp3',
                habitat: 'forest',
                diet: ['omnivorous', 'carrion', 'insects'],
                adaptation: {
                    beak: 'Large, powerful beak for varied diet',
                    feet: 'Strong feet for perching and manipulating objects',
                    behavior: 'Highly intelligent, uses tools'
                },
                foodChain: 'varied diet → raven',
                fact: 'Ravens are among the smartest birds and can solve complex puzzles!'
            }
        ];
        
        // Session birds (rotated each session)
        this.sessionBirds = this.selectSessionBirds();
        console.log('🌍 Habitat Explorer - Selected birds:', this.sessionBirds.map(b => b.name));
        
        // Food web questions
        this.foodwebQuestions = [];
        
        // Adaptation questions
        this.adaptationQuestions = [];
        
        // Audio management
        this.audioPlayers = new Map();
        this.currentAudio = null;
    }
    
    /**
     * Select birds for this session (variety from different habitats)
     */
    selectSessionBirds() {
        // Ensure variety across habitats
        const forestBirds = this.allAvailableBirds.filter(b => b.habitat === 'forest');
        const wetlandBirds = this.allAvailableBirds.filter(b => b.habitat === 'wetland');
        const urbanBirds = this.allAvailableBirds.filter(b => b.habitat === 'urban');
        
        const selected = [];
        
        // Pick 3 forest birds
        selected.push(...this.shuffle(forestBirds).slice(0, 3));
        
        // Pick 1 wetland bird
        selected.push(...this.shuffle(wetlandBirds).slice(0, 1));
        
        // Pick 2 urban birds
        selected.push(...this.shuffle(urbanBirds).slice(0, 2));
        
        return this.shuffle(selected);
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
     * Initialize the challenge
     */
    async initialize() {
        console.log('🌍 Initializing Habitat Explorer Challenge...');
        
        // Always start fresh
        this.clearState();
        this.generateQuestions();
        console.log('🔄 Starting fresh challenge (auto-reset)');
        
        // Build UI
        this.buildUI();
        
        // Preload audio
        await this.preloadAudio();
        
        // Start with discovery phase
        this.state.currentPhase = 'discovery';
        this.startCurrentPhase();
        
        console.log('✅ Challenge initialized - Fresh start');
    }
    
    /**
     * Generate questions for food web and adaptation phases
     */
    generateQuestions() {
        const sessionBirdKeys = this.sessionBirds.map(b => b.key);
        
        // Food web questions: 6 questions about diet/food chains
        this.foodwebQuestions = sessionBirdKeys.slice(0, 6).map(birdKey => {
            const bird = this.getBirdData(birdKey);
            return {
                bird: birdKey,
                correctFood: bird.diet[0],  // Primary food source
                allFoods: ['seeds', 'berries', 'insects', 'worms', 'fish', 'grass', 'acorns']
            };
        });
        
        // Adaptation questions: 8 scenarios
        this.adaptationQuestions = [
            ...sessionBirdKeys.map(birdKey => ({
                bird: birdKey,
                type: 'beak',
                question: `Why does the ${this.getBirdData(birdKey).name} have this type of beak?`
            })),
            ...sessionBirdKeys.slice(0, 2).map(birdKey => ({
                bird: birdKey,
                type: 'behavior',
                question: `Which behavior helps the ${this.getBirdData(birdKey).name} survive?`
            }))
        ];
        this.adaptationQuestions = this.shuffle(this.adaptationQuestions).slice(0, 8);
        
        console.log('📝 Habitat questions generated');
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
                <div class="habitat-explorer-challenge">
                    <!-- Top Navigation Bar -->
                    <div class="detective-modal-nav">
                        <div class="detective-modal-brand">
                            <div class="detective-modal-brand-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" style="color: #4CAF50;">
                                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                    <circle cx="12" cy="9" r="1.5" fill="#66BB6A"/>
                                </svg>
                            </div>
                            <div class="detective-modal-brand-text">
                                <div class="detective-modal-brand-title">Habitat Explorer</div>
                                <div class="detective-modal-brand-subtitle">Ecosystem Discovery</div>
                            </div>
                        </div>
                        
                        <div class="detective-modal-stats">
                            <div class="detective-stat-item">
                                <div class="detective-stat-label">Progress</div>
                                <div class="detective-stat-value" id="habitatProgressText">0%</div>
                            </div>
                            <div class="detective-stat-item">
                                <div class="detective-stat-label">Score</div>
                                <div class="detective-stat-value" id="habitatScoreText">0</div>
                            </div>
                        </div>
                        
                        <div class="detective-modal-actions">
                            <button class="detective-close-btn" onclick="window.habitatExplorerV2.closeChallenge()" title="Exit Challenge">
                                ×
                            </button>
                        </div>
                        
                        <!-- Mini Progress Bar -->
                        <div class="detective-mini-progress">
                            <div class="detective-mini-progress-fill" id="habitatProgressFill" style="width: 0%;"></div>
                        </div>
                    </div>
                    
                    <!-- Scrollable Content Area -->
                    <div class="detective-modal-content">
                        <div class="detective-content-wrapper" id="habitatContent">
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
        switch (this.state.currentPhase) {
            case 'discovery':
                this.showHabitatDiscovery();
                break;
            case 'foodweb':
                this.startFoodWebPhase();
                break;
            case 'adaptation':
                this.startAdaptationPhase();
                break;
            case 'results':
                this.showResults();
                break;
        }
    }
    
    /**
     * PHASE 1: HABITAT DISCOVERY
     */
    showHabitatDiscovery() {
        const content = document.getElementById('habitatContent');
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="habitat-phase-indicator">
                <div class="habitat-phase-badge">Phase 1 of 4 - Habitat Discovery</div>
                <h3 class="habitat-phase-title">Explore Ecosystems</h3>
                <p class="habitat-phase-description">
                    Discover four amazing habitats and the birds that call them home!
                </p>
            </div>
            
            <!-- Habitat Exploration Grid -->
            <div class="habitat-exploration-grid">
                ${Object.keys(this.habitats).map(habitatKey => this.renderHabitatExploreCard(habitatKey)).join('')}
            </div>
            
            <!-- Continue Button -->
            <div style="text-align: center; margin-top: var(--habitat-space-xl);">
                <button class="habitat-btn habitat-btn-primary" onclick="window.habitatExplorerV2.startFoodWebPhase()">
                    Continue to Food Web Builder →
                </button>
            </div>
        `;
        
        this.updateProgress();
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    renderHabitatExploreCard(habitatKey) {
        const habitat = this.habitats[habitatKey];
        const birdsInHabitat = this.sessionBirds.filter(b => b.habitat === habitatKey);
        
        return `
            <div class="habitat-explore-card ${habitatKey}">
                <div class="habitat-icon-large">${habitat.icon}</div>
                <div class="habitat-title">${habitat.name}</div>
                <div class="habitat-description">${habitat.description}</div>
                
                <div class="habitat-features-list">
                    ${habitat.features.map(feature => `
                        <div class="habitat-feature-item">${feature}</div>
                    `).join('')}
                </div>
                
                ${birdsInHabitat.length > 0 ? `
                    <div class="habitat-birds-preview">
                        ${birdsInHabitat.map(bird => `
                            <div class="bird-preview-pill">🐦 ${bird.name}</div>
                        `).join('')}
                    </div>
                ` : ''}
                
                <div style="background: rgba(0,0,0,0.03); padding: 12px; border-radius: 8px; margin-top: 16px; text-align: center; font-size: 0.85rem; color: #555; position: relative; z-index: 1;">
                    💡 <strong>Did you know?</strong> ${habitat.fact}
                </div>
            </div>
        `;
    }
    
    /**
     * PHASE 2: FOOD WEB BUILDER
     */
    startFoodWebPhase() {
        this.state.currentPhase = 'foodweb';
        this.state.currentQuestion = 0;
        this.renderFoodWebQuestion();
        this.updateProgress();
    }
    
    renderFoodWebQuestion() {
        const content = document.getElementById('habitatContent');
        const questionData = this.foodwebQuestions[this.state.currentQuestion];
        const bird = this.getBirdData(questionData.bird);
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.foodwebQuestions.length;
        
        // Food options (shuffled)
        const foodOptions = this.shuffle([
            { key: 'seeds', icon: '🌱', label: 'Seeds & Grain' },
            { key: 'berries', icon: '🍒', label: 'Berries & Fruit' },
            { key: 'insects', icon: '🪲', label: 'Insects & Bugs' },
            { key: 'worms', icon: '🪱', label: 'Worms' },
            { key: 'fish', icon: '🐟', label: 'Fish' },
            { key: 'grass', icon: '🌾', label: 'Grass & Plants' },
            { key: 'acorns', icon: '🥜', label: 'Nuts & Acorns' }
        ]);
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="habitat-phase-indicator">
                <div class="habitat-phase-badge">Phase 2 of 4 - Food Web Builder (${questionNum}/${totalQuestions})</div>
                <h3 class="habitat-phase-title">Build the Food Web</h3>
                <p class="habitat-phase-description">
                    Connect each bird to its primary food source!
                </p>
            </div>
            
            <!-- Food Web Question -->
            <div class="foodweb-question-card">
                <h4 style="font-family: var(--habitat-font-heading); font-size: 1.5rem; color: var(--habitat-primary); text-align: center; margin-bottom: 24px;">
                    What does the ${bird.name} primarily eat?
                </h4>
                
                <div style="text-align: center; margin-bottom: 24px;">
                    <div style="font-size: 5rem; filter: drop-shadow(0 4px 12px rgba(0,0,0,0.2));">
                        🐦
                    </div>
                    <div style="font-weight: 700; font-size: 1.25rem; color: #333; margin-top: 8px;">
                        ${bird.name}
                    </div>
                </div>
                
                <!-- Food Options -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin: 24px 0;">
                    ${foodOptions.map(food => `
                        <div class="foodweb-item" onclick="window.habitatExplorerV2.selectFood('${food.key}', '${questionData.correctFood}')" data-food="${food.key}">
                            <span class="food-item-icon">${food.icon}</span>
                            <span class="food-item-label">${food.label}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="habitat-info-box" style="margin-top: 24px;">
                    <div class="habitat-info-title">🌿 Food Web Fact</div>
                    <p class="habitat-info-text">
                        Food webs show how energy flows through an ecosystem. Plants capture energy from the sun, 
                        animals eat plants or other animals, and everything is connected!
                    </p>
                </div>
            </div>
        `;
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    selectFood(selectedFood, correctFood) {
        const isCorrect = selectedFood === correctFood;
        const questionData = this.foodwebQuestions[this.state.currentQuestion];
        const bird = this.getBirdData(questionData.bird);
        
        // Visual feedback
        const selectedItem = document.querySelector(`[data-food="${selectedFood}"]`);
        if (selectedItem) {
            selectedItem.classList.add(isCorrect ? 'correct' : 'incorrect');
        }
        
        // Update stats
        this.state.totalQuestions++;
        if (isCorrect) {
            this.state.correctAnswers++;
            this.state.score += 40;
        }
        
        this.state.foodwebAnswers.push({
            bird: questionData.bird,
            selected: selectedFood,
            correct: correctFood,
            isCorrect,
            points: isCorrect ? 40 : 0
        });
        
        // Show feedback
        setTimeout(() => {
            this.showFoodWebFeedback(isCorrect, bird, correctFood);
        }, 800);
        
        // Update progress
        this.updateProgress();
    }
    
    showFoodWebFeedback(isCorrect, bird, correctFood) {
        const foodLabels = {
            seeds: 'Seeds & Grain',
            berries: 'Berries & Fruit',
            insects: 'Insects & Bugs',
            worms: 'Worms',
            fish: 'Fish',
            grass: 'Grass & Plants',
            acorns: 'Nuts & Acorns'
        };
        
        const modal = document.createElement('div');
        modal.className = 'habitat-feedback-modal';
        modal.innerHTML = `
            <div class="habitat-feedback-content">
                <div class="habitat-feedback-icon">${isCorrect ? '🎯' : '🔍'}</div>
                <h3 class="habitat-feedback-title ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? 'Perfect Connection!' : 'Not Quite!'}
                </h3>
                <p class="habitat-feedback-message">
                    ${isCorrect 
                        ? `Great work! The ${bird.name} does eat ${foodLabels[correctFood].toLowerCase()}.`
                        : `The ${bird.name}'s primary food is ${foodLabels[correctFood].toLowerCase()}.`
                    }
                </p>
                
                <div class="habitat-info-box">
                    <div class="habitat-info-title">🔬 Food Chain</div>
                    <p class="habitat-info-text" style="font-weight: 600; text-align: center; font-size: 1.1rem;">
                        ${bird.foodChain}
                    </p>
                </div>
                
                <div class="habitat-info-box">
                    <div class="habitat-info-title">💡 Bird Fact</div>
                    <p class="habitat-info-text">
                        ${bird.fact}
                    </p>
                </div>
                
                <div style="text-align: center; margin-top: 24px;">
                    <button class="habitat-btn habitat-btn-primary" onclick="this.closest('.habitat-feedback-modal').remove(); window.habitatExplorerV2.nextFoodWebQuestion();">
                        ${this.state.currentQuestion < this.foodwebQuestions.length - 1 ? 'Next Question →' : 'Continue to Adaptations →'}
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Confetti for correct
        if (isCorrect && window.ConfettiCelebration) {
            new window.ConfettiCelebration().celebrate();
        }
    }
    
    nextFoodWebQuestion() {
        if (this.state.currentQuestion < this.foodwebQuestions.length - 1) {
            this.state.currentQuestion++;
            this.renderFoodWebQuestion();
        } else {
            this.state.currentPhase = 'adaptation';
            this.state.currentQuestion = 0;
            this.startCurrentPhase();
        }
    }
    
    /**
     * PHASE 3: ADAPTATION MASTER
     */
    startAdaptationPhase() {
        this.state.currentQuestion = 0;
        this.state.timeRemaining = 60;
        this.renderAdaptationQuestion();
        this.startAdaptationTimer();
        this.updateProgress();
    }
    
    renderAdaptationQuestion() {
        const content = document.getElementById('habitatContent');
        const questionData = this.adaptationQuestions[this.state.currentQuestion];
        const bird = this.getBirdData(questionData.bird);
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.adaptationQuestions.length;
        
        // Generate options based on question type
        let options = [];
        if (questionData.type === 'beak') {
            options = this.shuffle([
                { key: 'correct', icon: '✅', text: bird.adaptation.beak, isCorrect: true },
                { key: 'wrong1', icon: '❌', text: 'Webbed feet for swimming in water', isCorrect: false },
                { key: 'wrong2', icon: '❌', text: 'Long neck for reaching underwater', isCorrect: false },
                { key: 'wrong3', icon: '❌', text: 'Sharp talons for catching prey', isCorrect: false }
            ]);
        } else {
            options = this.shuffle([
                { key: 'correct', icon: '✅', text: bird.adaptation.behavior, isCorrect: true },
                { key: 'wrong1', icon: '❌', text: 'Hibernates during winter months', isCorrect: false },
                { key: 'wrong2', icon: '❌', text: 'Hunts only at night', isCorrect: false },
                { key: 'wrong3', icon: '❌', text: 'Lives underwater year-round', isCorrect: false }
            ]);
        }
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="habitat-phase-indicator" style="background: linear-gradient(135deg, #8BC34A 0%, #4CAF50 100%);">
                <div class="habitat-phase-badge">Phase 3 of 4 - Adaptation Master (${questionNum}/${totalQuestions})</div>
                <h3 class="habitat-phase-title">Bird Adaptations Quiz</h3>
                <p class="habitat-phase-description">
                    Discover how birds are perfectly adapted to their habitats!
                </p>
            </div>
            
            <!-- Adaptation Question -->
            <div class="adaptation-scenario">
                <div class="adaptation-timer" id="adaptationTimer">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/>
                    </svg>
                    <span id="timerDisplay">1:00</span>
                </div>
                
                <div class="adaptation-visual">
                    <div class="adaptation-bird-display">🐦</div>
                    <div style="font-weight: 700; font-size: 1.5rem; color: var(--habitat-primary);">
                        ${bird.name}
                    </div>
                </div>
                
                <div class="adaptation-question">
                    ${questionData.question}
                </div>
                
                <div class="adaptation-options">
                    ${options.map((option, index) => `
                        <div class="adaptation-option" onclick="window.habitatExplorerV2.selectAdaptation(${option.isCorrect}, ${index})" data-option="${index}">
                            <div class="option-icon">${option.icon}</div>
                            <div class="option-text">${option.text}</div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    startAdaptationTimer() {
        if (this.state.timerInterval) {
            clearInterval(this.state.timerInterval);
        }
        
        this.state.timerInterval = setInterval(() => {
            this.state.timeRemaining--;
            
            const minutes = Math.floor(this.state.timeRemaining / 60);
            const seconds = this.state.timeRemaining % 60;
            const display = `${minutes}:${seconds.toString().padStart(2, '0')}`;
            
            const timerDisplay = document.getElementById('timerDisplay');
            const timerEl = document.getElementById('adaptationTimer');
            
            if (timerDisplay) {
                timerDisplay.textContent = display;
            }
            
            if (this.state.timeRemaining <= 15 && timerEl) {
                timerEl.classList.add('warning');
            }
            
            if (this.state.timeRemaining <= 0) {
                clearInterval(this.state.timerInterval);
                this.state.currentPhase = 'results';
                this.showResults();
            }
        }, 1000);
    }
    
    selectAdaptation(isCorrect, optionIndex) {
        const questionData = this.adaptationQuestions[this.state.currentQuestion];
        const bird = this.getBirdData(questionData.bird);
        
        // Visual feedback
        const selectedOption = document.querySelector(`[data-option="${optionIndex}"]`);
        if (selectedOption) {
            selectedOption.classList.add(isCorrect ? 'correct' : 'incorrect');
        }
        
        // Calculate points
        let points = 0;
        if (isCorrect) {
            points = 60; // Base points
            if (this.state.timeRemaining > 40) points += 20; // Speed bonus
        }
        
        // Update stats
        this.state.totalQuestions++;
        if (isCorrect) {
            this.state.correctAnswers++;
            this.state.score += points;
        }
        
        this.state.adaptationAnswers.push({
            bird: questionData.bird,
            type: questionData.type,
            isCorrect,
            points
        });
        
        // Show feedback
        setTimeout(() => {
            this.showAdaptationFeedback(isCorrect, bird, questionData.type, points);
        }, 800);
        
        // Update progress
        this.updateProgress();
    }
    
    showAdaptationFeedback(isCorrect, bird, type, points) {
        const modal = document.createElement('div');
        modal.className = 'habitat-feedback-modal';
        modal.innerHTML = `
            <div class="habitat-feedback-content">
                <div class="habitat-feedback-icon">${isCorrect ? '🎯' : '🔍'}</div>
                <h3 class="habitat-feedback-title ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? `Excellent! +${points} points` : 'Keep Learning!'}
                </h3>
                <p class="habitat-feedback-message">
                    ${isCorrect 
                        ? `Perfect! You understand how the ${bird.name} is adapted to its environment.`
                        : `The ${bird.name} has special adaptations for survival.`
                    }
                </p>
                
                <div class="habitat-info-box">
                    <div class="habitat-info-title">🧬 Adaptation Details</div>
                    <p class="habitat-info-text">
                        <strong>Beak:</strong> ${bird.adaptation.beak}<br>
                        <strong>Feet:</strong> ${bird.adaptation.feet}<br>
                        <strong>Behavior:</strong> ${bird.adaptation.behavior}
                    </p>
                </div>
                
                <div style="text-align: center; margin-top: 24px;">
                    <button class="habitat-btn habitat-btn-primary" onclick="this.closest('.habitat-feedback-modal').remove(); window.habitatExplorerV2.nextAdaptationQuestion();">
                        ${this.state.currentQuestion < this.adaptationQuestions.length - 1 ? 'Next Question →' : 'See Results →'}
                    </button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Confetti
        if (isCorrect && window.ConfettiCelebration) {
            new window.ConfettiCelebration().celebrate();
        }
    }
    
    nextAdaptationQuestion() {
        if (this.state.currentQuestion < this.adaptationQuestions.length - 1) {
            this.state.currentQuestion++;
            this.renderAdaptationQuestion();
        } else {
            if (this.state.timerInterval) {
                clearInterval(this.state.timerInterval);
            }
            this.state.currentPhase = 'results';
            this.showResults();
        }
    }
    
    /**
     * PHASE 4: RESULTS
     */
    showResults() {
        const content = document.getElementById('habitatContent');
        
        const accuracy = this.state.totalQuestions > 0 
            ? Math.round((this.state.correctAnswers / this.state.totalQuestions) * 100) 
            : 0;
        
        const level = this.getPerformanceLevel(this.state.score);
        
        content.innerHTML = `
            <div class="habitat-results-container">
                <div class="habitat-results-header">
                    <div class="habitat-results-icon">🌍</div>
                    <h2 class="habitat-results-title">Exploration Complete!</h2>
                    <div class="habitat-results-score">${this.state.score}</div>
                    <div class="habitat-results-level">${level}</div>
                </div>
                
                <div class="habitat-stats-grid">
                    <div class="habitat-stat-card">
                        <div class="habitat-stat-value">${accuracy}%</div>
                        <div class="habitat-stat-label">Accuracy</div>
                    </div>
                    <div class="habitat-stat-card">
                        <div class="habitat-stat-value">${this.state.correctAnswers}/${this.state.totalQuestions}</div>
                        <div class="habitat-stat-label">Correct Answers</div>
                    </div>
                    <div class="habitat-stat-card">
                        <div class="habitat-stat-value">${this.state.score}</div>
                        <div class="habitat-stat-label">Total Points</div>
                    </div>
                </div>
                
                <div style="background: linear-gradient(135deg, #E8F5E9 0%, #F1F8E9 100%); padding: 24px; border-radius: 20px; margin: 24px 0; text-align: center;">
                    <h3 style="font-family: var(--habitat-font-heading); color: var(--habitat-primary); margin: 0 0 16px 0;">
                        🌱 Conservation Message
                    </h3>
                    <p style="margin: 0; line-height: 1.6; font-size: 1rem;">
                        Every species plays a vital role in its ecosystem! By understanding bird adaptations 
                        and food webs, you're learning how to protect biodiversity. Habitat preservation 
                        helps entire ecosystems thrive, not just individual species.
                    </p>
                </div>
                
                <div style="display: flex; justify-content: center; gap: 16px; margin-top: 32px; flex-wrap: wrap;">
                    <button class="habitat-btn habitat-btn-secondary" onclick="window.habitatExplorerV2.closeChallenge()">
                        Exit Challenge
                    </button>
                    <button class="habitat-btn habitat-btn-primary" onclick="window.habitatExplorerV2.downloadEcologyReport()">
                        Download Ecology Report
                    </button>
                    <button class="habitat-btn habitat-btn-primary" onclick="window.habitatExplorerV2.retryChallenge()">
                        Try Again
                    </button>
                </div>
            </div>
        `;
        
        this.updateProgress();
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Clear state
        setTimeout(() => this.clearState(), 100);
    }
    
    getPerformanceLevel(score) {
        if (score >= 801) return '🌟 Master Naturalist';
        if (score >= 651) return '⭐ Conservation Biologist';
        if (score >= 501) return '✨ Ecosystem Scholar';
        if (score >= 301) return '📚 Habitat Student';
        return '🌱 Novice Ecologist';
    }
    
    downloadEcologyReport() {
        const accuracy = this.state.totalQuestions > 0 
            ? Math.round((this.state.correctAnswers / this.state.totalQuestions) * 100) 
            : 0;
        const level = this.getPerformanceLevel(this.state.score);
        const date = new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        const reportHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Habitat Explorer Ecology Report</title>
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
            border-bottom: 2px solid #4CAF50;
            padding-bottom: 8px;
            margin-bottom: 12px;
        }
        .header h1 {
            color: #4CAF50;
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
            border-left: 3px solid #4CAF50;
        }
        .section h2 {
            color: #4CAF50;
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
            background: linear-gradient(135deg, #E8F5E9 0%, #F1F8E9 100%);
            padding: 8px;
            text-align: center;
            border-radius: 6px;
            border: 1px solid #C8E6C9;
        }
        .stat-value {
            font-size: 16px;
            font-weight: bold;
            color: #4CAF50;
            margin-bottom: 2px;
        }
        .stat-label {
            font-size: 9px;
            color: #666;
        }
        .achievement-badge {
            background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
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
    </style>
</head>
<body>
    <div class="header">
        <h1>🌍 Habitat Explorer - Ecology Report</h1>
        <div class="subtitle">Ecosystem Discovery Challenge • ${date}</div>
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
        <p><strong>Total Questions:</strong> ${this.state.totalQuestions}</p>
        <p><strong>Correct Answers:</strong> ${this.state.correctAnswers}</p>
        <p><strong>Food Web Questions:</strong> ${this.foodwebQuestions.length}</p>
        <p><strong>Adaptation Questions:</strong> ${this.adaptationQuestions.length}</p>
        <p><strong>Final Score:</strong> ${this.state.score} points</p>
        <p><strong>Performance Level:</strong> ${level}</p>
    </div>
    
    <div class="section">
        <h2>🌿 Ecosystems Explored</h2>
        <p>✓ Forest Ecosystem - Woodland bird habitat</p>
        <p>✓ Wetland Ecosystem - Aquatic and marsh environment</p>
        <p>✓ Urban Ecosystem - City parks and buildings</p>
        <p>✓ Grassland Ecosystem - Open fields and meadows</p>
    </div>
    
    <div class="section">
        <h2>🎯 Skills Demonstrated</h2>
        <p>✓ Understanding of food web relationships</p>
        <p>✓ Recognition of bird adaptations</p>
        <p>✓ Knowledge of habitat-species connections</p>
        <p>✓ Ecological systems thinking</p>
    </div>
    
    <div class="section">
        <h2>📚 Key Concepts Learned</h2>
        <p><strong>Food Webs:</strong> Energy flows from plants to animals through interconnected food chains</p>
        <p><strong>Adaptations:</strong> Birds have specialized beaks, feet, and behaviors for their environment</p>
        <p><strong>Habitats:</strong> Different ecosystems support different species based on available resources</p>
        <p><strong>Conservation:</strong> Protecting habitats preserves entire ecosystems and biodiversity</p>
    </div>
    
    <div class="footer">
        <strong>RobinSong.io Educational Platform</strong><br>
        Habitat Explorer Challenge • Ecology Report<br>
        This document certifies successful completion of the ecosystem discovery challenge
    </div>
</body>
</html>
        `;
        
        const printWindow = window.open('', '_blank');
        printWindow.document.write(reportHTML);
        printWindow.document.close();
        
        setTimeout(() => {
            printWindow.print();
        }, 250);
    }
    
    retryChallenge() {
        this.initialize();
    }
    
    /**
     * Audio management
     */
    async preloadAudio() {
        console.log('📥 Preloading audio...');
        const promises = this.sessionBirds.map(async (bird) => {
            try {
                const audio = new Audio(`assets/sounds/bird-sounds/${bird.sound}`);
                await audio.load();
                this.audioPlayers.set(bird.key, audio);
            } catch (error) {
                console.error(`Failed to load ${bird.key}:`, error);
            }
        });
        
        await Promise.all(promises);
        console.log('✅ Audio preloaded');
    }
    
    /**
     * Progress tracking
     */
    updateProgress() {
        // Calculate overall progress
        const totalSteps = 1 + 6 + 8 + 1; // discovery + foodweb + adaptation + results
        let completedSteps = 0;
        
        if (this.state.currentPhase === 'discovery') {
            completedSteps = 1;
        } else if (this.state.currentPhase === 'foodweb') {
            completedSteps = 1 + this.state.currentQuestion;
        } else if (this.state.currentPhase === 'adaptation') {
            completedSteps = 7 + this.state.currentQuestion;
        } else if (this.state.currentPhase === 'results') {
            completedSteps = 16;
        }
        
        const progress = Math.round((completedSteps / totalSteps) * 100);
        
        // Update UI
        const progressText = document.getElementById('habitatProgressText');
        const progressFill = document.getElementById('habitatProgressFill');
        const scoreText = document.getElementById('habitatScoreText');
        
        if (progressText) progressText.textContent = `${progress}%`;
        if (progressFill) progressFill.style.width = `${progress}%`;
        if (scoreText) scoreText.textContent = this.state.score;
    }
    
    /**
     * State management
     */
    clearState() {
        localStorage.removeItem('habitatExplorerState');
        
        this.state = {
            currentPhase: 'discovery',
            currentQuestion: 0,
            score: 0,
            correctAnswers: 0,
            totalQuestions: 0,
            exploredHabitats: [],
            foodwebAnswers: [],
            adaptationAnswers: [],
            timeRemaining: 60,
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
window.HabitatExplorerV2 = HabitatExplorerV2;
console.log('✅ Habitat Explorer V2 module loaded');

