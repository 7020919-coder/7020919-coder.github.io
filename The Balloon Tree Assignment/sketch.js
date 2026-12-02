// The Balloon Tree
// Darasimi B.
// Nov 25th, 2026
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

let spit = 5;
let scale = 15;

function setup() {
  createCanvas(500, 500);
}

function draw() {
  background(255);
  randomSeed(5);
  drawTree(width/2, height*.9, 90, 6);
}



function drawLine( x1,  y1,  x2,  y2,  depth) {
  //draw a line segment connecting (x1,y1) to (x2,y2)
  let size;
  let growth;
  line(x1, y1, x2, y2);
  if(depth < 5){
    strokeWeight(0);
    if(depth === 4){
      size = random(20,25);
    }
    else if(depth === 3){
      size = random(20,30);
    }
    else if(depth === 2){
      size = random(20,35);
    }
    else if(depth === 1){
      size = random(30,40);
    }
    if(depth <= spit){ 
      drawLeaf(x2, y2, size);
    }
  }
}

function drawLeaf(x1, y1, w, c){
  c = color(random(255), random(255), random(255), 210);
  fill(c);
  circle(x1, y1, w);
}

function drawTree(x1, y1, angle, depth) {
  let space = map(mouseX,-500,500,0,30);
  let thick = map(depth,0,5,0,5);
  if (depth > 0) {
    let x2 = x1 + (cos(radians(angle))*depth*scale);     //calculate endpoints of current branch
    let y2 = y1 - (sin(radians(angle))*depth*scale);     //using trig ratios. Get shorter based on depth

    strokeWeight(thick);
    drawLine(x1, y1, x2, y2, depth);
    

    //for a 3-branch tree:
    drawTree(x2, y2, angle-space, depth-1);
    drawTree(x2, y2, angle+space, depth-1);
    drawTree(x2, y2, angle, depth-1);
  }
}

function keyPressed(){
  if(key === "z" && spit > 0){
    spit --;
  }
  else if(key === "x" && spit < 5){
    spit ++;
  }
}