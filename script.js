//import allQuestions from "./allQuestions.js";

/*************************
 * VARIABLES
 *************************/
import allQuestions from "./allQuestions.js";

let quizData = [];
let currentQuestion = 0;
let correctAnswers = 0;
let selectedAnswer = null;

/*************************
 * ELEMENTS
 *************************/
const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");

const subjectSelect = document.getElementById("subject");
const startBtn = document.getElementById("startBtn");

const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");


/*************************
 * FILL SUBJECTS
 *************************/
function populateSubjects() {

    subjectSelect.innerHTML =
        '<option value="">-- Zgjidh Lëndën --</option>';

    for (const subject in allQuestions) {

        const option = document.createElement("option");

        option.value = subject;

        option.textContent = subject
            .toUpperCase()
            .replaceAll("_", " ");

        subjectSelect.appendChild(option);
    }
}


/*************************
 * RANDOM QUESTIONS
 *************************/
function getRandomQuestions(questions, count) {

    const shuffled = [...questions];

    shuffled.sort(() => Math.random() - 0.5);

    return shuffled.slice(0, count);
}


/*************************
 * START QUIZ
 *************************/
startBtn.addEventListener("click", () => {

    const subject = subjectSelect.value;

    if (!subject) {
        alert("Zgjidh lëndën!");
        return;
    }

    const max = Math.min(50, allQuestions[subject].length);

    quizData = getRandomQuestions(allQuestions[subject], max);

    currentQuestion = 0;
    correctAnswers = 0;

    startScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    loadQuestion();
});


/*************************
 * LOAD QUESTION
 *************************/
function loadQuestion() {

    selectedAnswer = null;

    nextBtn.disabled = true;

    optionsEl.innerHTML = "";

    const q = quizData[currentQuestion];

    questionEl.textContent =
        `Pyetja ${currentQuestion + 1}/${quizData.length}: ${q.question}`;


    q.options.forEach((opt, index) => {

        const div = document.createElement("div");

        div.textContent = opt;

        div.className = "option";

        div.addEventListener("click", () => {
            selectOption(div, index);
        });

        optionsEl.appendChild(div);
    });
}


/*************************
 * SELECT OPTION
 *************************/
function selectOption(element, index) {

    // Prevent multiple clicks
    if (selectedAnswer !== null) return;

    selectedAnswer = index;
    nextBtn.disabled = false;

    const correctIndex = quizData[currentQuestion].correct;

    const options = document.querySelectorAll(".option");

    options.forEach((opt, i) => {

        // Correct answer → GREEN
        if (i === correctIndex) {
            opt.style.backgroundColor = "#a8e6a1"; // light green
            opt.style.border = "2px solid green";
        }

        // Wrong selected → RED
        if (i === index && i !== correctIndex) {
            opt.style.backgroundColor = "#f7a1a1"; // light red
            opt.style.border = "2px solid red";
        }

        // Disable further clicks
        opt.style.pointerEvents = "none";
    });
}



/*************************
 * NEXT
 *************************/
nextBtn.addEventListener("click", () => {

    if (selectedAnswer === quizData[currentQuestion].correct) {
        correctAnswers++;
    }

    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    }
    else {
        finishQuiz();
    }
});


/*************************
 * FINISH
 *************************/
function finishQuiz() {

    const percent =
        Math.round((correctAnswers / quizData.length) * 100);

    const passed = percent >= 51;

    quizScreen.innerHTML = `

        <h2>Rezultati</h2>

        <p>Saktë: ${correctAnswers} / ${quizData.length}</p>

        <p>Rezultat: ${percent}%</p>

        <h3>
            ${passed ? "✅ KALOVE" : "❌ NUK KALOVE"}
        </h3>

        <button onclick="location.reload()">
            Rifillo
        </button>
    `;
}


/*************************
 * INIT
 *************************/
populateSubjects();
