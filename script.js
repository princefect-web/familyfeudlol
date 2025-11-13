// script.js

// Array of rounds with questions and categories
const rounds = [
    {
        round: "Prelims Round 1",
        questions: [
            {
                question: "Name something Med Students Bring to class that is not a book.",
                options: [
                    "Electronics (Tab/Earphones/\"Instruments\" etc.)",
                    "Medical Apparatus (Apron/Stethoscope/MedKit etc.)",
                    "Food and Drinks",
                    "Umbrella",
                    "Fashion Products (Clothes/Makeup etc.)",
                    "My Pet Pigeon Pulkit Ofcourse (Or any other pet)"
                ]
            },
            {
                question: "Name a speciality that med students say they will never choose.",
                options: [
                    "Community Medicine",
                    "Microbiology",
                    "Biochemistry",
                    "Physiology",
                    "Forensic Medicine",
                    "Obstetrics and Gynaecology"
                ]
            },
            {
                question: "Name something you might be surprised to find in your refrigerator.",
                options: [
                    "Electronics",
                    "A Living organism",
                    "Bodily Fluids",
                    "Dead Body/Cadaver",
                    "Food/Something Edible",
                    "Love (Ishq 💔)"
                ]
            },
            {
                question: "Name something people do when they think no one is watching.",
                options: [
                    "Pick Their Nose",
                    "Unprotected Handholding (Or other forms of flirting/PDA).",
                    "Fixing your underwear/clothes.",
                    "Dance",
                    "DayDream (Imaging if they found love/epic edits/became billionaire)",
                    "Pleasuring Themselves"
                ]
            }
        ]
    },
    {
        round: "Prelims Round 2",
        questions: [
            {
                question: "What do Med Students do before the night of an exam.",
                options: [
                    "Sleep/Give Up/Cry",
                    "Pray to every God Available (Pass the exam or Pass away/Wish for natural calamity)",
                    "Caffeine Overdose",
                    "Pleasure Themselves",
                    "Hang out with friends / Stop them from studying.",
                    "Studying"
                ]
            },
            {
                question: "Stuff/Topics Med students hate in first year.",
                options: [
                    "Seniors/Rules/The work they give",
                    "Mess Food",
                    "Biochemistry in specific/Studying in General",
                    "New Couples",
                    "Themselves for Choosing Medicine or this college / Regret",
                    "Instagram Stories / Social Media"
                ]
            },
            {
                question: "Name something people would do if they had 24 hours to live.",
                options: [
                    "Crime (Murder/Assault/etc.)",
                    "Ask out \"that\" person",
                    "Spend time with family",
                    "Go to Foreign country/vacation",
                    "Do anything that's dangerous (High octane sports/eating allergic foods)",
                    "Get a life insurance"
                ]
            },
            {
                question: "Name something you might do at a wedding.",
                options: [
                    "Get Married",
                    "Object to the wedding",
                    "Eat the good food",
                    "Cry that he/she got away",
                    "Find 'The One'/Socialise/Dance/Party",
                    "Judge people"
                ]
            }
        ]
    },
    {
        round: "Prelims Round 3",
        questions: [
            {
                question: "What reasons do students give for being late to class.",
                options: [
                    "Mess/Food was late",
                    "Sleep/Slept in",
                    "I got wet/Rain/Weather",
                    "Had to walk/No Transport",
                    "Studying",
                    "The teacher/subject Sucks"
                ]
            },
            {
                question: "Places in Hospital med students avoid going alone.",
                options: [
                    "Washroom",
                    "History Taking",
                    "Talking to HODs IYKYK",
                    "Invitation / Proposal from senior",
                    "Mess",
                    "PMR Road"
                ]
            },
            {
                question: "Reasons a person might be running.",
                options: [
                    "Race/Marathon",
                    "They are late/behind time",
                    "Nature's Call",
                    "They are scared (Animal/Ghost/Human?)",
                    "Exercise/Getting in shape",
                    "Because someone told them Run/Bhaago."
                ]
            },
            {
                question: "Name something that makes people cry.",
                options: [
                    "Pain/Injury/Hurt/BNS 114",
                    "Onion/Oranges",
                    "Break up/Argument/Fight",
                    "Death of a loved one/Loss",
                    "Movies/Shows/Books",
                    "First question in an almost exam/Exams/Studying"
                ]
            }
        ]
    },
    {
        round: "Prelims Round 4",
        questions: [
            {
                question: "What's the first thing med students do after an exam?",
                options: [
                    "Sleep",
                    "Party",
                    "Go Home",
                    "Regret",
                    "Studying/Scheduling for next exam.",
                    "Pleasure Yourself"
                ]
            },
            {
                question: "Stuff Med students actually learnt from Med School.",
                options: [
                    "Ophiology / Recognise Snakes (Saap 🐍)",
                    "Lying",
                    "How to cover entire syllabus in one night.",
                    "Cooking (both type included)",
                    "How to Sleep in class.",
                    "Medicine"
                ]
            },
            {
                question: "Name something people lie about.",
                options: [
                    "Numbers (Age/Weight/Height/Inches/Sizes etc.)",
                    "Kuch Nahi Pada (Studying for exams)",
                    "Loving Someone/I love you/I love you too/ We are Just Friends (Feelings)",
                    "Avoid Socialising/Going out",
                    "Time wasted (Spent on phone doom scrolling)",
                    "I am Fine/Everything will work out/All is well"
                ]
            },
            {
                question: "Most frequent searches on Google.",
                options: [
                    "Websites (Google/YouTube/Facebook)",
                    "Adult Filmography",
                    "Translation",
                    "Shopping",
                    "Stuff near me",
                    "Dates/Events/Time"
                ]
            }
        ]
    },
    {
        round: "Finale",
        questions: [
            {
                question: "Name a career you would choose after doing MBBS not in the medicine field.",
                options: [
                    "MBBS Chaiwala/VadaPawWala/Momowala (Street food vendor)",
                    "Wannabe Influencer (Youtuber/Instagram Model etc.)",
                    "First let me complete MBBS/Undecided/Don't know",
                    "Entrepreneur",
                    "Own practice",
                    "Education/Teacher"
                ]
            },
            {
                question: "Things you don't want to see your roommate/friend doing.",
                options: [
                    "Walking around Naked/without clothes.",
                    "Snooping through your Stuff/Borrowing stuff without permission.",
                    "Leaving... \"Stuff\" on your bed/desk.",
                    "Moaning/Snoring/Making Weird sounds in General.",
                    "Not letting you sleep/Anything late at night.",
                    "Studying"
                ]
            },
            {
                question: "What are things Seniors ask for?",
                options: [
                    "Say my name!",
                    "Intro/Hobbies/What do you like about the campus",
                    "Top Girls/Crushes",
                    "Writing Records/Other Work",
                    "PDP/Tasks",
                    "I love you"
                ]
            },
            {
                question: "Name something you would not do on your first Date.",
                options: [
                    "Talk about your ex/\"You remind me of my ex\"/previous partners.",
                    "Overshare personal details/Trauma Dump.",
                    "Forget the date's name 💀",
                    "Bring a friend to the Date.",
                    "Treat it like it's a job interview/Don't ask so many questions.",
                    "Not Splitting the bill."
                ]
            },
            {
                question: "What do Med school students do in the library.",
                options: [
                    "Sleep",
                    "Download a movie/There for the internet/Doom Scrolling",
                    "Study",
                    "Flirt/Makeout/PDA 👀",
                    "Eat and drink",
                    "Talk"
                ]
            },
            {
                question: "Name a reason to break up with your significant other.",
                options: [
                    "It's not you, it's me/I want to concentrate on blah blah blah/We aren't working out/I haven't been me.",
                    "Infidelity/Cheating/not over their Ex.",
                    "Financial Issues (You are Broke)",
                    "Family not okay with their relationship",
                    "I'm gay/lesbian/any other sexuality that the partner isn't.",
                    "Felt cute, might delete later.."
                ]
            }
        ]
    },
    {
        round: 'Tie Breaker',
        questions: [
            {
                question: "Name something you shouldn't do at a funeral.",
                options: [
                    "Post on Social Media/Make tiktoks or reels",
                    "Flirting with other people",
                    "Ask when is the lunch/when everything ends",
                    "Start a debate or discuss Politics/Cricket/Any other controversial Topics",
                    "Perform a quick General examination on the deceased to note down the vitals",
                    "Ask about the Will"
                ]
            },
            {
                question: "Name a reason to talk to your EX.",
                options: [
                    "Wishing them Happy Birthday/Happy “religion appropriate festival”",
                    "Ask for 'Closure' after the relationship (Basically beg)",
                    "Ask them for your money/debts/gifts back with inflation included",
                    "Fake Drunk/High text or call them",
                    "I'm Pregnant",
                    "Tell them you got an STD and that they should probably get tested"
                ]
            },
            {
                question: "Name the worst things you can hear/do in the bedroom.",
                options: [
                    "Is it in yet/Is it supposed to feel like this",
                    "Someone else's name not in the relationship",
                    "Tears, partner suddenly starts crying",
                    "I like your confidence/Other double handed compliments",
                    "I have Herpes/AIDS/Any other STD",
                    "Does this Count?"
                ]
            },
            {
                question: "Name something you'd hate to find in your drink.",
                options: [
                    "Insects/animals/other living stuff",
                    "Bodily Fluids 👀",
                    "Drugs/Roofies",
                    "Broken glass/metal (something that can hurt you)",
                    "Food particles",
                    "Solutions at the bottom of the bottle 🥲"
                ]
            },
            {
                question: "Name a non-academic question you might hear in VIVA.",
                options: [
                    "Where are you from?",
                    "Are you alright?",
                    "Are you of this class?",
                    "Did you study?/Will you study next time?",
                    "When will you get serious about your life?",
                    "Are you participating in Hallucia?"
                ]
            },
            {
                question: "The worst she can say is No. Name something worse than no.",
                options: [
                    "I don't even know who you are",
                    "You are like a Brother/Friend/Sister/Father? to me",
                    "I thought you were Gay",
                    "You can be my Backup/Let me bench you",
                    "Thank you. Just walks away after this",
                    "I'm already seeing someone else/I have a boyfriend"
                ]
            }
        ]
    }
];


