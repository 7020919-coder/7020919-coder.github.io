// Recursive Imagery Demo
// Darasimi B.
// Nov 24th, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"


async function setup() {
  createCanvas(windowWidth, windowHeight);
  noFill();
}

function concentric(x, y, d) {
  circle(x, y, d);
  if (d > 10) {//recursive call
    concentric(x, y, d / 1.2);
  }
  //implicit base case
  //if d <= 10, end function and unravel
}

function draw() {
  background(220);
  circleFractal(width / 2, height / 2, width / 2);
  // concentric(width/2, height/2, width);
}

function circleFractal(x, y, d) {
  circle(x, y, d);
  if (d > 1) {
    let newX = x - d / 2;
    circleFractal(x - d / 2, y, d / 2);
    circleFractal(x + d / 2, y, d / 2);
    circleFractal(x, y - d / 2, d / 2);
  }
}