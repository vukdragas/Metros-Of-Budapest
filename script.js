const stations = [ 
    {"id":  0, "x": 0, "y": 0, "type": "A", "train": false, "side": "Buda", "district":  0},
    {"id":  1, "x": 2, "y": 0, "type": "B", "train": false, "side": "Buda", "district":  1},
    {"id":  2, "x": 4, "y": 0, "type": "D", "train": false, "side": "Buda", "district":  2},
    {"id":  3, "x": 6, "y": 0, "type": "D", "train": false, "side": "Pest", "district":  2},
    {"id":  4, "x": 7, "y": 0, "type": "B", "train": false, "side": "Pest", "district":  3},
    {"id":  5, "x": 9, "y": 0, "type": "C", "train": false, "side": "Pest", "district":  4},
    {"id":  6, "x": 0, "y": 1, "type": "D", "train": false, "side": "Buda", "district":  1},
    {"id":  7, "x": 1, "y": 1, "type": "B", "train": false, "side": "Buda", "district":  1},
    {"id":  8, "x": 5, "y": 1, "type": "A", "train": false, "side": "Buda", "district":  2},
    {"id":  9, "x": 8, "y": 1, "type": "C", "train": true, "side": "Pest", "district":  3},
    {"id": 10, "x": 9, "y": 1, "type": "A", "train": false, "side": "Pest", "district":  3},
    {"id": 11, "x": 2, "y": 2, "type": "D", "train": false, "side": "Buda", "district":  1},
    {"id": 12, "x": 4, "y": 2, "type": "D", "train": false, "side": "Buda", "district":  2},
    {"id": 13, "x": 5, "y": 2, "type": "D", "train": false, "side": "Buda", "district":  3},
    {"id": 14, "x": 6, "y": 2, "type": "C", "train": false, "side": "Pest", "district":  3},
    {"id": 15, "x": 9, "y": 2, "type": "D", "train": false, "side": "Pest", "district":  4},
    {"id": 16, "x": 0, "y": 3, "type": "C", "train": false, "side": "Buda", "district":  5},
    {"id": 17, "x": 2, "y": 3, "type": "B", "train": false, "side": "Buda", "district":  5},
    {"id": 18, "x": 3, "y": 3, "type": "C", "train": false, "side": "Buda", "district":  6},
    {"id": 19, "x": 7, "y": 3, "type": "A", "train": false, "side": "Pest", "district":  7},
    {"id": 20, "x": 8, "y": 3, "type": "D", "train": false, "side": "Pest", "district":  7},
    {"id": 21, "x": 0, "y": 4, "type": "B", "train": false, "side": "Buda", "district":  5},
    {"id": 22, "x": 3, "y": 4, "type": "A", "train": false, "side": "Buda", "district":  6},
    {"id": 23, "x": 4, "y": 4, "type": "B", "train": false, "side": "Buda", "district":  6},
    {"id": 24, "x": 5, "y": 4, "type": "C", "train": false, "side": "Pest", "district":  6},
    {"id": 25, "x": 6, "y": 4, "type": "A", "train": true , "side": "Pest", "district":  6},
    {"id": 26, "x": 9, "y": 4, "type": "A", "train": false, "side": "Pest", "district":  7},
    {"id": 27, "x": 0, "y": 5, "type": "A", "train": false, "side": "Buda", "district":  5},
    {"id": 28, "x": 2, "y": 5, "type": "C", "train": false, "side": "Buda", "district":  5},
    {"id": 29, "x": 5, "y": 5, "type": "D", "train": false, "side": "Pest", "district":  6},
    {"id": 30, "x": 6, "y": 5, "type": "J?", "train": false, "side": "Pest", "district":  6},
    {"id": 31, "x": 9, "y": 5, "type": "B", "train": false, "side": "Pest", "district":  7},
    {"id": 32, "x": 1, "y": 6, "type": "C", "train": false, "side": "Buda", "district":  5},
    {"id": 33, "x": 3, "y": 6, "type": "D", "train": true , "side": "Buda", "district":  6},
    {"id": 34, "x": 6, "y": 6, "type": "B", "train": false, "side": "Pest", "district":  6},
    {"id": 35, "x": 7, "y": 6, "type": "D", "train": false, "side": "Pest", "district":  7},
    {"id": 36, "x": 8, "y": 6, "type": "C", "train": true , "side": "Pest", "district":  7},
    {"id": 37, "x": 0, "y": 7, "type": "B", "train": false, "side": "Buda", "district":  9},
    {"id": 38, "x": 3, "y": 7, "type": "A", "train": false, "side": "Buda", "district": 10},
    {"id": 39, "x": 4, "y": 7, "type": "B", "train": false, "side": "Buda", "district": 10},
    {"id": 40, "x": 6, "y": 7, "type": "B", "train": false, "side": "Pest", "district": 10},
    {"id": 41, "x": 9, "y": 7, "type": "A", "train": false, "side": "Pest", "district": 11},
    {"id": 42, "x": 1, "y": 8, "type": "A", "train": false, "side": "Buda", "district":  9},
    {"id": 43, "x": 2, "y": 8, "type": "B", "train": false, "side": "Buda", "district":  9},
    {"id": 44, "x": 5, "y": 8, "type": "C", "train": false, "side": "Buda", "district": 10},
    {"id": 45, "x": 8, "y": 8, "type": "D", "train": false, "side": "Pest", "district": 11},
    {"id": 46, "x": 0, "y": 9, "type": "D", "train": false, "side": "Buda", "district":  8},
    {"id": 47, "x": 2, "y": 9, "type": "C", "train": false, "side": "Buda", "district":  9},
    {"id": 48, "x": 3, "y": 9, "type": "A", "train": true , "side": "Buda", "district": 10},
    {"id": 49, "x": 6, "y": 9, "type": "D", "train": false, "side": "Buda", "district": 10},
    {"id": 50, "x": 7, "y": 9, "type": "A", "train": false, "side": "Pest", "district": 11},
    {"id": 51, "x": 8, "y": 9, "type": "C", "train": false, "side": "Pest", "district": 11},
    {"id": 52, "x": 9, "y": 9, "type": "B", "train": false, "side": "Pest", "district": 12}
]

