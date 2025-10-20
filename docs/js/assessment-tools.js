/**
 * Assessment Tools JavaScript
 * Comprehensive quiz and journal functionality for educators
 */

// Quiz data for different levels
const quizData = {
    beginner: {
        title: "Basic Bird Identification Quiz",
        description: "Test your fundamental bird identification skills",
        questions: [
            {
                id: 1,
                type: "multiple-choice",
                question: "Which bird is known for its bright red color and is often associated with Christmas?",
                image: "assets/img/bird-images/cardinal.png",
                options: [
                    "American Robin",
                    "Northern Cardinal",
                    "Blue Jay",
                    "House Sparrow"
                ],
                correct: 1,
                explanation: "The Northern Cardinal is famous for its bright red plumage and is a common symbol of Christmas."
            },
            {
                id: 2,
                type: "audio-identification",
                question: "Listen to this bird call and identify the species:",
                audio: "assets/sounds/bird-sounds/robin-sound.mp3",
                options: [
                    "American Robin",
                    "Northern Cardinal",
                    "Blue Jay",
                    "Mourning Dove"
                ],
                correct: 0,
                explanation: "This is the distinctive call of an American Robin, often heard in the early morning."
            },
            {
                id: 3,
                type: "multiple-choice",
                question: "What is the primary habitat of a Blue Jay?",
                options: [
                    "Desert",
                    "Ocean",
                    "Forest and woodlands",
                    "Tundra"
                ],
                correct: 2,
                explanation: "Blue Jays are commonly found in forests and woodlands, especially near oak trees."
            },
            {
                id: 4,
                type: "image-identification",
                question: "Identify this bird from the image:",
                image: "assets/img/bird-images/bluejay.png",
                options: [
                    "American Crow",
                    "Blue Jay",
                    "Steller's Jay",
                    "Common Raven"
                ],
                correct: 1,
                explanation: "This is a Blue Jay, identifiable by its blue and white coloration and distinctive crest."
            },
            {
                id: 5,
                type: "multiple-choice",
                question: "Which bird is known for its ability to mimic other birds and sounds?",
                options: [
                    "House Sparrow",
                    "Northern Mockingbird",
                    "American Robin",
                    "Mourning Dove"
                ],
                correct: 1,
                explanation: "The Northern Mockingbird is famous for its ability to mimic other bird calls and even mechanical sounds."
            }
        ]
    },
    intermediate: {
        title: "Advanced Bird Identification Quiz",
        description: "Challenge yourself with complex identification scenarios",
        questions: [
            {
                id: 1,
                type: "multiple-choice",
                question: "What is the scientific name for the American Robin?",
                options: [
                    "Turdus migratorius",
                    "Cardinalis cardinalis",
                    "Cyanocitta cristata",
                    "Zenaida macroura"
                ],
                correct: 0,
                explanation: "Turdus migratorius is the scientific name for the American Robin."
            },
            {
                id: 2,
                type: "audio-identification",
                question: "Listen to this complex bird call and identify the species:",
                audio: "assets/sounds/bird-sounds/blue-jay-sounds.mp3",
                options: [
                    "Blue Jay",
                    "Steller's Jay",
                    "American Crow",
                    "Common Raven"
                ],
                correct: 0,
                explanation: "This is the distinctive call of a Blue Jay, known for its variety of vocalizations."
            },
            {
                id: 3,
                type: "multiple-choice",
                question: "Which of the following is a key identifying feature of a Northern Cardinal?",
                options: [
                    "Yellow beak",
                    "Black crest",
                    "Red plumage in males",
                    "White wing bars"
                ],
                correct: 2,
                explanation: "Male Northern Cardinals are distinguished by their bright red plumage."
            },
            {
                id: 4,
                type: "multiple-choice",
                question: "What is the primary diet of most songbirds?",
                options: [
                    "Only seeds",
                    "Only insects",
                    "Seeds, insects, and berries",
                    "Only fish"
                ],
                correct: 2,
                explanation: "Most songbirds have a varied diet including seeds, insects, and berries."
            },
            {
                id: 5,
                type: "multiple-choice",
                question: "Which bird is known for its territorial behavior and aggressive defense of nesting areas?",
                options: [
                    "Mourning Dove",
                    "American Robin",
                    "Blue Jay",
                    "House Sparrow"
                ],
                correct: 1,
                explanation: "American Robins are known for their territorial behavior, especially during nesting season."
            },
            {
                id: 6,
                type: "multiple-choice",
                question: "What is the primary food source for most songbirds during winter?",
                options: [
                    "Insects",
                    "Seeds and berries",
                    "Nectar",
                    "Small mammals"
                ],
                correct: 1,
                explanation: "During winter, most songbirds rely on seeds and berries since insects are scarce."
            },
            {
                id: 7,
                type: "image-identification",
                question: "Identify this bird from the image:",
                image: "assets/img/bird-images/sparrow.png",
                options: [
                    "House Sparrow",
                    "American Robin",
                    "Blue Jay",
                    "Northern Cardinal"
                ],
                correct: 0,
                explanation: "This is a House Sparrow, identifiable by its brown and gray coloration with distinctive markings."
            },
            {
                id: 8,
                type: "multiple-choice",
                question: "Which of the following is NOT a characteristic of migratory birds?",
                options: [
                    "Seasonal movement between habitats",
                    "Ability to navigate using stars",
                    "Permanent residence in one location",
                    "Energy storage before migration"
                ],
                correct: 2,
                explanation: "Migratory birds do not have permanent residence in one location - they move seasonally between breeding and wintering grounds."
            },
            {
                id: 9,
                type: "audio-identification",
                question: "Listen to this bird call and identify the species:",
                audio: "assets/sounds/bird-sounds/cardinal-bird-call.mp3",
                options: [
                    "Northern Cardinal",
                    "Blue Jay",
                    "American Robin",
                    "House Sparrow"
                ],
                correct: 0,
                explanation: "This is the distinctive call of a Northern Cardinal, known for its clear, whistling song."
            },
            {
                id: 10,
                type: "multiple-choice",
                question: "What is the main purpose of a bird's beak shape?",
                options: [
                    "Only for defense",
                    "To match food type and feeding method",
                    "Only for attracting mates",
                    "To regulate body temperature"
                ],
                correct: 1,
                explanation: "A bird's beak shape is primarily adapted to its food type and feeding method - different shapes for different diets."
            }
        ]
    },
    advanced: {
        title: "Expert Ornithology Quiz",
        description: "Comprehensive assessment of advanced ornithological knowledge",
        questions: [
            {
                id: 1,
                type: "multiple-choice",
                question: "What is the primary function of a bird's syrinx?",
                options: [
                    "Digestion",
                    "Sound production",
                    "Respiration",
                    "Circulation"
                ],
                correct: 1,
                explanation: "The syrinx is the vocal organ of birds, located at the base of the trachea."
            },
            {
                id: 2,
                type: "multiple-choice",
                question: "Which migration pattern is most common among North American songbirds?",
                options: [
                    "East to West",
                    "North to South",
                    "South to North",
                    "Circular"
                ],
                correct: 1,
                explanation: "Most North American songbirds migrate from northern breeding grounds to southern wintering areas."
            },
            {
                id: 3,
                type: "multiple-choice",
                question: "What is the primary threat to bird populations in North America?",
                options: [
                    "Hunting",
                    "Habitat loss",
                    "Climate change",
                    "Pollution"
                ],
                correct: 1,
                explanation: "Habitat loss due to urbanization and agriculture is the primary threat to bird populations."
            },
            {
                id: 4,
                type: "multiple-choice",
                question: "Which factor most influences bird migration timing?",
                options: [
                    "Temperature",
                    "Day length",
                    "Food availability",
                    "Wind patterns"
                ],
                correct: 1,
                explanation: "Day length (photoperiod) is the primary environmental cue that triggers migration in most birds."
            },
            {
                id: 5,
                type: "multiple-choice",
                question: "What is the conservation status of the American Robin?",
                options: [
                    "Endangered",
                    "Threatened",
                    "Least Concern",
                    "Vulnerable"
                ],
                correct: 2,
                explanation: "The American Robin is classified as 'Least Concern' due to its large population and wide range."
            },
            {
                id: 6,
                type: "multiple-choice",
                question: "What is the primary cause of bird population decline in North America?",
                options: [
                    "Hunting",
                    "Habitat loss and degradation",
                    "Climate change",
                    "Invasive species"
                ],
                correct: 1,
                explanation: "Habitat loss and degradation is the primary cause of bird population decline, affecting nesting, feeding, and migration."
            },
            {
                id: 7,
                type: "multiple-choice",
                question: "Which bird adaptation allows for efficient flight at high altitudes?",
                options: [
                    "Larger wingspan",
                    "Hollow bones with air sacs",
                    "Thicker feathers",
                    "Stronger leg muscles"
                ],
                correct: 1,
                explanation: "Hollow bones with air sacs reduce weight and provide oxygen storage for efficient high-altitude flight."
            },
            {
                id: 8,
                type: "multiple-choice",
                question: "What is the purpose of a bird's gizzard?",
                options: [
                    "Sound production",
                    "Food storage",
                    "Mechanical digestion",
                    "Water absorption"
                ],
                correct: 2,
                explanation: "The gizzard is a muscular organ that grinds food mechanically, especially important for birds that eat seeds."
            },
            {
                id: 9,
                type: "multiple-choice",
                question: "Which factor most influences bird migration routes?",
                options: [
                    "Temperature alone",
                    "Food availability and weather patterns",
                    "Day length only",
                    "Human population density"
                ],
                correct: 1,
                explanation: "Migration routes are primarily influenced by food availability and weather patterns, creating optimal stopover sites."
            },
            {
                id: 10,
                type: "multiple-choice",
                question: "What is the primary function of a bird's preen gland?",
                options: [
                    "Temperature regulation",
                    "Oil production for feather maintenance",
                    "Waterproofing",
                    "All of the above"
                ],
                correct: 3,
                explanation: "The preen gland produces oil that birds use to maintain, waterproof, and regulate temperature through their feathers."
            },
            {
                id: 11,
                type: "multiple-choice",
                question: "Which bird behavior is most indicative of territorial defense?",
                options: [
                    "Singing at dawn",
                    "Aggressive displays and chases",
                    "Nest building",
                    "Feeding in groups"
                ],
                correct: 1,
                explanation: "Aggressive displays and chases are the most direct indicators of territorial defense behavior."
            },
            {
                id: 12,
                type: "multiple-choice",
                question: "What is the primary advantage of altricial chicks?",
                options: [
                    "Early independence",
                    "Parental care and protection",
                    "Large size at hatching",
                    "Ability to fly immediately"
                ],
                correct: 1,
                explanation: "Altricial chicks receive extensive parental care and protection, allowing for more complex development."
            },
            {
                id: 13,
                type: "multiple-choice",
                question: "Which conservation strategy is most effective for migratory birds?",
                options: [
                    "Single habitat protection",
                    "International cooperation across flyways",
                    "Captive breeding programs",
                    "Local population management"
                ],
                correct: 1,
                explanation: "International cooperation across flyways is essential for migratory bird conservation since they use multiple countries."
            },
            {
                id: 14,
                type: "multiple-choice",
                question: "What is the primary function of a bird's crop?",
                options: [
                    "Food storage and softening",
                    "Water absorption",
                    "Mechanical digestion",
                    "Waste elimination"
                ],
                correct: 0,
                explanation: "The crop is a storage organ that holds and softens food before it enters the stomach for digestion."
            },
            {
                id: 15,
                type: "multiple-choice",
                question: "Which factor is most critical for successful bird conservation?",
                options: [
                    "Individual species focus",
                    "Ecosystem-based approach",
                    "Captive breeding",
                    "Habitat fragmentation"
                ],
                correct: 1,
                explanation: "An ecosystem-based approach is most critical, as it addresses the interconnected needs of birds and their environments."
            }
        ]
    }
};

