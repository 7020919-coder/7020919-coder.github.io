// Fishing Business Simulator
// Darasimi B.
// Dec 1st, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let pig;
let fishingTown;
let gameMode = "boating";

async function loadAssets() {
  fishingTown = await loadImage("/assets/FIshing Town.jpg");
}

async function setup() {
  await loadAssets();
  current = fishingTown;
  createCanvas(windowWidth, windowHeight);
  pig = new boat(width / 2, height / 2);
}



function draw() {
  if (gameMode === "boating") {
    background(0);
    image(current,-310,50);
    pig.move();
    pig.display();
  }
}

class boat {
  //1. Constructor
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 30;
    this.c = color(102,51,0);

    this.xSpeed = 3;
    this.ySpeed = this.xSpeed / 2;
  }

  //2. Class Methods
  display() {
    rectMode(CENTER);
    fill(this.c);
    noStroke();
    rect(this.x, this.y, this.size, this.size/1.5);
    triangle(this.x+this.size/2, this.y+this.size/2, this.x+this.size/2, this.y - this.size/2, this.x+this.size, this.y);
    triangle(this.x-this.size/2, this.y+this.size/2, this.x-this.size/2, this.y - this.size/2, this.x-this.size, this.y);

  }

  move() {
    if (keyIsDown(RIGHT_ARROW)) {
      this.x += this.xSpeed;
      if (keyIsDown(UP_ARROW)) {
        this.y -= this.ySpeed;
      }
      if (keyIsDown(DOWN_ARROW)) {
        this.y += this.ySpeed;
      }
    }
    else if (keyIsDown(LEFT_ARROW)) {
      this.x -= this.xSpeed / 2;
      if (keyIsDown(UP_ARROW)) {
        this.y -= this.ySpeed;
      }
      if (keyIsDown(DOWN_ARROW)) {
        this.y += this.ySpeed;
      }
    }
  }

}