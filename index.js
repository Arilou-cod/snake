// ============================
// SELECTION DES ELEMENTS HTML
// ============================

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const restartBtn = document.getElementById("restartBtn");


// ============================
// CONFIGURATION DU JEU
// ============================

const gridSize = 20;
const tileCount = canvas.width / gridSize;

let snake = [
{ x: 10, y: 10 }
];

let food = {
x: 5,
y: 5
};

let dx = 1; // direction initiale pour que le serpent bouge
let dy = 0;

let score = 0;
let gameInterval;


// ============================
// DEMARRER LE JEU
// ============================

function startGame() {

gameInterval = setInterval(gameLoop, 150);

}


// ============================
// BOUCLE PRINCIPALE
// ============================

function gameLoop() {

update();
draw();

}


// ============================
// MISE A JOUR DU JEU
// ============================

function update() {

const head = {
x: snake[0].x + dx,
y: snake[0].y + dy
};


// collision mur

if (
head.x < 0 ||
head.x >= tileCount ||
head.y < 0 ||
head.y >= tileCount
) {
gameOver();
return;
}


// collision avec lui-même

for (let i = 0; i < snake.length; i++) {

if (snake[i].x === head.x && snake[i].y === head.y) {

gameOver();
return;

}

}


// ajouter nouvelle tête

snake.unshift(head);


// manger nourriture

if (head.x === food.x && head.y === food.y) {

score++;
scoreDisplay.textContent = score;

generateFood();

} else {

snake.pop();

}

}


// ============================
// DESSIN DU JEU
// ============================

function draw() {

ctx.fillStyle = "#111";
ctx.fillRect(0, 0, canvas.width, canvas.height);


// serpent

ctx.fillStyle = "#00ff9d";

snake.forEach(part => {

ctx.fillRect(
part.x * gridSize,
part.y * gridSize,
gridSize - 2,
gridSize - 2
);

});


// nourriture

ctx.fillStyle = "red";

ctx.fillRect(
food.x * gridSize,
food.y * gridSize,
gridSize - 2,
gridSize - 2
);

}


// ============================
// GENERER NOURRITURE
// ============================

function generateFood() {

food.x = Math.floor(Math.random() * tileCount);
food.y = Math.floor(Math.random() * tileCount);

}


// ============================
// CONTROLE CLAVIER
// ============================

document.addEventListener("keydown", changeDirection);

function changeDirection(event) {

const key = event.key;

if (key === "ArrowUp" && dy === 0) {

dx = 0;
dy = -1;

}

else if (key === "ArrowDown" && dy === 0) {

dx = 0;
dy = 1;

}

else if (key === "ArrowLeft" && dx === 0) {

dx = -1;
dy = 0;

}

else if (key === "ArrowRight" && dx === 0) {

dx = 1;
dy = 0;

}

}


// ============================
// GAME OVER
// ============================

function gameOver() {

clearInterval(gameInterval);

alert("Game Over ! Score : " + score);

}


// ============================
// RESTART
// ============================

restartBtn.addEventListener("click", restartGame);

function restartGame() {

snake = [{ x: 10, y: 10 }];

dx = 1;
dy = 0;

score = 0;

scoreDisplay.textContent = score;

generateFood();

clearInterval(gameInterval);

startGame();

}


// ============================
// LANCER LE JEU
// ============================

startGame();