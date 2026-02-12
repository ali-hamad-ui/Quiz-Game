const quizData = [
  { type: "mcq", question: "What is the capital of France?", choices: ["Paris", "London", "Berlin", "Rome"], answer: "Paris" },
  { type: "tf", question: "The sun rises in the west. True or False?", answer: "False" },
  { type: "text", question: "Fill in the blank: 5 + 7 = ?", answer: "12" },
  { type: "mcq", question: "Which planet is known as the Red Planet?", choices: ["Earth", "Mars", "Jupiter", "Venus"], answer: "Mars" },
  { type: "tf", question: "Water freezes at 0°C. True or False?", answer: "True" },
  { type: "text", question: "Fill in the blank: The chemical symbol for Gold is ___?", answer: "Au" },
  { type: "mcq", question: "Who wrote 'Hamlet'?", choices: ["Shakespeare", "Tolstoy", "Hemingway", "Rowling"], answer: "Shakespeare" },
  { type: "tf", question: "Light travels faster than sound. True or False?", answer: "True" },
  { type: "text", question: "Fill in the blank: The largest ocean on Earth is the ___ Ocean.", answer: "Pacific" },
  { type: "mcq", question: "What is 9 × 8?", choices: ["72", "81", "64", "90"], answer: "72" }
];

let currentQuestion = 0;
let score = 0;

const questionEl = document.getElementById('question');
const choicesEl = document.getElementById('choices');
const textAnswer = document.getElementById('textAnswer');
const submitBtn = document.getElementById('submitBtn');
const nextBtn = document.getElementById('nextBtn');
const scoreEl = document.getElementById('score');
const quizContainer = document.getElementById('quizContainer');

function showQuestion() {
  const q = quizData[currentQuestion];
  questionEl.textContent = q.question;
  choicesEl.innerHTML = '';
  textAnswer.style.display = 'none';
  submitBtn.style.display = 'none';
  nextBtn.style.display = 'none';

  if(q.type === "mcq"){
    q.choices.forEach(choice => {
      const btn = document.createElement('button');
      btn.textContent = choice;
      btn.classList.add('choiceBtn');
      btn.addEventListener('click', () => checkAnswer(choice));
      choicesEl.appendChild(btn);
    });
  } else if(q.type === "tf") {
    ["True", "False"].forEach(choice => {
      const btn = document.createElement('button');
      btn.textContent = choice;
      btn.classList.add('choiceBtn');
      btn.addEventListener('click', () => checkAnswer(choice));
      choicesEl.appendChild(btn);
    });
  } else if(q.type === "text") {
    textAnswer.value = '';
    textAnswer.style.display = 'block';
    submitBtn.style.display = 'inline-block';
  }
}

function checkAnswer(answer) {
  const q = quizData[currentQuestion];
  if(answer.toString().toLowerCase() === q.answer.toString().toLowerCase()) score++;
  
  Array.from(choicesEl.children).forEach(btn => {
    if(btn.textContent.toLowerCase() === q.answer.toLowerCase()) btn.style.backgroundColor = 'green';
    else btn.style.backgroundColor = 'red';
    btn.disabled = true;
  });

  submitBtn.style.display = 'none';
  nextBtn.style.display = 'inline-block';
}

submitBtn.addEventListener('click', () => {
  const ans = textAnswer.value.trim();
  checkAnswer(ans);
});

nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if(currentQuestion < quizData.length) showQuestion();
  else showScore();
});

function showScore() {
  quizContainer.style.display = 'none';
  scoreEl.style.display = 'block';
  scoreEl.innerHTML = `You scored ${score} out of ${quizData.length}!<br><button onclick="retryQuiz()">Retry Quiz</button>`;
}

function retryQuiz() {
  currentQuestion = 0;
  score = 0;
  scoreEl.style.display = 'none';
  quizContainer.style.display = 'block';
  showQuestion();
}

showQuestion();