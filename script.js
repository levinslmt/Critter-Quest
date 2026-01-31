const questions = [
  {
    img: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZG9nfGVufDB8fDB8fHww",
    options: ["Cat", "Dog", "Parrot"],
    correct: 1,
  },

  {
    img: "https://images.unsplash.com/photo-1580980407668-6bb45a674180?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fHBpZ2VvbnxlbnwwfHwwfHx8MA%3D%3D",
    options: ["Cow", "Snake", "Pigeon"],
    correct: 2,
  },

  {
    img: "https://images.unsplash.com/photo-1568198972020-de1dab9ac71a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8a2FuZ2Fyb298ZW58MHx8MHx8fDA%3D",
    options: ["Kangaroo", "Rat", "Chicken"],
    correct: 0,
  },
];

let currentQuestion = 0;
let score = 0;

const imageElement = document.querySelector(".image-container img");
const submitBtn = document.querySelector("#submit-btn");
const labels = document.querySelectorAll("label");

function loadQuestion() {
  if (currentQuestion >= questions.length) {
    alert(`Game over! Your Score: ${score}/${questions.length}`);
    resetGame();
    return;
  }

  const question = questions[currentQuestion];
  imageElement.src = question.img;

  labels[0].textContent = question.options[0];
  labels[1].textContent = question.options[1];
  labels[2].textContent = question.options[2];

  const radios = document.querySelectorAll('input[name="animal"]');
  radios.forEach((radio) => (radios.checked = false));
}

function getSelectedAnswer() {
  const radios = document.querySelectorAll('input[name="animal"]');

  for (let i = 0; i < radios.length; i++) {
    if (radios[i].checked) {
      return i;
    }
  }

  return null;
}
function checkAnswer() {
  const choice = getSelectedAnswer();
  if (choice === null) {
    alert("Please select an answer!");
    return;
  }

  if (choice === questions[currentQuestion].correct) {
    alert("Correct! 🥂");
    score++;
    currentQuestion++;
    loadQuestion();
  } else {
    alert("Wrong!");
    currentQuestion++
    loadQuestion();
  };
};

function resetGame() {
    currentQuestion = 0;
    score = 0;
    loadQuestion()
}

submitBtn.addEventListener('click', checkAnswer);
loadQuestion();