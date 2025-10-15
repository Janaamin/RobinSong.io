/*
 * =====================================================
 * BIRDSONG DETECTIVE CHALLENGE V2.0 - JavaScript Engine
 * Professional Educational Experience
 * =====================================================
 * 
 * Architecture: Modular, State-driven, Pedagogically sound
 * Features: Gamification, Progress tracking, Real-time feedback
 * Framework: Scientific Method (5E Model + Bloom's Taxonomy)
 */

class BirdsongDetectiveV2 {
    constructor(birdLearningGame) {
        // Reference to parent game instance
        this.game = birdLearningGame;
        
        // Challenge state
        this.state = {
            currentStep: 0,
            maxSteps: 5,
            mysteryBird: null,
            comparisonBirds: [],
            selectedBird: null,
            confidence: 50,
            observations: {
                initial: '',
                detailed: '',
                patterns: [],
                comparisons: {}
            },
            hypothesis: {
                prediction: '',
                reasoning: '',
                confidence: 50
            },
            analysis: {
                findings: '',
                evidence: [],
                conclusion: ''
            },
            timeTracking: {
                startTime: null,
                stepTimes: [],
                totalTime: 0
            },
            audioPlayed: {
                mystery: 0,
                comparisons: {}
            }
        };
        
        // Scientific method steps with professional SVG icons
        this.steps = [
            { 
                id: 1, 
                name: 'Observe', 
                icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>', 
                description: 'Listen and record observations' 
            },
            { 
                id: 2, 
                name: 'Question', 
                icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>', 
                description: 'Form your hypothesis' 
            },
            { 
                id: 3, 
                name: 'Investigate', 
                icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>', 
                description: 'Compare and analyze' 
            },
            { 
                id: 4, 
                name: 'Analyze', 
                icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>', 
                description: 'Draw conclusions' 
            },
            { 
                id: 5, 
                name: 'Report', 
                icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>', 
                description: 'Share your findings' 
            }
        ];
        
        // Audio instances
        this.mysteryAudio = null;
        this.comparisonAudios = new Map();
        this.currentPlayingAudio = null;
        
        // DOM references (will be set when modal opens)
        this.modalContent = null;
        
        console.log('✅ BirdsongDetectiveV2 initialized');
    }
    
    // =====================================================
    // INITIALIZATION & SETUP
    // =====================================================
    
    /**
     * Initialize the challenge - called when user clicks the activity
     */
    async initialize() {
        console.log('🚀 Initializing Birdsong Detective V2...');
        
        // Try to load saved state
        const savedState = this.loadState();
        
        if (savedState) {
            // Resume from saved state
            this.state = { ...this.state, ...savedState };
            console.log('📂 Resuming from saved state');
        } else {
            // Fresh start
            // Record start time
            this.state.timeTracking.startTime = Date.now();
            
            // Select mystery bird and comparison set
            this.selectMysteryBird();
            this.selectComparisonBirds();
            
            // Reset state
            this.state.currentStep = 0;
            this.state.selectedBird = null;
        }
        
        // Build and display UI
        this.buildUI();
        
        console.log('✅ Challenge initialized:', {
            mystery: this.state.mysteryBird,
            comparisons: this.state.comparisonBirds.map(b => b.name)
        });
    }
    
    /**
     * Select a random mystery bird
     */
    selectMysteryBird() {
        const availableBirds = Object.keys(this.game.birdData);
        const randomIndex = Math.floor(Math.random() * availableBirds.length);
        const birdKey = availableBirds[randomIndex];
        
        this.state.mysteryBird = {
            key: birdKey,
            ...this.game.birdData[birdKey]
        };
        
        console.log('🎯 Mystery bird selected:', this.state.mysteryBird.name);
    }
    
    /**
     * Select 3-4 random birds for comparison (including the mystery bird)
     */
    selectComparisonBirds() {
        const allBirds = Object.keys(this.game.birdData);
        const comparisonCount = 4; // Total birds to show
        
        // Always include the mystery bird
        const selectedKeys = [this.state.mysteryBird.key];
        
        // Add random other birds
        while (selectedKeys.length < comparisonCount) {
            const randomKey = allBirds[Math.floor(Math.random() * allBirds.length)];
            if (!selectedKeys.includes(randomKey)) {
                selectedKeys.push(randomKey);
            }
        }
        
        // Shuffle the array so mystery bird isn't always first
        selectedKeys.sort(() => Math.random() - 0.5);
        
        // Build comparison bird objects
        this.state.comparisonBirds = selectedKeys.map(key => ({
            key: key,
            ...this.game.birdData[key]
        }));
        
        console.log('🔄 Comparison birds:', this.state.comparisonBirds.map(b => b.name));
    }
    
    // =====================================================
    // UI BUILDING & RENDERING
    // =====================================================
    
