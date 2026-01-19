// ===== STATE =====
let board = [], emptyIndex = 15, steps = 0, seconds = 0, timer = null, started = false, history = [], winShown = false;

// ===== COLORS =====
const colorMap = {
    1: "bg-green", 2: "bg-red", 3: "bg-blue", 4: "bg-purple",
    5: "bg-yellow", 6: "bg-pink", 7: "bg-indigo", 8: "bg-gray",
    9: "bg-emerald", 10: "bg-amber", 11: "bg-lime",
    12: "bg-purple", 13: "bg-blue", 14: "bg-pink", 15: "bg-yellow"
};

// ===== INIT =====
function initBoard() {
    board = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0];
    emptyIndex = 15;
    renderBoard();
}

// ===== RENDER =====
function renderBoard() {
    const el = document.getElementById("board");
    el.innerHTML = "";
    board.forEach(n => {
        let d = document.createElement("div");
        d.classList.add("tile");
        if (n === 0) d.classList.add("empty");
        else { d.textContent = n; d.classList.add(colorMap[n]); }
        el.appendChild(d);
    });
}

// ===== SHUFFLE =====
function shuffleBoard() {
    const dirs = ["up", "down", "left", "right"];
    for (let i = 0; i < 100; i++) moveInstant(dirs[Math.floor(Math.random() * 4)]);
    renderBoard();
}

function moveInstant(dir) {
    const r = Math.floor(emptyIndex / 4), c = emptyIndex % 4;
    let nxt = emptyIndex;
    if (dir === "up" && r < 3) nxt = emptyIndex + 4;
    if (dir === "down" && r > 0) nxt = emptyIndex - 4;
    if (dir === "left" && c < 3) nxt = emptyIndex + 1;
    if (dir === "right" && c > 0) nxt = emptyIndex - 1;
    if (nxt !== emptyIndex) {
        [board[emptyIndex], board[nxt]] = [board[nxt], board[emptyIndex]];
        emptyIndex = nxt;
    }
}

// ===== TIMER =====
function updateTimer() {
    const m = Math.floor(seconds / 60), s = seconds % 60;
    document.getElementById("timer").textContent =
        `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

// ===== START =====
function startGame() {
    const btn = document.getElementById("start-btn");
    const winText = document.getElementById("win-text");

    if (winShown) {
        winShown = false;
        winText.textContent = "";
    }

    steps = 0; seconds = 0; updateTimer();
    initBoard(); shuffleBoard();
    started = true;

    timer = setInterval(() => { seconds++; updateTimer(); }, 1000);

    btn.textContent = "Kết thúc";
    btn.className = "px-4 py-2 rounded-lg font-semibold text-white bg-red-500";
}

// ===== STOP =====
function stopGame() {
    clearInterval(timer);
    started = false;
    winShown = true;

    const winText = document.getElementById("win-text");
    winText.textContent = "YOU WIN!";

    history.push({ id: history.length + 1, steps, time: document.getElementById("timer").textContent });
    updateHistory();
}

// ===== MOVE PLAYER =====
function moveEmpty(dir) {
    if (!started) return;
    const r = Math.floor(emptyIndex / 4), c = emptyIndex % 4;
    let nxt = emptyIndex;
    if (dir === "up" && r < 3) nxt = emptyIndex + 4;
    if (dir === "down" && r > 0) nxt = emptyIndex - 4;
    if (dir === "left" && c < 3) nxt = emptyIndex + 1;
    if (dir === "right" && c > 0) nxt = emptyIndex - 1;
    if (nxt !== emptyIndex) {
        steps++;
        [board[emptyIndex], board[nxt]] = [board[nxt], board[emptyIndex]];
        emptyIndex = nxt;
        renderBoard();
    }
}

// ===== KEYBOARD =====
window.onkeydown = e => {
    if (!started) return;
    if (e.key === "w" || e.key === "ArrowUp") moveEmpty("up");
    if (e.key === "s" || e.key === "ArrowDown") moveEmpty("down");
    if (e.key === "a" || e.key === "ArrowLeft") moveEmpty("left");
    if (e.key === "d" || e.key === "ArrowRight") moveEmpty("right");
};

// ===== HISTORY =====
function updateHistory() {
    const tb = document.querySelector("#history tbody");
    tb.innerHTML = "";
    history.forEach(r => {
        tb.innerHTML += `<tr><td>${r.id}</td><td>${r.steps}</td><td>${r.time}</td></tr>`;
    });
}

// ===== BUTTON =====
document.getElementById("start-btn").onclick = () => {
    if (!started) startGame();
    else stopGame();
}

initBoard();

