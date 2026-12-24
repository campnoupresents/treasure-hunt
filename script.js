
// =====================================
// TREASURE HUNT - GAME CONFIGURATION
// =====================================

// Change your questions, answers, PINs and pictures here.

const levels = [
    {
        title: "The First Challenge",
        question: "തിന്നാൻ വേണ്ടിയാണ് എന്നെ എല്ലാവരും വാങ്ങാറ്, പക്ഷേ ആരും എന്നെ തിന്നാറില്ല. ഞാനാര്?",
        answer: "plate",
        image: "images/clue1.png",
        caption: "Look carefully at this picture. It will guide you to your next destination.",
        pin: "9539"
    },

    {
        title: "The Second Challenge",
        question: "മണമുണ്ട് പൂവല്ല, കനൽ ഉണ്ട് വിറകല്ല, പുകയുണ്ട് കുന്തിരിക്കമല്ല, കറുപ്പാണ് കൽക്കരിയല്ല, പിന്നെ എന്താണ്?",
        answer: "Chandanathiri",
        image: "images/clue2.jpeg",
        caption: "A new clue has appeared! Study the image to discover your next hint.",
        pin: "7012"
    },

    {
        title: "The Final Challenge",
        question: "കടലിൽ ജനിച്ചു, കരയിൽ വളർന്നു, കറിയിൽ വീണപ്പോൾ കരച്ചിലായി. ഞാനാര്?",
        answer: "salt",
        image: null,
        caption: ""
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
    document.getElementById("dot3")
];


// =====================================
// GAME VARIABLES
// =====================================

let currentLevel = 0;
let completedLevels = 0;
let clueUnlocked = false;


// =====================================
// LOAD QUESTION
// =====================================

function loadLevel() {

    const level = levels[currentLevel];

    clueUnlocked = false;

    // Update heading
    levelLabel.textContent =
        `LEVEL 0${currentLevel + 1} / 03`;

    levelTag.textContent =
        `LEVEL 0${currentLevel + 1}`;

    stageTitle.textContent = level.title;

    instruction.textContent =
        "Answer the question correctly to continue your adventure.";

    // Display question
    questionText.textContent = level.question;

    questionBox.classList.remove("hidden");
    clueBox.classList.add("hidden");
    finalBox.classList.add("hidden");

    // Clear previous inputs
    answerInput.value = "";
    pinInput.value = "";

    // Clear messages
    showMessage("", "");

    // Update progress
    updateProgress();

    // Focus question input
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

        // Mark the current question as completed
        completedLevels++;

        // Update progress
        updateProgress();

        showMessage(
            "Correct answer! Your clue is unlocked.",
            "success"
        );

        if (currentLevel === 2) {

            // Final question completed
            setTimeout(() => {
                showFinalTreasure();
            }, 600);

            return;
        }

        // Reveal picture clue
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
// REVEAL PICTURE CLUE
// =====================================

function revealClue() {

    clueUnlocked = true;

    const level = levels[currentLevel];

    // Hide question
    questionBox.classList.add("hidden");

    // Show clue
    clueBox.classList.remove("hidden");

    clueImage.src = level.image;
    clueCaption.textContent = level.caption;

    // Scroll to clue
    clueBox.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
}


// =====================================
// CHECK 4-DIGIT PIN
// =====================================

function checkPIN() {

    if (!clueUnlocked) return;

    const enteredPIN = pinInput.value.trim();

    const correctPIN = levels[currentLevel].pin;

    if (!/^\d{4}$/.test(enteredPIN)) {

        showMessage(
            "Please enter a valid 4-digit PIN.",
            "error"
        );

        return;
    }

    if (enteredPIN === correctPIN) {

        showMessage(
            "PIN accepted! Unlocking next level...",
            "success"
        );

        // Move to next question
        setTimeout(() => {

            currentLevel++;

            loadLevel();

            document.getElementById("gameCard")
                .scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }, 800);

    } else {

        showMessage(
            "Incorrect PIN! Please try again.",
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

    progressFill.style.width = percentage + "%";

    progressText.textContent =
        `${completedLevels} / 3 Completed`;

    dots.forEach((dot, index) => {

        dot.classList.remove("active", "completed");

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


// Allow Enter key to submit answers
answerInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkAnswer();
    }

});


// Allow Enter key to submit PIN
pinInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkPIN();
    }

});


// =====================================
// START GAME
// =====================================

loadLevel();
