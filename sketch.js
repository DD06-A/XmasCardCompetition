let duck1,duck2,duck3
let stepframe =0;
let currentDuck;
let duckX= 40;
let duckY= 500;

function preload() {
  duck1 = loadImage("assets/duck1still.png");
   duck2 = loadImage("assets/duck2.png");
    duck3 = loadImage("assets/duck3.png");
}

function setup() {
    
  createCanvas(600, 600);
  noSmooth()
}

function draw() {
  background(22, 39, 117);
  imageMode(CENTER);
  currentDuck=duck1
  image(currentDuck, duckX, duckY,150,150);
  
}
function keyPressed() {
  if (keyCode === LEFT_ARROW) {
    duckX -= 25;
    return false; 
  }

  if (keyCode === RIGHT_ARROW) {
    duckX += 25;
    updateWalkingFrame();
  }
}
function updateWalkingFrame() {
  frame = frame + 1;

  if (frame % 2 === 0) {
    currentDuck = duck3;
  } else {
    currentDuck = duck2;
  }
}
function keyReleased() {
  currentDuck = duckStill;
}