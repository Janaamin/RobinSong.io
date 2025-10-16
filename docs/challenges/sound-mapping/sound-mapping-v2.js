/**
 * SOUND MAPPING CHALLENGE V2
 * 
 * Professional, Educational, Interactive Map-Based Learning
 * Teaches bird-habitat relationships through geographic mapping
 * 
 * @author RobinSong.io Team
 * @version 2.0
 */

class SoundMappingV2 {
    constructor(game) {
        this.game = game;
        
        // State management
        this.state = {
            currentPhase: 'habitats',      // habitats | practice | mastery | results
            currentQuestion: 0,
            score: 0,
            correctPlacements: 0,
            totalPlacements: 0,
            phaseStartTime: Date.now(),
            placements: [],
            playsRemaining: 2,
            timeRemaining: 90,
            timerInterval: null
        };
        
        // Habitat definitions with bird associations
        this.habitats = {
            forest: {
                name: 'Forest',
                icon: '🌲',
                color: '#4CAF50',
                description: 'Dense trees provide nesting sites, food, and shelter. Perfect for woodland birds.',
                birds: ['robin', 'cardinal', 'bluejay', 'woodpecker', 'raven'],
                features: ['Trees', 'Canopy', 'Shade', 'Berries', 'Insects']
            },
            wetland: {
                name: 'Wetland',
                icon: '💧',
                color: '#2196F3',
                description: 'Water bodies and marshes offer feeding grounds and nesting areas near water.',
                birds: ['redwinged', 'goose'],
                features: ['Water', 'Reeds', 'Fish', 'Aquatic Plants', 'Marshes']
            },
            urban: {
                name: 'Urban',
                icon: '🏙️',
                color: '#9E9E9E',
                description: 'Cities provide year-round food, water, and shelter in parks and buildings.',
                birds: ['sparrow', 'dove', 'cardinal'],
                features: ['Buildings', 'Parks', 'Bird Feeders', 'Gardens', 'Streets']
            },
            grassland: {
                name: 'Grassland',
                icon: '🌾',
                color: '#FFC107',
                description: 'Open fields ideal for ground-feeding birds and those needing space to forage.',
                birds: ['sparrow', 'goose', 'dove'],
                features: ['Open Space', 'Seeds', 'Low Vegetation', 'Ground Nesting', 'Fields']
            }
        };
        
        // ALL available birds with habitat preferences
        this.allAvailableBirds = [
            { 
                key: 'robin', 
                name: 'American Robin',
                image: 'robin.png',
                sound: 'robin-sound.mp3',
                primaryHabitat: 'forest',
                secondaryHabitat: 'urban',
                description: 'Robins love forests with berry trees but adapt well to urban parks and gardens',
                conservationTip: 'Plant native berry-producing shrubs to attract robins to your yard'
            },
            { 
                key: 'cardinal', 
                name: 'Northern Cardinal',
                image: 'cardinal.png',
                sound: 'cardinal-bird-call.mp3',
                primaryHabitat: 'forest',
                secondaryHabitat: 'urban',
                description: 'Cardinals prefer woodland edges but thrive in suburban areas with trees and shrubs',
                conservationTip: 'Provide sunflower seeds at feeders and dense shrubs for nesting'
            },
            { 
                key: 'dove', 
                name: 'Mourning Dove',
                image: 'dove.png',
                sound: 'dove-bird-call-sound.mp3',
                primaryHabitat: 'urban',
                secondaryHabitat: 'grassland',
                description: 'Doves are commonly found in cities and open areas where they feed on seeds',
                conservationTip: 'Keep cats indoors to protect ground-feeding doves'
            },
            { 
                key: 'sparrow', 
                name: 'House Sparrow',
                image: 'sparrow.png',
                sound: 'sparrow-sound-effect.mp3',
                primaryHabitat: 'urban',
                secondaryHabitat: 'grassland',
                description: 'Sparrows are urban specialists, thriving around human habitation',
                conservationTip: 'Provide nesting boxes and keep native plants for natural food sources'
            },
            { 
                key: 'bluejay', 
                name: 'Blue Jay',
                image: 'bluejay.png',
                sound: 'blue-jay-sounds.mp3',
                primaryHabitat: 'forest',
                secondaryHabitat: null,
                description: 'Blue Jays are forest birds that prefer oak and beech trees',
                conservationTip: 'Protect oak trees which provide acorns, a favorite food'
            },
            { 
                key: 'redwinged', 
                name: 'Red-winged Blackbird',
                image: 'redwinged.png',
                sound: 'red-winged-blackbird-sound.mp3',
                primaryHabitat: 'wetland',
                secondaryHabitat: null,
                description: 'Red-winged Blackbirds are wetland specialists, nesting in cattails and reeds',
                conservationTip: 'Protect wetlands and marshes to preserve their critical habitat'
            },
            { 
                key: 'woodpecker', 
                name: 'Downy Woodpecker',
                image: 'woodpecker.png',
                sound: 'woodpecker-sounds.mp3',
                primaryHabitat: 'forest',
                secondaryHabitat: null,
                description: 'Woodpeckers need mature forests with dead trees for nesting and foraging',
                conservationTip: 'Leave dead trees (snags) standing as they provide essential habitat'
            },
            { 
                key: 'raven', 
                name: 'Common Raven',
                image: 'raven.png',
                sound: 'raven-sounds.mp3',
                primaryHabitat: 'forest',
                secondaryHabitat: 'grassland',
                description: 'Ravens prefer remote forests and open areas away from human disturbance',
                conservationTip: 'Support wilderness preservation to maintain raven populations'
            },
            { 
                key: 'goose', 
                name: 'Canada Goose',
                image: 'goose.png',
                sound: 'goose-sounds.mp3',
                primaryHabitat: 'wetland',
                secondaryHabitat: 'grassland',
                description: 'Geese need water bodies for feeding and open areas for grazing',
                conservationTip: 'Protect lakes and ponds with vegetated shorelines'
            }
        ];
        
        // Randomly select birds for this session
        this.sessionBirds = this.selectSessionBirds();
        console.log('🗺️ Sound Mapping - Selected birds:', this.sessionBirds.map(b => b.name));
        
        // Questions for each phase
        this.practiceQuestions = [];
        this.masteryQuestions = [];
        
        // Audio management
        this.audioPlayers = new Map();
        this.currentAudio = null;
    }
    
