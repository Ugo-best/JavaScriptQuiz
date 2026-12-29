const questions = [
  {
    question: "What does HTML stand for?",
    answers: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlink Text Management Language",
      "Home Tool Markup Language"
    ],
    correct: 0
  },
  {
    question: "Which tag is used for the largest heading?",
    answers: ["<heading>", "<h6>", "<h1>", "<head>"],
    correct: 2
  },
  {
    question: "How do you declare a variable in JavaScript?",
    answers: ["var myVar", "variable myVar", "v myVar", "declare myVar"],
    correct: 0
  },
  {
    question: "Which symbol is used for comments in JavaScript?",
    answers: ["<!-- -->", "//", "#", "**"],
    correct: 1
  },
  {
    question: "What does CSS stand for?",
    answers: [
      "Computer Style Sheets",
      "Cascading Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    correct: 1
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const scoreEl = document.getElementById("score");
const nextBtn = document.getElementById("next");
const questionNumberEl = document.querySelector(".question-number");

function showQuestion() {
  selectedAnswer = null;
  const q = questions[currentQuestion];

  questionNumberEl.textContent = `Question ${currentQuestion + 1} / ${questions.length}`;
  questionEl.textContent = q.question;
  scoreEl.textContent = `Score: ${score}`;
  nextBtn.textContent = currentQuestion === questions.length - 1 ? "Finish" : "Next";

  answersEl.innerHTML = "";

  q.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.className = "answer";
    button.textContent = answer;

    button.addEventListener("click", () => {
      selectedAnswer = index;

      document.querySelectorAll(".answer").forEach((btn) => {
        btn.classList.remove("selected");
        btn.style.backgroundColor = "";
        btn.style.color = "";
      });

      button.classList.add("selected");
      button.style.backgroundColor = "#4f46e5";
      button.style.color = "white";
    });

    answersEl.appendChild(button);
  });
}

nextBtn.addEventListener("click", () => {
  if (currentQuestion >= questions.length) {
    currentQuestion = 0;
    score = 0;
    showQuestion();
    return;
  }

  if (selectedAnswer === null) {
    alert("Please select an answer first");
    return;
  }

  if (selectedAnswer === questions[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionNumberEl.textContent = "Quiz Finished";
    questionEl.textContent = `You scored ${score} out of ${questions.length}!`;
    answersEl.innerHTML = "";
    scoreEl.textContent = `Score: ${score}`;
    nextBtn.textContent = "Restart Quiz";
  }
});

showQuestion();