// Fishing Business Simulator
// Darasimi B.
// Dec 1st, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"


let homeDock, fishingSpot1, castingBg;
let canoe, pig, bubble, rod;
let boatX, boatY;
let gameMode = "boating";


async function loadAssets() {
  canoe = await loadImage("/assets/canoe.png");
  homeDock = await loadImage("/assets/home_dock_background.png");
  fishingSpot1 = await loadImage("/assets/fishing_zone_1_background.png");
  castingBg = await loadImage("/assets/Casting_Background.png");
}

async function setup() {
  await loadAssets();
  current = homeDock;
  createCanvas(820, 500);
  pig = new boat(width*0.39024, height*0.8);
  bubble = new dock_point(random(100, width - 100), random(200, height - 100));
  rod = new fishing_rod(100, height-300, 700);
}

function draw() {
  imageMode(CORNER);
  if (gameMode === "boating") {

    //Backgound setup
    background(0);
    current.resize(820, 500);
    image(current, 0, 0);

    //Boat Functions and Docking Points
    pig.move();
    bubble.checkDist();
    pig.pages();
    pig.display();
    bubble.display();
    bubble.checkDist();
  }

  if (gameMode === "casting") {
    
    //Background setup
    current = castingBg;
    background(56, 213, 229);
    image(current, 0, 0);


    //Casting Functions
    // rod.display();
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
    imageMode(CENTER);
    // canoe.resize(129,64);
    fill(this.c);
    noStroke();

    // rect(this.x, this.y, this.size, this.size / 1.5);
    // triangle(this.x + this.size / 2, this.y + this.size / 2, this.x + this.size / 2, this.y - this.size / 2, this.x + this.size, this.y);
    // triangle(this.x - this.size / 2, this.y + this.size / 2, this.x - this.size / 2, this.y - this.size / 2, this.x - this.size, this.y);

    image(canoe, this.x, this.y)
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
      if (current === homeDock) {
        this.x = 20;
        this.y = height*0.6;
        canoe.resize(129,64);
        current = fishingSpot1;
      }
    }
    else if (this.x < 0) {
      if (current === fishingSpot1) {
        this.x = width - 20;
        current = homeDock;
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
          gameMode = "casting";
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
    stroke(255);
    strokeWeight(5);
    line(width/2,height,mouseX,mouseY);
  }
}