const lines = [
    {"id": 0, "name": "M1", "color": "#FFD800", "start": 19},
    {"id": 1, "name": "M2", "color": "#E41F18", "start": 28},
    {"id": 2, "name": "M3", "color": "#005CA5", "start":  3},
    {"id": 3, "name": "M4", "color": "#4CA22F", "start": 39}
]

const cards = [
  { id: "A", type: "side"},
  { id: "B", type: "side"},
  { id: "C", type: "side"},
  { id: "D", type: "side"},
  { id: "J", type: "side"},
  { id: "A", type: "center"},
  { id: "B", type: "center"},
  { id: "C", type: "center"},
  { id: "D", type: "center"},
  { id: "J", type: "center"},
  { id: "Switch", type: "center"}
];

let totalScore = 0;                    
let railwayPoints = 0;                 
let railwayConnections = new Map();   
let roundScores = [];

const RAILWAY_VALUES = [0,1,2,4,6,8,11,14,17,21,25];

let lineStations = new Map();

let timerInterval;
let time = 0;
let player = "";

const canvas = document.querySelector('#grid');
const ctx = canvas.getContext('2d');

const rows = 10;
const cols = 10;
const cellSize = 70;

let switchMode = false;          
let switchPendingStation = null;

canvas.width = cols * cellSize;
canvas.height = rows * cellSize;

let stationButtons = [];
let globalSegments = [];
let globalEdges = new Set();

let gameLinesOrder = [];
let currentRoundIndex = -1;
let currentLine = null;
let roundDrawnCount = 0;
let currentCard = null;
let lastCardFlag = false;

let lineState = {
  visitedStations: new Set(),
  endpoints: [],
  segments: []
};

