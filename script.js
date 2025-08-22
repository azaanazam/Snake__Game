const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');

const gridSize = 20; // size of the squares
const tileCount = canvas.width / gridSize;

let snake = [{ x: 10, y: 10 }];
let velocity = { x: 0, y: 0 };
let food = getRandomFoodPosition();
let score = 0;
let gameOver = false;

function getRandomFoodPosition() {
  return {
    x: Math.floor(Math.random() * tileCount),
    y: Math.floor(Math.random() * tileCount)
  };
}

function drawRect(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * gridSize, y * gridSize, gridSize, gridSize);
}

function gameLoop() {
  if (gameOver) {
    ctx.fillStyle = 'red';
    ctx.font = '40px Arial';
    ctx.fillText('Game Over!', canvas.width / 4, canvas.height / 2);
    return;
  }

  // Move snake head
  let head = { x: snake[0].x + velocity.x, y: snake[0].y + velocity.y };

  // Wrap snake position on edges
  if (head.x < 0) head.x = tileCount - 1;
  else if (head.x >= tileCount) head.x = 0;

  if (head.y < 0) head.y = tileCount - 1;
  else if (head.y >= tileCount) head.y = 0;

  // Check collision with self
  for (let part of snake) {
    if (part.x === head.x && part.y === head.y) {
      gameOver = true;
      return;
    }
  }

  snake.unshift(head);

  // Check if snake ate food
  if (head.x === food.x && head.y === food.y) {
    score++;
    scoreDisplay.textContent = 'Score: ' + score;
    food = getRandomFoodPosition();
  } else {
    snake.pop();
  }

  // Clear canvas
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Draw food
  drawRect(food.x, food.y, 'red');

  // Draw snake
  for (let i = 0; i < snake.length; i++) {
    drawRect(snake[i].x, snake[i].y, i === 0 ? '#0f0' : '#0a0');
  }
}

// Keyboard input
window.addEventListener('keydown', e => {
  switch (e.key) {
    case 'ArrowUp':
    case 'w':
      if (velocity.y === 1) break;
      velocity = { x: 0, y: -1 };
      break;
    case 'ArrowDown':
    case 's':
      if (velocity.y === -1) break;
      velocity = { x: 0, y: 1 };
      break;
    case 'ArrowLeft':
    case 'a':
      if (velocity.x === 1) break;
      velocity = { x: -1, y: 0 };
      break;
    case 'ArrowRight':
    case 'd':
      if (velocity.x === -1) break;
      velocity = { x: 1, y: 0 };
      break;
  }
});

// Touch controls (swipe detection)
let touchStartX = null;
let touchStartY = null;

canvas.addEventListener('touchstart', e => {
  const touch = e.touches[0];
  touchStartX = touch.clientX;
  touchStartY = touch.clientY;
});

canvas.addEventListener('touchend', e => {
  if (!touchStartX || !touchStartY) return;
  const touch = e.changedTouches[0];
  const dx = touch.clientX - touchStartX;
  const dy = touch.clientY - touchStartY;

  if (Math.abs(dx) > Math.abs(dy)) {
    if (dx > 30 && velocity.x !== -1) velocity = { x: 1, y: 0 };
    else if (dx < -30 && velocity.x !== 1) velocity = { x: -1, y: 0 };
  } else {
    if (dy > 30 && velocity.y !== -1) velocity = { x: 0, y: 1 };
    else if (dy < -30 && velocity.y !== 1) velocity = { x: 0, y: -1 };
  }

  touchStartX = null;
  touchStartY = null;
});

setInterval(gameLoop, 100);
