const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

const box = 20;

let snake;
let direction;
let food;
let score;
let gameInterval;

// Oyunu başlatma fonksiyonu
function startGame() {

    // Eski oyun varsa durdur
    clearInterval(gameInterval);

    // Başlangıç değerleri
    snake = [{ x: 200, y: 200 }];
    direction = "RIGHT";
    score = 0;
    scoreText.textContent = score;

    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    // Oyunu çalıştır
    gameInterval = setInterval(drawGame, 100);
}

// Klavye kontrolü
document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowUp" && direction !== "DOWN")
        direction = "UP";
    else if (event.key === "ArrowDown" && direction !== "UP")
        direction = "DOWN";
    else if (event.key === "ArrowLeft" && direction !== "RIGHT")
        direction = "LEFT";
    else if (event.key === "ArrowRight" && direction !== "LEFT")
        direction = "RIGHT";
});

// Oyunu çiz
function drawGame() {

    // Alanı temizle
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 400, 400);

    // Yemi çiz
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, box, box);

    // Yılanı çiz
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "green" : "lightgreen";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    // Kafa pozisyonu
    let headX = snake[0].x;
    let headY = snake[0].y;

    // Hareket
    if (direction === "UP") headY -= box;
    if (direction === "DOWN") headY += box;
    if (direction === "LEFT") headX -= box;
    if (direction === "RIGHT") headX += box;

    // Yem yeme kontrolü
    if (headX === food.x && headY === food.y) {

        score++;
        scoreText.textContent = score;

        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };

    } else {
        snake.pop();
    }

    let newHead = { x: headX, y: headY };

    // Çarpışma kontrolü
    if (
        headX < 0 || headX >= 400 ||
        headY < 0 || headY >= 400 ||
        collision(newHead, snake)
    ) {
        clearInterval(gameInterval);
        alert("Oyun Bitti! Skor: " + score);
        return;
    }

    snake.unshift(newHead);
}

// Kendine çarpma kontrolü
function collision(head, body) {
    for (let i = 0; i < body.length; i++) {
        if (head.x === body[i].x && head.y === body[i].y) {
            return true;
        }
    }
    return false;
}

// Buton tıklanınca oyunu başlat
startBtn.addEventListener("click", startGame);