let currentCardIndex = 0;
let deck = [];

const cardBtn = document.querySelector('#cardBtn');
const cHeader = document.querySelector('.card-header');
const startBtn = document.querySelector('#startBtn');
const scoresBtn = document.querySelector('#scoresBtn');
const descBtn = document.querySelector('#descBtn');

function showScreen(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelector(`#${id}`).classList.add('active');
}

document.querySelector("#backBtn1").addEventListener("click", function() {
    showScreen("menu");
});

document.querySelector("#backBtn2").addEventListener("click", function() {
    showScreen("menu");
});

startBtn.onclick = () => {
  player = document.querySelector('#playerName').value.trim();
  if (!player) {
    return;
  }
  showScreen('game');
  document.querySelector('#welcome').textContent = `Welcome, ${player}!`;
  startTimer();
  initFullGame();
};

scoresBtn.onclick = () => {
  showScreen('scores');
  loadScores();
};

descBtn.onclick = () => showScreen('desc');

function startTimer() {
  time = 0;
  const timerDisplay = document.querySelector('#timer');
  timerInterval = setInterval(() => {
    time += 0.1;
    timerDisplay.textContent = time.toFixed(1);
  }, 100);
}

function endGame() {
  clearInterval(timerInterval);
  const PP = calculateRailwayPoints();
  const junctions = calculateJunctionPoints();
  const finalScore = totalScore + PP + junctions.junctionPoints;
  updateScoreSheet(null, null, true);   
  showBackToMenuButton();
  saveScore(player, time, finalScore);
  document.querySelector('#playerName').value = "";
}

const backToMenuBtn = document.querySelector('#backToMenuBtn');

function showBackToMenuButton() {
  backToMenuBtn.style.display = 'block';
  backToMenuBtn.onclick = () => {
    showScreen('menu');
    backToMenuBtn.style.display = 'none';
    ["1","2","3","4","Final"].forEach(id => {
      const li = document.querySelector(`#${id}`);
      if (li) li.innerHTML = `${id === "Final" ? "Final: " : "Round " + id}:`;
    });
  };
}

function hideBackToMenuButton() {
  backToMenuBtn.style.display = 'none';
}

function saveScore(name, time, finalScore = 0) {
  try {
    const scores = JSON.parse(localStorage.getItem('scores') || '[]');
    const numericTime = typeof time === "number" ? time : parseFloat(time) || 0;
    const numericScore = typeof finalScore === "number" ? finalScore : parseInt(finalScore) || 0;
    scores.push({ name, time: numericTime, finalScore: numericScore });
    localStorage.setItem('scores', JSON.stringify(scores));
  } catch (err) {
    console.error("Error saving score:", err);
  }
}