    /**
     * Build the complete UI structure with immersive modal
     */
    buildUI() {
        const modal = document.getElementById('activityModal');
        const container = document.getElementById('activityModalContent');
        
        if (!container || !modal) {
            console.error('❌ Modal content container not found');
            return;
        }
        
        // Add immersive class to modal
        modal.classList.add('detective-immersive');
        
        this.modalContent = container;
        
        // Build HTML structure with immersive design
        container.innerHTML = `
            <!-- Top Navigation Bar -->
            <div class="detective-modal-nav">
                <div class="detective-modal-brand">
                    <div class="detective-modal-brand-icon">
                        🦜
                    </div>
                    <div class="detective-modal-brand-text">
                        <h2>Birdsong Detective Challenge</h2>
                        <p>Scientific Investigation Activity</p>
                    </div>
                </div>
                
                <div class="detective-modal-actions">
                    <div class="challenge-stats" style="display: flex; gap: 16px; margin-right: 16px;">
                        <div class="stat-item" style="min-width: 60px;">
                            <span class="stat-label">XP</span>
                            <span class="stat-value">${this.game.xp}</span>
                        </div>
                        <div class="stat-item" style="min-width: 60px;">
                            <span class="stat-label">Streak</span>
                            <span class="stat-value">${this.game.streak}🔥</span>
                        </div>
                    </div>
                    <button class="detective-close-btn" onclick="window.birdsongV2.closeChallenge()" title="Exit Challenge">
                        ×
                    </button>
                </div>
                
                <!-- Mini Progress Bar -->
                <div class="detective-mini-progress">
                    <div class="detective-mini-progress-fill" id="miniProgressBar" style="width: 0%;"></div>
                </div>
            </div>
            
            <!-- Scrollable Content Area -->
            <div class="detective-modal-content">
                <div class="detective-content-wrapper">
                    <div class="birdsong-detective-v2">
                        <!-- Step Indicator -->
                        <div class="detective-step-indicator detective-mb-4" id="stepIndicator">
                            ${this.buildStepIndicator()}
                        </div>
                        
                        <!-- Main Content Area -->
                        <div class="detective-content-area" id="stepContent">
                            ${this.renderStep(0)}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Attach event listeners
        this.attachEventListeners();
        
        // Update progress
        this.updateProgress();
    }
    
    /**
     * Build step indicator HTML
     */
    buildStepIndicator() {
        return this.steps.map((step, index) => `
            <div class="detective-step ${index === this.state.currentStep ? 'active' : ''} ${index < this.state.currentStep ? 'completed' : ''}" data-step="${index}">
                <div class="detective-step-circle">
                    ${index < this.state.currentStep ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>' : step.icon}
                </div>
                <span class="detective-step-label">${step.name}</span>
            </div>
        `).join('');
    }
    
    /**
     * Render content for a specific step
     */
    renderStep(stepIndex) {
        switch(stepIndex) {
            case 0: return this.renderObserveStep();
            case 1: return this.renderQuestionStep();
            case 2: return this.renderInvestigateStep();
            case 3: return this.renderAnalyzeStep();
            case 4: return this.renderReportStep();
            default: return '<p>Invalid step</p>';
        }
    }
    
    // =====================================================
    // STEP 1: OBSERVE
    // =====================================================
    
    renderObserveStep() {
        return `
            <div class="detective-step-content detective-animate-in">
                <!-- Welcome Introduction (shown only on first step) -->
                <div class="detective-welcome-hero">
                    <div style="margin-bottom: var(--space-3);">
                        <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.5" style="filter: drop-shadow(0 2px 4px rgba(0,0,0,0.2));">
                            <circle cx="11" cy="11" r="8"/>
                            <path d="m21 21-4.35-4.35"/>
                            <path d="M8 11h.01M16 11h.01" stroke-width="2"/>
                        </svg>
                    </div>
                    <h2>Welcome, Detective!</h2>
                    <p>
                        You're about to become a <strong>Birdsong Detective</strong>! Your mission is to identify a mystery bird 
                        using the same scientific method that real ornithologists use. Follow the 5 steps carefully, 
                        observe, think critically, and discover which bird is making the mystery sound. Good luck!
                    </p>
                </div>
                
                <div class="detective-card detective-card-elevated">
                    <div class="detective-card-header">
                        <h3 class="detective-card-title">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 8px;">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                <circle cx="12" cy="12" r="3"/>
                            </svg>
                            Step 1: Observation
                        </h3>
                        <p class="detective-card-subtitle">Listen carefully to the mystery bird call and record your observations</p>
                    </div>
                    
                    <!-- Mystery Bird Audio Player -->
                    <div class="detective-audio-player detective-mb-4">
                        <div class="detective-audio-header">
                            <h4 class="detective-audio-title">🎵 Mystery Bird Call</h4>
                            <span class="detective-badge detective-badge-info" id="audioPlayCount">Not played yet</span>
                        </div>
                        
                        <div class="detective-audio-waveform" id="mysteryWaveform">
                            ${this.buildWaveform()}
                        </div>
                        
                        <div class="detective-audio-controls">
                            <button class="detective-audio-btn" id="playMysteryBtn" title="Play Mystery Sound">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M8 5v14l11-7z"/>
                                </svg>
                            </button>
                            
                            <div class="detective-audio-timeline">
                                <span class="detective-audio-time" id="currentTime">0:00</span>
                                <div class="detective-audio-progress" id="audioProgressBar">
                                    <div class="detective-audio-progress-fill" id="audioProgressFill" style="width: 0%;"></div>
                                </div>
                                <span class="detective-audio-time" id="totalTime">0:00</span>
                            </div>
                            
                            <button class="detective-audio-btn" id="volumeBtn" title="Volume">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                                    <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z"/>
                                </svg>
                            </button>
                        </div>
                    </div>
                    
                    <!-- Observation Tips -->
                    <div class="detective-alert detective-alert-info detective-mb-4">
                        <strong>💡 Listening Tips:</strong>
                        <ul style="margin: 8px 0 0 20px; line-height: 1.8;">
                            <li>Listen to the sound at least 2-3 times</li>
                            <li>Pay attention to pitch (high or low)</li>
                            <li>Notice the rhythm and pattern</li>
                            <li>Consider the speed and repetition</li>
                        </ul>
                    </div>
                    
                    <!-- Observation Form -->
                    <div class="detective-form-group">
                        <label class="detective-label detective-label-required">Record Your Observations</label>
                        <textarea 
                            class="detective-textarea" 
                            id="initialObservations"
                            placeholder="Describe what you hear... For example: 'The call sounds high-pitched with a repeating pattern. It seems cheerful and melodic...'"
                            rows="5"
                         >${this.state.observations.initial || ''}</textarea>
                         <span class="detective-input-hint" id="observationCharCount">${(this.state.observations.initial || '').length} / 50 characters (minimum)</span>
                    </div>
                    
                    <!-- Guided Observation Checklist -->
                    <div class="observation-checklist detective-mb-4">
                        <h5 class="detective-mb-2">Observation Checklist (Optional):</h5>
                        <div class="checklist-grid">
                            <label class="checklist-item">
                                <input type="checkbox" value="high-pitched"> High-pitched
                            </label>
                            <label class="checklist-item">
                                <input type="checkbox" value="low-pitched"> Low-pitched
                            </label>
                            <label class="checklist-item">
                                <input type="checkbox" value="repetitive"> Repetitive pattern
                            </label>
                            <label class="checklist-item">
                                <input type="checkbox" value="melodic"> Melodic/musical
                            </label>
                            <label class="checklist-item">
                                <input type="checkbox" value="harsh"> Harsh/rough
                            </label>
                            <label class="checklist-item">
                                <input type="checkbox" value="fast"> Fast tempo
                            </label>
                            <label class="checklist-item">
                                <input type="checkbox" value="slow"> Slow tempo
                            </label>
                            <label class="checklist-item">
                                <input type="checkbox" value="whistling"> Whistling sound
                            </label>
                        </div>
                    </div>
                    
                    <!-- Action Buttons -->
                    <div class="detective-flex" style="justify-content: flex-end; gap: 12px;">
                        <button class="detective-btn detective-btn-ghost" onclick="window.birdsongV2.resetObservations()">
                            Reset
                        </button>
                        <button 
                            class="detective-btn detective-btn-primary detective-btn-lg" 
                            id="proceedToHypothesisBtn"
                            disabled
                            data-tooltip="Write at least 50 characters to continue"
                        >
                            Continue to Hypothesis →
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    /**
     * Build animated waveform visualization
     */
    buildWaveform() {
        const bars = 20;
        let html = '';
        for (let i = 0; i < bars; i++) {
            const height = 20 + Math.random() * 80;
            html += `<div class="detective-waveform-bar" style="height: ${height}%;"></div>`;
        }
        return html;
    }
    
    // =====================================================
    // STEP 2: QUESTION (HYPOTHESIS)
    // =====================================================
    
    renderQuestionStep() {
        return `
            <div class="detective-step-content detective-animate-in">
                <div class="detective-card detective-card-elevated">
                    <div class="detective-card-header">
                        <h3 class="detective-card-title">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 8px;">
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/>
                                <line x1="12" y1="17" x2="12.01" y2="17"/>
                            </svg>
                            Step 2: Form Your Hypothesis
                        </h3>
                        <p class="detective-card-subtitle">Based on your observations, predict which bird you heard</p>
                    </div>
                    
                    <!-- Review Observations -->
                    <div class="detective-card detective-mb-4" style="background: var(--bg-secondary); border: none;">
                        <h5 class="detective-mb-2">📝 Your Observations:</h5>
                        <p style="color: var(--text-secondary); line-height: 1.6;">${this.state.observations.initial || 'No observations recorded'}</p>
                    </div>
                    
                    <!-- Hypothesis Form -->
                    <div class="detective-alert detective-alert-info detective-mb-4">
                        <strong>💭 What is a Hypothesis?</strong>
                        <p style="margin-top: 8px;">A hypothesis is an educated guess based on observations. It's okay if it turns out to be wrong - that's part of science!</p>
                    </div>
                    
                    <div class="detective-form-group">
                        <label class="detective-label detective-label-required">I think the mystery bird is...</label>
                        <input 
                            type="text" 
                            class="detective-input" 
                            id="hypothesisPrediction"
                            placeholder="e.g., American Robin, Northern Cardinal, etc."
                            value="${this.state.hypothesis.prediction || ''}"
                        />
                        <span class="detective-input-hint">Enter the name of the bird you think it is</span>
                    </div>
                    
                    <div class="detective-form-group">
                        <label class="detective-label detective-label-required">Because...</label>
                        <textarea 
                            class="detective-textarea" 
                            id="hypothesisReasoning"
                            placeholder="Explain your reasoning based on what you observed. What specific sounds or patterns led you to this conclusion?"
                            rows="4"
                         >${this.state.hypothesis.reasoning || ''}</textarea>
                         <span class="detective-input-hint" id="reasoningCharCount">${(this.state.hypothesis.reasoning || '').length} / 50 characters (minimum)</span>
                    </div>
                    
                    <div class="detective-form-group">
                        <label class="detective-label">How confident are you?</label>
                        <input 
                            type="range" 
                            min="0" 
                            max="100" 
                            value="${this.state.hypothesis.confidence || 50}" 
                            id="confidenceSlider"
                            style="width: 100%; accent-color: var(--detective-primary);"
                        />
                        <div class="confidence-display" style="display: flex; justify-content: space-between; font-size: 0.875rem; color: #757575; margin-top: 8px;">
                            <span>Not sure</span>
                            <span style="font-weight: 600; color: var(--detective-primary);" id="confidenceValue">50%</span>
                            <span>Very confident</span>
                        </div>
                    </div>
                    
                    <!-- Hypothesis Example -->
                    <div class="detective-card detective-mb-4" style="background: #FFF3E0; border: 2px dashed #FF9800;">
                        <h5 style="color: #FF9800; margin-bottom: 8px;">📚 Example Hypothesis:</h5>
                        <p style="font-style: italic; color: #757575; line-height: 1.6;">
                            "I think this is an American Robin because the call has a cheerful, liquid quality with distinct phrases that repeat. The pitch sounds medium-high and the rhythm is steady."
                        </p>
                    </div>
                    
                    <!-- Action Buttons -->
                    <div class="detective-flex" style="justify-content: space-between; gap: 12px;">
                        <button class="detective-btn detective-btn-ghost" onclick="window.birdsongV2.goToStep(0)">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="15,18 9,12 15,6"></polyline>
                            </svg>
                            Back
                        </button>
                        <button 
                            class="detective-btn detective-btn-primary detective-btn-lg" 
                            id="proceedToInvestigateBtn"
                            disabled
                        >
                            Test My Hypothesis →
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    // =====================================================
    // STEP 3: INVESTIGATE (COMPARISON)
    // =====================================================
    
    renderInvestigateStep() {
        return `
            <div class="detective-step-content detective-animate-in">
                <div class="detective-card detective-card-elevated">
                    <div class="detective-card-header">
                        <h3 class="detective-card-title">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 8px;">
                                <circle cx="11" cy="11" r="8"/>
                                <path d="m21 21-4.35-4.35"/>
                            </svg>
                            Step 3: Investigation
                        </h3>
                        <p class="detective-card-subtitle">Compare the mystery sound with different bird calls</p>
                    </div>
                    
                    <!-- Hypothesis Reminder -->
                    <div class="detective-card detective-mb-4" style="background: var(--bg-secondary); border: none;">
                        <div class="detective-flex-between">
                            <div>
                                <h5 class="detective-mb-1">💭 Your Hypothesis:</h5>
                                <p style="color: var(--text-secondary);">${this.state.hypothesis.prediction || 'Not specified'}</p>
                            </div>
                            <span class="detective-badge detective-badge-info">${this.state.hypothesis.confidence}% confident</span>
                        </div>
                    </div>
                    
                    <!-- Instructions -->
                    <div class="detective-alert detective-alert-info detective-mb-4">
                        <strong>🎯 Your Task:</strong>
                        <p style="margin-top: 8px;">Listen to each bird call below. Click on the bird card that best matches the mystery sound you heard earlier.</p>
                    </div>
                    
                    <!-- Bird Comparison Grid -->
                    <div class="bird-comparison-grid detective-mb-4">
                        ${this.renderBirdComparisonCards()}
                    </div>
                    
                    <!-- Selected Bird Display (hidden until selection) -->
                    <div id="selectionConfirmation" class="detective-hidden">
                        <div class="detective-card" style="background: var(--color-success-bg); border: 2px solid var(--color-success);">
                            <h5 style="color: var(--color-success); margin-bottom: 12px;">✓ You selected: <span id="selectedBirdName"></span></h5>
                            <p style="color: var(--text-secondary); margin-bottom: 16px;">Ready to analyze your results?</p>
                            <button class="detective-btn detective-btn-primary detective-btn-lg" onclick="window.birdsongV2.goToStep(3)">
                                Continue to Analysis →
                            </button>
                        </div>
                    </div>
                    
                    <!-- Navigation -->
                    <div class="detective-mt-4">
                        <button class="detective-btn detective-btn-ghost" onclick="window.birdsongV2.goToStep(1)">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="15,18 9,12 15,6"></polyline>
                            </svg>
                            Back to Hypothesis
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    /**
     * Render bird comparison cards
     */
    renderBirdComparisonCards() {
        return this.state.comparisonBirds.map(bird => `
            <div class="bird-card" data-bird="${bird.key}" onclick="window.birdsongV2.selectBird('${bird.key}')">
                <div class="bird-image-container">
                    <img src="assets/img/bird-images/${bird.image}" alt="${bird.name}" class="bird-image">
                </div>
                <h4 class="bird-name">${bird.name}</h4>
                <p class="bird-description">${bird.description.substring(0, 60)}...</p>
                <button 
                    class="detective-btn detective-btn-primary detective-btn-sm play-bird-btn" 
                    data-bird="${bird.key}"
                    onclick="event.stopPropagation(); window.birdsongV2.playComparisonSound('${bird.key}');"
                >
                    <span class="play-icon">▶</span> Listen
                </button>
            </div>
        `).join('');
    }
    
    // =====================================================
    // STEP 4: ANALYZE
    // =====================================================
    
    renderAnalyzeStep() {
        const isCorrect = this.state.selectedBird === this.state.mysteryBird.key;
        const selectedBirdData = this.state.comparisonBirds.find(b => b.key === this.state.selectedBird);
        
        return `
            <div class="detective-step-content detective-animate-in">
                <div class="detective-card detective-card-elevated">
                    <div class="detective-card-header">
                        <h3 class="detective-card-title">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 8px;">
                                <line x1="18" y1="20" x2="18" y2="10"/>
                                <line x1="12" y1="20" x2="12" y2="4"/>
                                <line x1="6" y1="20" x2="6" y2="14"/>
                            </svg>
                            Step 4: Analysis
                        </h3>
                        <p class="detective-card-subtitle">Evaluate your hypothesis and findings</p>
                    </div>
                    
                    <!-- Results Display -->
                    <div class="detective-card detective-mb-4" style="background: ${isCorrect ? 'var(--color-success-bg)' : 'var(--color-warning-bg)'}; border: 2px solid ${isCorrect ? 'var(--color-success)' : 'var(--color-warning)'};">
                        <div class="detective-flex-between detective-mb-3">
                            <div>
                                <h3 style="color: ${isCorrect ? 'var(--color-success)' : 'var(--color-warning)'}; margin-bottom: 8px;">
                                    ${isCorrect ? '🎉 Excellent Work!' : '🤔 Not Quite Right'}
                                </h3>
                                <p style="font-size: 1.1rem; color: var(--text-primary);">
                                    ${isCorrect 
                                        ? `You correctly identified the ${this.state.mysteryBird.name}!` 
                                        : `The mystery bird was actually a ${this.state.mysteryBird.name}.`
                                    }
                                </p>
                            </div>
                            <div class="result-icon" style="font-size: 4rem;">
                                ${isCorrect ? '✓' : '✗'}
                            </div>
                        </div>
                        
                        ${!isCorrect ? `
                            <p style="color: var(--text-secondary); line-height: 1.6;">
                                You selected: <strong>${selectedBirdData?.name}</strong><br>
                                Don't worry! Making mistakes helps us learn. Let's analyze what you discovered.
                            </p>
                        ` : ''}
                    </div>
                    
                    <!-- Comparison Table -->
                    <div class="detective-mb-4">
                        <h4 class="detective-mb-2">📋 Comparison Analysis:</h4>
                        <table class="comparison-table">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>Your Hypothesis</th>
                                    <th>Actual Answer</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td><strong>Bird Name</strong></td>
                                    <td>${this.state.hypothesis.prediction}</td>
                                    <td style="color: var(--color-success);">${this.state.mysteryBird.name}</td>
                                </tr>
                                <tr>
                                    <td><strong>Your Selection</strong></td>
                                    <td>${selectedBirdData?.name}</td>
                                    <td>${isCorrect ? '✓ Correct' : '✗ Incorrect'}</td>
                                </tr>
                                <tr>
                                    <td><strong>Confidence</strong></td>
                                    <td>${this.state.hypothesis.confidence}%</td>
                                    <td>${isCorrect ? 'Well placed!' : 'Keep practicing!'}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    
                    <!-- Learn About the Bird -->
                    <div class="detective-card detective-mb-4" style="background: #E3F2FD; border: 2px solid #2196F3;">
                        <h4 style="color: #2196F3; margin-bottom: 12px;">🐦 About the ${this.state.mysteryBird.name}:</h4>
                        <div class="bird-info-grid">
                            <div class="info-item">
                                <strong>Description:</strong>
                                <p>${this.state.mysteryBird.description}</p>
                            </div>
                            <div class="info-item">
                                <strong>Habitat:</strong>
                                <p>${this.state.mysteryBird.ecosystem}</p>
                            </div>
                            <div class="info-item">
                                <strong>Behavior:</strong>
                                <p>${this.state.mysteryBird.behavior}</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Navigation -->
                    <div class="detective-flex" style="justify-content: space-between; gap: 12px;">
                        <button class="detective-btn detective-btn-ghost" onclick="window.birdsongV2.goToStep(2)">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="15,18 9,12 15,6"></polyline>
                            </svg>
                            Back
                        </button>
                        <button class="detective-btn detective-btn-primary detective-btn-lg" onclick="window.birdsongV2.goToStep(4)">
                            Create Field Report →
                        </button>
                    </div>
                </div>
            </div>
        `;
    }
    
    // =====================================================
    // STEP 5: REPORT
    // =====================================================
    
    renderReportStep() {
        const isCorrect = this.state.selectedBird === this.state.mysteryBird.key;
        
        return `
            <div class="detective-step-content detective-animate-in">
                <div class="detective-card detective-card-elevated">
                    <div class="detective-card-header">
                        <h3 class="detective-card-title">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="vertical-align: middle; margin-right: 8px;">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                <polyline points="14 2 14 8 20 8"/>
                                <line x1="16" y1="13" x2="8" y2="13"/>
                                <line x1="16" y1="17" x2="8" y2="17"/>
                            </svg>
                            Step 5: Field Report
                        </h3>
                        <p class="detective-card-subtitle">Document your scientific investigation</p>
                    </div>
                    
                    <!-- Field Report Summary -->
                    <div class="field-report">
                        <div class="report-header">
                            <h3>🔬 Scientific Field Report</h3>
                            <p class="report-date">Date: ${new Date().toLocaleDateString()}</p>
                        </div>
                        
                        <div class="report-section">
                            <h4>1. Observation Phase</h4>
                            <p>${this.state.observations.initial}</p>
                        </div>
                        
                        <div class="report-section">
                            <h4>2. Hypothesis</h4>
                            <p><strong>Prediction:</strong> ${this.state.hypothesis.prediction}</p>
                            <p><strong>Reasoning:</strong> ${this.state.hypothesis.reasoning}</p>
                            <p><strong>Confidence Level:</strong> ${this.state.hypothesis.confidence}%</p>
                        </div>
                        
                        <div class="report-section">
                            <h4>3. Investigation Results</h4>
                            <p><strong>Mystery Bird:</strong> ${this.state.mysteryBird.name}</p>
                            <p><strong>Your Selection:</strong> ${this.state.comparisonBirds.find(b => b.key === this.state.selectedBird)?.name}</p>
                            <p><strong>Result:</strong> ${isCorrect ? '✓ Correct' : '✗ Incorrect'}</p>
                        </div>
                        
                        <div class="report-section">
                            <h4>4. Analysis</h4>
                            <p>${document.getElementById('analysisReflection')?.value || 'No reflection provided'}</p>
                        </div>
                        
                        <div class="report-section">
                            <h4>5. Conclusion</h4>
                            <p>${isCorrect 
                                ? `Through careful observation and analysis, I successfully identified the mystery bird as a ${this.state.mysteryBird.name}. The investigation confirmed my hypothesis.`
                                : `Although my initial hypothesis was not correct, I learned important identification skills and gained knowledge about the ${this.state.mysteryBird.name}.`
                            }</p>
                        </div>
                    </div>
                    
                    <!-- Action Buttons -->
                    <div style="margin-top: 24px;">
                        <div class="detective-flex" style="gap: 12px; margin-bottom: 12px;">
                            <button class="detective-btn detective-btn-ghost" onclick="window.birdsongV2.goToStep(3)">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <polyline points="15,18 9,12 15,6"></polyline>
                                </svg>
                                Back to Analysis
                            </button>
                            <button class="detective-btn detective-btn-outline" onclick="window.birdsongV2.downloadReport()">
                                📥 Download Report
                            </button>
                        </div>
                        <div class="detective-flex" style="gap: 12px; justify-content: flex-end;">
                            <button class="detective-btn detective-btn-secondary" onclick="window.birdsongV2.tryAgain()">
                                🔄 Try Another Challenge
                            </button>
                            <button class="detective-btn detective-btn-primary detective-btn-lg" onclick="window.birdsongV2.completeChallenge()">
                                Complete Challenge 🎉
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }
    
    // =====================================================
    // AUDIO MANAGEMENT
    // =====================================================
    
    /**
     * Play mystery bird sound
     */
    async playMysterySound() {
        const btn = document.getElementById('playMysteryBtn');
        const playCountBadge = document.getElementById('audioPlayCount');
        
        try {
            // Initialize audio if not already done
            if (!this.mysteryAudio) {
                const audioPath = `assets/sounds/bird-sounds/${this.state.mysteryBird.sound}`;
                this.mysteryAudio = new Audio(audioPath);
                
                // Set up event listeners
                this.mysteryAudio.addEventListener('timeupdate', () => this.updateAudioProgress());
                this.mysteryAudio.addEventListener('ended', () => this.onAudioEnded());
                this.mysteryAudio.addEventListener('loadedmetadata', () => {
                    document.getElementById('totalTime').textContent = this.formatTime(this.mysteryAudio.duration);
                });
            }
            
            // Toggle play/pause
            if (this.mysteryAudio.paused) {
                await this.mysteryAudio.play();
                btn.innerHTML = `
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z"/>
                    </svg>
                `;
                
                // Update play count
                this.state.audioPlayed.mystery++;
                playCountBadge.textContent = `Played ${this.state.audioPlayed.mystery}x`;
                playCountBadge.className = 'detective-badge detective-badge-success';
                
                // Animate waveform
                this.animateWaveform();
            } else {
                this.mysteryAudio.pause();
                btn.innerHTML = `
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                    </svg>
                `;
                this.stopWaveformAnimation();
            }
            
        } catch (error) {
            console.error('Error playing mystery sound:', error);
            alert('Could not load audio file. Please try again.');
        }
    }
    
    /**
     * Play comparison bird sound
     */
    async playComparisonSound(birdKey) {
        const btn = document.querySelector(`button[data-bird="${birdKey}"]`);
        const bird = this.state.comparisonBirds.find(b => b.key === birdKey);
        
        try {
            // Get or create audio for this bird
            if (!this.comparisonAudios.has(birdKey)) {
                const audioPath = `assets/sounds/bird-sounds/${bird.sound}`;
                const audio = new Audio(audioPath);
                this.comparisonAudios.set(birdKey, audio);
                
                audio.addEventListener('ended', () => {
                    btn.innerHTML = '<span class="play-icon">▶</span> Listen';
                    this.currentPlayingAudio = null;
                });
            }
            
            const audio = this.comparisonAudios.get(birdKey);
            
            // Check if this audio is currently playing - if so, pause it
            if (this.currentPlayingAudio === audio && !audio.paused) {
                audio.pause();
                btn.innerHTML = '<span class="play-icon">▶</span> Listen';
                this.currentPlayingAudio = null;
                return;
            }
            
            // Stop any other currently playing audio
            if (this.currentPlayingAudio && !this.currentPlayingAudio.paused) {
                this.currentPlayingAudio.pause();
                this.currentPlayingAudio.currentTime = 0;
                // Reset all play buttons
                document.querySelectorAll('.play-bird-btn').forEach(b => {
                    b.innerHTML = '<span class="play-icon">▶</span> Listen';
                });
            }
            
            // Play the audio
            this.currentPlayingAudio = audio;
            await audio.play();
            btn.innerHTML = '<span class="play-icon">⏸</span> Pause';
            
            // Track play count
            if (!this.state.audioPlayed.comparisons[birdKey]) {
                this.state.audioPlayed.comparisons[birdKey] = 0;
            }
            this.state.audioPlayed.comparisons[birdKey]++;
            
        } catch (error) {
            console.error('Error playing comparison sound:', error);
            alert('Could not load audio file. Please try again.');
        }
    }
    
    /**
     * Update audio progress bar (only on Step 1: Observe)
     */
    updateAudioProgress() {
        // Only update if we're on Step 1 and elements exist
        if (!this.mysteryAudio || this.state.currentStep !== 0) return;
        
        const currentTime = this.mysteryAudio.currentTime;
        const duration = this.mysteryAudio.duration;
        const progress = (currentTime / duration) * 100;
        
        const progressFill = document.getElementById('audioProgressFill');
        const currentTimeDisplay = document.getElementById('currentTime');
        
        // Only update if elements exist (defensive check)
        if (progressFill) {
            progressFill.style.width = `${progress}%`;
        }
        if (currentTimeDisplay) {
            currentTimeDisplay.textContent = this.formatTime(currentTime);
        }
    }
    
    /**
     * Handle audio ended
     */
    onAudioEnded() {
        const btn = document.getElementById('playMysteryBtn');
        if (btn) {
            btn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M8 5v14l11-7z"/>
                </svg>
            `;
        }
        this.stopWaveformAnimation();
    }
    
    /**
     * Format time in MM:SS
     */
    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
    
    /**
     * Animate waveform
     */
    animateWaveform() {
        if (this.waveformInterval) clearInterval(this.waveformInterval);
        
        this.waveformInterval = setInterval(() => {
            const bars = document.querySelectorAll('.detective-waveform-bar');
            bars.forEach(bar => {
                const randomHeight = 20 + Math.random() * 80;
                bar.style.height = `${randomHeight}%`;
            });
        }, 150);
    }
    
    /**
     * Stop waveform animation
     */
    stopWaveformAnimation() {
        if (this.waveformInterval) {
            clearInterval(this.waveformInterval);
            this.waveformInterval = null;
        }
    }
    
    // =====================================================
    // NAVIGATION & STATE MANAGEMENT
    // =====================================================
    
    /**
     * Go to a specific step
     */
    goToStep(stepIndex) {
        // Validate step transition
        if (stepIndex < 0 || stepIndex >= this.steps.length) {
            console.error('Invalid step index:', stepIndex);
            return;
        }
        
        // Update state
        this.state.currentStep = stepIndex;
        
        // Record step time
        this.state.timeTracking.stepTimes[stepIndex] = Date.now();
        
        // Save state (for back button support)
        this.saveState();
        
        // Re-render content
        const contentArea = document.getElementById('stepContent');
        if (contentArea) {
            contentArea.innerHTML = this.renderStep(stepIndex);
        }
        
        // Update step indicator
        const stepIndicator = document.getElementById('stepIndicator');
        if (stepIndicator) {
            stepIndicator.innerHTML = this.buildStepIndicator();
        }
        
        // Update progress bar
        this.updateProgress();
        
        // Re-attach event listeners
        this.attachEventListeners();
        
        // Scroll to top of modal content smoothly
        const modalContent = document.querySelector('.detective-modal-content');
        if (modalContent) {
            modalContent.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
        
        // Celebrate with confetti on final step
        if (stepIndex === 4 && window.ConfettiCelebration) {
            setTimeout(() => {
                const confetti = new window.ConfettiCelebration();
                confetti.launch(2500, 40);
            }, 500);
        }
        
        console.log('Navigated to step:', stepIndex, this.steps[stepIndex].name);
    }
    
    /**
     * Update progress bar
     */
    updateProgress() {
        const progress = (this.state.currentStep / (this.steps.length - 1)) * 100;
        
        // Update main progress bar (if exists)
        const progressBar = document.getElementById('challengeProgressBar');
        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }
        
        // Update mini progress bar in nav
        const miniProgressBar = document.getElementById('miniProgressBar');
        if (miniProgressBar) {
            miniProgressBar.style.width = `${progress}%`;
        }
    }
    
    /**
     * Close the challenge (exit button)
     */
    closeChallenge() {
        if (confirm('Are you sure you want to exit? Your progress will be lost.')) {
            // Clear saved state from localStorage
            this.clearState();
            
            // Reset internal state object
            this.state.currentStep = 0;
            this.state.observations = { initial: '', additional: '' };
            this.state.hypothesis = { prediction: '', reasoning: '', confidence: 50 };
            this.state.selectedBird = null;
            
            // Stop all audio
            if (this.mysteryAudio) {
                this.mysteryAudio.pause();
                this.mysteryAudio.currentTime = 0;
            }
            this.comparisonAudios.forEach(audio => {
                audio.pause();
                audio.currentTime = 0;
            });
            
            // Remove immersive class and close modal
            const modal = document.getElementById('activityModal');
            if (modal) {
                modal.classList.remove('detective-immersive');
                modal.classList.remove('show');
                modal.style.display = 'none';
            }
            
            console.log('✅ Challenge exited and state cleared');
        }
    }
    
    /**
     * Select a bird in investigation step
     */
    selectBird(birdKey) {
        this.state.selectedBird = birdKey;
        
        // Update UI
        const cards = document.querySelectorAll('.bird-card');
        cards.forEach(card => {
            if (card.dataset.bird === birdKey) {
                card.style.border = '3px solid var(--detective-primary)';
                card.style.background = 'var(--color-success-bg)';
            } else {
                card.style.border = '1px solid var(--border-light)';
                card.style.background = 'var(--surface)';
            }
        });
        
        // Show confirmation
        const confirmation = document.getElementById('selectionConfirmation');
        const birdName = document.getElementById('selectedBirdName');
        if (confirmation && birdName) {
            const selectedBird = this.state.comparisonBirds.find(b => b.key === birdKey);
            birdName.textContent = selectedBird.name;
            confirmation.classList.remove('detective-hidden');
        }
        
        console.log('Bird selected:', birdKey);
    }
    
    // =====================================================
    // EVENT HANDLERS
    // =====================================================
    
    /**
     * Attach all event listeners
     */
    attachEventListeners() {
        // Step 1: Observation
        const playMysteryBtn = document.getElementById('playMysteryBtn');
        if (playMysteryBtn) {
            playMysteryBtn.onclick = () => this.playMysterySound();
        }
        
        const observationTextarea = document.getElementById('initialObservations');
        if (observationTextarea) {
            observationTextarea.oninput = () => this.validateObservations();
            // Trigger validation immediately for pre-populated data
            this.validateObservations();
        }
        
        // Step 2: Hypothesis
        const hypothesisPrediction = document.getElementById('hypothesisPrediction');
        const hypothesisReasoning = document.getElementById('hypothesisReasoning');
        const confidenceSlider = document.getElementById('confidenceSlider');
        
        if (hypothesisPrediction) {
            hypothesisPrediction.oninput = () => this.validateHypothesis();
        }
        if (hypothesisReasoning) {
            hypothesisReasoning.oninput = () => this.validateHypothesis();
        }
        if (confidenceSlider) {
            confidenceSlider.oninput = (e) => {
                document.getElementById('confidenceValue').textContent = `${e.target.value}%`;
                this.state.hypothesis.confidence = parseInt(e.target.value);
            };
            // Update confidence display immediately for pre-populated value
            const confidenceValue = document.getElementById('confidenceValue');
            if (confidenceValue && confidenceSlider.value) {
                confidenceValue.textContent = `${confidenceSlider.value}%`;
            }
        }
        
        // Trigger hypothesis validation immediately for pre-populated data
        if (hypothesisPrediction && hypothesisReasoning) {
            this.validateHypothesis();
        }
        
        console.log('Event listeners attached');
    }
    
    /**
     * Validate observations input
     */
    validateObservations() {
        const textarea = document.getElementById('initialObservations');
        const charCount = document.getElementById('observationCharCount');
        const proceedBtn = document.getElementById('proceedToHypothesisBtn');
        
        if (!textarea || !proceedBtn) return;
        
        const value = textarea.value.trim();
        const length = value.length;
        
        // Update character count
        if (charCount) {
            charCount.textContent = `${length} / 50 characters (minimum)`;
            charCount.style.color = length >= 50 ? 'var(--color-success)' : 'var(--text-secondary)';
        }
        
        // Enable/disable button
        if (length >= 50) {
            proceedBtn.disabled = false;
            proceedBtn.removeAttribute('data-tooltip');
            proceedBtn.onclick = () => {
                this.state.observations.initial = value;
                this.goToStep(1);
            };
        } else {
            proceedBtn.disabled = true;
            proceedBtn.setAttribute('data-tooltip', 'Write at least 50 characters to continue');
        }
    }
    
    /**
     * Validate hypothesis input
     */
    validateHypothesis() {
        const prediction = document.getElementById('hypothesisPrediction');
        const reasoning = document.getElementById('hypothesisReasoning');
        const charCount = document.getElementById('reasoningCharCount');
        const proceedBtn = document.getElementById('proceedToInvestigateBtn');
        
        if (!prediction || !reasoning || !proceedBtn) return;
        
        const predictionValue = prediction.value.trim();
        const reasoningValue = reasoning.value.trim();
        const reasoningLength = reasoningValue.length;
        
        // Update character count
        if (charCount) {
            charCount.textContent = `${reasoningLength} / 50 characters (minimum)`;
            charCount.style.color = reasoningLength >= 50 ? 'var(--color-success)' : 'var(--text-secondary)';
        }
        
        // Enable/disable button
        if (predictionValue.length >= 3 && reasoningLength >= 50) {
            proceedBtn.disabled = false;
            proceedBtn.onclick = () => {
                // Save all hypothesis data including confidence
                const confidenceSlider = document.getElementById('confidenceSlider');
                this.state.hypothesis.prediction = predictionValue;
                this.state.hypothesis.reasoning = reasoningValue;
                this.state.hypothesis.confidence = confidenceSlider ? parseInt(confidenceSlider.value) : 50;
                this.goToStep(2);
            };
        } else {
            proceedBtn.disabled = true;
        }
    }
    
    // =====================================================
    // UTILITY FUNCTIONS
    // =====================================================
    
    /**
     * Reset observations
     */
    resetObservations() {
        const textarea = document.getElementById('initialObservations');
        if (textarea) {
            textarea.value = '';
            this.validateObservations();
        }
        
        // Uncheck all checkboxes
        document.querySelectorAll('.checklist-item input').forEach(cb => cb.checked = false);
    }
    
    /**
     * Download field report as PDF
     */
    downloadReport() {
        try {
            const isCorrect = this.state.selectedBird === this.state.mysteryBird.key;
            const date = new Date().toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            });
            
            // Create a well-structured HTML for PDF
            const reportHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Birdsong Detective Field Report</title>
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
            border-bottom: 2px solid #2C5530;
            padding-bottom: 8px;
            margin-bottom: 12px;
        }
        .header h1 {
            color: #2C5530;
            margin: 0;
            font-size: 20px;
        }
        .header .subtitle {
            color: #666;
            margin-top: 2px;
            font-size: 10px;
        }
        .section {
            margin-bottom: 10px;
            page-break-inside: avoid;
        }
        .section h2 {
            color: #2C5530;
            font-size: 13px;
            border-bottom: 1px solid #e0e0e0;
            padding-bottom: 3px;
            margin-bottom: 5px;
            margin-top: 0;
        }
        .section-content {
            padding-left: 8px;
        }
        .section-content p {
            margin: 3px 0;
        }
        .result-box {
            background: ${isCorrect ? '#E8F5E9' : '#FFF3E0'};
            border-left: 3px solid ${isCorrect ? '#4CAF50' : '#FF9800'};
            padding: 8px;
            margin: 8px 0;
        }
        .result-box strong {
            color: ${isCorrect ? '#4CAF50' : '#FF9800'};
            font-size: 12px;
        }
        .result-box p {
            margin: 3px 0;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin: 8px 0;
            font-size: 10px;
        }
        th, td {
            border: 1px solid #ddd;
            padding: 4px 6px;
            text-align: left;
        }
        th {
            background: #2C5530;
            color: white;
        }
        .footer {
            text-align: center;
            margin-top: 10px;
            padding-top: 8px;
            border-top: 1px solid #e0e0e0;
            color: #666;
            font-size: 9px;
        }
        .footer p {
            margin: 2px 0;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🦜 Birdsong Detective Challenge</h1>
        <div class="subtitle">Scientific Field Report</div>
        <div class="subtitle">Date: ${date}</div>
    </div>

    <div class="result-box">
        <strong>${isCorrect ? '✓ SUCCESSFUL IDENTIFICATION' : '○ LEARNING EXPERIENCE'}</strong>
        <p>${isCorrect 
            ? `Congratulations! You correctly identified the ${this.state.mysteryBird.name}.`
            : `The mystery bird was a ${this.state.mysteryBird.name}. Great effort in your investigation!`
        }</p>
    </div>

    <div class="section">
        <h2>1. Observation Phase</h2>
        <div class="section-content">
            <p><strong>Initial Observations:</strong></p>
            <p>${this.state.observations.initial || 'Not recorded'}</p>
        </div>
    </div>

    <div class="section">
        <h2>2. Hypothesis Formation</h2>
        <div class="section-content">
            <p><strong>Predicted Bird:</strong> ${this.state.hypothesis.prediction || 'Not specified'}</p>
            <p><strong>Reasoning:</strong> ${this.state.hypothesis.reasoning || 'Not provided'}</p>
            <p><strong>Confidence Level:</strong> ${this.state.hypothesis.confidence}%</p>
        </div>
    </div>

    <div class="section">
        <h2>3. Investigation Results</h2>
        <div class="section-content">
            <table>
                <tr>
                    <th>Category</th>
                    <th>Details</th>
                </tr>
                <tr>
                    <td>Mystery Bird</td>
                    <td>${this.state.mysteryBird.name}</td>
                </tr>
                <tr>
                    <td>Your Selection</td>
                    <td>${this.state.comparisonBirds.find(b => b.key === this.state.selectedBird)?.name || 'Not selected'}</td>
                </tr>
                <tr>
                    <td>Result</td>
                    <td style="color: ${isCorrect ? '#4CAF50' : '#FF9800'}; font-weight: bold;">
                        ${isCorrect ? '✓ Correct' : '○ Incorrect'}
                    </td>
                </tr>
                <tr>
                    <td>XP Earned</td>
                    <td>${isCorrect ? 100 : 50} XP</td>
                </tr>
            </table>
        </div>
    </div>

    <div class="section">
        <h2>4. Analysis & Reflection</h2>
        <div class="section-content">
            <p>${document.getElementById('analysisReflection')?.value || 'No reflection provided'}</p>
        </div>
    </div>

    <div class="section">
        <h2>5. Scientific Conclusion</h2>
        <div class="section-content">
            <p>${isCorrect 
                ? `Through careful observation and systematic analysis using the scientific method, I successfully identified the mystery bird as a ${this.state.mysteryBird.name}. The investigation confirmed my hypothesis and demonstrated the effectiveness of comparative analysis in ornithological studies.`
                : `Although my initial hypothesis proved incorrect, this investigation was a valuable learning experience. I gained important skills in bird call identification and learned about the ${this.state.mysteryBird.name}. Scientific inquiry often involves learning from results that differ from expectations.`
            }</p>
        </div>
    </div>

    <div class="section">
        <h2>About the ${this.state.mysteryBird.name}</h2>
        <div class="section-content">
            <p><strong>Call Description:</strong> ${this.state.mysteryBird.description}</p>
            <p><strong>Habitat:</strong> ${this.state.mysteryBird.ecosystem}</p>
            <p><strong>Behavior:</strong> ${this.state.mysteryBird.behavior}</p>
        </div>
    </div>

    <div class="footer">
        <p><strong>Birdsong Detective Challenge</strong> | Robin x GLSI Educational Platform</p>
        <p>Scientific Method in Action: Observe • Question • Investigate • Analyze • Report</p>
    </div>
</body>
</html>
            `;
            
            // Use browser's print-to-PDF functionality
            const printWindow = window.open('', '_blank');
            printWindow.document.write(reportHTML);
            printWindow.document.close();
            
            // Wait for content to load, then trigger print
            printWindow.onload = function() {
                printWindow.focus();
                printWindow.print();
            };
            
            console.log('Report prepared for PDF download');
        } catch (error) {
            console.error('Error generating report:', error);
            alert('Could not generate report. Please try again.');
        }
    }
    
    /**
     * Try another challenge
     */
    tryAgain() {
        // Reset state
        this.state = {
            currentStep: 0,
            mysteryBird: null,
            comparisonBirds: [],
            selectedBird: null,
            confidence: 50,
            observations: { initial: '', detailed: '', patterns: [], comparisons: {} },
            hypothesis: { prediction: '', reasoning: '', confidence: 50 },
            analysis: { findings: '', evidence: [], conclusion: '' },
            timeTracking: { startTime: null, stepTimes: [], totalTime: 0 },
            audioPlayed: { mystery: 0, comparisons: {} }
        };
        
        // Stop all audio
        if (this.mysteryAudio) {
            this.mysteryAudio.pause();
            this.mysteryAudio = null;
        }
        this.comparisonAudios.forEach(audio => audio.pause());
        this.comparisonAudios.clear();
        
        // Re-initialize
        this.initialize();
        
        console.log('Challenge reset - starting new attempt');
    }
    
    /**
     * Complete challenge
     */
    completeChallenge() {
        const isCorrect = this.state.selectedBird === this.state.mysteryBird.key;
        
        // Award XP and update streak
        if (isCorrect) {
            this.game.xp += 100;
            this.game.streak += 1;
            this.game.score += 100;
        } else {
            this.game.xp += 50;
            this.game.score += 50;
        }
        
        // Update progress
        this.game.lessonProgress.birdsongDetective.completed = true;
        this.game.lessonProgress.birdsongDetective.score = isCorrect ? 100 : 50;
        this.game.lessonProgress.birdsongDetective.stepsCompleted = 5;
        
        // Save progress
        this.game.saveProgress();
        
        // Close modal
        this.game.closeActivityModal();
        
        // Show success message
        alert(isCorrect 
            ? '🎉 Congratulations! You completed the Birdsong Detective Challenge!' 
            : '📚 Good effort! You completed the challenge and learned something new!'
        );
        
        console.log('Challenge completed:', { isCorrect, xp: this.game.xp, streak: this.game.streak });
        
        // Clear saved state on completion
        this.clearState();
    }
    
    // =====================================================
    // STATE PERSISTENCE
    // =====================================================
    
    /**
     * Save current state to localStorage
     */
    saveState() {
        try {
            const stateToSave = {
                currentStep: this.state.currentStep,
                mysteryBird: this.state.mysteryBird,
                comparisonBirds: this.state.comparisonBirds,
                observations: this.state.observations,
                hypothesis: this.state.hypothesis,
                selectedBird: this.state.selectedBird,
                timeTracking: this.state.timeTracking
            };
            localStorage.setItem('birdsongDetectiveV2_state', JSON.stringify(stateToSave));
            console.log('💾 Progress saved at step:', this.state.currentStep + 1);
        } catch (error) {
            console.error('Failed to save state:', error);
        }
    }
    
    /**
     * Load saved state from localStorage
     */
    loadState() {
        try {
            const saved = localStorage.getItem('birdsongDetectiveV2_state');
            if (saved) {
                const state = JSON.parse(saved);
                console.log('📂 State loaded from localStorage');
                return state;
            }
        } catch (error) {
            console.error('Failed to load state:', error);
        }
        return null;
    }
    
    /**
     * Clear saved state (on exit or completion)
     */
    clearState() {
        try {
            localStorage.removeItem('birdsongDetectiveV2_state');
            console.log('🗑️ State cleared');
        } catch (error) {
            console.error('Failed to clear state:', error);
        }
    }
}

// =====================================================
// GLOBAL INITIALIZATION
// =====================================================

// Make available globally
window.BirdsongDetectiveV2 = BirdsongDetectiveV2;
window.birdsongV2 = null;

console.log('✅ Birdsong Detective V2 module loaded');