let currentRoundIndex = 0;
let currentQuestionIndex = 0;
let revealedCount = 0;

function populateDropdowns() {
    const roundSelector = document.getElementById("round-selector");
    rounds.forEach((round, index) => {
        const option = document.createElement("option");
        option.value = index;
        option.textContent = round.round;
        roundSelector.appendChild(option);
    });
}
populateDropdowns();

function updateQuestionsDropdown() {
    const questionSelector = document.getElementById("question-selector");
    const roundSelector = document.getElementById("round-selector");
    const selectedRound = parseInt(roundSelector.value);

    questionSelector.innerHTML = '<option value="">Select Question</option>'; // Reset questions
    if (!isNaN(selectedRound)) {
        rounds[selectedRound].questions.forEach((_, index) => {
            const option = document.createElement("option");
            option.value = index;
            option.textContent = `Question ${index + 1}`;
            questionSelector.appendChild(option);
        });
        currentRoundIndex = selectedRound; // Set selected round index
    }
}

function jumpToQuestion() {
    const questionSelector = document.getElementById("question-selector");
    const selectedQuestion = parseInt(questionSelector.value);

    if (!isNaN(selectedQuestion)) {
        currentQuestionIndex = selectedQuestion; // Set selected question index
        loadQuestion();
    }
}
// Initialize the question and options for the current round
function loadQuestion() {
    const round = rounds[currentRoundIndex];
    const questionObj = round.questions[currentQuestionIndex];

    document.getElementById("round-name").textContent = round.round;
    document.getElementById("question").textContent = questionObj.question;

    const optionElements = document.querySelectorAll(".option");
    optionElements.forEach((option, index) => {
        option.classList.remove("flipped");
        option.querySelector(".card-back").textContent = "";
        option.querySelector(".card-front").textContent = `Option ${index + 1}`;
    });

    revealedCount = 0;
}