function loadScores() {
  const list = document.querySelector('#scoreList');
  if (!list) {
    console.warn("No element with id='scoreList' found.");
    return;
  }
  let scores = [];
  try {
    scores = JSON.parse(localStorage.getItem('scores') || '[]');
  } catch (err) {
    console.error("Corrupted localStorage data:", err);
    localStorage.removeItem('scores');
  }

  list.innerHTML = "";

  if (!Array.isArray(scores) || scores.length === 0) {
    list.innerHTML = "<li>No scores saved yet.</li>";
    return;
  }

  scores.sort((a, b) => (b.finalScore || 0) - (a.finalScore || 0));

  for (const s of scores) {
    const li = document.createElement('li');
    const timeVal = typeof s.time === "number" ? s.time.toFixed(1) : parseFloat(s.time).toFixed(1);
    li.textContent = `${s.name || "Unknown"}: ${s.finalScore || 0} pts (${timeVal}s)`;
    list.appendChild(li);
  }
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function buildDeck() {
  deck = cards.map(c => ({ ...c }));
  shuffle(deck);
  currentCardIndex = 0;
}

function pullCard() {
  if (deck.length === 0) {
    return null;
  }
  if (currentCardIndex >= deck.length) {
    shuffle(deck);
    currentCardIndex = 0;
  }
  const card = deck[currentCardIndex++];
  return card;
}

function initFullGame() {
  globalSegments = [];
  globalEdges = new Set();
  stationButtons = [];
  currentRoundIndex = -1;
  gameLinesOrder = shuffle([...lines]);

  ["1","2","3","4","Final"].forEach(id => {
    const li = document.querySelector(`[id="${id}"]`);
    if (li) li.innerHTML = `${id === "Final" ? "Final" : "Round " + id}:`;
  });
  
  totalScore = 0;
  railwayPoints = 0;
  railwayConnections.clear();
  roundScores = [];
  lineStations.clear();
  
  drawBackground();
  nextRound();
  hideBackToMenuButton();
}

function nextRound() {
  currentRoundIndex++;
  if (currentRoundIndex >= gameLinesOrder.length) {
    endGame();
    return;
  }
  
  currentLine = gameLinesOrder[currentRoundIndex];
  roundDrawnCount = 0;
  currentCard = null;
  lastCardFlag = false;
  
  lineState = {
    visitedStations: new Set(),
    endpoints: [],
    segments: []
  };
  lineState.visitedStations.add(currentLine.start);
  lineState.endpoints = [currentLine.start];
  switchMode = false;
  switchPendingStation = null;
  railwayConnections.delete(currentRoundIndex);
  buildDeck();
  cHeader.innerText = `Round ${currentRoundIndex + 1}: ${currentLine.name}`;
  drawAll();
}

function drawBackground() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = c * cellSize;
      const y = r * cellSize;
      const cx = x + cellSize / 2;
      const cy = y + cellSize / 2;
      ctx.strokeStyle = '#ccc';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, cellSize, cellSize);
      ctx.beginPath();
      ctx.moveTo(cx, cy); ctx.lineTo(cx, y);
      ctx.moveTo(cx, cy); ctx.lineTo(cx, y + cellSize);
      ctx.moveTo(cx, cy); ctx.lineTo(x, cy);
      ctx.moveTo(cx, cy); ctx.lineTo(x + cellSize, cy);
      ctx.moveTo(cx, cy); ctx.lineTo(x, y);
      ctx.moveTo(cx, cy); ctx.lineTo(x + cellSize, y);
      ctx.moveTo(cx, cy); ctx.lineTo(x, y + cellSize);
      ctx.moveTo(cx, cy); ctx.lineTo(x + cellSize, y + cellSize);
      ctx.strokeStyle = '#d7d7d7ff';
      ctx.lineWidth = 12;
      ctx.stroke();
    }
  }

  ctx.beginPath();
  ctx.strokeStyle = '#5a73d6ff';
  ctx.lineWidth = 12;
  ctx.moveTo(420, 0);
  ctx.lineTo(420, 70);
  ctx.lineTo(420, 140);
  ctx.lineTo(420, 210);
  ctx.lineTo(350, 280);
  ctx.lineTo(350, 350);
  ctx.lineTo(350, 420);
  ctx.lineTo(350, 490);
  ctx.lineTo(420, 560);
  ctx.lineTo(490, 630);
  ctx.lineTo(490, 700);
  ctx.stroke();

  stationButtons = [];
  for (let i = 0; i < stations.length; i++) {
    const st = stations[i];
    const cx = st.x * cellSize + cellSize / 2;
    const cy = st.y * cellSize + cellSize / 2;
    const radius = 22;
    let color = "#222";
    if (st.train) {
      color = "#614488ff";
    } else {
      const line = lines.find(l => l.start === st.id);
      if (line) color = line.color;
    }
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const label = (st.id === 30) ? "J" : st.type;
    ctx.fillText(label, cx, cy);
    stationButtons.push({ id: st.id, type: st.type, cx, cy, radius });
  }
}

