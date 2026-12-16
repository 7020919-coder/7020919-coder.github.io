// Files and Map Demo
// Darasimi Bejide
// 16th Dec, 2026.
//
// Extra for Experts:
// Loading a file using maps, spli/spread

let textFile;
let imgFile, rows, cols, colorMap;

async function loadAssets(){
  textFile = await loadStrings("assets/info.txt");
  imgFile = await loadStrings("assets/colorImage.txt");
}

async function setup() {
  createCanvas(windowWidth, windowHeight);
  await loadAssets();
  noLoop();

  //Construct a Map of colors
  colorMap = new Map([
    ["b", "black"],
    ["w", color(255)],
    ["p", "purple"],
    ["r", "red"],
    ["l", "yellow"]
  ])

  //Determine the # of rows and columns
  rows = imgFile.length;
  cols = imgFile[0].length;
}

function draw() {
  background(220);
  drawImage();
}

function drawImage(){
  //read through our text info and construct an image
  let pixelSize = 30;
  for(let y = 0; y < rows; y++){
    let currentRow = imgFile[y];
    for(let x = 0; x < cols; x++){
      let currentKey = currentRow[x];
      fill(colorMap.get(currentKey));
      square(x*pixelSize, y*pixelSize, pixelSize);
    }
  }
}

function processText(){
  //look at 3 different ways to split up larger string into words
  //or chars split()... and spread syntax

  print("SPLIT() into words");
  let splitWords = textFile[0].split(" ");
  print(splitWords);

  print("SPLIT() into characters");
  let splitChars = textFile[1].split("");
  print(splitChars);

  print("SPREAD into chars");
  let spreadChars = [ ...textFile[2] ];
  print(spreadChars);
}