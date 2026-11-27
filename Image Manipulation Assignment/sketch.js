// Image Manipulation Assignment
// Dara Bejide
// Nov 17th, 2026
//
// Extra for Experts:
// - toggling each function on or off automatically changes the image to match the
//   function being called. This feature can be turned off by commenting out the first line
//   of every image manipulation function.


let chip, race, nuit, hand;
let current;

async function loadAssets() {
  chip = await loadImage("/assets/chip.jpg");
  race = await loadImage("/assets/race.jpg");
  nuit = await loadImage("/assets/nuit.jpg");
  hand = await loadImage("/assets/hand.jpg");
}

async function setup() {
  await loadAssets();
  current = chip;
  createCanvas(600, 600);
}



function draw() {
  background(220);
  image(current, 0, 0);
  loadPixels(); //load all pixels on Canvas

  //toggle functions
  majorityColour();
  // noGreenRightSide();
  // fiveColourPosterize();
  // horizontalMirror();


  updatePixels();
}

function majorityColour() {
  current = chip;
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let pick = compareRgb(x, y);
      if(pick === "red"){
        setPixel(x, y, 255, 0, 0);
      }
      else if(pick === "green"){
        setPixel(x, y, 0, 255, 0);
      }
      else{
        setPixel(x,y,0, 0, 255);
      }
      //set the pixel at (x,y) to ___
    }
  }
}

function noGreenRightSide(){
  //loops through pixel array and sets all green values to 0
  current = race;
  for (let i = 0; i < pixels.length; i+=4) {
    pixels[i+1] = 0;
  }
}

function fiveColourPosterize(){
  current = nuit;
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      let avg = getAvg(x,y);
      if(avg >= 205){
        setPixel(x,y,170,230,220);
      }
      else if(avg >= 155){
        setPixel(x,y,105,150,210);
      }
      else if(avg >= 105){
        setPixel(x,y,120,180,60);
      }
      else if(avg >= 55){
        setPixel(x,y,130, 30, 130);
      }
      else{
        setPixel(x,y,90, 10, 50);
      }
    }
  }
}

function horizontalMirror(){
  current = hand;
  let a, b, c;
  for (let x = 0; x < width/2; x++) {
    for (let y = 0; y < height; y++) {
      a = getRed(width-x, y);
      b = getGreen(width-x, y);
      c = getBlue(width-x, y);
      setPixel(x,y,a,b,c);
    }
  }
}

function setPixelOneD(pos, r, g, b) {
  //pos -> 1D location of pixel's red component
  //r,g,b -> new colour values (0-255) for that pixel
  pixels[pos] = r;
  pixels[pos + 1] = g;
  pixels[pos + 2] = b;
}

function setPixel(x, y, r, g, b) {
  //(x,y) -> pixel location
  //r,g,b -> color values
  let index = (y * width + x) * 4;
  setPixelOneD(index, r, g, b);

}

function getAvg(x, y) {
  //return avg intensity of rgb values at (x,y)
  let index = (y * width + x) * 4;
  let r = pixels[index];
  let g = pixels[index + 1];
  let b = pixels[index + 2];
  return int((r + g + b) / 3);
}

function compareRgb(x, y) {
  //return which rgb value is the highest at (x,y)
  let index = (y * width + x) * 4;
  let r = pixels[index];
  let g = pixels[index + 1];
  let b = pixels[index + 2];
  if (r >= g) {
    if (r > b) {
      return "red";
    }
  }
  else if (g > r) {
    if (g >= b) {
      return "green";
    }
  }
  else if (b > r) {
    if (b > g) {
      return "blue";
    }
  }
}

function getRed(x, y) {
  //return red component at an x,y coordinate
  let index = (y * width + x) * 4;
  return pixels[index];
}

function getGreen(x, y) {
  //return green component at an x,y coordinate
  let index = (y * width + x) * 4;
  return pixels[index + 1];
}

function getBlue(x, y) {
  //return blue component at an x,y coordinate
  let index = (y * width + x) * 4;
  return pixels[index + 2];
}