// Reveal the selected option
function revealOption(optionNumber) {
    const round = rounds[currentRoundIndex];
    const questionObj = round.questions[currentQuestionIndex];
    const optionText = questionObj.options[optionNumber - 1];

    const optionElement = document.querySelector(`.option:nth-child(${optionNumber})`);
    const cardBack = optionElement.querySelector(".card-back");

    if (!optionElement.classList.contains("flipped")) {
        optionElement.classList.add("flipped");
        cardBack.textContent = optionText;
        adjustFontSize(cardBack, optionText);

        revealedCount++;

        // If all options are revealed, show the modal
        if (revealedCount === questionObj.options.length) {
            burstConfetti();
            setTimeout(() => {
                showModal();
            }, 2000);
        }
    }
}

function burstConfetti() {
    confetti({
        particleCount: 200,
        startVelocity: 50,
        origin: { x: 0, y: 1 },
        angle: 75,
        spread: 60
    });

    confetti({
        particleCount: 200,
        startVelocity: 50,
        origin: { x: 1, y: 1 },
        angle: 105,
        spread: 60
    });
}

// Function to adjust font size based on text length
function adjustFontSize(element, text) {
    const maxFontSize = 20;
    const minFontSize = 12;
    
    let fontSize = maxFontSize;
    if (text.length > 40) fontSize = minFontSize;
    else if (text.length > 30) fontSize = 16;

    element.style.fontSize = `${fontSize}px`;
}

// Show modal upon completing the question
function showModal() {
    document.getElementById("modal").style.display = "flex";
}

// Replay the same question (reset options)
function replay() {
    loadQuestion();
    document.getElementById("modal").style.display = "none";
}

// Move to the next question
function nextQuestion() {
    const round = rounds[currentRoundIndex];
    currentQuestionIndex = (currentQuestionIndex + 1) % round.questions.length;

    if (currentQuestionIndex === 0) nextRound(); // Go to next round if last question was completed
    else loadQuestion();

    document.getElementById("modal").style.display = "none";
}

// Move to the previous question
function previousQuestion() {
    currentQuestionIndex = (currentQuestionIndex - 1 + rounds[currentRoundIndex].questions.length) % rounds[currentRoundIndex].questions.length;
    loadQuestion();
    document.getElementById("modal").style.display = "none";
}

// Move to the next round
function nextRound() {
    currentRoundIndex = (currentRoundIndex + 1) % rounds.length;
    currentQuestionIndex = 0; // Start from the first question in the new round
    loadQuestion();
}

// Initial load
loadQuestion();
