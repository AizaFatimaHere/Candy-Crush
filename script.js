const candies = ["Blue", "Green", "Orange", "Purple", "Red", "Yellow"];
const width = 5;
const cells = [...document.querySelectorAll(".cell")];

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

function generateBoard() {
  cells.forEach((cell, index) => {
    cell.id = String(index);
    createCandy(cell);
  });
}

generateBoard();
