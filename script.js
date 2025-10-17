const circle = document.getElementById('circle');
const gameArea = document.getElementById('gameArea');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');

let score = 0;
let timeLeft = 20;
let gameActive = true;

function randomPosition() {
  const maxX = gameArea.clientWidth - circle.clientWidth;
  const maxY = gameArea.clientHeight - circle.clientHeight;

  const x = Math.floor(Math.random() * maxX);
  const y = Math.floor(Math.random() * maxY);

  circle.style.left = x + "px";
  circle.style.top = y + "px";
}

circle.addEventListener('click', () => {
  if (!gameActive) return;
  score++;
  scoreDisplay.textContent = score;
  randomPosition();
});

function startTimer() {
  const interval = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;
    if (timeLeft === 0) {
      clearInterval(interval);
      gameActive = false;
      circle.style.display = 'none';
      alert(`Time's up! Your final score is ${score}.`);
    }
  }, 1000);
}

randomPosition();
startTimer();
