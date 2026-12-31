
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const startBtn = document.getElementById("startBtn");

let player = {
    lane: 1,
    x: 200,
    y: 500,
    jumping: false,
    jumpHeight: 0
};

let obstacles = [];
let coins = [];
let score = 0;
let speed = 4;
let running = false;
let frame = 0;

function drawRoad() {
    ctx.fillStyle = "#475569";
    ctx.fillRect(30, 0, 340, 600);

    ctx.strokeStyle = "white";
    ctx.setLineDash([20, 20]);
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(143, 0);
    ctx.lineTo(143, 600);
    ctx.moveTo(257, 0);
    ctx.lineTo(257, 600);
    ctx.stroke();

    ctx.setLineDash([]);
}

function drawPlayer() {
    const lanes = [86, 200, 314];
    player.x = lanes[player.lane];

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(
        player.x - 18,
        player.y - player.jumpHeight,
        36,
        55
    );

    ctx.fillStyle = "#fcd34d";
    ctx.beginPath();
    ctx.arc(
        player.x,
        player.y - player.jumpHeight - 12,
        17,
        0,
        Math.PI * 2
    );
    ctx.fill();

    ctx.fillStyle = "black";
    ctx.fillRect(
        player.x - 10,
        player.y - player.jumpHeight + 55,
        9,
        20
    );

    ctx.fillRect(
        player.x + 3,
        player.y - player.jumpHeight + 55,
        9,
        20
    );
}

function createObstacle() {
    let lane = Math.floor(Math.random() * 3);

    obstacles.push({
        lane: lane,
        y: -60
    });
}

function createCoin() {
    let lane = Math.floor(Math.random() * 3);

    coins.push({
        lane: lane,
        y: -30
    });
}

function drawObstacles() {
    obstacles.forEach((obstacle, index) => {
        let x = [86, 200, 314][obstacle.lane];

        ctx.fillStyle = "#ef4444";
        ctx.fillRect(x - 25, obstacle.y, 50, 55);

        ctx.fillStyle = "white";
        ctx.fillRect(x - 15, obstacle.y + 10, 30, 7);

        obstacle.y += speed;

        if (
            obstacle.lane === player.lane &&
            obstacle.y + 55 > player.y - 10 &&
            obstacle.y < player.y + 50 - player.jumpHeight
        ) {
            gameOver();
        }

        if (obstacle.y > 600) {
            obstacles.splice(index, 1);
        }
    });
}

function drawCoins() {
    coins.forEach((coin, index) => {
        let x = [86, 200, 314][coin.lane];

        ctx.fillStyle = "#facc15";
        ctx.beginPath();
        ctx.arc(x, coin.y, 12, 0, Math.PI * 2);
        ctx.fill();

        coin.y += speed;

        if (
            coin.lane === player.lane &&
            Math.abs(coin.y - player.y) < 40
        ) {
            score += 10;
            coins.splice(index, 1);
            scoreText.textContent = score;
        }

        if (coin.y > 600) {
            coins.splice(index, 1);
        }
    });
}

function jump() {
    if (!player.jumping) {
        player.jumping = true;
        player.jumpHeight = 110;

        setTimeout(() => {
            player.jumpHeight = 0;
            player.jumping = false;
        }, 500);
    }
}

function gameLoop() {
    if (!running) return;

    ctx.clearRect(0, 0, 400, 600);

    drawRoad();
    drawCoins();
    drawObstacles();
    drawPlayer();

    frame++;

    if (frame % 80 === 0) createObstacle();
    if (frame % 55 === 0) createCoin();

    if (frame % 500 === 0) speed += 0.5;

    score++;
    scoreText.textContent = score;

    requestAnimationFrame(gameLoop);
}

function gameOver() {
    running = false;

    ctx.fillStyle = "rgba(0,0,0,0.7)";
    ctx.fillRect(0, 0, 400, 600);

    ctx.fillStyle = "white";
    ctx.font = "bold 35px Arial";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER", 200, 280);

    ctx.font = "20px Arial";
    ctx.fillText("Score: " + score, 200, 320);

    startBtn.textContent = "PLAY AGAIN";
}

document.addEventListener("keydown", (e) => {
    if (!running) return;

    if (e.key === "ArrowLeft" && player.lane > 0) {
        player.lane--;
    }

    if (e.key === "ArrowRight" && player.lane < 2) {
        player.lane++;
    }

    if (e.key === "ArrowUp" || e.key === " ") {
        jump();
    }
});

startBtn.addEventListener("click", () => {
    obstacles = [];
    coins = [];
    score = 0;
    speed = 4;
    frame = 0;

    player.lane = 1;
    player.jumpHeight = 0;
    player.jumping = false;

    scoreText.textContent = "0";
    startBtn.textContent = "GAME RUNNING";

    running = true;
    gameLoop();
});
