const questions = [
  { text: "Do u love me babyy?", answer: "Yes", dodge: "No" },
  { text: "If I snore like a tractor, would u still sleep beside me?", answer: "Yes", dodge: "No" },
  { text: "What if I ask u to hug me whole day?", answer: "Yes", dodge: "No" },
  { text: "Is cuddling better than arguing?", answer: "Yes", dodge: "No" },
  { text: "u r a good boy", answer: "No", dodge: "Yes" }
];

let currentQuestion = 0;
let score = 0;

const questionContainer = document.getElementById("question-container");
const optionsContainer = document.getElementById("options-container");
const nextBtn = document.getElementById("next-btn");
const resultContainer = document.getElementById("result-container");

function showQuestion() {
  const current = questions[currentQuestion];
  questionContainer.innerText = current.text;

  optionsContainer.innerHTML = `
    <button id="yes-btn">Yes</button>
    <button id="no-btn">No</button>

  `;

  const yesBtn = document.getElementById("yes-btn");
  const noBtn = document.getElementById("no-btn");


  yesBtn.onclick = () => checkAnswer("Yes");
  noBtn.onclick = () => checkAnswer("No");

  // Dodge effect
  if (current.dodge === "Yes") {
    yesBtn.onmouseover = () => moveButton(yesBtn);
  } else if (current.dodge === "No") {
    noBtn.onmouseover = () => moveButton(noBtn);
  }
}

function moveButton(btn) {
  const container = document.querySelector(".quiz-container");
  const maxX = container.offsetWidth - btn.offsetWidth;
  const maxY = container.offsetHeight - btn.offsetHeight;
  btn.style.position = "absolute";
  btn.style.left = Math.random() * maxX + "px";
  btn.style.top = Math.random() * maxY + "px";
}

function checkAnswer(answer) {
  const current = questions[currentQuestion];
  if (answer === current.answer) {
    score++;
  }
  nextBtn.style.display = "block";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
    nextBtn.style.display = "none";
  } else {
    showResult();
  }
});

function showResult() {
  questionContainer.style.display = "none";
  optionsContainer.style.display = "none";
  nextBtn.style.display = "none";
  resultContainer.innerHTML = `
    <h2>Quiz Finished!</h2>
    <p>Your score: ${score}/${questions.length}</p>
  `;
}

// Start quiz
showQuestion();
nextBtn.style.display = "none";
