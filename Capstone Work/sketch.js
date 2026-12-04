// Fishing Business Simulator
// Darasimi B.
// Dec 1st, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let pig;
let bubble;
let rod;
let motion;
let boatX, boatY;
let fishingTown; //fishing town dimensions -310,50
let gameMode = "boating";


async function loadAssets() {
  fishingTown = await loadImage("/assets/FIshing Town.jpg");
  fishingSpot1 = await loadImage("/assets/Fishing Spot.jpg");
}

async function setup() {
  await loadAssets();
  current = fishingTown;
  createCanvas(950, 700);
  pig = new boat(width / 2, height / 2);
  bubble = new dock_point(random(300, width - 300), random(400, height - 300));
  rod = new fishing_rod(100, height-300, 700);
}



function draw() {
  if (gameMode === "boating") {

    background(0);
    current.resize(1000, 700);
    image(current, -50, 0);
    pig.move();
    bubble.checkDist();
    pig.pages();
    pig.display();
    bubble.display();
    bubble.checkDist();
  }

  if (gameMode === "fishing") {
    background(56, 213, 229);
    fill(90, 142, 233);
    rectMode(CORNER);
    rect(0, height / 2, width, height / 2);
    rod.display();
    rod.swing();


  }
}

class boat {
  //1. Constructor
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 30;
    this.c = color(102, 51, 0);

    this.xSpeed = 3;
    this.ySpeed = this.xSpeed / 2;
  }

  //2. Class Methods
  display() {
    rectMode(CENTER);
    fill(this.c);
    noStroke();

    rect(this.x, this.y, this.size, this.size / 1.5);
    triangle(this.x + this.size / 2, this.y + this.size / 2, this.x + this.size / 2, this.y - this.size / 2, this.x + this.size, this.y);
    triangle(this.x - this.size / 2, this.y + this.size / 2, this.x - this.size / 2, this.y - this.size / 2, this.x - this.size, this.y);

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
    boatX = this.x;
    boatY = this.y;
  }

  pages() {
    if (this.x > width) {
      if (current === fishingTown) {
        this.x = 20;
        current = fishingSpot1;
      }
    }
    else if (this.x < 0) {
      if (current === fishingSpot1) {
        this.x = width - 20;
        current = fishingTown;
      }
    }
  }

}

class dock_point {
  //1. Constructor
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 100;
    this.c = color(255, 255, 255, 120);
  }

  //2. Class Methods
  display() {
    if (current === fishingSpot1) {
      fill(this.c);
      circle(this.x, this.y, this.size);
      if (this.size < 100) {
        this.size += 2;
      }
      else {
        this.size = 0.1;
      }
    }
  }

  checkDist() {
    if (current === fishingSpot1) {
      if (abs(pig.x - this.x) < 10) {
        if (abs(pig.y - this.y) < 10) {
          gameMode = "fishing";
        }
      }
    }
  }
}

class fishing_rod {
  //1. Constructor
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 300;
    this.c = "brown";
  }

  //2. Class Methods
  display() {
    fill(this.c);
    rect(this.x, this.y, 30, this.size);
  }

  swing() {
    angleMode(DEGREES);
    push();
    translate(this.x, this.y);
    // motion = map(mouseX, 0, width, 180, 0);
    stroke(0);
    strokeWeight(12);
    line(15,0,mouseX,mouseY-300);
    pop();
  }
}