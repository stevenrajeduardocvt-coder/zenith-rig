const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const overlay = document.getElementById('gameOverlay');

let score = 0;
let isPlaying = false;
let tray = { x: 340, w: 120, h: 10 };
let hardware = [];

function startGame() {
    score = 0;
    hardware = [];
    isPlaying = true;
    overlay.style.display = 'none';
    scoreDisplay.innerText = score;
    gameLoop();
}

function spawnHardware() {
    if (Math.random() < 0.04) {
        hardware.push({
            x: Math.random() * (canvas.width - 40),
            y: -40,
            speed: 4 + Math.random() * 4,
            isGpu: Math.random() > 0.5
        });
    }
}

function gameLoop() {
    if (!isPlaying) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Player Socket
    ctx.fillStyle = '#9333ea';
    ctx.fillRect(tray.x, 470, tray.w, tray.h);

    spawnHardware();
    hardware.forEach((item, index) => {
        item.y += item.speed;
        ctx.fillStyle = item.isGpu ? '#ffffff' : '#a855f7';
        ctx.fillRect(item.x, item.y, 40, 25);
        
        if (item.y > 450 && item.x > tray.x && item.x < tray.x + tray.w) {
            hardware.splice(index, 1);
            score += 100;
            scoreDisplay.innerText = score;
        }
        if (item.y > canvas.height) hardware.splice(index, 1);
    });
    requestAnimationFrame(gameLoop);
}

canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    tray.x = mouseX - tray.w / 2;
    if (tray.x < 0) tray.x = 0;
    if (tray.x + tray.w > canvas.width) tray.x = canvas.width - tray.w;
});