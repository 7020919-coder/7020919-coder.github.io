// Fishing Business Simulator
// Darasimi B.
// Dec 1st, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"


let homeDock, fishingSpot1, castingBg;
let rodIdle1, rodIdle2, rodIdle3, rodIdle4;
let hook;
let canoe, pig, bubble, rod;
let boatX, boatY;

// let rodIdleImages = [];
// let rodIdleIndex = 0;

let rodPreCastImages = [];
let rodPrecastIndex = 0;

let gameMode = "casting";
let held = false;

async function loadAssets() {
  //sprites
  canoe = await loadImage("/assets/canoe.png");
  hook = await loadImage("/assets/hook_icon.png");

  //backgrounds
  homeDock = await loadImage("/assets/home_dock_background.png");
  fishingSpot1 = await loadImage("/assets/fishing_zone_1_background.png");
  castingBg = await loadImage("/assets/Casting_Background.png");

  //animations

  //rod idle animations
  rodIdle1 = await loadImage("/assets/rod_idle_1.png");
  rodIdle2 = await loadImage("/assets/rod_idle_2.png");
  rodIdle3 = await loadImage("/assets/rod_idle_3.png");
  rodIdle4 = await loadImage("/assets/rod_idle_4.png");

  //rod tense pre-cast animations
  for (let i = 1; i < 8; i++) {
    rodPreCastImages.push(await loadImage("/assets/pre-cast" + i + ".png"));
  }

}

async function setup() {
  await loadAssets();
  current = homeDock;
  createCanvas(820, 500);
  pig = new boat(width * 0.39024, height * 0.8);
  bubble = new dock_point(random(100, width - 100), random(200, height - 100));
  rod = new fishing_rod(100, height - 300, 700);
}

// function resizeAll() {

//   //rod Idle images  
//   rodIdle1.resize(216, 449);
//   rodIdle2.resize(216, 449);
//   rodIdle3.resize(216, 449);
//   rodIdle4.resize(216, 449);

//   //rod pre-cast images
//   for (let i = 1; i < 8; i++) {
//     rodPreCastImages[i].resize(440, 851);
//   }
// }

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
    image(current, -10, 0);
    rod.cursor();

    //Casting Functions
    if (!mouseIsPressed) {
      rod.display_Idle();
    }
    else {
      rod.display_PreCast();
    }
    // rod.swing();


  }
}

class boat {
  //1. Constructor
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.size = 30;

    this.xSpeed = 3;
    this.ySpeed = this.xSpeed / 2;
  }

  //2. Class Methods
  display() {
    imageMode(CENTER);
    // canoe.resize(129,64);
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
        this.y = height * 0.6;
        canoe.resize(129, 64);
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
    this.counter = 0;
    this.tension = 0;
  }

  //2. Class Methods

  cursor() {
    imageMode(CENTER);
    hook.resize(42, 45);
    image(hook, mouseX, mouseY);
  }

  display_Idle() {
    if (!held) {
      imageMode(CORNER);

      rodIdle1.resize(216, 449);
      rodIdle2.resize(216, 449);
      rodIdle3.resize(216, 449);
      rodIdle4.resize(216, 449);

      this.tension = 0;
      if (this.counter < 100) {
        image(rodIdle1, 80, 60);
        this.counter++;
      }
      else if (this.counter < 120) {
        image(rodIdle2, 80, 60);
        this.counter++;
      }
      else if (this.counter < 150) {
        image(rodIdle3, 80, 60);
        this.counter++;
      }
      else if (this.counter < 170) {
        image(rodIdle4, 80, 60);
        this.counter++;
      }
      else {
        image(rodIdle4, 80, 60);
        this.counter = 0;
      }
    }
  }

  display_PreCast() {

    imageMode(CORNER);
    for (let i = 0; i < 7; i++) {
      rodPreCastImages[i].resize(264, 510);
    }

    if (this.tension < 3) {
      image(rodPreCastImages[0], 0, 0);
      this.tension++;
    }
    else if (this.tension < 6) {
      image(rodPreCastImages[1], 0, 0);
      this.tension++;
    }
    else if (this.tension < 9) {
      image(rodPreCastImages[2], 0, 0);
      held = true;
      this.tension++;
    }
    else if (this.tension < 12) {
      image(rodPreCastImages[3], 0, 0);
      this.tension++;
    }
    else if (this.tension < 15) {
      image(rodPreCastImages[4], 0, 0);
      this.tension++;
    }
    else if (this.tension < 18) {
      image(rodPreCastImages[5], 0, 0);
      this.tension++;
    }
    else {
      image(rodPreCastImages[6], 0, 0);
      held = true;
    }
  }

  display_cast() {
    held = false;

  }

  swing() {
    stroke(255);
    strokeWeight(5);
    line(width / 2, height, mouseX, mouseY);
  }
}