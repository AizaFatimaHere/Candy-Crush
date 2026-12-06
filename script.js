const candyTypes = ["Blue", "Green", "Orange", "Purple", "Red", "Yellow"];
const width = 5;
const cells = [...document.querySelectorAll(".cell")];
const scoreDisplay = document.getElementById("scoreDisplay");
let score = 0;
let draggedIndex = null;
let targetIndex = null;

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
  const image = cells[index].querySelector("img");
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
      if (col < width - 2 && name === candyName(index + 1) && name === candyName(index + 2)) {
        let end = col + 2;
        while (end + 1 < width && candyName(row * width + end + 1) === name) end++;
        for (let c = col; c <= end; c++) matches.add(row * width + c);
      }
      if (row < width - 2 && name === candyName(index + width) && name === candyName(index + width * 2)) {
        let end = row + 2;
        while (end + 1 < width && candyName((end + 1) * width + col) === name) end++;
        for (let r = row; r <= end; r++) matches.add(r * width + col);
      }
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

function refillBoard() {
  for (let col = 0; col < width; col++) {
    const stack = [];
    for (let row = width - 1; row >= 0; row--) {
      const image = cells[row * width + col].querySelector("img");
      if (image) stack.push(image);
    }
    for (let row = width - 1; row >= 0; row--) {
      const cell = cells[row * width + col];
      if (stack.length) cell.replaceChildren(stack.shift());
      else createCandy(cell);
    }
  }
}

function resolveBoard() {
  let rounds = 0;
  while (clearMatches() && rounds++ < 10) refillBoard();
}

cells.forEach((cell, index) => {
  cell.id = String(index);
  cell.addEventListener("dragstart", () => { draggedIndex = index; });
  cell.addEventListener("dragover", event => event.preventDefault());
  cell.addEventListener("drop", event => { event.preventDefault(); targetIndex = index; });
  cell.addEventListener("dragend", () => {
    if (draggedIndex === null || targetIndex === null) return;
    const distance = Math.abs(draggedIndex - targetIndex);
    const adjacent = distance === 1 || distance === width;
    const sameRow = Math.floor(draggedIndex / width) === Math.floor(targetIndex / width);
    if (adjacent && (sameRow || distance === width)) {
      swap(draggedIndex, targetIndex);
      resolveBoard();
    }
    draggedIndex = null;
    targetIndex = null;
  });
  createCandy(cell);
});