// Journal templates
const journalTemplates = {
    'field-observations': {
        title: "Field Observation Journal",
        description: "Record your outdoor bird identification experiences",
        steps: [
            {
                title: "Observation Setup",
                content: `
                    <div class="journal-step-content">
                        <h3>Setting Up Your Observation</h3>
                        <p>Before you begin observing birds, it's important to set up properly for the best experience.</p>
                        
                        <div class="form-group">
                            <label for="location">Observation Location:</label>
                            <input type="text" id="location" placeholder="e.g., Central Park, New York" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="date">Date:</label>
                            <input type="date" id="date" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="time">Start Time:</label>
                            <input type="time" id="time" required>
                        </div>
                        
                        <div class="form-group">
                            <label for="weather">Weather Conditions:</label>
                            <select id="weather" required>
                                <option value="">Select weather</option>
                                <option value="sunny">Sunny</option>
                                <option value="cloudy">Cloudy</option>
                                <option value="rainy">Rainy</option>
                                <option value="windy">Windy</option>
                                <option value="overcast">Overcast</option>
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="temperature">Temperature (°F):</label>
                            <input type="number" id="temperature" placeholder="e.g., 72" min="-50" max="120">
                        </div>
                    </div>
                `
            },
            {
                title: "Bird Sighting #1",
                content: `
                    <div class="journal-step-content">
                        <h3>First Bird Observation</h3>
                        <p>Record details about the first bird you observe today.</p>
                        
                        <div class="form-group">
                            <label for="bird1-species">Bird Species (if identified):</label>
                            <input type="text" id="bird1-species" placeholder="e.g., American Robin">
                        </div>
                        
                        <div class="form-group">
                            <label for="bird1-description">Physical Description:</label>
                            <textarea id="bird1-description" rows="4" placeholder="Describe size, colors, markings, beak shape, etc."></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="bird1-behavior">Behavior Observed:</label>
                            <textarea id="bird1-behavior" rows="3" placeholder="What was the bird doing? (feeding, flying, singing, etc.)"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="bird1-habitat">Habitat:</label>
                            <textarea id="bird1-habitat" rows="2" placeholder="Describe the environment where you saw this bird"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Bird Sighting #2",
                content: `
                    <div class="journal-step-content">
                        <h3>Second Bird Observation</h3>
                        <p>Record details about another bird you observe.</p>
                        
                        <div class="form-group">
                            <label for="bird2-species">Bird Species (if identified):</label>
                            <input type="text" id="bird2-species" placeholder="e.g., Blue Jay">
                        </div>
                        
                        <div class="form-group">
                            <label for="bird2-description">Physical Description:</label>
                            <textarea id="bird2-description" rows="4" placeholder="Describe size, colors, markings, beak shape, etc."></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="bird2-behavior">Behavior Observed:</label>
                            <textarea id="bird2-behavior" rows="3" placeholder="What was the bird doing? (feeding, flying, singing, etc.)"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="bird2-habitat">Habitat:</label>
                            <textarea id="bird2-habitat" rows="2" placeholder="Describe the environment where you saw this bird"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Reflection",
                content: `
                    <div class="journal-step-content">
                        <h3>Observation Reflection</h3>
                        <p>Reflect on your bird watching experience today.</p>
                        
                        <div class="form-group">
                            <label for="challenges">Challenges Faced:</label>
                            <textarea id="challenges" rows="3" placeholder="What was difficult about today's observations?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="successes">Successes:</label>
                            <textarea id="successes" rows="3" placeholder="What went well during your observations?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="learnings">Key Learnings:</label>
                            <textarea id="learnings" rows="4" placeholder="What new things did you learn about birds today?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="questions">Questions for Further Study:</label>
                            <textarea id="questions" rows="3" placeholder="What questions do you have about the birds you observed?"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Summary",
                content: `
                    <div class="journal-step-content">
                        <h3>Observation Summary</h3>
                        <p>Summarize your field observation experience.</p>
                        
                        <div class="form-group">
                            <label for="total-birds">Total Number of Birds Observed:</label>
                            <input type="number" id="total-birds" min="0" placeholder="e.g., 8">
                        </div>
                        
                        <div class="form-group">
                            <label for="species-count">Number of Different Species:</label>
                            <input type="number" id="species-count" min="0" placeholder="e.g., 5">
                        </div>
                        
                        <div class="form-group">
                            <label for="overall-experience">Overall Experience Rating (1-10):</label>
                            <input type="number" id="overall-experience" min="1" max="10" placeholder="e.g., 8">
                        </div>
                        
                        <div class="form-group">
                            <label for="future-goals">Goals for Next Observation:</label>
                            <textarea id="future-goals" rows="3" placeholder="What do you want to focus on next time?"></textarea>
                        </div>
                    </div>
                `
            }
        ]
    },
    'learning-reflection': {
        title: "Learning Reflection Journal",
        description: "Reflect on your bird identification learning journey",
        steps: [
            {
                title: "Learning Goals",
                content: `
                    <div class="journal-step-content">
                        <h3>Setting Learning Goals</h3>
                        <p>Think about what you want to achieve in your bird identification journey.</p>
                        
                        <div class="form-group">
                            <label for="short-term-goals">Short-term Goals (next month):</label>
                            <textarea id="short-term-goals" rows="3" placeholder="What do you want to learn in the next month?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="long-term-goals">Long-term Goals (next year):</label>
                            <textarea id="long-term-goals" rows="3" placeholder="What are your goals for the next year?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="specific-skills">Specific Skills to Develop:</label>
                            <textarea id="specific-skills" rows="4" placeholder="List specific bird identification skills you want to improve"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Progress Assessment",
                content: `
                    <div class="journal-step-content">
                        <h3>Assessing Your Progress</h3>
                        <p>Evaluate your current knowledge and skills.</p>
                        
                        <div class="form-group">
                            <label for="current-strengths">Current Strengths:</label>
                            <textarea id="current-strengths" rows="4" placeholder="What are you good at when it comes to bird identification?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="areas-improvement">Areas for Improvement:</label>
                            <textarea id="areas-improvement" rows="4" placeholder="What areas do you need to work on?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="confidence-level">Confidence Level (1-10):</label>
                            <input type="number" id="confidence-level" min="1" max="10" placeholder="e.g., 6">
                        </div>
                    </div>
                `
            },
            {
                title: "Learning Strategies",
                content: `
                    <div class="journal-step-content">
                        <h3>Learning Strategies</h3>
                        <p>Reflect on how you learn best and what strategies work for you.</p>
                        
                        <div class="form-group">
                            <label for="effective-methods">Most Effective Learning Methods:</label>
                            <textarea id="effective-methods" rows="4" placeholder="What methods help you learn bird identification best?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="challenges-learning">Learning Challenges:</label>
                            <textarea id="challenges-learning" rows="3" placeholder="What makes learning bird identification difficult for you?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="study-schedule">Study Schedule:</label>
                            <textarea id="study-schedule" rows="3" placeholder="How often do you study or practice bird identification?"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Achievements",
                content: `
                    <div class="journal-step-content">
                        <h3>Celebrating Achievements</h3>
                        <p>Recognize your accomplishments in bird identification.</p>
                        
                        <div class="form-group">
                            <label for="recent-achievements">Recent Achievements:</label>
                            <textarea id="recent-achievements" rows="4" placeholder="What have you accomplished recently in bird identification?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="proud-moments">Proud Moments:</label>
                            <textarea id="proud-moments" rows="3" placeholder="Describe moments when you felt proud of your bird identification skills"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="skill-milestones">Skill Milestones:</label>
                            <textarea id="skill-milestones" rows="3" placeholder="What specific skills have you mastered or improved?"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Future Planning",
                content: `
                    <div class="journal-step-content">
                        <h3>Planning for the Future</h3>
                        <p>Plan your continued learning journey in bird identification.</p>
                        
                        <div class="form-group">
                            <label for="next-steps">Next Steps in Learning:</label>
                            <textarea id="next-steps" rows="4" placeholder="What are your next steps in your bird identification journey?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="resources-needed">Resources Needed:</label>
                            <textarea id="resources-needed" rows="3" placeholder="What resources or tools do you need to continue learning?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="support-system">Support System:</label>
                            <textarea id="support-system" rows="3" placeholder="Who or what helps support your learning?"></textarea>
                        </div>
                    </div>
                `
            }
        ]
    },
    'conservation-awareness': {
        title: "Conservation Awareness Journal",
        description: "Explore environmental stewardship and conservation concepts",
        steps: [
            {
                title: "Environmental Awareness",
                content: `
                    <div class="journal-step-content">
                        <h3>Environmental Awareness Assessment</h3>
                        <p>Reflect on your current understanding of environmental issues affecting birds.</p>
                        
                        <div class="form-group">
                            <label for="environmental-concerns">Environmental Concerns You're Aware Of:</label>
                            <textarea id="environmental-concerns" rows="4" placeholder="What environmental issues do you know about that affect birds?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="local-environment">Local Environmental Issues:</label>
                            <textarea id="local-environment" rows="3" placeholder="What environmental challenges exist in your local area?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="bird-habitats">Bird Habitat Observations:</label>
                            <textarea id="bird-habitats" rows="4" placeholder="Describe the habitats where you observe birds in your area"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Conservation Actions",
                content: `
                    <div class="journal-step-content">
                        <h3>Personal Conservation Actions</h3>
                        <p>Think about actions you can take to help bird conservation.</p>
                        
                        <div class="form-group">
                            <label for="current-actions">Current Conservation Actions:</label>
                            <textarea id="current-actions" rows="4" placeholder="What are you already doing to help birds and the environment?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="new-actions">New Actions to Consider:</label>
                            <textarea id="new-actions" rows="4" placeholder="What new conservation actions could you take?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="barriers">Barriers to Conservation:</label>
                            <textarea id="barriers" rows="3" placeholder="What prevents you from taking more conservation actions?"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Community Impact",
                content: `
                    <div class="journal-step-content">
                        <h3>Community and Broader Impact</h3>
                        <p>Consider how your actions can influence others and create broader change.</p>
                        
                        <div class="form-group">
                            <label for="community-involvement">Community Involvement:</label>
                            <textarea id="community-involvement" rows="4" placeholder="How can you involve your community in bird conservation?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="education-others">Educating Others:</label>
                            <textarea id="education-others" rows="3" placeholder="How can you share your knowledge about birds with others?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="advocacy">Advocacy Opportunities:</label>
                            <textarea id="advocacy" rows="3" placeholder="What advocacy opportunities exist in your area?"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Action Planning",
                content: `
                    <div class="journal-step-content">
                        <h3>Creating an Action Plan</h3>
                        <p>Develop a concrete plan for your conservation efforts.</p>
                        
                        <div class="form-group">
                            <label for="immediate-actions">Immediate Actions (next week):</label>
                            <textarea id="immediate-actions" rows="3" placeholder="What can you do this week to help birds?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="monthly-goals">Monthly Goals:</label>
                            <textarea id="monthly-goals" rows="3" placeholder="What conservation goals do you have for this month?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="yearly-vision">Yearly Vision:</label>
                            <textarea id="yearly-vision" rows="4" placeholder="What do you hope to achieve in conservation over the next year?"></textarea>
                        </div>
                    </div>
                `
            },
            {
                title: "Reflection and Commitment",
                content: `
                    <div class="journal-step-content">
                        <h3>Final Reflection and Commitment</h3>
                        <p>Reflect on your conservation awareness journey and make commitments.</p>
                        
                        <div class="form-group">
                            <label for="key-insights">Key Insights:</label>
                            <textarea id="key-insights" rows="4" placeholder="What are the most important things you've learned about conservation?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="personal-commitment">Personal Commitment:</label>
                            <textarea id="personal-commitment" rows="3" placeholder="What commitment are you making to bird conservation?"></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label for="motivation">What Motivates You:</label>
                            <textarea id="motivation" rows="3" placeholder="What motivates you to care about bird conservation?"></textarea>
                        </div>
                    </div>
                `
            }
        ]
    }
};

// Global variables
let currentQuiz = null;
let currentJournal = null;
let currentQuestionIndex = 0;
let currentJournalStep = 0;
let quizAnswers = [];
let journalData = {};

// Initialize assessment tools
document.addEventListener('DOMContentLoaded', function() {
    console.log('Assessment Tools loaded successfully');
    
    // Set default date for journal entries
    const today = new Date().toISOString().split('T')[0];
    document.addEventListener('change', function(e) {
        if (e.target.type === 'date' && !e.target.value) {
            e.target.value = today;
        }
    });
});

// Quiz functions
function startQuiz(level) {
    console.log('Starting quiz for level:', level);
    currentQuiz = level;
    currentQuestionIndex = 0;
    quizAnswers = [];
    
    const quiz = quizData[level];
    console.log('Quiz data:', quiz);
    
    if (!quiz) {
        console.error('Quiz data not found for level:', level);
        alert('Quiz data not found. Please try again.');
        return;
    }
    
    document.getElementById('quizModal').style.display = 'block';
    
    // Update modal header - add title if it doesn't exist
    let titleElement = document.querySelector('.quiz-modal-header h2');
    if (!titleElement) {
        const progressElement = document.querySelector('.quiz-progress');
        const newTitle = document.createElement('h2');
        newTitle.style.margin = '0 0 1rem 0';
        newTitle.style.fontSize = '1.5rem';
        newTitle.style.fontWeight = '600';
        newTitle.style.color = 'var(--text-color)';
        newTitle.textContent = quiz.title;
        progressElement.parentNode.insertBefore(newTitle, progressElement);
    } else {
        titleElement.textContent = quiz.title;
    }
    
    showQuestion();
}

function showQuestion() {
    console.log('Showing question for quiz:', currentQuiz, 'index:', currentQuestionIndex);
    const quiz = quizData[currentQuiz];
    const question = quiz.questions[currentQuestionIndex];
    const content = document.getElementById('quizContent');
    
    console.log('Quiz:', quiz);
    console.log('Question:', question);
    console.log('Content element:', content);
    
    // Update progress
    const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100;
    document.getElementById('quizProgress').style.width = progress + '%';
    document.getElementById('progressText').textContent = `Question ${currentQuestionIndex + 1} of ${quiz.questions.length}`;
    
    let questionHTML = `
        <div class="question-container">
            <h3 class="question-title">${question.question}</h3>
    `;
    
    if (question.image) {
        questionHTML += `<img src="${question.image}" alt="Bird image" class="question-image">`;
    }
    
    if (question.audio) {
        questionHTML += `
            <div class="audio-container">
                <audio controls class="question-audio">
                    <source src="${question.audio}" type="audio/mpeg">
                    Your browser does not support the audio element.
                </audio>
            </div>
        `;
    }
    
    questionHTML += `
        <div class="options-container">
    `;
    
    question.options.forEach((option, index) => {
        questionHTML += `
            <button class="option-btn" onclick="selectAnswer(${index})" data-option="${index}">
                ${option}
            </button>
        `;
    });
    
    questionHTML += `
        </div>
        <div class="question-navigation">
            <button class="nav-btn" onclick="previousQuestion()" ${currentQuestionIndex === 0 ? 'disabled' : ''}>Previous</button>
            <button class="nav-btn primary" onclick="nextQuestion()" disabled id="nextBtn">Next</button>
        </div>
    `;
    
    content.innerHTML = questionHTML;
}

function selectAnswer(optionIndex) {
    // Remove previous selection
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Add selection to clicked option
    document.querySelector(`[data-option="${optionIndex}"]`).classList.add('selected');
    
    // Enable next button
    document.getElementById('nextBtn').disabled = false;
    
    // Store answer
    quizAnswers[currentQuestionIndex] = optionIndex;
}

function nextQuestion() {
    const quiz = quizData[currentQuiz];
    
    if (currentQuestionIndex < quiz.questions.length - 1) {
        currentQuestionIndex++;
        showQuestion();
    } else {
        showQuizResults();
    }
}

function previousQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showQuestion();
        
        // Restore previous answer if exists
        if (quizAnswers[currentQuestionIndex] !== undefined) {
            setTimeout(() => {
                selectAnswer(quizAnswers[currentQuestionIndex]);
            }, 100);
        }
    }
}

function showQuizResults() {
    const quiz = quizData[currentQuiz];
    let correctAnswers = 0;
    
    quiz.questions.forEach((question, index) => {
        if (quizAnswers[index] === question.correct) {
            correctAnswers++;
        }
    });
    
    const percentage = Math.round((correctAnswers / quiz.questions.length) * 100);
    const content = document.getElementById('quizContent');
    
    content.innerHTML = `
        <div class="quiz-results">
            <div class="results-header">
                <h2>Quiz Complete!</h2>
                <div class="score-circle">
                    <div class="score-percentage">${percentage}%</div>
                    <div class="score-label">Score</div>
                </div>
            </div>
            
            <div class="results-summary">
                <p>You answered ${correctAnswers} out of ${quiz.questions.length} questions correctly.</p>
                <div class="results-breakdown">
                    <div class="breakdown-item">
                        <span class="breakdown-label">Correct:</span>
                        <span class="breakdown-value correct">${correctAnswers}</span>
                    </div>
                    <div class="breakdown-item">
                        <span class="breakdown-label">Incorrect:</span>
                        <span class="breakdown-value incorrect">${quiz.questions.length - correctAnswers}</span>
                    </div>
                </div>
            </div>
            
            <div class="detailed-results">
                <h3>Question Review</h3>
                ${quiz.questions.map((question, index) => {
                    const userAnswer = quizAnswers[index];
                    const isCorrect = userAnswer === question.correct;
                    return `
                        <div class="question-review ${isCorrect ? 'correct' : 'incorrect'}">
                            <div class="review-header">
                                <span class="question-number">Q${index + 1}</span>
                                <span class="review-status">${isCorrect ? '✓ Correct' : '✗ Incorrect'}</span>
                            </div>
                            <p class="review-question">${question.question}</p>
                            <div class="review-answers">
                                <div class="user-answer">Your answer: ${question.options[userAnswer] || 'Not answered'}</div>
                                <div class="correct-answer">Correct answer: ${question.options[question.correct]}</div>
                            </div>
                            <div class="explanation">${question.explanation}</div>
                        </div>
                    `;
                }).join('')}
            </div>
            
            <div class="results-actions">
                <button class="action-btn secondary" onclick="downloadQuizPDF()">Download Results PDF</button>
                <button class="action-btn primary" onclick="closeQuiz()">Close</button>
            </div>
        </div>
    `;
}

function closeQuiz() {
    document.getElementById('quizModal').style.display = 'none';
    currentQuiz = null;
    currentQuestionIndex = 0;
    quizAnswers = [];
}

// Journal functions
function startJournal(type) {
    currentJournal = type;
    currentJournalStep = 0;
    journalData = {};
    
    const journal = journalTemplates[type];
    document.getElementById('journalModal').style.display = 'block';
    
    // Update modal header
    document.getElementById('journalTitle').textContent = journal.title;
    
    showJournalStep();
}

function showJournalStep() {
    const journal = journalTemplates[currentJournal];
    const step = journal.steps[currentJournalStep];
    const content = document.getElementById('journalContent');
    
    // Update progress
    document.getElementById('journalStep').textContent = `Step ${currentJournalStep + 1} of ${journal.steps.length}`;
    
    content.innerHTML = `
        <div class="journal-step-container">
            <div class="step-header">
                <h3>${step.title}</h3>
            </div>
            ${step.content}
            <div class="journal-navigation">
                <button class="nav-btn" onclick="previousJournalStep()" ${currentJournalStep === 0 ? 'disabled' : ''}>Previous</button>
                <button class="nav-btn primary" onclick="nextJournalStep()">${currentJournalStep === journal.steps.length - 1 ? 'Complete Journal' : 'Next'}</button>
            </div>
        </div>
    `;
}

function nextJournalStep() {
    // Save current step data
    saveJournalStepData();
    
    const journal = journalTemplates[currentJournal];
    
    if (currentJournalStep < journal.steps.length - 1) {
        currentJournalStep++;
        showJournalStep();
    } else {
        showJournalResults();
    }
}

function previousJournalStep() {
    if (currentJournalStep > 0) {
        currentJournalStep--;
        showJournalStep();
        
        // Restore previous data if exists
        restoreJournalStepData();
    }
}

function saveJournalStepData() {
    const inputs = document.querySelectorAll('#journalContent input, #journalContent textarea, #journalContent select');
    const stepData = {};
    
    inputs.forEach(input => {
        if (input.value.trim() !== '') {
            stepData[input.id] = input.value;
        }
    });
    
    journalData[`step${currentJournalStep + 1}`] = stepData;
}

function restoreJournalStepData() {
    const stepData = journalData[`step${currentJournalStep + 1}`];
    if (stepData) {
        Object.keys(stepData).forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.value = stepData[id];
            }
        });
    }
}

function showJournalResults() {
    const content = document.getElementById('journalContent');
    
    content.innerHTML = `
        <div class="journal-results">
            <div class="results-header">
                <h2>Journal Complete!</h2>
                <p>Your reflection journal has been completed. You can download a PDF copy for your records.</p>
            </div>
            
            <div class="results-actions">
                <button class="action-btn secondary" onclick="downloadJournalPDF()">Download Journal PDF</button>
                <button class="action-btn primary" onclick="closeJournal()">Close</button>
            </div>
        </div>
    `;
}

function closeJournal() {
    document.getElementById('journalModal').style.display = 'none';
    currentJournal = null;
    currentJournalStep = 0;
    journalData = {};
}

// PDF Download functions
function downloadQuizPDF() {
    const quiz = quizData[currentQuiz];
    const correctAnswers = quizAnswers.filter((answer, index) => answer === quiz.questions[index].correct).length;
    const percentage = Math.round((correctAnswers / quiz.questions.length) * 100);
    
    // Create PDF content
    const pdfContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${quiz.title} - Results</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .score { font-size: 24px; font-weight: bold; color: #2e7d32; }
                .question { margin-bottom: 20px; padding: 15px; border: 1px solid #ddd; }
                .correct { background-color: #e8f5e8; }
                .incorrect { background-color: #ffebee; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${quiz.title}</h1>
                <p>Student: _____________________</p>
                <p>Date: _____________________</p>
                <div class="score">Score: ${percentage}% (${correctAnswers}/${quiz.questions.length})</div>
            </div>
            
            ${quiz.questions.map((question, index) => {
                const userAnswer = quizAnswers[index];
                const isCorrect = userAnswer === question.correct;
                return `
                    <div class="question ${isCorrect ? 'correct' : 'incorrect'}">
                        <h3>Question ${index + 1}</h3>
                        <p><strong>Question:</strong> ${question.question}</p>
                        <p><strong>Your Answer:</strong> ${question.options[userAnswer] || 'Not answered'}</p>
                        <p><strong>Correct Answer:</strong> ${question.options[question.correct]}</p>
                        <p><strong>Explanation:</strong> ${question.explanation}</p>
                    </div>
                `;
            }).join('')}
        </body>
        </html>
    `;
    
    // Create and download PDF
    const blob = new Blob([pdfContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${quiz.title.replace(/\s+/g, '_')}_Results.html`;
    a.click();
    URL.revokeObjectURL(url);
}

function downloadJournalPDF() {
    const journal = journalTemplates[currentJournal];
    
    // Create PDF content
    const pdfContent = `
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <title>${journal.title}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                .header { text-align: center; margin-bottom: 30px; }
                .section { margin-bottom: 30px; }
                .section h3 { color: #2e7d32; border-bottom: 2px solid #2e7d32; padding-bottom: 5px; }
                .response { margin: 10px 0; padding: 10px; background-color: #f5f5f5; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${journal.title}</h1>
                <p>Student: _____________________</p>
                <p>Date: _____________________</p>
                <p>Class: _____________________</p>
            </div>
            
            ${journal.steps.map((step, index) => {
                const stepData = journalData[`step${index + 1}`] || {};
                return `
                    <div class="section">
                        <h3>${step.title}</h3>
                        ${Object.keys(stepData).map(key => `
                            <div class="response">
                                <strong>${key.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}:</strong><br>
                                ${stepData[key]}
                            </div>
                        `).join('')}
                    </div>
                `;
            }).join('')}
        </body>
        </html>
    `;
    
    // Create and download PDF
    const blob = new Blob([pdfContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${journal.title.replace(/\s+/g, '_')}.html`;
    a.click();
    URL.revokeObjectURL(url);
}

// Additional PDF download functions for static resources
function downloadPDF(type) {
    // This would typically link to actual PDF files
    // For now, we'll create placeholder functionality
    const pdfNames = {
        'beginner-quiz': 'Beginner_Bird_Identification_Quiz.pdf',
        'intermediate-quiz': 'Intermediate_Bird_Identification_Quiz.pdf',
        'advanced-quiz': 'Advanced_Bird_Identification_Quiz.pdf',
        'field-journal': 'Field_Observation_Journal_Template.pdf',
        'learning-journal': 'Learning_Reflection_Journal_Template.pdf',
        'conservation-journal': 'Conservation_Awareness_Journal_Template.pdf',
        'quiz-rubric': 'Quiz_Assessment_Rubric.pdf',
        'journal-rubric': 'Journal_Assessment_Rubric.pdf',
        'participation-rubric': 'Participation_Assessment_Rubric.pdf'
    };
    
    const filename = pdfNames[type] || 'Assessment_Resource.pdf';
    alert(`Download functionality for ${filename} would be implemented here. This would typically link to actual PDF files hosted on the server.`);
}

// Export functions to global scope
window.startQuiz = startQuiz;
window.startJournal = startJournal;
window.selectAnswer = selectAnswer;
window.nextQuestion = nextQuestion;
window.previousQuestion = previousQuestion;
window.closeQuiz = closeQuiz;
window.nextJournalStep = nextJournalStep;
window.previousJournalStep = previousJournalStep;
window.closeJournal = closeJournal;
window.downloadQuizPDF = downloadQuizPDF;
window.downloadJournalPDF = downloadJournalPDF;
window.downloadPDF = downloadPDF;
