
// =====================================
// TREASURE HUNT - GAME CONFIGURATION
// =====================================

const levels = [

    {
        title: "The First Challenge",

        question: "വെള്ളം കുടിച്ചാൽ മരിക്കുന്നവൻ. ആരാണത്?",

        answer: "fire",

        image: "images/clue1.jpeg",

        caption: "Look carefully at this picture. It will guide you to your next destination.",


        code: "ichu"
    },

    {
        title: "The Second Challenge",

        question: "മുകളിലോട്ട് പോകും, താഴോട്ട് വരും, പക്ഷേ ഒരിടത്തുനിന്നും അനങ്ങില്ല. എന്താണത്?",

        answer: "stairs",

        image: "images/clue2.jpeg",

        caption: "A new clue has appeared! Study the image to discover your next hint.",

        

        code: "2026"
    },

    {
        title: "The Third Challenge",

        question: "ഒരു വീട്ടിൽ രണ്ട് സഹോദരന്മാർ, അടുത്തടുത്ത് താമസിക്കുന്നു, പക്ഷേ ഒരിക്കലും പരസ്പരം കാണില്ല. ആരാണവർ?",

        answer: "eyes",

        image: "images/clue3.jpeg",

        caption: "Study the picture and search for the next clue.",


        code: "risu"
    },

    {
        title: "The Fourth Challenge",

        question: "കാലില്ലാതെ നടക്കും, ചിറകില്ലാതെ പറക്കും, വായില്ലാതെ കരയും. എന്താണത്?",

        answer: "cloud",

        image: "images/clue4.jpeg",

        caption: "You are getting closer to the treasure. Examine this clue carefully.",


        code: "2745"
    },

    {
        title: "The Final Challenge",

        question: "മുറിക്കുമ്പോൾ കരയും, പക്ഷേ വേദനിക്കില്ല. ആരാണത്?",

        answer: "onion",

        image: null,

        caption: "ask to opposite teams,onnude poyallo Kozhikode",


        code: "2027"
    }

];


// =====================================
// GET HTML ELEMENTS
// =====================================

const levelLabel = document.getElementById("levelLabel");
const levelTag = document.getElementById("levelTag");

const stageTitle = document.getElementById("stageTitle");
const instruction = document.getElementById("instruction");

const questionBox = document.getElementById("questionBox");
const questionText = document.getElementById("questionText");
const answerInput = document.getElementById("answerInput");
const answerBtn = document.getElementById("answerBtn");

const clueBox = document.getElementById("clueBox");
const clueImageContainer = document.getElementById("clueImageContainer");
const clueImage = document.getElementById("clueImage");
const clueCaption = document.getElementById("clueCaption");


const pinInput = document.getElementById("pinInput");
const pinBtn = document.getElementById("pinBtn");

const finalBox = document.getElementById("finalBox");
const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");

const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

const dots = [
    document.getElementById("dot1"),
    document.getElementById("dot2"),
    document.getElementById("dot3"),
    document.getElementById("dot4"),
    document.getElementById("dot5")
];


// =====================================
// GAME VARIABLES
// =====================================

let currentLevel = 0;

let completedLevels = 0;

let clueUnlocked = false;


// =====================================
// NORMALIZE SECRET CODE
// =====================================

function normalizeCode(value) {

    return value.trim().toUpperCase();

}


// =====================================
// LOAD QUESTION
// =====================================

function loadLevel() {

    const level = levels[currentLevel];

    clueUnlocked = false;

    levelLabel.textContent =
        `LEVEL 0${currentLevel + 1} / 05`;

    levelTag.textContent =
        `LEVEL 0${currentLevel + 1}`;

    stageTitle.textContent = level.title;

    instruction.textContent =
        "Answer the question correctly to continue your adventure.";

    questionText.textContent = level.question;

    questionBox.classList.remove("hidden");

    clueBox.classList.add("hidden");

    finalBox.classList.add("hidden");

    answerInput.value = "";

    pinInput.value = "";

    showMessage("", "");

    updateProgress();

    answerInput.focus();

}


// =====================================
// CHECK ANSWER
// =====================================

function checkAnswer() {

    if (clueUnlocked) return;

    const userAnswer = answerInput.value
        .trim()
        .toLowerCase();

    const correctAnswer = levels[currentLevel].answer
        .trim()
        .toLowerCase();

    if (userAnswer === "") {

        showMessage(
            "Please enter your answer!",
            "error"
        );

        return;
    }

    if (userAnswer === correctAnswer) {

        completedLevels++;

        updateProgress();

        showMessage(
            "Correct answer! Your clue is unlocked.",
            "success"
        );

        revealClue();

    } else {

        showMessage(
            "Wrong answer! Try again.",
            "error"
        );

        answerInput.select();

    }

}