    /**
     * Select birds for this session (variety from different habitats)
     */
    selectSessionBirds() {
        // Ensure we have birds from each habitat type
        const forestBirds = this.allAvailableBirds.filter(b => b.primaryHabitat === 'forest');
        const wetlandBirds = this.allAvailableBirds.filter(b => b.primaryHabitat === 'wetland');
        const urbanBirds = this.allAvailableBirds.filter(b => b.primaryHabitat === 'urban');
        const grasslandPrimary = this.allAvailableBirds.filter(b => b.primaryHabitat === 'grassland');
        
        const selected = [];
        
        // Pick 2 forest birds
        selected.push(...this.shuffle(forestBirds).slice(0, 2));
        
        // Pick 1 wetland bird
        selected.push(...this.shuffle(wetlandBirds).slice(0, 1));
        
        // Pick 2 urban/adaptable birds
        selected.push(...this.shuffle(urbanBirds).slice(0, 2));
        
        // Pick 1 more random bird
        const remaining = this.allAvailableBirds.filter(b => !selected.includes(b));
        selected.push(...this.shuffle(remaining).slice(0, 1));
        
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
        console.log('🗺️ Initializing Sound Mapping Challenge...');
        
        // Always start fresh
        this.clearState();
        this.generateQuestions();
        console.log('🔄 Starting fresh challenge (auto-reset)');
        
        // Build UI
        this.buildUI();
        
        // Preload audio
        await this.preloadAudio();
        
        // Start with habitats phase
        this.state.currentPhase = 'habitats';
        this.startCurrentPhase();
        
        console.log('✅ Challenge initialized - Fresh start');
    }
    