function drawAll() {
  drawBackground();
  for (const seg of globalSegments) {
    const a = stations.find(s => s.id === seg.a);
    const b = stations.find(s => s.id === seg.b);
    if (!a || !b) continue;
    const ax = a.x * cellSize + cellSize / 2;
    const ay = a.y * cellSize + cellSize / 2;
    const bx = b.x * cellSize + cellSize / 2;
    const by = b.y * cellSize + cellSize / 2;
    ctx.beginPath();
    ctx.lineWidth = 10;
    ctx.strokeStyle = seg.color;
    ctx.lineCap = 'round';
    ctx.moveTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.stroke();
  }

  for (const btn of stationButtons) {
    const st = stations.find(s => s.id === btn.id);
    const cx = btn.cx;
    const cy = btn.cy;
    const radius = btn.radius;
    if (lineState.visitedStations.has(btn.id)) {
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      ctx.fill();
    }
    let color = "#222";
    if (st.train) {
      color = "#614488ff";
    } else {
      const line = lines.find(l => l.start === st.id);
      if (line) color = line.color;
    }
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.fillStyle = "#fff";
    ctx.font = "bold 20px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const label = (st.id === 30) ? "J" : st.type;
    ctx.fillText(label, cx, cy);
  }
}

let pendingFirstStation = null;

canvas.addEventListener('click', (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  for (const btn of stationButtons) {
    const dist = Math.hypot(x - btn.cx, y - btn.cy);
    if (dist <= btn.radius) {
      onStationClicked(btn.id);
      break;
    }
  }
});

function onStationClicked(stationId) {
  if (!currentLine || !currentCard) return;
  const st = stations.find(s => s.id === stationId);
  if (!st) return;

  if (switchMode) {
    if (!lineState.visitedStations.has(stationId)) {
      return;
    }
    switchPendingStation = stationId;          
    switchMode = false;                        
    cHeader.innerText = `Card: ${currentCard.id} – ${currentLine.name}`;
    drawAll();
    return;
  }

  if (!pendingFirstStation) {
    if (lineState.segments.length === 0) {
      if (stationId !== currentLine.start) {
        return;
      }
      pendingFirstStation = stationId;
      return;
    }

    if (!lineState.endpoints.includes(stationId)) {
      return;
    }
    pendingFirstStation = stationId;
    return;
  }

  let a = pendingFirstStation;
  let b = stationId;

  if (switchPendingStation !== null) {
    a = switchPendingStation;
    switchPendingStation = null;   
  }

  pendingFirstStation = null;
  if (a === b) return;

  if (!cardMatchesStation(currentCard, stations.find(s => s.id === b))) {
    return;
  }

  const sA = stations.find(s => s.id === a);
  const sB = stations.find(s => s.id === b);

  const dx = Math.abs(sA.x - sB.x);
  const dy = Math.abs(sA.y - sB.y);
  if (!(dx === 0 || dy === 0 || dx === dy)) {
    return;
  }
  if (segmentPassesThroughOtherStation(sA, sB)) {
    return;
  }
  if (segmentIntersectsExisting(sA, sB)) {
    return;
  }
  if (edgeExists(a, b)) return;
  if (lineState.visitedStations.has(b)) return;

  commitSegment(a, b, currentLine);

  if (lastCardFlag) endRound();
  else { currentCard = null; drawAll(); }
}

function cardMatchesStation(card, stationObj) {
  if (!card || !stationObj) return false;
  const cardId = card.id;
  if (cardId === 'J') return true;
  if (stationObj.id === 30) return true;
  return cardId === stationObj.type;
}

function segmentPassesThroughOtherStation(sA, sB) {
  for (const st of stations) {
    if (st.id === sA.id || st.id === sB.id) continue;
    const x = st.x;
    const y = st.y;
    const cross = (x - sA.x) * (sB.y - sA.y) - (y - sA.y) * (sB.x - sA.x);
    if (Math.abs(cross) !== 0) continue;
    const dot = (x - sA.x) * (x - sB.x) + (y - sA.y) * (y - sB.y);
    if (dot <= 0) return true;
  }
  return false;
}

