// Fishing Business Simulator
// Darasimi B.
// Dec 1st, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

//Global Variables

let homeDock, fishingSpot1, castingBg;
let boatInsides;
let rodIdle1, rodIdle2, rodIdle3, rodIdle4;
let hook, spotX, spotY;
let canoe, pig, bubble, rod, attention;
let boatX, boatY;
let fishSpawnPointX, fishSpawnPointY;
let wait, gameX;
let reelX, reelY;

let now = false;
let bait = false;
let done = false;
let casted = false;
let fishingGame = false;
let fishCaught = false;

let startTime, waitTime;
let fishSpeed;
let fishingMinigameSpeed = -8;
let spaced = "none";
let counter = 0;

let fishList = [];
let fishSpawned = false;

let rodIdleImages = [];
let rodIdleIndex = 0;

let rodCastImages = [];
let rodCastIndex = 0;

let fishShadowImages = [];
let fishShadowIndex = 0;

let rodReelImages = [];
let rodReelIndex = 0;

let gameMode = "fishing";
let held = false;



//Code Setup -------------------------------------------------------

async function loadAssets() {
  //sprites
  canoe = await loadImage("/assets/canoe.png");
  hook = await loadImage("/assets/hook_icon.png");
  boatInsides = await loadImage("/assets/BoatInsides.png");
  bobber = await loadImage("/assets/bob.png");
  attention = await loadImage("/assets/attention.png");

  //backgrounds
  homeDock = await loadImage("/assets/home_dock_background.png");
  fishingSpot1 = await loadImage("/assets/fishing_zone_1_background.png");
  castingBg = await loadImage("/assets/Casting_Background.png");
  fishingBg = await loadImage("/assets/underwater_bg1.png");

  //animations

  //rod idle animations
  for (let i = 1; i < 5; i++) {
    rodIdleImages.push(await loadImage("/assets/rod_idle_" + i + ".png"));
  }

  //rod swing animations
  for (let i = 1; i < 11; i++) {
    rodCastImages.push(await loadImage("/assets/cast" + i + ".png"));
  }


  //fish shadow animations
  for (let i = 21; i < 25; i++) {
    fishShadowImages.push(await loadImage("/assets/shadow" + i + "_nobg.png"));
  }

  //fish shadow resize
  for (let i = 0; i < fishShadowImages.length; i++) {
    fishShadowImages[i].resize(110, 110);
  }

  //rod tense & reel animations
  for (let i = 1; i <= 5; i++) {
    rodReelImages.push(await loadImage("/assets/rod_tense" + i + ".png"));
  }
  for (let i = 1; i <= 3; i++) {
    rodReelImages.push(await loadImage("/assets/rod_reel" + i + ".png"));
  }
}

async function setup() {
  await loadAssets();
  current = homeDock;
  createCanvas(1430, 815);

  //Variables regarding canvas
  gameX = width - 200;
  reelX = width * 0.75;
  reelY = height * 0.75;

  //Class Definitions
  pig = new boat(width * 0.39024, height * 0.8);
  bubble1 = new dock_point(random(300, width - 300), random(250, height - 100));
  rod = new fishing_rod((width / 2) - 300, height - 600);
}

//Draw --------------------------------------------------------------

function draw() {
  imageMode(CORNER);

  if (gameMode === "boating") {

    //Backgound setup
    background(0);
    current.resize(1445, 815);
    image(current, -15, 0);

    //Boat Functions and Docking Points
    pig.pages();
    pig.move();
    pig.display();

    if (current === fishingSpot1) {
      bubble1.display();
      bubble1.checkDist();
    }
  }

  if (gameMode === "casting") {

    //Background setup
    castingBg.resize(1445, 815);
    attention.resize(80, 80);
    current = castingBg;
    background(56, 213, 229);
    image(current, -10, 0);
    imageMode(CENTER);
    boatCastingView();

    if (!fishCaught) { //Checking if fishing minigame has not been played

      //Casting Functions
      if (!casted) {//If casting action has not been performed

        rod.cursor();//visualize hook cursor

        if (mouseIsPressed) {//pull back rod
          spotX = mouseX;
          spotY = mouseY;
          spotY = constrain(mouseY, height * 0.5, height);
          image(rodCastImages[0], (width / 2) - 200, height - 300);
          held = true;
        }
        else { // cast rod
          if (held) {
            rod.display_cast();
            if (done) rod.swing();
          }
          else {
            rod.display_Idle();
          }
        }
      }

      else {//If casting action has already been performed

        //Visualize Rod and Fishing Line
        rodCastImages[9].resize(623, 765);
        image(rodCastImages[9], (width / 2) - 200, height - 300);
        rod.swing();

        //Spawn Fish after wait time
        if (!fishSpawned) {
          timer(fishTime());
        }
        for (let i = 0; i < fishList.length; i++) {
          fishList[i].move();
          fishList[i].display();
          if (fishList[i].state === "approaching") {
            image(attention, fishSpawnPointX, fishSpawnPointY - 40);
          }
        }


        // //Removes Fish from array once it leaves the screen
        // if (fishList[i].state === "gone") {
        //   fishList.splice(i, 1);
        // }
      }
    }

    else { // If fishing minigame has been completed
      //animate rod pulling the fish
      for(let i = 0; i < rodReelImages.length; i++){
        rodReelImages[i].resize(0.75 * 740, 0.75 * 1208);
      }


      image(rodReelImages[rodReelIndex], (width / 2) - 380, height - 400);
      if (frameCount % 10 === 0) {
        if (rodReelIndex < 5) {
          rodReelIndex++;
        }
        else{
          if(counter < 3){
            rodReelIndex = 0;
            counter++;
          }
          else if(rodReelIndex < 7){
            rodReelIndex++;
          }
          
        }
      }
      //pull up success message
      //add fish to inventory & fish database
      //reset to no fish caught and not casted
    }

  }

  if (gameMode === "fishing") {

    //Background Setup
    background(0);
    current = fishingBg;
    current.resize(1445, 815);
    image(current, 0, 0);

    //Fish Reel Minigame
    reelFish();
    attention.resize(80, 80);
    image(attention, reelX - 30, reelY - 80);

  }
}


