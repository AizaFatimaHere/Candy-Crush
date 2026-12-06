const candyTypes = ["Blue", "Green", "Orange", "Purple", "Red", "Yellow"];
const width = 5;
const cells = [...document.querySelectorAll(".cell")];
const scoreDisplay = document.getElementById("scoreDisplay");
const movesDisplay = document.getElementById("movesRemaining");

let score = 0;
let moves = 20;
let draggedIndex = null;
let targetIndex = null;
let busy = false;

function randomCandy() {
  return candyTypes[Math.floor(Math.random() * candyTypes.length)];
}

function createCandy(cell) {
  const image = document.createElement("img");
  image.src = `./Images/${randomCandy()}.png`;
  image.alt = "Candy";
  image.draggable = true;
  cell.replaceChildren(image);
}

function candyName(index) {
  const image = cells[index]?.querySelector("img");
  return image ? image.src.split("/").pop() : null;
}

function swap(first, second) {
  const a = cells[first].querySelector("img");
  const b = cells[second].querySelector("img");
  if (!a || !b) return;
  [a.src, b.src] = [b.src, a.src];
}

function findMatches() {
  const matches = new Set();
  for (let row = 0; row < width; row++) {
    for (let col = 0; col < width; col++) {
      const index = row * width + col;
      const name = candyName(index);
      if (!name) continue;

      let horizontal = [index];
      for (let c = col + 1; c < width && candyName(row * width + c) === name; c++) {
        horizontal.push(row * width + c);
      }
      if (horizontal.length >= 3) horizontal.forEach(value => matches.add(value));

      let vertical = [index];
      for (let r = row + 1; r < width && candyName(r * width + col) === name; r++) {
        vertical.push(r * width + col);
      }
      if (vertical.length >= 3) vertical.forEach(value => matches.add(value));
    }
  }
  return matches;
}

function clearMatches() {
  const matches = findMatches();
  if (!matches.size) return false;
  matches.forEach(index => cells[index].replaceChildren());
  score += matches.size * 10;
  scoreDisplay.textContent = String(score);
  return true;
}

function dropCandies() {
  for (let col = 0; col < width; col++) {
    const remaining = [];
    for (let row = width - 1; row >= 0; row--) {
      const image = cells[row * width + col].querySelector("img");
      if (image) remaining.push(image);
    }
    for (let row = width - 1; row >= 0; row--) {
      const cell = cells[row * width + col];
      if (remaining.length) cell.replaceChildren(remaining.shift());
      else createCandy(cell);
    }
  }
}

function resolveBoard() {
  let rounds = 0;
  while (clearMatches() && rounds < 20) {
    dropCandies();
    rounds++;
  }
}

function isAdjacent(first, second) {
  const distance = Math.abs(first - second);
  const sameRow = Math.floor(first / width) === Math.floor(second / width);
  return (distance === 1 && sameRow) || distance === width;
}

function finishMove() {
  moves--;
  movesDisplay.textContent = String(moves);
  if (moves <= 0) {
    busy = true;
    setTimeout(() => {
      alert(`Game over! Your score: ${score}`);
      location.reload();
    }, 100);
  }
}

cells.forEach((cell, index) => {
  cell.id = String(index);
  cell.addEventListener("dragstart", event => {
    if (busy) {
      event.preventDefault();
      return;
    }
    draggedIndex = index;
  });
  cell.addEventListener("dragover", event => event.preventDefault());
  cell.addEventListener("drop", event => {
    event.preventDefault();
    targetIndex = index;
  });
  cell.addEventListener("dragend", () => {
    if (busy || draggedIndex === null || targetIndex === null) {
      draggedIndex = targetIndex = null;
      return;
    }
    if (isAdjacent(draggedIndex, targetIndex)) {
      swap(draggedIndex, targetIndex);
      if (findMatches().size) {
        finishMove();
        resolveBoard();
      } else {
        swap(draggedIndex, targetIndex);
      }
    }
    draggedIndex = targetIndex = null;
  });
  createCandy(cell);
});

resolveBoard();
