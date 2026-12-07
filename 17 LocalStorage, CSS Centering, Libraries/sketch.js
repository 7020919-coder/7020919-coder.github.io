// Local Storage, CSS Centering, Libraries
// Darasimi B.
// Dec 7th, 2026
//
// Extra for Experts:
// "game" -> Bouncing Ball
// +1 pt each time it hits a wall

let gui;
let b;
let myBall;
let totalBounces = 0;

async function setup() {
  createCanvas(300, 300);

  gui = createGui();
  b = createButton("Button", 50, 50);

  myBall = new Ball();
  textSize(100);
  textAlign(CENTER, CENTER);
  if (localStorage.getItem("bounces") === null) {
    localStorage.setItem("bounces", 0);
  }
  else {
    totalBounces = int(localStorage.getItem("bounces"));
  }
}

function draw() {
  background(220);
  myBall.move();
  myBall.display();

  text(totalBounces, width / 2, height / 2);
}

class Ball {
  constructor() {
    this.pos = createVector(width / 2, height / 2);
    let x = random(-5, 5);
    let y = random(-5, 5);
    this.vel = createVector(x, y);
  }

  display() {
    circle(this.pos.x, this.pos.y, 30);
  }

  move() {
    this.pos.add(this.vel);
    if (this.pos.x < 0 || this.pos.x > width) {
      this.vel.x *= -1;
      totalBounces++;
      localStorage.setItem("bounces", totalBounces);
    }
    if (this.pos.y < 0 || this.pos.y > height) {
      this.vel.y *= -1;
      totalBounces++;
      localStorage.setItem("bounces", totalBounces);
    }
  }
}