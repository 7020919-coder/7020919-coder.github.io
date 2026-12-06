// Fishing Business Simulator
// Darasimi B.
// Dec 1st, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"


let homeDock, fishingSpot1, castingBg;
let boatInsides;
let rodIdle1, rodIdle2, rodIdle3, rodIdle4;
let hook, spotX, spotY;
let canoe, pig, bubble, rod;
let boatX, boatY;

let done = false;

// let rodIdleImages = [];
// let rodIdleIndex = 0;

let rodPreCastImages = [];
let rodPrecastIndex = 0;

let rodCastImages = [];
let rodCastIndex = 0;

let gameMode = "boating";
let held = false;

async function loadAssets() {
  //sprites
  canoe = await loadImage("/assets/canoe.png");
  hook = await loadImage("/assets/hook_icon.png");
  boatInsides = await loadImage("/assets/BoatInsides.png");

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

  //rod swing animations
  for (let i = 1; i < 11; i++) {
    rodCastImages.push(await loadImage("/assets/cast" + i + ".png"));
  }

}

async function setup() {
  await loadAssets();
  current = homeDock;
  createCanvas(1430, 815);
  pig = new boat(width * 0.39024, height * 0.8);
  bubble = new dock_point(random(100, width - 100), random(200, height - 100));
  rod = new fishing_rod((width/2)-300, height-600);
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
    current.resize(1445, 815);
    image(current, -15, 0);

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
    castingBg.resize(1445, 815);
    current = castingBg;
    background(56, 213, 229);
    image(current, -10, 0);
    rod.cursor();
    boatCastingView();

    //Casting Functions
    if (mouseIsPressed) {
      spotX = mouseX;
      spotY = mouseY;
      spotY = constrain(mouseY, height*0.5, height);
      rod.display_PreCast();
    }
    else {
      if (held) {
        rod.display_cast();
        if(done) rod.swing();
      }
      else {
        rod.display_Idle();
      }
    }




  }
}

function boatCastingView(){
  image(boatInsides,width/2, height-300);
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
    noStroke();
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
      if (abs(pig.x - this.x) < 20) {
        if (abs(pig.y - this.y) < 20) {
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

      rodIdle1.resize(325, 674);
      rodIdle2.resize(325, 674);
      rodIdle3.resize(325, 674);
      rodIdle4.resize(325, 674);

      this.tension = 0;
      if (this.counter < 100) {
        image(rodIdle1, (width/2)-300, height-600);
        this.counter++;
      }
      else if (this.counter < 120) {
        image(rodIdle2, (width/2)-300, height-600);
        this.counter++;
      }
      else if (this.counter < 150) {
        image(rodIdle3, (width/2)-300, height-600);
        this.counter++;
      }
      else if (this.counter < 170) {
        image(rodIdle4, (width/2)-300, height-600);
        this.counter++;
      }
      else {
        image(rodIdle4, (width/2)-300, height-600);
        this.counter = 0;
      }
    }
  }

  display_PreCast() {

    imageMode(CORNER);
    for (let i = 0; i < 7; i++) {
      rodPreCastImages[i].resize(396, 765);
    }

    if (this.tension < 5) {
      image(rodPreCastImages[0], (width/2)-300, height-500);
      this.tension++;
    }
    else if (this.tension < 10) {
      image(rodPreCastImages[1], (width/2)-300, height-500);
      this.tension++;
    }
    else if (this.tension < 15) {
      image(rodPreCastImages[2], (width/2)-300, height-500);
      held = true;
      this.tension++;
    }
    else if (this.tension < 20) {
      image(rodPreCastImages[3], (width/2)-300, height-500);
      held = true;
      // this.tension++;
    }
    else if (this.tension < 25) {
      image(rodPreCastImages[4], (width/2)-300, height-500);
      held = true;
      this.tension++;
    }
    else if (this.tension < 30) {
      image(rodPreCastImages[5], (width/2)-300, height-500);
      held = true;
      this.tension++;
    }
    else {
      image(rodPreCastImages[6], (width/2)-300, height-500);
      held = true;
    }

  }

  display_cast() {
    for (let i = 0; i < rodCastImages.length; i++) {
      rodCastImages[i].resize(623, 765);
    }
    image(rodCastImages[rodCastIndex], (width/2)-200, height-300);
    if(frameCount%3 === 0){
      if(rodCastIndex < 9){
        rodCastIndex++;
      }
      else{
        // held = false;
        done = true;
      }
    }

  }

  swing() {
    stroke(255);
    strokeWeight(5);
    line(this.x+200, this.y+40, spotX, spotY);

  }
}