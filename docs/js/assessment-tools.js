/**
 * Assessment Tools System
 * Comprehensive quiz and journal system for educators
 */

class AssessmentTools {
    constructor() {
        this.currentQuiz = null;
        this.currentQuestionIndex = 0;
        this.quizAnswers = {};
        this.quizScore = 0;
        this.quizResults = {};
        this.journalEntries = {};
        
        this.initializeQuizzes();
        this.initializeJournal();
    }

    initializeQuizzes() {
        this.quizzes = {
            'bird-identification': {
                title: 'Bird Identification Knowledge Quiz',
                description: 'Test your knowledge of bird identification, behavior, and ecology',
                questions: [
                    {
                        id: 1,
                        text: 'Which of the following is the most reliable way to identify a bird species?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Color alone', correct: false },
                            { id: 'b', text: 'Size and shape', correct: true },
                            { id: 'c', text: 'Location only', correct: false },
                            { id: 'd', text: 'Time of day', correct: false }
                        ],
                        explanation: 'Size and shape are the most reliable identification features because they remain consistent regardless of lighting, age, or season.',
                        points: 10
                    },
                    {
                        id: 2,
                        text: 'What is the primary purpose of bird songs and calls?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'To attract mates', correct: false },
                            { id: 'b', text: 'To defend territory', correct: false },
                            { id: 'c', text: 'To communicate with other birds', correct: false },
                            { id: 'd', text: 'All of the above', correct: true }
                        ],
                        explanation: 'Bird songs and calls serve multiple purposes including attracting mates, defending territory, and communicating with other birds.',
                        points: 10
                    },
                    {
                        id: 3,
                        text: 'Which habitat type typically supports the greatest diversity of bird species?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Urban areas', correct: false },
                            { id: 'b', text: 'Agricultural fields', correct: false },
                            { id: 'c', text: 'Forests', correct: true },
                            { id: 'd', text: 'Deserts', correct: false }
                        ],
                        explanation: 'Forests provide diverse vertical layers, food sources, and nesting sites, supporting the greatest variety of bird species.',
                        points: 10
                    },
                    {
                        id: 4,
                        text: 'What is migration?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Moving from one tree to another', correct: false },
                            { id: 'b', text: 'Seasonal movement between breeding and wintering areas', correct: true },
                            { id: 'c', text: 'Flying in circles', correct: false },
                            { id: 'd', text: 'Building a new nest', correct: false }
                        ],
                        explanation: 'Migration is the seasonal movement of birds between their breeding grounds and wintering areas, often covering thousands of miles.',
                        points: 10
                    },
                    {
                        id: 5,
                        text: 'Which of the following is NOT a field mark used in bird identification?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Wing bars', correct: false },
                            { id: 'b', text: 'Eye rings', correct: false },
                            { id: 'c', text: 'Bill shape', correct: false },
                            { id: 'd', text: 'Feather color in sunlight', correct: true }
                        ],
                        explanation: 'Field marks are consistent physical characteristics like wing bars, eye rings, and bill shape. Feather color in sunlight can be misleading due to lighting conditions.',
                        points: 10
                    },
                    {
                        id: 6,
                        text: 'What is the best time of day to observe birds?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Midday', correct: false },
                            { id: 'b', text: 'Early morning and late afternoon', correct: true },
                            { id: 'c', text: 'Night', correct: false },
                            { id: 'd', text: 'Any time', correct: false }
                        ],
                        explanation: 'Early morning and late afternoon are optimal because birds are most active during these times, feeding and engaging in territorial behaviors.',
                        points: 10
                    },
                    {
                        id: 7,
                        text: 'What does "juvenile" mean in bird identification?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'A young bird in its first year', correct: true },
                            { id: 'b', text: 'A small bird', correct: false },
                            { id: 'c', text: 'A bird that cannot fly', correct: false },
                            { id: 'd', text: 'A bird in winter plumage', correct: false }
                        ],
                        explanation: 'A juvenile bird is one in its first year of life, often with different plumage patterns than adult birds of the same species.',
                        points: 10
                    },
                    {
                        id: 8,
                        text: 'Which sense do birds rely on most heavily for navigation during migration?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Sight', correct: false },
                            { id: 'b', text: 'Hearing', correct: false },
                            { id: 'c', text: 'Magnetic fields', correct: true },
                            { id: 'd', text: 'Smell', correct: false }
                        ],
                        explanation: 'Birds have magnetite in their beaks and can sense Earth\'s magnetic fields, which they use as a primary navigation tool during migration.',
                        points: 10
                    },
                    {
                        id: 9,
                        text: 'What is the purpose of bird banding?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Decoration', correct: false },
                            { id: 'b', text: 'Tracking individual birds for research', correct: true },
                            { id: 'c', text: 'Protection from predators', correct: false },
                            { id: 'd', text: 'Identification by other birds', correct: false }
                        ],
                        explanation: 'Bird banding involves placing small, numbered bands on birds to track their movements, behavior, and survival for scientific research.',
                        points: 10
                    },
                    {
                        id: 10,
                        text: 'Which of the following is a key characteristic of raptors (birds of prey)?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Sharp, curved talons', correct: true },
                            { id: 'b', text: 'Bright colors', correct: false },
                            { id: 'c', text: 'Small size', correct: false },
                            { id: 'd', text: 'Long legs', correct: false }
                        ],
                        explanation: 'Raptors are characterized by sharp, curved talons used for grasping and killing prey, along with excellent eyesight and hooked beaks.',
                        points: 10
                    },
                    {
                        id: 11,
                        text: 'What is the difference between a bird song and a bird call?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Songs are longer and more complex, calls are shorter and simpler', correct: true },
                            { id: 'b', text: 'Songs are only for males, calls are for females', correct: false },
                            { id: 'c', text: 'There is no difference', correct: false },
                            { id: 'd', text: 'Songs are louder than calls', correct: false }
                        ],
                        explanation: 'Bird songs are typically longer, more complex, and musical, used for territory defense and attracting mates. Calls are shorter, simpler sounds used for communication.',
                        points: 10
                    },
                    {
                        id: 12,
                        text: 'What is the primary threat to bird populations today?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Natural predators', correct: false },
                            { id: 'b', text: 'Habitat loss', correct: true },
                            { id: 'c', text: 'Weather', correct: false },
                            { id: 'd', text: 'Disease', correct: false }
                        ],
                        explanation: 'Habitat loss due to human development, deforestation, and urbanization is the primary threat to bird populations worldwide.',
                        points: 10
                    },
                    {
                        id: 13,
                        text: 'What does "endemic" mean when referring to bird species?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Very rare', correct: false },
                            { id: 'b', text: 'Found only in a specific geographic area', correct: true },
                            { id: 'c', text: 'Extinct', correct: false },
                            { id: 'd', text: 'Migratory', correct: false }
                        ],
                        explanation: 'An endemic species is one that is naturally found only in a specific geographic area and nowhere else in the world.',
                        points: 10
                    },
                    {
                        id: 14,
                        text: 'What is the purpose of bird courtship displays?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'To show dominance', correct: false },
                            { id: 'b', text: 'To attract a mate and demonstrate fitness', correct: true },
                            { id: 'c', text: 'To defend territory', correct: false },
                            { id: 'd', text: 'To find food', correct: false }
                        ],
                        explanation: 'Courtship displays are elaborate behaviors used to attract mates and demonstrate the individual\'s health, strength, and genetic fitness.',
                        points: 10
                    },
                    {
                        id: 15,
                        text: 'What is the most important thing to remember when birdwatching?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Get as close as possible', correct: false },
                            { id: 'b', text: 'Make loud noises to attract birds', correct: false },
                            { id: 'c', text: 'Respect the birds and their habitat', correct: true },
                            { id: 'd', text: 'Take photos of every bird', correct: false }
                        ],
                        explanation: 'The most important principle in birdwatching is to respect the birds and their habitat, keeping a safe distance and not disturbing their natural behaviors.',
                        points: 10
                    }
                ],
                totalPoints: 150,
                passingScore: 105
            },
            'scientific-method': {
                title: 'Scientific Method & Inquiry Quiz',
                description: 'Test your understanding of scientific thinking and the scientific method',
                questions: [
                    {
                        id: 1,
                        text: 'What is the first step in the scientific method?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Form a hypothesis', correct: false },
                            { id: 'b', text: 'Make observations', correct: true },
                            { id: 'c', text: 'Conduct an experiment', correct: false },
                            { id: 'd', text: 'Analyze data', correct: false }
                        ],
                        explanation: 'The scientific method begins with making observations about the natural world, which leads to questions and further investigation.',
                        points: 10
                    },
                    {
                        id: 2,
                        text: 'A hypothesis should be:',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Testable and falsifiable', correct: true },
                            { id: 'b', text: 'Always correct', correct: false },
                            { id: 'c', text: 'Based on opinions', correct: false },
                            { id: 'd', text: 'Impossible to test', correct: false }
                        ],
                        explanation: 'A good hypothesis must be testable through experimentation and potentially falsifiable if the evidence doesn\'t support it.',
                        points: 10
                    },
                    {
                        id: 3,
                        text: 'What is the purpose of a control group in an experiment?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'To make the experiment more expensive', correct: false },
                            { id: 'b', text: 'To provide a baseline for comparison', correct: true },
                            { id: 'c', text: 'To ensure the hypothesis is correct', correct: false },
                            { id: 'd', text: 'To make the results more confusing', correct: false }
                        ],
                        explanation: 'A control group provides a baseline for comparison by not receiving the experimental treatment, helping isolate the effect of the variable being tested.',
                        points: 10
                    },
                    {
                        id: 4,
                        text: 'What is peer review?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Scientists reviewing each other\'s work', correct: true },
                            { id: 'b', text: 'Students reviewing teacher\'s work', correct: false },
                            { id: 'c', text: 'Public opinion on science', correct: false },
                            { id: 'd', text: 'Government approval of research', correct: false }
                        ],
                        explanation: 'Peer review is the process where other scientists in the same field evaluate research before it is published, ensuring quality and accuracy.',
                        points: 10
                    },
                    {
                        id: 5,
                        text: 'What is the difference between correlation and causation?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'There is no difference', correct: false },
                            { id: 'b', text: 'Correlation means one causes the other, causation means they happen together', correct: false },
                            { id: 'c', text: 'Correlation means they happen together, causation means one causes the other', correct: true },
                            { id: 'd', text: 'Both mean the same thing', correct: false }
                        ],
                        explanation: 'Correlation means two events happen together, but causation means one event directly causes the other. Correlation does not imply causation.',
                        points: 10
                    },
                    {
                        id: 6,
                        text: 'What is a variable in an experiment?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Something that changes or can be changed', correct: true },
                            { id: 'b', text: 'Something that stays the same', correct: false },
                            { id: 'c', text: 'The conclusion of the experiment', correct: false },
                            { id: 'd', text: 'The equipment used', correct: false }
                        ],
                        explanation: 'A variable is any factor that can change or be changed in an experiment, including independent variables (manipulated) and dependent variables (measured).',
                        points: 10
                    },
                    {
                        id: 7,
                        text: 'What should you do if your experiment doesn\'t support your hypothesis?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Ignore the results', correct: false },
                            { id: 'b', text: 'Change the data to fit your hypothesis', correct: false },
                            { id: 'c', text: 'Revise your hypothesis and test again', correct: true },
                            { id: 'd', text: 'Give up on science', correct: false }
                        ],
                        explanation: 'If results don\'t support your hypothesis, you should revise your hypothesis based on the new evidence and test again. This is how scientific knowledge advances.',
                        points: 10
                    },
                    {
                        id: 8,
                        text: 'What is the purpose of keeping detailed records during an experiment?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'To make the experiment longer', correct: false },
                            { id: 'b', text: 'To allow others to repeat and verify the work', correct: true },
                            { id: 'c', text: 'To impress the teacher', correct: false },
                            { id: 'd', text: 'To fill up notebooks', correct: false }
                        ],
                        explanation: 'Detailed records allow other scientists to repeat the experiment, verify results, and build upon the work, which is essential for scientific progress.',
                        points: 10
                    },
                    {
                        id: 9,
                        text: 'What is bias in scientific research?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'A type of microscope', correct: false },
                            { id: 'b', text: 'Prejudice that affects results', correct: true },
                            { id: 'c', text: 'A statistical method', correct: false },
                            { id: 'd', text: 'The hypothesis', correct: false }
                        ],
                        explanation: 'Bias is prejudice or preconceived notions that can influence how experiments are designed, conducted, or interpreted, potentially affecting the validity of results.',
                        points: 10
                    },
                    {
                        id: 10,
                        text: 'What makes a good scientific question?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'It can be answered with yes or no', correct: false },
                            { id: 'b', text: 'It is testable and specific', correct: true },
                            { id: 'c', text: 'It has already been answered', correct: false },
                            { id: 'd', text: 'It is about something impossible', correct: false }
                        ],
                        explanation: 'A good scientific question is specific, testable through experimentation or observation, and can lead to measurable results.',
                        points: 10
                    },
                    {
                        id: 11,
                        text: 'What is the purpose of replication in scientific research?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'To make experiments more expensive', correct: false },
                            { id: 'b', text: 'To confirm results and ensure reliability', correct: true },
                            { id: 'c', text: 'To make scientists famous', correct: false },
                            { id: 'd', text: 'To waste time', correct: false }
                        ],
                        explanation: 'Replication involves repeating experiments to confirm results and ensure they are reliable and not due to chance or error.',
                        points: 10
                    },
                    {
                        id: 12,
                        text: 'What is the difference between a theory and a hypothesis?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'A theory is proven, a hypothesis is just a guess', correct: false },
                            { id: 'b', text: 'A theory is well-supported by evidence, a hypothesis is a testable prediction', correct: true },
                            { id: 'c', text: 'There is no difference', correct: false },
                            { id: 'd', text: 'A hypothesis is more important than a theory', correct: false }
                        ],
                        explanation: 'A theory is a well-supported explanation based on extensive evidence, while a hypothesis is a testable prediction that can be investigated.',
                        points: 10
                    }
                ],
                totalPoints: 120,
                passingScore: 84
            },
            'ecology-conservation': {
                title: 'Ecology & Conservation Quiz',
                description: 'Test your knowledge of ecosystems, habitats, and conservation principles',
                questions: [
                    {
                        id: 1,
                        text: 'What is an ecosystem?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Just the plants in an area', correct: false },
                            { id: 'b', text: 'A community of living organisms and their physical environment', correct: true },
                            { id: 'c', text: 'Only the animals in an area', correct: false },
                            { id: 'd', text: 'A type of bird', correct: false }
                        ],
                        explanation: 'An ecosystem includes all living organisms (plants, animals, microorganisms) and their physical environment (soil, water, air) interacting as a system.',
                        points: 10
                    },
                    {
                        id: 2,
                        text: 'What is the primary source of energy in most ecosystems?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Wind', correct: false },
                            { id: 'b', text: 'The sun', correct: true },
                            { id: 'c', text: 'Water', correct: false },
                            { id: 'd', text: 'Soil', correct: false }
                        ],
                        explanation: 'The sun is the primary source of energy for most ecosystems. Plants capture solar energy through photosynthesis, which then flows through the food web.',
                        points: 10
                    },
                    {
                        id: 3,
                        text: 'What is biodiversity?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'The variety of life in all its forms', correct: true },
                            { id: 'b', text: 'Only the number of bird species', correct: false },
                            { id: 'c', text: 'The size of an ecosystem', correct: false },
                            { id: 'd', text: 'The temperature of an area', correct: false }
                        ],
                        explanation: 'Biodiversity refers to the variety of life at all levels - genes, species, and ecosystems - and is essential for ecosystem health and resilience.',
                        points: 10
                    },
                    {
                        id: 4,
                        text: 'What is a food chain?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'A chain made of food', correct: false },
                            { id: 'b', text: 'A sequence showing how energy flows from producers to consumers', correct: true },
                            { id: 'c', text: 'A type of plant', correct: false },
                            { id: 'd', text: 'A bird migration route', correct: false }
                        ],
                        explanation: 'A food chain shows the linear sequence of who eats whom in an ecosystem, demonstrating how energy flows from producers (plants) to consumers (animals).',
                        points: 10
                    },
                    {
                        id: 5,
                        text: 'What is the role of decomposers in an ecosystem?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'To make the ecosystem smell bad', correct: false },
                            { id: 'b', text: 'To break down dead organisms and recycle nutrients', correct: true },
                            { id: 'c', text: 'To eat other animals', correct: false },
                            { id: 'd', text: 'To produce oxygen', correct: false }
                        ],
                        explanation: 'Decomposers break down dead organic matter, returning nutrients to the soil and making them available for plants, thus recycling materials in the ecosystem.',
                        points: 10
                    },
                    {
                        id: 6,
                        text: 'What is habitat fragmentation?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Building new habitats', correct: false },
                            { id: 'b', text: 'Breaking up large habitats into smaller, isolated pieces', correct: true },
                            { id: 'c', text: 'Making habitats more diverse', correct: false },
                            { id: 'd', text: 'Cleaning up habitats', correct: false }
                        ],
                        explanation: 'Habitat fragmentation occurs when large, continuous habitats are divided into smaller, isolated patches, often due to human development, which can threaten wildlife.',
                        points: 10
                    },
                    {
                        id: 7,
                        text: 'What is the greenhouse effect?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Plants growing in greenhouses', correct: false },
                            { id: 'b', text: 'Gases trapping heat in Earth\'s atmosphere', correct: true },
                            { id: 'c', text: 'A type of bird behavior', correct: false },
                            { id: 'd', text: 'The color of plants', correct: false }
                        ],
                        explanation: 'The greenhouse effect is the process by which certain gases in Earth\'s atmosphere trap heat, warming the planet. Some greenhouse effect is natural, but human activities have intensified it.',
                        points: 10
                    },
                    {
                        id: 8,
                        text: 'What is sustainable development?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'Development that meets present needs without compromising future generations', correct: true },
                            { id: 'b', text: 'Development that happens very quickly', correct: false },
                            { id: 'c', text: 'Development that only helps people', correct: false },
                            { id: 'd', text: 'Development that ignores the environment', correct: false }
                        ],
                        explanation: 'Sustainable development meets current human needs while preserving the environment and resources for future generations.',
                        points: 10
                    },
                    {
                        id: 9,
                        text: 'What is an invasive species?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'A species that is very large', correct: false },
                            { id: 'b', text: 'A non-native species that causes harm to the ecosystem', correct: true },
                            { id: 'c', text: 'A species that is endangered', correct: false },
                            { id: 'd', text: 'A species that is native to the area', correct: false }
                        ],
                        explanation: 'An invasive species is a non-native organism that establishes itself in a new environment and causes ecological or economic harm to native species and ecosystems.',
                        points: 10
                    },
                    {
                        id: 10,
                        text: 'What is the importance of wetlands?',
                        type: 'multiple-choice',
                        options: [
                            { id: 'a', text: 'They are only good for mosquitoes', correct: false },
                            { id: 'b', text: 'They provide habitat, filter water, and control flooding', correct: true },
                            { id: 'c', text: 'They are not important', correct: false },
                            { id: 'd', text: 'They are only important for ducks', correct: false }
                        ],
                        explanation: 'Wetlands are crucial ecosystems that provide habitat for many species, filter pollutants from water, control flooding, and support biodiversity.',
                        points: 10
                    }
                ],
                totalPoints: 100,
                passingScore: 70
            }
        };
    }

    initializeJournal() {
        this.journalPrompts = [
            {
                id: 'observation-skills',
                title: 'Observation Skills Reflection',
                prompt: 'Think about your experience identifying birds today. What specific features did you notice that helped you distinguish between different species? How did your observation skills improve throughout the activity?',
                guidance: 'Consider: field marks, behavior patterns, habitat preferences, size comparisons, and any challenges you faced.'
            },
            {
                id: 'scientific-thinking',
                title: 'Scientific Method Application',
                prompt: 'Describe how you used the scientific method during today\'s bird identification activity. What was your hypothesis about the mystery bird? How did you test it? What evidence led to your conclusion?',
                guidance: 'Think about: observation, hypothesis formation, evidence gathering, analysis, and conclusion drawing.'
            },
            {
                id: 'ecosystem-connections',
                title: 'Ecosystem Connections',
                prompt: 'Reflect on how birds are connected to their ecosystems. How do the birds you observed today depend on their habitat? What role do they play in their ecosystem? How might changes to their habitat affect them?',
                guidance: 'Consider: food sources, nesting requirements, migration patterns, and ecological relationships.'
            },
            {
                id: 'conservation-awareness',
                title: 'Conservation Awareness',
                prompt: 'What did you learn today that made you think about bird conservation? What threats do birds face in their natural habitats? What actions can individuals take to help protect birds and their ecosystems?',
                guidance: 'Think about: habitat loss, climate change, pollution, and personal actions that can make a difference.'
            },
            {
                id: 'personal-growth',
                title: 'Personal Learning Growth',
                prompt: 'How has your understanding of birds and nature changed through this experience? What surprised you most? What questions do you still have? How might this experience influence your future interactions with nature?',
                guidance: 'Reflect on: new knowledge gained, changed perspectives, remaining curiosities, and future learning goals.'
            }
        ];
    }

    openQuiz(quizType) {
        this.currentQuiz = this.quizzes[quizType];
        this.currentQuestionIndex = 0;
        this.quizAnswers = {};
        this.quizScore = 0;
        
        const modal = document.getElementById('quizModal');
        const title = document.getElementById('quizTitle');
        const content = document.getElementById('quizContent');
        
        title.textContent = this.currentQuiz.title;
        this.renderQuiz();
        
        modal.style.display = 'block';
    }

    renderQuiz() {
        const content = document.getElementById('quizContent');
        
        if (this.currentQuestionIndex < this.currentQuiz.questions.length) {
            this.renderQuestion();
        } else {
            this.renderResults();
        }
    }

    renderQuestion() {
        const content = document.getElementById('quizContent');
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        
        const progress = ((this.currentQuestionIndex + 1) / this.currentQuiz.questions.length) * 100;
        
        content.innerHTML = `
            <div class="quiz-progress">
                <span>Question ${this.currentQuestionIndex + 1} of ${this.currentQuiz.questions.length}</span>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <span>${this.currentQuiz.questions.length - this.currentQuestionIndex} remaining</span>
            </div>
            
            <div class="question-card">
                <div class="question-header">
                    <div class="question-number">Question ${this.currentQuestionIndex + 1}</div>
                    <div class="question-points">${question.points} points</div>
                </div>
                
                <div class="question-text">${question.text}</div>
                
                <div class="question-options">
                    ${question.options.map(option => `
                        <div class="option" onclick="assessmentTools.selectAnswer('${option.id}')">
                            <div class="option-input"></div>
                            <div class="option-text">${option.text}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="quiz-navigation">
                    <button class="btn btn-secondary" onclick="assessmentTools.previousQuestion()" ${this.currentQuestionIndex === 0 ? 'disabled' : ''}>
                        ← Previous
                    </button>
                    <button class="btn btn-primary" onclick="assessmentTools.nextQuestion()" id="nextBtn" disabled>
                        ${this.currentQuestionIndex === this.currentQuiz.questions.length - 1 ? 'Finish Quiz' : 'Next →'}
                    </button>
                </div>
            </div>
        `;
    }

    selectAnswer(optionId) {
        const question = this.currentQuiz.questions[this.currentQuestionIndex];
        this.quizAnswers[question.id] = optionId;
        
        // Update UI
        const options = document.querySelectorAll('.option');
        options.forEach(option => {
            option.classList.remove('selected');
            const input = option.querySelector('.option-input');
            input.classList.remove('checked');
        });
        
        const selectedOption = event.currentTarget;
        selectedOption.classList.add('selected');
        selectedOption.querySelector('.option-input').classList.add('checked');
        
        // Enable next button
        document.getElementById('nextBtn').disabled = false;
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.currentQuiz.questions.length - 1) {
            this.currentQuestionIndex++;
            this.renderQuiz();
        } else {
            this.calculateResults();
            this.renderResults();
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.renderQuiz();
        }
    }

    calculateResults() {
        this.quizScore = 0;
        this.quizResults = {
            correct: 0,
            incorrect: 0,
            unanswered: 0,
            totalPoints: this.currentQuiz.totalPoints,
            earnedPoints: 0
        };
        
        this.currentQuiz.questions.forEach(question => {
            const userAnswer = this.quizAnswers[question.id];
            if (!userAnswer) {
                this.quizResults.unanswered++;
            } else {
                const selectedOption = question.options.find(opt => opt.id === userAnswer);
                if (selectedOption && selectedOption.correct) {
                    this.quizResults.correct++;
                    this.quizResults.earnedPoints += question.points;
                } else {
                    this.quizResults.incorrect++;
                }
            }
        });
        
        this.quizScore = Math.round((this.quizResults.earnedPoints / this.currentQuiz.totalPoints) * 100);
    }

    renderResults() {
        const content = document.getElementById('quizContent');
        const percentage = this.quizScore;
        const passed = percentage >= (this.currentQuiz.passingScore / this.currentQuiz.totalPoints * 100);
        
        let performanceClass = 'score-needs-improvement';
        let performanceLevel = 'Needs Improvement';
        
        if (percentage >= 90) {
            performanceClass = 'score-excellent';
            performanceLevel = 'Excellent';
        } else if (percentage >= 80) {
            performanceClass = 'score-good';
            performanceLevel = 'Good';
        }
        
        content.innerHTML = `
            <div class="quiz-results">
                <div class="score-display ${performanceClass}">${percentage}%</div>
                <div class="performance-level">${performanceLevel}</div>
                <p>You scored ${this.quizResults.earnedPoints} out of ${this.currentQuiz.totalPoints} total points.</p>
                
                <div class="results-breakdown">
                    <div class="result-stat">
                        <div class="result-stat-value">${this.quizResults.correct}</div>
                        <div class="result-stat-label">Correct Answers</div>
                    </div>
                    <div class="result-stat">
                        <div class="result-stat-value">${this.quizResults.incorrect}</div>
                        <div class="result-stat-label">Incorrect Answers</div>
                    </div>
                    <div class="result-stat">
                        <div class="result-stat-value">${this.quizResults.unanswered}</div>
                        <div class="result-stat-label">Unanswered</div>
                    </div>
                </div>
                
                <div class="quiz-navigation">
                    <button class="btn btn-secondary" onclick="assessmentTools.retakeQuiz()">
                        Retake Quiz
                    </button>
                    <button class="btn btn-primary" onclick="assessmentTools.downloadQuizResults()">
                        Download Results
                    </button>
                    <button class="btn btn-secondary" onclick="assessmentTools.closeQuiz()">
                        Close
                    </button>
                </div>
            </div>
        `;
    }

    retakeQuiz() {
        this.currentQuestionIndex = 0;
        this.quizAnswers = {};
        this.renderQuiz();
    }

    downloadQuizResults() {
        const results = {
            quiz: this.currentQuiz.title,
            score: this.quizScore,
            percentage: this.quizScore,
            earnedPoints: this.quizResults.earnedPoints,
            totalPoints: this.currentQuiz.totalPoints,
            correct: this.quizResults.correct,
            incorrect: this.quizResults.incorrect,
            unanswered: this.quizResults.unanswered,
            date: new Date().toLocaleDateString(),
            answers: this.quizAnswers
        };
        
        this.generateQuizPDF(results);
    }

    generateQuizPDF(results) {
        const printWindow = window.open('', '_blank');
        const quizData = this.currentQuiz;
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${quizData.title} - Results</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #C0483A; padding-bottom: 20px; }
                    .score-section { background: #f5f5f5; padding: 20px; border-radius: 8px; margin-bottom: 30px; }
                    .results-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin: 20px 0; }
                    .result-box { background: white; padding: 15px; border-radius: 8px; text-align: center; border: 1px solid #ddd; }
                    .question-review { margin: 20px 0; }
                    .question { background: #f9f9f9; padding: 15px; border-radius: 8px; margin: 10px 0; }
                    .correct { border-left: 4px solid #4CAF50; }
                    .incorrect { border-left: 4px solid #f44336; }
                    .unanswered { border-left: 4px solid #FF9800; }
                    .explanation { background: #e3f2fd; padding: 10px; border-radius: 4px; margin-top: 10px; font-style: italic; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>${quizData.title}</h1>
                    <h2>Quiz Results Report</h2>
                    <p>Date: ${results.date}</p>
                </div>
                
                <div class="score-section">
                    <h2>Overall Performance</h2>
                    <div style="text-align: center; margin: 20px 0;">
                        <div style="font-size: 3em; font-weight: bold; color: #C0483A;">${results.percentage}%</div>
                        <p>${results.earnedPoints} out of ${results.totalPoints} points</p>
                    </div>
                    
                    <div class="results-grid">
                        <div class="result-box">
                            <div style="font-size: 2em; color: #4CAF50; font-weight: bold;">${results.correct}</div>
                            <div>Correct</div>
                        </div>
                        <div class="result-box">
                            <div style="font-size: 2em; color: #f44336; font-weight: bold;">${results.incorrect}</div>
                            <div>Incorrect</div>
                        </div>
                        <div class="result-box">
                            <div style="font-size: 2em; color: #FF9800; font-weight: bold;">${results.unanswered}</div>
                            <div>Unanswered</div>
                        </div>
                    </div>
                </div>
                
                <div class="question-review">
                    <h2>Question Review</h2>
                    ${quizData.questions.map(question => {
                        const userAnswer = results.answers[question.id];
                        const selectedOption = question.options.find(opt => opt.id === userAnswer);
                        const isCorrect = selectedOption && selectedOption.correct;
                        const isAnswered = !!userAnswer;
                        
                        let statusClass = 'unanswered';
                        let statusText = 'Unanswered';
                        
                        if (isAnswered) {
                            statusClass = isCorrect ? 'correct' : 'incorrect';
                            statusText = isCorrect ? 'Correct' : 'Incorrect';
                        }
                        
                        return `
                            <div class="question ${statusClass}">
                                <h3>Question ${question.id} - ${statusText}</h3>
                                <p><strong>${question.text}</strong></p>
                                ${question.options.map(option => `
                                    <div style="margin: 5px 0; ${option.correct ? 'background: #e8f5e8; padding: 5px; border-radius: 4px;' : ''} ${userAnswer === option.id ? 'font-weight: bold;' : ''}">
                                        ${option.id}) ${option.text} ${option.correct ? '✓' : ''}
                                    </div>
                                `).join('')}
                                <div class="explanation">
                                    <strong>Explanation:</strong> ${question.explanation}
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                
                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
                    <p>Generated by Robin Educational Platform</p>
                    <p>This report provides detailed feedback on quiz performance and learning opportunities.</p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }

    closeQuiz() {
        document.getElementById('quizModal').style.display = 'none';
    }

    openJournal() {
        const modal = document.getElementById('journalModal');
        const content = document.getElementById('journalContent');
        
        this.renderJournal();
        modal.style.display = 'block';
    }

    renderJournal() {
        const content = document.getElementById('journalContent');
        
        content.innerHTML = `
            <div class="journal-intro">
                <h3>Reflection Journal</h3>
                <p>Take time to reflect on your learning experience. Choose prompts that interest you and write thoughtful responses. Your reflections will help deepen your understanding and connect your learning to real-world applications.</p>
            </div>
            
            ${this.journalPrompts.map(prompt => `
                <div class="journal-prompt">
                    <h3>${prompt.title}</h3>
                    <p>${prompt.prompt}</p>
                    <p class="guidance"><strong>Guidance:</strong> ${prompt.guidance}</p>
                    <textarea 
                        class="journal-textarea" 
                        id="journal-${prompt.id}"
                        placeholder="Write your reflection here..."
                        onchange="assessmentTools.saveJournalEntry('${prompt.id}', this.value)"
                    >${this.journalEntries[prompt.id] || ''}</textarea>
                </div>
            `).join('')}
            
            <div class="journal-actions">
                <button class="btn btn-primary" onclick="assessmentTools.downloadJournal()">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7,10 12,15 17,10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Download Journal
                </button>
                <button class="btn btn-secondary" onclick="assessmentTools.clearJournal()">
                    Clear All
                </button>
            </div>
        `;
    }

    saveJournalEntry(promptId, value) {
        this.journalEntries[promptId] = value;
        localStorage.setItem('journalEntries', JSON.stringify(this.journalEntries));
    }

    downloadJournal() {
        const printWindow = window.open('', '_blank');
        const date = new Date().toLocaleDateString();
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Student Reflection Journal - ${date}</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #C0483A; padding-bottom: 20px; }
                    .journal-entry { margin: 30px 0; page-break-inside: avoid; }
                    .prompt-title { color: #C0483A; font-size: 1.2em; font-weight: bold; margin-bottom: 10px; }
                    .prompt-text { background: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 15px; font-style: italic; }
                    .response { background: white; padding: 20px; border: 1px solid #ddd; border-radius: 8px; min-height: 100px; }
                    .guidance { font-size: 0.9em; color: #666; margin-top: 10px; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Student Reflection Journal</h1>
                    <h2>Robin Educational Platform</h2>
                    <p>Date: ${date}</p>
                </div>
                
                ${this.journalPrompts.map(prompt => {
                    const response = this.journalEntries[prompt.id] || '[No response provided]';
                    return `
                        <div class="journal-entry">
                            <div class="prompt-title">${prompt.title}</div>
                            <div class="prompt-text">${prompt.prompt}</div>
                            <div class="guidance">${prompt.guidance}</div>
                            <div class="response">${response}</div>
                        </div>
                    `;
                }).join('')}
                
                <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
                    <p>Generated by Robin Educational Platform</p>
                    <p>This journal helps students reflect on their learning and connect experiences to scientific concepts.</p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }

    clearJournal() {
        if (confirm('Are you sure you want to clear all journal entries?')) {
            this.journalEntries = {};
            localStorage.removeItem('journalEntries');
            this.renderJournal();
        }
    }

    closeJournal() {
        document.getElementById('journalModal').style.display = 'none';
    }

    downloadPDF(type) {
        switch(type) {
            case 'bird-quiz':
                this.downloadQuizPDF('bird-identification');
                break;
            case 'scientific-method-quiz':
                this.downloadQuizPDF('scientific-method');
                break;
            case 'ecology-quiz':
                this.downloadQuizPDF('ecology-conservation');
                break;
            case 'journal-template':
                this.downloadJournalTemplate();
                break;
            case 'assessment-rubrics':
                this.downloadRubrics();
                break;
            case 'answer-keys':
                this.downloadAnswerKeys();
                break;
            case 'implementation-guide':
                this.downloadImplementationGuide();
                break;
        }
    }

    downloadQuizPDF(quizType) {
        const quiz = this.quizzes[quizType];
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${quiz.title} - Printable Version</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #C0483A; padding-bottom: 20px; }
                    .question { margin: 25px 0; page-break-inside: avoid; }
                    .question-number { font-weight: bold; color: #C0483A; }
                    .options { margin: 10px 0 0 20px; }
                    .option { margin: 5px 0; }
                    .student-info { margin-bottom: 30px; }
                    .student-info input { border: none; border-bottom: 1px solid #000; margin: 0 10px; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>${quiz.title}</h1>
                    <p>${quiz.description}</p>
                </div>
                
                <div class="student-info">
                    <p><strong>Student Name:</strong> ________________________ <strong>Date:</strong> ________________________</p>
                    <p><strong>Class:</strong> ________________________ <strong>Teacher:</strong> ________________________</p>
                </div>
                
                <div class="instructions">
                    <h3>Instructions:</h3>
                    <ul>
                        <li>Read each question carefully</li>
                        <li>Choose the best answer for each question</li>
                        <li>Mark your answer clearly on the answer sheet</li>
                        <li>Total Points: ${quiz.totalPoints}</li>
                        <li>Time Limit: 45 minutes</li>
                    </ul>
                </div>
                
                ${quiz.questions.map((question, index) => `
                    <div class="question">
                        <div class="question-number">Question ${index + 1} (${question.points} points)</div>
                        <p>${question.text}</p>
                        <div class="options">
                            ${question.options.map(option => `
                                <div class="option">${option.id}) ${option.text}</div>
                            `).join('')}
                        </div>
                        <p><strong>Your Answer:</strong> _____</p>
                    </div>
                `).join('')}
                
                <div style="margin-top: 50px; text-align: center;">
                    <h3>Answer Sheet</h3>
                    <table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
                        <tr style="background: #f5f5f5;">
                            <th style="border: 1px solid #000; padding: 10px;">Question</th>
                            <th style="border: 1px solid #000; padding: 10px;">Answer</th>
                            <th style="border: 1px solid #000; padding: 10px;">Question</th>
                            <th style="border: 1px solid #000; padding: 10px;">Answer</th>
                        </tr>
                        ${quiz.questions.map((question, index) => {
                            if (index % 2 === 0) {
                                const nextQuestion = quiz.questions[index + 1];
                                return `
                                    <tr>
                                        <td style="border: 1px solid #000; padding: 10px;">${index + 1}</td>
                                        <td style="border: 1px solid #000; padding: 10px;">_____</td>
                                        <td style="border: 1px solid #000; padding: 10px;">${nextQuestion ? index + 2 : ''}</td>
                                        <td style="border: 1px solid #000; padding: 10px;">${nextQuestion ? '_____' : ''}</td>
                                    </tr>
                                `;
                            }
                            return '';
                        }).join('')}
                    </table>
                </div>
                
                <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
                    <p>Generated by Robin Educational Platform</p>
                    <p>For teacher use - Answer key available separately</p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }

    downloadJournalTemplate() {
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Reflection Journal Template</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #C0483A; padding-bottom: 20px; }
                    .journal-entry { margin: 40px 0; page-break-inside: avoid; }
                    .prompt { background: #f5f5f5; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
                    .response-area { border: 1px solid #000; min-height: 200px; padding: 10px; }
                    .student-info { margin-bottom: 30px; }
                    .student-info input { border: none; border-bottom: 1px solid #000; margin: 0 10px; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Student Reflection Journal</h1>
                    <h2>Robin Educational Platform</h2>
                </div>
                
                <div class="student-info">
                    <p><strong>Student Name:</strong> ________________________ <strong>Date:</strong> ________________________</p>
                    <p><strong>Class:</strong> ________________________ <strong>Teacher:</strong> ________________________</p>
                </div>
                
                <div class="instructions">
                    <h3>Instructions:</h3>
                    <ul>
                        <li>Read each reflection prompt carefully</li>
                        <li>Take time to think about your learning experience</li>
                        <li>Write thoughtful, detailed responses</li>
                        <li>Use specific examples from your activities</li>
                        <li>Connect your learning to real-world applications</li>
                    </ul>
                </div>
                
                ${this.journalPrompts.map((prompt, index) => `
                    <div class="journal-entry">
                        <h3>Reflection ${index + 1}: ${prompt.title}</h3>
                        <div class="prompt">
                            <p><strong>Prompt:</strong> ${prompt.prompt}</p>
                            <p><strong>Guidance:</strong> ${prompt.guidance}</p>
                        </div>
                        <div class="response-area">
                            <p><em>Write your reflection here...</em></p>
                            <br><br><br><br><br><br><br><br>
                        </div>
                    </div>
                `).join('')}
                
                <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
                    <p>Generated by Robin Educational Platform</p>
                    <p>This journal helps students reflect on their learning and develop scientific thinking skills.</p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }

    downloadRubrics() {
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Assessment Rubrics - Robin Educational Platform</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #C0483A; padding-bottom: 20px; }
                    .rubric { margin: 30px 0; page-break-inside: avoid; }
                    table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    th, td { border: 1px solid #000; padding: 10px; text-align: center; }
                    th { background: #f5f5f5; font-weight: bold; }
                    .criteria { text-align: left; font-weight: bold; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Assessment Rubrics</h1>
                    <h2>Robin Educational Platform</h2>
                    <p>Teacher Resource Guide</p>
                </div>
                
                <div class="rubric">
                    <h2>Quiz Assessment Rubric</h2>
                    <table>
                        <tr>
                            <th>Score Range</th>
                            <th>Percentage</th>
                            <th>Performance Level</th>
                            <th>Description</th>
                        </tr>
                        <tr>
                            <td>90-100%</td>
                            <td>90-100</td>
                            <td>Excellent</td>
                            <td>Demonstrates mastery of concepts with minimal errors. Shows deep understanding and can apply knowledge to new situations.</td>
                        </tr>
                        <tr>
                            <td>80-89%</td>
                            <td>80-89</td>
                            <td>Good</td>
                            <td>Shows solid understanding of most concepts with some minor errors. Can apply knowledge with minimal guidance.</td>
                        </tr>
                        <tr>
                            <td>70-79%</td>
                            <td>70-79</td>
                            <td>Satisfactory</td>
                            <td>Demonstrates basic understanding of concepts but may have some gaps. Requires some guidance to apply knowledge.</td>
                        </tr>
                        <tr>
                            <td>60-69%</td>
                            <td>60-69</td>
                            <td>Needs Improvement</td>
                            <td>Shows partial understanding with significant gaps. Requires substantial guidance and additional practice.</td>
                        </tr>
                        <tr>
                            <td>Below 60%</td>
                            <td>0-59</td>
                            <td>Insufficient</td>
                            <td>Demonstrates limited understanding of concepts. Requires reteaching and significant additional support.</td>
                        </tr>
                    </table>
                </div>
                
                <div class="rubric">
                    <h2>Reflection Journal Rubric</h2>
                    <table>
                        <tr>
                            <th>Criteria</th>
                            <th>Excellent (4)</th>
                            <th>Good (3)</th>
                            <th>Satisfactory (2)</th>
                            <th>Needs Improvement (1)</th>
                        </tr>
                        <tr>
                            <td class="criteria">Depth of Reflection</td>
                            <td>Shows deep, thoughtful reflection with personal connections and insights</td>
                            <td>Shows good reflection with some personal connections</td>
                            <td>Shows basic reflection with limited personal connections</td>
                            <td>Shows minimal reflection with no personal connections</td>
                        </tr>
                        <tr>
                            <td class="criteria">Use of Examples</td>
                            <td>Provides specific, relevant examples from learning activities</td>
                            <td>Provides some relevant examples</td>
                            <td>Provides general examples</td>
                            <td>Provides few or no examples</td>
                        </tr>
                        <tr>
                            <td class="criteria">Scientific Understanding</td>
                            <td>Demonstrates clear understanding of scientific concepts</td>
                            <td>Shows good understanding of most concepts</td>
                            <td>Shows basic understanding with some gaps</td>
                            <td>Shows limited understanding of concepts</td>
                        </tr>
                        <tr>
                            <td class="criteria">Writing Quality</td>
                            <td>Clear, well-organized writing with proper grammar</td>
                            <td>Generally clear writing with minor errors</td>
                            <td>Basic writing with some clarity issues</td>
                            <td>Unclear writing with significant errors</td>
                        </tr>
                    </table>
                </div>
                
                <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
                    <p>Generated by Robin Educational Platform</p>
                    <p>These rubrics help ensure consistent and fair assessment of student learning.</p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }

    downloadAnswerKeys() {
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Answer Keys - Robin Educational Platform</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #C0483A; padding-bottom: 20px; }
                    .quiz-section { margin: 40px 0; page-break-inside: avoid; }
                    .question { margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 8px; }
                    .correct-answer { background: #e8f5e8; padding: 10px; border-radius: 4px; margin: 10px 0; }
                    .explanation { background: #e3f2fd; padding: 10px; border-radius: 4px; margin: 10px 0; font-style: italic; }
                    .warning { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 8px; margin: 20px 0; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Answer Keys</h1>
                    <h2>Robin Educational Platform</h2>
                    <p><strong>TEACHER USE ONLY</strong></p>
                </div>
                
                <div class="warning">
                    <h3>⚠️ Confidential Teacher Resource</h3>
                    <p>This document contains answer keys for all assessment tools. Keep this secure and do not share with students.</p>
                </div>
                
                ${Object.keys(this.quizzes).map(quizKey => {
                    const quiz = this.quizzes[quizKey];
                    return `
                        <div class="quiz-section">
                            <h2>${quiz.title}</h2>
                            <p><strong>Total Points:</strong> ${quiz.totalPoints} | <strong>Passing Score:</strong> ${quiz.passingScore}</p>
                            
                            ${quiz.questions.map(question => {
                                const correctOption = question.options.find(opt => opt.correct);
                                return `
                                    <div class="question">
                                        <h3>Question ${question.id} (${question.points} points)</h3>
                                        <p><strong>Question:</strong> ${question.text}</p>
                                        <div class="correct-answer">
                                            <strong>Correct Answer:</strong> ${correctOption.id}) ${correctOption.text}
                                        </div>
                                        <div class="explanation">
                                            <strong>Explanation:</strong> ${question.explanation}
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    `;
                }).join('')}
                
                <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
                    <p>Generated by Robin Educational Platform</p>
                    <p><strong>Confidential Teacher Resource - Do Not Distribute to Students</strong></p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }

    downloadImplementationGuide() {
        const printWindow = window.open('', '_blank');
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Implementation Guide - Robin Educational Platform</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
                    .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #C0483A; padding-bottom: 20px; }
                    .section { margin: 30px 0; page-break-inside: avoid; }
                    .step { margin: 15px 0; padding: 15px; background: #f5f5f5; border-radius: 8px; }
                    .tip { background: #e3f2fd; padding: 15px; border-radius: 8px; margin: 15px 0; }
                    .warning { background: #fff3cd; border: 1px solid #ffeaa7; padding: 15px; border-radius: 8px; margin: 15px 0; }
                    ul, ol { margin: 10px 0; padding-left: 30px; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Assessment Tools Implementation Guide</h1>
                    <h2>Robin Educational Platform</h2>
                    <p>Teacher Resource Guide</p>
                </div>
                
                <div class="section">
                    <h2>Overview</h2>
                    <p>The Robin Assessment Tools provide comprehensive evaluation resources for educators teaching bird identification, scientific method, and ecology. This guide will help you effectively implement these tools in your classroom.</p>
                </div>
                
                <div class="section">
                    <h2>Available Assessment Tools</h2>
                    <h3>1. Bird Identification Knowledge Quiz</h3>
                    <ul>
                        <li><strong>Format:</strong> 15 multiple-choice questions</li>
                        <li><strong>Topics:</strong> Field identification, behavior, ecology, conservation</li>
                        <li><strong>Time:</strong> 30-45 minutes</li>
                        <li><strong>Best Use:</strong> Pre-assessment, post-assessment, or review activity</li>
                    </ul>
                    
                    <h3>2. Scientific Method & Inquiry Quiz</h3>
                    <ul>
                        <li><strong>Format:</strong> 12 multiple-choice questions</li>
                        <li><strong>Topics:</strong> Scientific thinking, hypothesis formation, experimental design</li>
                        <li><strong>Time:</strong> 25-35 minutes</li>
                        <li><strong>Best Use:</strong> Assessment of scientific thinking skills</li>
                    </ul>
                    
                    <h3>3. Ecology & Conservation Quiz</h3>
                    <ul>
                        <li><strong>Format:</strong> 10 multiple-choice questions</li>
                        <li><strong>Topics:</strong> Ecosystems, food webs, conservation principles</li>
                        <li><strong>Time:</strong> 20-30 minutes</li>
                        <li><strong>Best Use:</strong> Ecology unit assessment</li>
                    </ul>
                    
                    <h3>4. Reflection Journal</h3>
                    <ul>
                        <li><strong>Format:</strong> 5 guided reflection prompts</li>
                        <li><strong>Topics:</strong> Learning reflection, scientific thinking, conservation awareness</li>
                        <li><strong>Time:</strong> 30-45 minutes</li>
                        <li><strong>Best Use:</strong> Metacognitive assessment, portfolio development</li>
                    </ul>
                </div>
                
                <div class="section">
                    <h2>Implementation Strategies</h2>
                    
                    <div class="step">
                        <h3>Step 1: Pre-Assessment Planning</h3>
                        <ol>
                            <li>Review learning objectives and standards alignment</li>
                            <li>Determine which assessment tools best match your curriculum</li>
                            <li>Plan assessment timeline and integration points</li>
                            <li>Prepare students for assessment expectations</li>
                        </ol>
                    </div>
                    
                    <div class="step">
                        <h3>Step 2: Online vs. Offline Use</h3>
                        <h4>Online Quizzes (Recommended):</h4>
                        <ul>
                            <li>Immediate feedback and scoring</li>
                            <li>Automatic grade calculation</li>
                            <li>Detailed explanations for each question</li>
                            <li>Progress tracking and analytics</li>
                        </ul>
                        
                        <h4>Offline PDF Quizzes:</h4>
                        <ul>
                            <li>No internet required</li>
                            <li>Traditional paper-based assessment</li>
                            <li>Manual grading required</li>
                            <li>Good for standardized testing situations</li>
                        </ul>
                    </div>
                    
                    <div class="step">
                        <h3>Step 3: Student Preparation</h3>
                        <ol>
                            <li>Introduce assessment tools and their purpose</li>
                            <li>Provide practice questions or sample prompts</li>
                            <li>Review academic honesty expectations</li>
                            <li>Ensure students understand the reflection process</li>
                        </ol>
                    </div>
                    
                    <div class="step">
                        <h3>Step 4: Assessment Administration</h3>
                        <ol>
                            <li>Set clear time limits and expectations</li>
                            <li>Monitor student progress and provide support</li>
                            <li>Encourage thoughtful responses in journals</li>
                            <li>Address technical issues promptly</li>
                        </ol>
                    </div>
                    
                    <div class="step">
                        <h3>Step 5: Post-Assessment Activities</h3>
                        <ol>
                            <li>Review results and provide feedback</li>
                            <li>Use data to inform instruction</li>
                            <li>Share reflection insights in class discussions</li>
                            <li>Plan remediation or enrichment activities</li>
                        </ol>
                    </div>
                </div>
                
                <div class="section">
                    <h2>Grading and Assessment</h2>
                    
                    <div class="tip">
                        <h3>💡 Grading Tips</h3>
                        <ul>
                            <li>Use the provided rubrics for consistent scoring</li>
                            <li>Focus on understanding rather than memorization</li>
                            <li>Provide specific feedback on reflection entries</li>
                            <li>Consider effort and improvement over time</li>
                        </ul>
                    </div>
                    
                    <h3>Scoring Guidelines:</h3>
                    <ul>
                        <li><strong>90-100%:</strong> Excellent - Mastery level understanding</li>
                        <li><strong>80-89%:</strong> Good - Solid understanding with minor gaps</li>
                        <li><strong>70-79%:</strong> Satisfactory - Basic understanding, some support needed</li>
                        <li><strong>60-69%:</strong> Needs Improvement - Significant gaps, requires reteaching</li>
                        <li><strong>Below 60%:</strong> Insufficient - Major gaps, requires intensive support</li>
                    </ul>
                </div>
                
                <div class="section">
                    <h2>Differentiation Strategies</h2>
                    
                    <h3>For Struggling Students:</h3>
                    <ul>
                        <li>Provide additional time for completion</li>
                        <li>Offer guided reflection prompts</li>
                        <li>Use PDF versions for traditional assessment</li>
                        <li>Provide study guides and review materials</li>
                    </ul>
                    
                    <h3>For Advanced Students:</h3>
                    <ul>
                        <li>Encourage extended reflection entries</li>
                        <li>Add challenge questions or extensions</li>
                        <li>Use results to guide independent research</li>
                        <li>Involve in peer tutoring or mentoring</li>
                    </ul>
                </div>
                
                <div class="warning">
                    <h3>⚠️ Important Considerations</h3>
                    <ul>
                        <li>Ensure all students have access to required technology</li>
                        <li>Provide alternative assessment methods when needed</li>
                        <li>Respect student privacy in reflection journals</li>
                        <li>Use assessment data to improve instruction, not just for grading</li>
                    </ul>
                </div>
                
                <div class="section">
                    <h2>Standards Alignment</h2>
                    <p>These assessment tools align with the following educational standards:</p>
                    <ul>
                        <li><strong>NGSS:</strong> MS-LS1-8, MS-LS2-2, MS-LS2-4, MS-LS2-5</li>
                        <li><strong>Common Core:</strong> CCSS.ELA-LITERACY.RST.6-8.3, CCSS.ELA-LITERACY.RST.6-8.7</li>
                        <li><strong>21st Century Skills:</strong> Critical thinking, communication, collaboration</li>
                    </ul>
                </div>
                
                <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666;">
                    <p>Generated by Robin Educational Platform</p>
                    <p>For additional support, contact your educational technology coordinator or visit our support resources.</p>
                </div>
            </body>
            </html>
        `);
        
        printWindow.document.close();
        printWindow.print();
    }
}

// Global functions for HTML onclick events
function openQuiz(quizType) {
    assessmentTools.openQuiz(quizType);
}

function openJournal() {
    assessmentTools.openJournal();
}

function downloadPDF(type) {
    assessmentTools.downloadPDF(type);
}

function closeQuiz() {
    assessmentTools.closeQuiz();
}

function closeJournal() {
    assessmentTools.closeJournal();
}

// Initialize the assessment tools system
let assessmentTools;

document.addEventListener('DOMContentLoaded', function() {
    assessmentTools = new AssessmentTools();
    
    // Load saved journal entries
    const savedEntries = localStorage.getItem('journalEntries');
    if (savedEntries) {
        assessmentTools.journalEntries = JSON.parse(savedEntries);
    }
    
    console.log('✅ Assessment Tools system loaded successfully');
});
