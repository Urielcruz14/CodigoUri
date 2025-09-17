const fileInput = document.getElementById("fileInput");
const board = document.getElementById("board");
const gridSizeSelect = document.getElementById("gridSize");
const shuffleBtn = document.getElementById("shuffleBtn");
const solveBtn = document.getElementById("solveBtn");
const previewImg = document.getElementById("previewImg");
const message = document.getElementById("message");

let N = 4;           // tamaño de la cuadrícula
let pieces = [];     // piezas en orden actual
let imageURL = null; // imagen cargada

// Crear piezas según N y aplicar recorte correcto
function buildGrid() {
  board.innerHTML = "";
  board.style.gridTemplateColumns = `repeat(${N}, 1fr)`;
  board.style.gridTemplateRows = `repeat(${N}, 1fr)`;
  pieces = [];

  for (let row = 0; row < N; row++) {
    for (let col = 0; col < N; col++) {
      const index = row * N + col;
      const div = document.createElement("div");
      div.className = "piece";
      div.draggable = true;
      div.dataset.correct = index;

      if (imageURL) {
        div.style.backgroundImage = `url(${imageURL})`;
        div.style.backgroundSize = `${N * 100}% ${N * 100}%`;
        div.style.backgroundPosition = `${(col * 100) / (N - 1)}% ${(row * 100) / (N - 1)}%`;
      }

      addDragAndDrop(div);
      board.appendChild(div);
      pieces.push(div);
    }
  }
}

// Drag & Drop
let dragged = null;

function addDragAndDrop(el) {
  el.addEventListener("dragstart", () => {
    dragged = el;
    el.classList.add("dragging");
  });

  el.addEventListener("dragend", () => {
    dragged = null;
    el.classList.remove("dragging");
  });

  el.addEventListener("dragover", (e) => {
    e.preventDefault();
  });

  el.addEventListener("drop", () => {
    if (dragged && dragged !== el) {
      const i = pieces.indexOf(dragged);
      const j = pieces.indexOf(el);
      [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
      board.innerHTML = "";
      pieces.forEach(p => board.appendChild(p));
      checkSolved();
    }
  });
}

// Mezclar piezas
function shuffle() {
  for (let i = pieces.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
  }
  board.innerHTML = "";
  pieces.forEach(p => board.appendChild(p));
  message.style.display = "none";
}

// Resolver (ordenar según data-correct)
function solve() {
  pieces.sort((a, b) => a.dataset.correct - b.dataset.correct);
  board.innerHTML = "";
  pieces.forEach(p => board.appendChild(p));
  showWin();
}

// Verificar si está resuelto
function checkSolved() {
  const solved = pieces.every((p, i) => +p.dataset.correct === i);
  if (solved) showWin();
}

// Mostrar mensaje y confeti
function showWin() {
  message.style.display = "block";
  launchConfetti();
}

// Eventos
fileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (event) => {
    imageURL = event.target.result;
    previewImg.src = imageURL;
    buildGrid();
  };
  reader.readAsDataURL(file);
});

gridSizeSelect.addEventListener("change", (e) => {
  N = parseInt(e.target.value);
  buildGrid();
});

shuffleBtn.addEventListener("click", shuffle);
solveBtn.addEventListener("click", solve);

// Inicialización con cuadrícula vacía
buildGrid();


// 🎉 Confeti
function launchConfetti() {
  const canvas = document.getElementById("confetti");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const confettis = Array.from({ length: 200 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    w: 5 + Math.random() * 5,
    h: 8 + Math.random() * 8,
    color: `hsl(${Math.random() * 360}, 100%, 50%)`,
    speed: 2 + Math.random() * 5,
  }));

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confettis.forEach((c) => {
      ctx.fillStyle = c.color;
      ctx.fillRect(c.x, c.y, c.w, c.h);
    });
  }

  function update() {
    confettis.forEach((c) => {
      c.y += c.speed;
      if (c.y > canvas.height) c.y = -10;
    });
  }

  function loop() {
    draw();
    update();
    requestAnimationFrame(loop);
  }

  loop();

  setTimeout(() => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }, 5000); // confeti por 5s
}