function segmentIntersectsExisting(sA, sB) {
  const a1 = { x: sA.x * cellSize + cellSize / 2, y: sA.y * cellSize + cellSize / 2 };
  const a2 = { x: sB.x * cellSize + cellSize / 2, y: sB.y * cellSize + cellSize / 2 };
  for (const seg of globalSegments) {
    const sa = stations.find(s => s.id === seg.a);
    const sb = stations.find(s => s.id === seg.b);
    if (!sa || !sb) continue;
    if (seg.a === sA.id || seg.a === sB.id || seg.b === sA.id || seg.b === sB.id) continue;
    const b1 = { x: sa.x * cellSize + cellSize / 2, y: sa.y * cellSize + cellSize / 2 };
    const b2 = { x: sb.x * cellSize + cellSize / 2, y: sb.y * cellSize + cellSize / 2 };
    if (segmentsIntersectStrict(a1, a2, b1, b2)) return true;
  }
  return false;
}

function segmentsIntersectStrict(p1, p2, p3, p4) {
  function orient(a, b, c) {
    return (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  }
  function onSegment(a, b, c) {
    return Math.min(a.x, b.x) <= c.x && c.x <= Math.max(a.x, b.x) &&
           Math.min(a.y, b.y) <= c.y && c.y <= Math.max(a.y, b.y);
  }
  const o1 = orient(p1, p2, p3);
  const o2 = orient(p1, p2, p4);
  const o3 = orient(p3, p4, p1);
  const o4 = orient(p3, p4, p2);
  if (o1 === 0 && onSegment(p1, p2, p3)) return true;
  if (o2 === 0 && onSegment(p1, p2, p4)) return true;
  if (o3 === 0 && onSegment(p3, p4, p1)) return true;
  if (o4 === 0 && onSegment(p3, p4, p2)) return true;
  if ((o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) return true;
  return false;
}

function edgeExists(aId, bId) {
  const key = makeEdgeKey(aId, bId);
  return globalEdges.has(key);
}

function makeEdgeKey(a, b) {
  return (a < b) ? `${a}-${b}` : `${b}-${a}`;
}

function commitSegment(aId, bId, lineObj) {
  const color = lineObj.color || '#000';
  globalSegments.push({ a: aId, b: bId, color: lineObj.color, lineId: lineObj.id });
  globalEdges.add(makeEdgeKey(aId, bId));

  [aId, bId].forEach(stationId => {
    const st = stations.find(s => s.id === stationId);
    if (st && st.train) {
      const roundRailConnections = railwayConnections.get(currentRoundIndex) || 0;
      railwayConnections.set(currentRoundIndex, roundRailConnections + 1);
    }
  });

  lineState.visitedStations.add(aId);
  lineState.visitedStations.add(bId);

  if (lineState.segments.length === 0) {
    lineState.endpoints = [aId, bId];
  } else {
    const idx = lineState.endpoints.indexOf(aId);
    if (idx !== -1) {
      lineState.endpoints[idx] = bId;
    } else {
      if (!lineState.endpoints.includes(bId)) lineState.endpoints.push(bId);
    }
    lineState.endpoints = Array.from(new Set(lineState.endpoints)).slice(0, 3);
  }

  lineState.segments.push({ a: aId, b: bId });

  if (!lineStations.has(lineObj.id)) lineStations.set(lineObj.id, new Set());
  lineStations.get(lineObj.id).add(aId);
  lineStations.get(lineObj.id).add(bId);

  drawAll();
}

cardBtn.addEventListener('click', () => {
  if (!currentLine) return;
  if (!currentCard) {
    currentCard = pullCard();
    if (!currentCard) return;
    if (currentCard.id === "Switch") {
      roundDrawnCount++;                     
      currentCard = pullCard();
      if (!currentCard) { endRound(); return; }
      switchMode = true;
      cHeader.innerText = `Card: ${currentCard.id} - ${currentLine.name}`;
      drawAll();
      return;           
    }

    roundDrawnCount++;
    cHeader.innerText = `Card: ${currentCard.id} - ${currentLine.name}`;
    if (roundDrawnCount >= 8) lastCardFlag = true;
    return;
  }

  if (lastCardFlag) { endRound(); return; }

  currentCard = pullCard();
  if (!currentCard) return;
  roundDrawnCount++;
  cHeader.innerText = `Card: ${currentCard.id} - ${currentLine.name}`;
  if (roundDrawnCount >= 8) lastCardFlag = true;
});

function calculateRoundScore() {
  const visitedIds = Array.from(lineState.visitedStations);
  const visitedStations = visitedIds.map(id => stations.find(s => s.id === id));

  const districts = new Set(visitedStations.map(s => s.district));
  const PK = districts.size;

  const districtCounts = new Map();
  visitedStations.forEach(s => {
    districtCounts.set(s.district, (districtCounts.get(s.district) || 0) + 1);
  });
  const PM = Math.max(...Array.from(districtCounts.values()));

  let PD = 0;
  for (const seg of lineState.segments) {
    const sa = stations.find(s => s.id === seg.a);
    const sb = stations.find(s => s.id === seg.b);
    if (sa.side !== sb.side) PD++;
  }

  const FP = (PK * PM) + PD;
  
  roundScores.push(FP);
  totalScore += FP;
  
  return { PK, PM, PD, FP };
}

function calculateRailwayPoints() {
  let totalRailHits = 0;
  for (const [roundIdx, hits] of railwayConnections) {
    totalRailHits += hits;
  }
  const sliderIndex = Math.min(totalRailHits, RAILWAY_VALUES.length - 1);
  return RAILWAY_VALUES[sliderIndex];
}

function calculateJunctionPoints() {
  const stationLineCounts = new Map();
  
  for (const [lineId, stationsSet] of lineStations) {
    for (const stationId of stationsSet) {
      const count = stationLineCounts.get(stationId) || 0;
      stationLineCounts.set(stationId, count + 1);
    }
  }

  let CSP2 = 0, CSP3 = 0, CSP4 = 0;
  for (const count of stationLineCounts.values()) {
    if (count === 2) CSP2++;
    else if (count === 3) CSP3++;
    else if (count === 4) CSP4++;
  }

  return {
    CSP2, CSP3, CSP4,
    junctionPoints: (2 * CSP2) + (5 * CSP3) + (9 * CSP4)
  };
}

function updateScoreSheet(roundIdx, fp, isFinal = false) {
  const id = isFinal ? "Final" : (roundIdx + 1).toString();   
  const li = document.querySelector(`[id="${id}"]`);
  const ul = document.querySelector('.score-list')
  if (!li) return;

  if (isFinal) {
    const { CSP2, CSP3, CSP4, junctionPoints } = calculateJunctionPoints();
    const PP = calculateRailwayPoints();
    const final = totalScore + PP + junctionPoints;
    li.innerHTML = `Final: ${final} pts `+ `<li>Rounds: ${totalScore}</li> `+ `<li>Railways: ${PP}</li>` + `<li>Junctions: ${junctionPoints}</li>`;
  } else {
    li.innerHTML = `Round ${roundIdx + 1}: ${fp} pts`;
  }
}

function endRound() {
  const roundScore = calculateRoundScore();          
  const fp = roundScore.FP;
  const roundRailHits = railwayConnections.get(currentRoundIndex) || 0;
  const railValue = RAILWAY_VALUES[Math.min(roundRailHits, RAILWAY_VALUES.length - 1)];
  railwayPoints += railValue;                         

  updateScoreSheet(currentRoundIndex, fp);

  currentCard = null;
  lastCardFlag = false;
  pendingFirstStation = null;
  switchMode = false;
  switchPendingStation = null;

  setTimeout(nextRound, 600);
}

drawBackground();
drawAll();
cHeader.innerText = "";