// =====================================
// REVEAL CLUE
// =====================================

function revealClue() {

    clueUnlocked = true;

    const level = levels[currentLevel];

    questionBox.classList.add("hidden");

    clueBox.classList.remove("hidden");

    // Show picture if available
    if (level.image) {

        clueImage.src = level.image;

        clueImage.alt =
            `Clue image for level ${currentLevel + 1}`;

        clueImageContainer.classList.remove("hidden");

        clueImage.onerror = function () {

            clueImageContainer.classList.add("hidden");

            showMessage(
                "Clue image could not be found. Check the image file name and path.",
                "error"
            );

        };

    } else {

        clueImage.removeAttribute("src");

        clueImageContainer.classList.add("hidden");

    }

    clueCaption.textContent = level.caption || "";


    clueBox.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

    pinInput.focus();

}


// =====================================
// CHECK 4-CHARACTER SECRET CODE
// =====================================

function checkPIN() {

    if (!clueUnlocked) return;

    const enteredCode =
        normalizeCode(pinInput.value);

    const correctCode =
        normalizeCode(levels[currentLevel].code);

    // Validate four characters
    if (!/^[A-Z0-9]{4}$/.test(enteredCode)) {

        showMessage(
            "Enter exactly 4 characters: letters or digits.",
            "error"
        );

        pinInput.focus();

        return;

    }

    // Check correct code
    if (enteredCode === correctCode) {

        showMessage(
            "Code accepted! Unlocking...",
            "success"
        );

        setTimeout(() => {

            // Final level
            if (currentLevel === levels.length - 1) {

                showFinalTreasure();

                return;

            }

            currentLevel++;

            loadLevel();

            document.getElementById("gameCard")
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }, 700);

    } else {

        showMessage(
            "Incorrect code! Study the clue and try again.",
            "error"
        );

        pinInput.value = "";

        pinInput.focus();

    }

}


// =====================================
// UPDATE PROGRESS BAR
// =====================================

function updateProgress() {

    const percentage =
        (completedLevels / levels.length) * 100;

    progressFill.style.width =
        percentage + "%";

    progressText.textContent =
        `${completedLevels} / ${levels.length} Completed`;

    dots.forEach((dot, index) => {

        dot.classList.remove(
            "active",
            "completed"
        );

        if (index < completedLevels) {

            dot.classList.add("completed");

            dot.textContent = "✓";

        } else if (
            index === currentLevel &&
            currentLevel < levels.length
        ) {

            dot.classList.add("active");

            dot.textContent = index + 1;

        } else {

            dot.textContent = index + 1;

        }

    });

}


// =====================================
// FINAL TREASURE SCREEN
// =====================================

function showFinalTreasure() {

    questionBox.classList.add("hidden");

    clueBox.classList.add("hidden");

    finalBox.classList.remove("hidden");

    levelLabel.textContent = "COMPLETED";

    levelTag.textContent = "ALL LEVELS COMPLETED";

    stageTitle.textContent = "Treasure Discovered!";

    instruction.textContent =
        "You have successfully completed your adventure.";

    showMessage("", "");

    updateProgress();

    finalBox.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


// =====================================
// SHOW MESSAGE
// =====================================

function showMessage(text, type) {

    message.textContent = text;

    message.className = "message";

    if (type) {

        message.classList.add(type);

    }

}


// =====================================
// RESTART GAME
// =====================================

function restartGame() {

    currentLevel = 0;

    completedLevels = 0;

    clueUnlocked = false;

    loadLevel();

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


// =====================================
// BUTTON EVENTS
// =====================================

answerBtn.addEventListener(
    "click",
    checkAnswer
);

pinBtn.addEventListener(
    "click",
    checkPIN
);

restartBtn.addEventListener(
    "click",
    restartGame
);


// Enter key for answers
answerInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            checkAnswer();

        }

    }
);


// Enter key for secret code
pinInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {

            checkPIN();

        }

    }
);


// Allow letters and numbers only
pinInput.addEventListener(
    "input",
    function() {

        this.value = this.value
            .replace(/[^a-zA-Z0-9]/g, "")
            .slice(0, 4)
            .toUpperCase();

    }
);


// =====================================
// START GAME
// =====================================

loadLevel();