// Global Functions -------------------------------------------------

function keyPressed() {
  if (keyCode === 88) {
    if (now) {
      gameMode = "fishing";
      now = false;
    }
  }

  if (keyCode === 32) {
    if (fishingGame) {
      if (gameX < 350 || gameX > 1070) {
        spaced = "red";
      }
      else if (gameX < 604 || gameX > 830) {
        spaced = "yellow";
      }
      else if (gameX < 810 && gameX > 610) {
        spaced = "green";
      }
      console.log(spaced);
    }
  }

}

function boatCastingView() {
  image(boatInsides, width / 2, height - 300);
}

function fishTime() {

  if (bait) {
    fishSpeed = 3;
    return 5000;
  }
  else {
    fishSpeed = 1;
    return 10000;
  }
}

function timer(totalTime) {
  // let halfTime = totalTime*0.5;
  let elapsedTime = millis() - startTime;
  let remainingTime = totalTime - elapsedTime;


  if (remainingTime <= 0) {
    if (!fishSpawned) {
      fishApproach();
      fishSpawned = true;
    }
  }
  else if (remainingTime > 0 && !fishSpawned) {
    noStroke();
    fill(255);
    textSize(25);
    text("Time remaining: " + floor(remainingTime / 1000), spotX, spotY - 70);
  }


}

function fishApproach() {
  // randomSeed(5);
  let newFish = new fish(spotX - 15, spotY + 15);
  fishList.push(newFish);
}

// function checker(){
//     //Checker
//   // if(gameX < 350 || gameX > 1070){
//   //   console.log("red");
//   // }
//   // else if(gameX < 604 || gameX > 830){
//   //   console.log("yellow");
//   // }
//   // else if(gameX < 810 && gameX > 610){
//   //   console.log("green");
//   // }

// }

function fishingMinigameBar() {
  fill(224, 3, 3);
  rectMode(CENTER);
  rect(width / 2, height * 0.9, width, 60);
  fill(255, 221, 0);
  rect(width / 2, height * 0.9, width * 0.5, 60);
  fill(71, 185, 71);
  rect(width / 2, height * 0.9, width * 0.15, 60);
  rectMode(CORNER);
}

function updateReel() {
  if (spaced === "green") {
    if (reelX > 256) {
      reelX -= (reelX / reelY) * 100;
      reelY -= (reelY / reelX) * 200;
      spaced = "none";
    }
    else {
      reelX = 200;
      reelY = -10;
    }
  }
  else if (spaced === "yellow") {
    reelX += (reelX / reelY) * 50;
    reelY += (reelY / reelX) * 100;
    spaced = "none";
  }
  else if (spaced === "red") {
    reelX += (reelX / reelY) * 100;
    reelY += (reelY / reelX) * 200;
    spaced = "none";
  }
  else if (spaced === "none") {
    reelX += (reelX / reelY) * 0.15;
    reelY += (reelY / reelX) * 0.075;
  }
}

function fishingMinigameRod() {
  //Visuals
  rectMode(CENTER);
  fill(0, 0, 153);
  rect(gameX, height * 0.9, 10, 150);

  //Direction & Speed
  if (gameX <= 100) {
    fishingMinigameSpeed = -fishingMinigameSpeed + 2;
  }
  else if (gameX >= width - 100) {
    fishingMinigameSpeed = -fishingMinigameSpeed - 2;
  }

  //motion
  fishingMinigameSpeed = constrain(fishingMinigameSpeed, -20, 20);
  gameX += fishingMinigameSpeed;

  rectMode(CORNER);
}

