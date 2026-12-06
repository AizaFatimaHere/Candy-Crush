const candies = ["Blue", "Green", "Orange", "Purple", "Red", "Yellow"];
const width = 5;
const cells = [...document.querySelectorAll(".cell")];
let draggedIndex = null;
let swappedIndex = null;

function randomCandy() {
  return candies[Math.floor(Math.random() * candies.length)];
}

function createCandy(cell) {
  const image = document.createElement("img");
  image.src = `./Images/${randomCandy()}.png`;
  image.alt = "Candy";
  image.draggable = true;
  cell.replaceChildren(image);
}

function candyAt(index) {
  return cells[index]?.querySelector("img") ?? null;
}

function swapCandies(first, second) {
  const a = candyAt(first);
  const b = candyAt(second);
  if (!a || !b) return;
  const source = a.src;
  a.src = b.src;
  b.src = source;
}

cells.forEach((cell, index) => {
  cell.id = String(index);
  cell.addEventListener("dragstart", () => { draggedIndex = index; });
  cell.addEventListener("dragover", event => event.preventDefault());
  cell.addEventListener("drop", event => {
    event.preventDefault();
    swappedIndex = index;
  });
  cell.addEventListener("dragend", () => {
    if (draggedIndex === null || swappedIndex === null) return;
    const adjacent = Math.abs(draggedIndex - swappedIndex) === 1 ||
      Math.abs(draggedIndex - swappedIndex) === width;
    const sameRow = Math.floor(draggedIndex / width) === Math.floor(swappedIndex / width);
    if (adjacent && (sameRow || Math.abs(draggedIndex - swappedIndex) === width)) {
      swapCandies(draggedIndex, swappedIndex);
    }
    draggedIndex = null;
    swappedIndex = null;
  });
  createCandy(cell);
});