    /**
     * Generate questions for practice and mastery phases
     */
    generateQuestions() {
        const sessionBirdKeys = this.sessionBirds.map(b => b.key);
        
        // Practice: 6 questions with clear habitat associations
        this.practiceQuestions = sessionBirdKeys.slice(0, 6).map((bird, index) => ({
            bird,
            difficulty: index < 2 ? 'easy' : index < 4 ? 'medium' : 'hard'
        }));
        this.practiceQuestions = this.shuffle(this.practiceQuestions);
        
        // Mastery: 8 questions with all session birds + some repeats
        this.masteryQuestions = [
            ...sessionBirdKeys.map(bird => ({ bird, difficulty: 'hard' })),
            ...sessionBirdKeys.slice(0, 2).map(bird => ({ bird, difficulty: 'hard' }))
        ];
        this.masteryQuestions = this.shuffle(this.masteryQuestions);
        
        console.log('📝 Mapping questions generated');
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
                <div class="sound-mapping-challenge">
                    <!-- Top Navigation Bar -->
                    <div class="detective-modal-nav">
                        <div class="detective-modal-brand">
                            <div class="detective-modal-brand-icon">
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor" style="color: #4CAF50;">
                                    <path d="M20.5 3l-.16.03L15 5.1 9 3 3.36 4.9c-.21.07-.36.25-.36.48V20.5c0 .28.22.5.5.5l.16-.03L9 18.9l6 2.1 5.64-1.9c.21-.07.36-.25.36-.48V3.5c0-.28-.22-.5-.5-.5zM15 19l-6-2.11V5l6 2.11V19z"/>
                                </svg>
                            </div>
                            <div class="detective-modal-brand-text">
                                <div class="detective-modal-brand-title">Sound Mapping</div>
                                <div class="detective-modal-brand-subtitle">Habitat Explorer</div>
                            </div>
                        </div>
                        
                        <div class="detective-modal-stats">
                            <div class="detective-stat-item">
                                <div class="detective-stat-label">Progress</div>
                                <div class="detective-stat-value" id="mapProgressText">0%</div>
                            </div>
                            <div class="detective-stat-item">
                                <div class="detective-stat-label">Score</div>
                                <div class="detective-stat-value" id="mapScoreText">0</div>
                            </div>
                        </div>
                        
                        <div class="detective-modal-actions">
                            <button class="detective-close-btn" onclick="window.soundMappingV2.closeChallenge()" title="Exit Challenge">
                                ×
                            </button>
                        </div>
                        
                        <!-- Mini Progress Bar -->
                        <div class="detective-mini-progress">
                            <div class="detective-mini-progress-fill" id="mapProgressFill" style="width: 0%;"></div>
                        </div>
                    </div>
                    
                    <!-- Scrollable Content Area -->
                    <div class="detective-modal-content">
                        <div class="detective-content-wrapper" id="mapContent">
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
            case 'habitats':
                this.showHabitatsIntro();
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
     * PHASE 1: HABITAT INTRODUCTION
     */
    showHabitatsIntro() {
        const content = document.getElementById('mapContent');
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="map-phase-indicator">
                <div class="map-phase-badge">Phase 1 of 4 - Habitat Introduction</div>
                <h3 class="map-phase-title">Explore Bird Habitats</h3>
                <p class="map-phase-description">
                    Learn about different environments where birds live and thrive!
                </p>
            </div>
            
            <!-- Habitat Cards Grid -->
            <div class="habitat-cards-grid">
                ${Object.keys(this.habitats).map(habitatKey => this.renderHabitatCard(habitatKey)).join('')}
            </div>
            
            <!-- Continue Button -->
            <div style="text-align: center; margin-top: var(--map-space-xl);">
                <button class="map-btn map-btn-primary" onclick="window.soundMappingV2.startPracticePhase()">
                    Start Practice Mapping →
                </button>
            </div>
        `;
        
        this.updateProgress();
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
    }
    
    renderHabitatCard(habitatKey) {
        const habitat = this.habitats[habitatKey];
        const birdsInHabitat = this.sessionBirds.filter(b => 
            b.primaryHabitat === habitatKey || b.secondaryHabitat === habitatKey
        );
        
        return `
            <div class="habitat-card ${habitatKey}">
                <div class="habitat-icon">${habitat.icon}</div>
                <div class="habitat-name">${habitat.name}</div>
                <div class="habitat-description">${habitat.description}</div>
                
                ${birdsInHabitat.length > 0 ? `
                    <div class="habitat-birds-list">
                        <div style="font-weight: 700; font-size: 0.85rem; margin-bottom: 8px; color: var(--habitat-color);">
                            Birds You Might Find:
                        </div>
                        ${birdsInHabitat.map(bird => `
                            <div class="habitat-bird-item">
                                🐦 ${bird.name}
                            </div>
                        `).join('')}
                    </div>
                ` : ''}
            </div>
        `;
    }
    
    /**
     * PHASE 2: PRACTICE MAPPING
     */
    startPracticePhase() {
        this.state.currentPhase = 'practice';
        this.state.currentQuestion = 0;
        this.renderPracticeQuestion();
        this.updateProgress();
    }
    
    renderPracticeQuestion() {
        const content = document.getElementById('mapContent');
        const questionData = this.practiceQuestions[this.state.currentQuestion];
        const bird = this.getBirdData(questionData.bird);
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.practiceQuestions.length;
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="map-phase-indicator">
                <div class="map-phase-badge">Phase 2 of 4 - Practice (${questionNum}/${totalQuestions})</div>
                <h3 class="map-phase-title">Place the Bird on the Map</h3>
                <p class="map-phase-description">
                    Listen to the bird sound and click on its primary habitat!
                </p>
            </div>
            
            <!-- Question Card -->
            <div class="map-question-card">
                <div class="map-question-header">
                    <div class="map-question-number">Question ${questionNum} of ${totalQuestions}</div>
                </div>
                
                <!-- Instruction Box -->
                <div class="map-instruction-box">
                    <div class="map-instruction-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
                        </svg>
                        Instructions
                    </div>
                    <p class="map-instruction-text">
                        1. Listen to the bird sound<br>
                        2. Think about which habitat this bird lives in<br>
                        3. Click on the habitat zone on the map below
                    </p>
                </div>
                
                <!-- Audio Player -->
                <div class="map-audio-player">
                    <button class="map-play-btn" id="playPracticeSound">
                        ▶
                    </button>
                    <div class="map-audio-info">
                        <div class="map-audio-label">Listen to Bird Call</div>
                        <div class="map-audio-title">Mystery Bird #${questionNum}</div>
                    </div>
                    <div class="map-play-count">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                        Unlimited Plays
                    </div>
                </div>
                
                <!-- Interactive Map -->
                <div class="map-container">
                    <div class="map-legend">
                        <div class="legend-item">
                            <div class="legend-color forest"></div>
                            <span>Forest</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color wetland"></div>
                            <span>Wetland</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color urban"></div>
                            <span>Urban</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color grassland"></div>
                            <span>Grassland</span>
                        </div>
                    </div>
                    
                    <div class="interactive-map" id="practiceMap">
                        <div class="map-zone zone-forest" data-habitat="forest">
                            <div class="zone-label">🌲<br>Forest</div>
                        </div>
                        <div class="map-zone zone-wetland" data-habitat="wetland">
                            <div class="zone-label">💧<br>Wetland</div>
                        </div>
                        <div class="map-zone zone-urban" data-habitat="urban">
                            <div class="zone-label">🏙️<br>Urban</div>
                        </div>
                        <div class="map-zone zone-grassland" data-habitat="grassland">
                            <div class="zone-label">🌾<br>Grassland</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Attach event listeners
        setTimeout(() => {
            this.attachPracticeAudio(questionData.bird);
            this.attachMapClickHandlers(questionData.bird, 'practice');
        }, 100);
        
        // Scroll to top
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) modalContent.scrollTo({ top: 0, behavior: 'smooth' });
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
    
    attachMapClickHandlers(correctBirdKey, phase) {
        const zones = document.querySelectorAll('.map-zone');
        
        zones.forEach(zone => {
            zone.addEventListener('click', (e) => {
                const selectedHabitat = zone.dataset.habitat;
                const bird = this.getBirdData(correctBirdKey);
                
                // Visual feedback
                zones.forEach(z => z.classList.remove('selected'));
                zone.classList.add('selected');
                
                // Check answer after brief delay
                setTimeout(() => {
                    if (phase === 'practice') {
                        this.checkPracticePlacement(bird, selectedHabitat);
                    } else {
                        this.checkMasteryPlacement(bird, selectedHabitat);
                    }
                }, 500);
            });
        });
    }
    
    checkPracticePlacement(bird, selectedHabitat) {
        const isCorrect = bird.primaryHabitat === selectedHabitat || 
                         bird.secondaryHabitat === selectedHabitat;
        const isPrimary = bird.primaryHabitat === selectedHabitat;
        
        // Update stats
        this.state.totalPlacements++;
        if (isCorrect) {
            this.state.correctPlacements++;
            this.state.score += isPrimary ? 50 : 25; // Bonus for primary habitat
        }
        
        this.state.placements.push({
            phase: 'practice',
            bird: bird.key,
            selected: selectedHabitat,
            correct: bird.primaryHabitat,
            isCorrect,
            isPrimary,
            points: isCorrect ? (isPrimary ? 50 : 25) : 0
        });
        
        // Show feedback
        this.showPlacementFeedback(isCorrect, bird, selectedHabitat, isPrimary);
        
        // Update score
        this.updateProgress();
    }
    
    showPlacementFeedback(isCorrect, bird, selectedHabitat, isPrimary) {
        const habitat = this.habitats[selectedHabitat];
        const correctHabitat = this.habitats[bird.primaryHabitat];
        
        const modal = document.createElement('div');
        modal.className = 'map-feedback-modal';
        modal.innerHTML = `
            <div class="map-feedback-content">
                <div class="map-feedback-icon">${isCorrect ? '🎯' : '📍'}</div>
                <h3 class="map-feedback-title ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? (isPrimary ? 'Perfect Placement!' : 'Good Placement!') : 'Not Quite Right'}
                </h3>
                <p class="map-feedback-message">
                    ${isCorrect 
                        ? isPrimary
                            ? `Excellent! The ${bird.name} primarily lives in ${correctHabitat.name.toLowerCase()} habitats.`
                            : `Good! The ${bird.name} can be found in ${habitat.name.toLowerCase()}, though ${correctHabitat.name.toLowerCase()} is their primary habitat.`
                        : `The ${bird.name} was placed in ${habitat.name.toLowerCase()}, but their primary habitat is ${correctHabitat.name.toLowerCase()}.`
                    }
                </p>
                
                <div style="background: #F5F5F5; padding: 16px; border-radius: 12px; margin: 16px 0;">
                    <p style="margin: 0; font-size: 0.9rem; line-height: 1.6;">
                        <strong>💡 Did you know?</strong> ${bird.description}
                    </p>
                </div>
                
                <div style="background: linear-gradient(135deg, #E8F5E9 0%, #E1F5FE 100%); padding: 16px; border-radius: 12px; margin: 16px 0;">
                    <p style="margin: 0; font-size: 0.85rem; line-height: 1.6; color: #2C5530;">
                        <strong>🌱 Conservation Tip:</strong> ${bird.conservationTip}
                    </p>
                </div>
                
                <div style="text-align: center; margin-top: 24px;">
                    <button class="map-btn map-btn-primary" onclick="this.closest('.map-feedback-modal').remove(); window.soundMappingV2.nextPracticeQuestion();">
                        ${this.state.currentQuestion < this.practiceQuestions.length - 1 ? 'Next Bird →' : 'Continue to Mastery →'}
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
     * PHASE 3: MASTERY (Citizen Scientist)
     */
    startMasteryPhase() {
        this.state.currentQuestion = 0;
        this.state.playsRemaining = 2;
        this.state.timeRemaining = 90;
        this.renderMasteryQuestion();
        this.startMasteryTimer();
        this.updateProgress();
    }
    
    renderMasteryQuestion() {
        const content = document.getElementById('mapContent');
        const questionData = this.masteryQuestions[this.state.currentQuestion];
        const bird = this.getBirdData(questionData.bird);
        const questionNum = this.state.currentQuestion + 1;
        const totalQuestions = this.masteryQuestions.length;
        
        // Reset for new question
        this.state.playsRemaining = 2;
        
        content.innerHTML = `
            <!-- Phase Indicator -->
            <div class="map-phase-indicator" style="background: linear-gradient(135deg, #00BCD4 0%, #4CAF50 100%);">
                <div class="map-phase-badge">Phase 3 of 4 - Citizen Scientist (${questionNum}/${totalQuestions})</div>
                <h3 class="map-phase-title">Advanced Field Mapping</h3>
                <p class="map-phase-description">
                    Time-limited mapping with professional accuracy!
                </p>
            </div>
            
            <!-- Question Card -->
            <div class="map-question-card">
                <div class="map-question-header">
                    <div class="map-question-number">Observation ${questionNum} of ${totalQuestions}</div>
                    <div class="map-timer" id="masteryTimer">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M15 1H9v2h6V1zm-4 13h2V8h-2v6zm8.03-6.61l1.42-1.42c-.43-.51-.9-.99-1.41-1.41l-1.42 1.42C16.07 4.74 14.12 4 12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9 9-4.03 9-9c0-2.12-.74-4.07-1.97-5.61zM12 20c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7z"/>
                        </svg>
                        <span id="timerDisplay">1:30</span>
                    </div>
                </div>
                
                <!-- Audio Player -->
                <div class="map-audio-player">
                    <button class="map-play-btn" id="playMasterySound">
                        ▶
                    </button>
                    <div class="map-audio-info">
                        <div class="map-audio-label">Field Recording</div>
                        <div class="map-audio-title">Bird Observation #${questionNum}</div>
                    </div>
                    <div class="map-play-count" id="masteryPlaysCounter">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                        </svg>
                        <span id="masteryPlaysText">2 plays left</span>
                    </div>
                </div>
                
                <!-- Interactive Map -->
                <div class="map-container">
                    <div class="map-legend">
                        <div class="legend-item">
                            <div class="legend-color forest"></div>
                            <span>Forest</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color wetland"></div>
                            <span>Wetland</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color urban"></div>
                            <span>Urban</span>
                        </div>
                        <div class="legend-item">
                            <div class="legend-color grassland"></div>
                            <span>Grassland</span>
                        </div>
                    </div>
                    
                    <div class="interactive-map" id="masteryMap">
                        <div class="map-zone zone-forest" data-habitat="forest">
                            <div class="zone-label">🌲<br>Forest</div>
                        </div>
                        <div class="map-zone zone-wetland" data-habitat="wetland">
                            <div class="zone-label">💧<br>Wetland</div>
                        </div>
                        <div class="map-zone zone-urban" data-habitat="urban">
                            <div class="zone-label">🏙️<br>Urban</div>
                        </div>
                        <div class="map-zone zone-grassland" data-habitat="grassland">
                            <div class="zone-label">🌾<br>Grassland</div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Attach event listeners
        setTimeout(() => {
            this.attachMasteryAudio(questionData.bird);
            this.attachMapClickHandlers(questionData.bird, 'mastery');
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
            
            if (this.state.timeRemaining <= 20 && timerEl) {
                timerEl.classList.add('warning');
            }
            
            if (this.state.timeRemaining <= 0) {
                clearInterval(this.state.timerInterval);
                // Time's up - show results
                this.state.currentPhase = 'results';
                this.showResults();
            }
        }, 1000);
    }
    
    attachMasteryAudio(birdKey) {
        const btn = document.getElementById('playMasterySound');
        const playsText = document.getElementById('masteryPlaysText');
        
        if (!btn) return;
        
        btn.addEventListener('click', async () => {
            if (this.state.playsRemaining <= 0) {
                alert('No plays remaining! Make your best guess.');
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
    
    checkMasteryPlacement(bird, selectedHabitat) {
        const isCorrect = bird.primaryHabitat === selectedHabitat || 
                         bird.secondaryHabitat === selectedHabitat;
        const isPrimary = bird.primaryHabitat === selectedHabitat;
        
        // Calculate points with bonuses
        let points = 0;
        if (isCorrect) {
            points = 50; // Base points
            if (isPrimary) points += 25; // Primary habitat bonus
            if (this.state.playsRemaining >= 1) points += 15; // Efficiency bonus
        }
        
        // Update stats
        this.state.totalPlacements++;
        if (isCorrect) {
            this.state.correctPlacements++;
            this.state.score += points;
        }
        
        this.state.placements.push({
            phase: 'mastery',
            bird: bird.key,
            selected: selectedHabitat,
            correct: bird.primaryHabitat,
            isCorrect,
            isPrimary,
            points
        });
        
        // Show quick feedback and move to next
        this.showMasteryFeedback(isCorrect, bird, points);
        
        // Update score
        this.updateProgress();
    }
    
    showMasteryFeedback(isCorrect, bird, points) {
        const modal = document.createElement('div');
        modal.className = 'map-feedback-modal';
        modal.innerHTML = `
            <div class="map-feedback-content">
                <div class="map-feedback-icon">${isCorrect ? '🎯' : '📍'}</div>
                <h3 class="map-feedback-title ${isCorrect ? 'correct' : 'incorrect'}">
                    ${isCorrect ? `Excellent! +${points} points` : 'Keep Mapping'}
                </h3>
                <p class="map-feedback-message">
                    ${isCorrect 
                        ? `Perfect placement! The ${bird.name} was correctly mapped.`
                        : `The ${bird.name} was not in the correct primary habitat, but keep going!`
                    }
                </p>
                
                <div style="text-align: center; margin-top: 24px;">
                    <button class="map-btn map-btn-primary" onclick="this.closest('.map-feedback-modal').remove(); window.soundMappingV2.nextMasteryQuestion();">
                        ${this.state.currentQuestion < this.masteryQuestions.length - 1 ? 'Next Observation →' : 'See Results →'}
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
            // Stop timer and show results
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
        const content = document.getElementById('mapContent');
        
        const accuracy = this.state.totalPlacements > 0 
            ? Math.round((this.state.correctPlacements / this.state.totalPlacements) * 100) 
            : 0;
        
        const level = this.getPerformanceLevel(this.state.score);
        
        content.innerHTML = `
            <div class="map-results-container">
                <div class="map-results-header">
                    <div class="map-results-icon">🗺️</div>
                    <h2 class="map-results-title">Mapping Complete!</h2>
                    <div class="map-results-score">${this.state.score}</div>
                    <div class="map-results-level">${level}</div>
                </div>
                
                <div class="map-stats-grid">
                    <div class="map-stat-card">
                        <div class="map-stat-value">${accuracy}%</div>
                        <div class="map-stat-label">Accuracy</div>
                    </div>
                    <div class="map-stat-card">
                        <div class="map-stat-value">${this.state.correctPlacements}/${this.state.totalPlacements}</div>
                        <div class="map-stat-label">Correct Placements</div>
                    </div>
                    <div class="map-stat-card">
                        <div class="map-stat-value">${this.state.score}</div>
                        <div class="map-stat-label">Total Points</div>
                    </div>
                </div>
                
                <div style="background: linear-gradient(135deg, #E8F5E9 0%, #E1F5FE 100%); padding: 24px; border-radius: 20px; margin: 24px 0; text-align: center;">
                    <h3 style="font-family: var(--map-font-heading); color: var(--map-primary); margin: 0 0 16px 0;">
                        🌍 Conservation Impact
                    </h3>
                    <p style="margin: 0; line-height: 1.6; font-size: 1rem;">
                        Your observation skills help scientists understand bird populations! 
                        Citizen scientists like you contribute to real conservation efforts by 
                        mapping bird habitats and tracking species distribution.
                    </p>
                </div>
                
                <div style="display: flex; justify-content: center; gap: 16px; margin-top: 32px; flex-wrap: wrap;">
                    <button class="map-btn map-btn-secondary" onclick="window.soundMappingV2.closeChallenge()">
                        Exit Challenge
                    </button>
                    <button class="map-btn map-btn-primary" onclick="window.soundMappingV2.downloadFieldReport()">
                        Download Field Report
                    </button>
                    <button class="map-btn map-btn-primary" onclick="window.soundMappingV2.retryChallenge()">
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
        if (score >= 801) return '🌟 Master Ecologist';
        if (score >= 651) return '⭐ Conservation Expert';
        if (score >= 501) return '✨ Habitat Specialist';
        if (score >= 301) return '📚 Field Researcher';
        return '🔍 Observer';
    }
    
    downloadFieldReport() {
        const accuracy = this.state.totalPlacements > 0 
            ? Math.round((this.state.correctPlacements / this.state.totalPlacements) * 100) 
            : 0;
        const level = this.getPerformanceLevel(this.state.score);
        const date = new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        // Generate professional field report HTML
        const reportHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Sound Mapping Field Report</title>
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
            background: linear-gradient(135deg, #E8F5E9 0%, #E1F5FE 100%);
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
        <h1>🗺️ Sound Mapping Field Report</h1>
        <div class="subtitle">Bird Habitat Observation Challenge • ${date}</div>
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
            <div class="stat-label">Mapping Accuracy</div>
        </div>
        <div class="stat-box">
            <div class="stat-value">${this.state.correctPlacements}/${this.state.totalPlacements}</div>
            <div class="stat-label">Correct Placements</div>
        </div>
    </div>
    
    <div class="section">
        <h2>📊 Field Work Summary</h2>
        <p><strong>Total Observations:</strong> ${this.state.totalPlacements} bird sightings</p>
        <p><strong>Correct Habitat Identification:</strong> ${this.state.correctPlacements}</p>
        <p><strong>Mapping Accuracy:</strong> ${accuracy}%</p>
        <p><strong>Performance Level:</strong> ${level}</p>
    </div>
    
    <div class="section">
        <h2>🌍 Conservation Impact</h2>
        <p>✓ Demonstrated understanding of bird-habitat relationships</p>
        <p>✓ Applied citizen science observation skills</p>
        <p>✓ Contributed to knowledge of species distribution</p>
        <p>✓ Learned about habitat conservation importance</p>
    </div>
    
    <div class="section">
        <h2>🎯 Skills Demonstrated</h2>
        <p>✓ Geographic spatial reasoning</p>
        <p>✓ Ecological habitat recognition</p>
        <p>✓ Species-environment correlation</p>
        <p>✓ Scientific observation and mapping</p>
    </div>
    
    <div class="section">
        <h2>🌱 What You Learned</h2>
        <p><strong>Forest Habitats:</strong> Dense trees provide nesting sites and food for woodland birds</p>
        <p><strong>Wetland Habitats:</strong> Water bodies support aquatic-dependent species</p>
        <p><strong>Urban Habitats:</strong> Cities offer year-round resources for adaptable birds</p>
        <p><strong>Grassland Habitats:</strong> Open areas support ground-feeding species</p>
    </div>
    
    <div class="footer">
        <strong>RobinSong.io Educational Platform</strong><br>
        Sound Mapping Challenge • Citizen Science Field Report<br>
        This document certifies successful completion of the bird habitat mapping challenge
    </div>
</body>
</html>
        `;
        
        // Open in new window for printing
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
        const allUsedBirds = new Set([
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
        // Calculate overall progress
        const totalSteps = 1 + 6 + 8 + 1; // intro + practice + mastery + results
        let completedSteps = 0;
        
        if (this.state.currentPhase === 'habitats') {
            completedSteps = 1;
        } else if (this.state.currentPhase === 'practice') {
            completedSteps = 1 + this.state.currentQuestion;
        } else if (this.state.currentPhase === 'mastery') {
            completedSteps = 7 + this.state.currentQuestion;
        } else if (this.state.currentPhase === 'results') {
            completedSteps = 16;
        }
        
        const progress = Math.round((completedSteps / totalSteps) * 100);
        
        // Update UI
        const progressText = document.getElementById('mapProgressText');
        const progressFill = document.getElementById('mapProgressFill');
        const scoreText = document.getElementById('mapScoreText');
        
        if (progressText) progressText.textContent = `${progress}%`;
        if (progressFill) progressFill.style.width = `${progress}%`;
        if (scoreText) scoreText.textContent = this.state.score;
    }
    
    /**
     * State management
     */
    clearState() {
        localStorage.removeItem('soundMappingState');
        
        this.state = {
            currentPhase: 'habitats',
            currentQuestion: 0,
            score: 0,
            correctPlacements: 0,
            totalPlacements: 0,
            phaseStartTime: Date.now(),
            placements: [],
            playsRemaining: 2,
            timeRemaining: 90,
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
window.SoundMappingV2 = SoundMappingV2;
console.log('✅ Sound Mapping V2 module loaded');