function reelFish() {
  let reelPoint = createVector(200, 0);
  fill(255);
  rect(reelX, reelY, 20);

  // let endPoint = p5.Vector.sub(200, 0);

  //Line Appearances
  strokeWeight(5);
  stroke(255);
  line(reelX, reelY, reelPoint.x, reelPoint.y);
  stroke(0);
  strokeWeight(1);

  //fish Shadow
  imageMode(CENTER);
  image(fishShadowImages[fishShadowIndex], reelX, reelY);
  if (frameCount % 3 === 0) {
    if (fishShadowIndex < 3) {
      fishShadowIndex++;
    }
    else {
      fishShadowIndex = 0;
    }
  }
  imageMode(CORNER);

  //minigame Features
  fishingGame = true;
  updateReel();
  fishingMinigameBar();
  fishingMinigameRod();

  //Check if minigame complete
  if (reelX >= width) {
    fishCaught = true;
    gameMode = "casting";
  }
  if (reelY <= 0) {
    fishCaught = true;
    gameMode = "casting";
  }
}

// function attentionSeeker() {
//   wait = millis();
//   if (millis() - wait >= 2000) {
//     if (fishList[i].state === "approaching") {
//       image(attention, fishSpawnPointX, fishSpawnPointY - 40);
//     }
//   }
// }

// Game Classes-------------------------------------------------------------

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
    image(canoe, this.x, this.y);
  }

  move() {
    if (keyIsDown("d")) {
      this.x += this.xSpeed;
      if (keyIsDown("w")) {
        this.y -= this.ySpeed;
      }
      if (keyIsDown("s")) {
        this.y += this.ySpeed;
      }
    }
    else if (keyIsDown("a")) {
      this.x -= this.xSpeed / 2;
      if (keyIsDown("w")) {
        this.y -= this.ySpeed;
      }
      if (keyIsDown("s")) {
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

      for (let i = 0; i < rodIdleImages.length; i++) {
        rodIdleImages[i].resize(325, 674);
      }

      image(rodIdleImages[rodIdleIndex], (width / 2) - 300, height - 600);
      if (frameCount % 35 === 0) {
        if (rodIdleIndex < 3) {
          rodIdleIndex++;
        }
        else {
          rodIdleIndex = 0;
        }
      }

    }
  }

  display_cast() {
    for (let i = 3; i < rodCastImages.length; i++) {
      rodCastImages[i].resize(623, 765);
    }
    image(rodCastImages[rodCastIndex], (width / 2) - 200, height - 300);
    if (frameCount % 3 === 0) {
      if (rodCastIndex < 9) {
        rodCastIndex++;
      }
      else {
        if (!done) {
          // held = false;
          done = true;
          startTime = millis();
          fishSpawned = false;
          fishList = [];
        }
      }
    }

  }

  swing() {
    stroke(255);
    strokeWeight(5);
    line(this.x + 200, this.y + 40, spotX, spotY);
    bobber.resize(40, 40);
    image(bobber, spotX, spotY + 1);
    casted = true;

  }
}

class fish {

  constructor(x, y) {

    //Where the fish wants to go
    this.target = createVector(x, y);

    //random starting position around the bobber
    this.position = createVector(x + random(-300, 300), y + random(-10, 150));


    this.speed = fishSpeed;
    this.size = 20;

    this.state = "approaching";
    this.waitStart = 0;

    // Destination for leaving
    this.exit = createVector(0, 0);

  }

  move() {

    if (this.state === "approaching") {

      let direction = p5.Vector.sub(this.target, this.position);

      if (direction.mag() > this.speed) {

        direction.normalize();
        direction.mult(this.speed);

        this.position.add(direction);

      }
      else {

        this.position.set(this.target);

        this.state = "waiting";
        now = true;
        this.waitStart = millis();

      }

    }

    else if (this.state === "waiting") {

      if (millis() - this.waitStart >= 2000) {
        now = false;
        // Determine which side of the screen to leave through
        let exitX;

        if (this.position.x > width / 2) {
          exitX = width + 50;
        }
        else {
          exitX = -50;
        }

        this.exit = createVector(exitX, random(this.position.y, height));

        this.state = "leaving";

      }

    }

    else if (this.state === "leaving") {
      this.dip();
    }

  }

  display() {

    noStroke();
    fill(0, 0, 0, 130);

    circle(this.position.x, this.position.y, this.size);
    fishSpawnPointX = this.position.x;
    fishSpawnPointY = this.position.y;

    if (this.state === "waiting") {
      fill(255);
      textSize(20);
      text("Press X", this.position.x, this.position.y - 70);
    }

  }

  dip() {

    let direction = p5.Vector.sub(this.exit, this.position);

    if (direction.mag() > 6) {

      direction.normalize();
      direction.mult(6);

      this.position.add(direction);

    }
    else {
      this.state = "gone";
      startTime = millis();
      fishSpawned = false;

    }

  }

}