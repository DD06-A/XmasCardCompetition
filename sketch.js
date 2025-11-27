let duck1, duck2, duck3;
let duckImages = [];
let currentDuck;
let duckX = 100;
let duckY = 650;


let currentFrame = 0;
let frameDelay= 1; //how fast the legs switch


let isWalking = false;
let movingLeft = false;
let movingRight = false;
//----------------

let bg;

//---------------- 




// Dialogue variables
let dialogue = [
  "Oh no! Long Boi is lost…It's nearly Christmas, and the students have missed him!",
  "It's cold and snowy…",
  "Help Long Boi regain his energy to make it back to the University of York!"
];
let dialogueIndex = 0;
let showDialogue = true;

function preload() {
  duck1 = loadImage("assets/duck1still.png");
   duck2 = loadImage("assets/duck2.png");
    duck3 = loadImage("assets/duck3.png");
      bg =loadImage("assets/bg.png"); // clouds, ground higher, tree green, w ornaments 
  duckImages=[duck1, duck2, duck3];
    }

//add snow (star exercise)
// ✓    animtae duck using arrays 
//add text at the bottom  , tht you click and then it switches to next sentence => its needs food to regain energy to get back for XMAS 
//add little food item , when clicked scene switches through transition, food item resets (if theres time, text can say well done! and then it would dissappear )
//do 4  times on ipad (minister/ uni of alien building/derwent!) near statue)) 
// new text - he has returned for XMAS! we can all celebrate peacefully ! merry xmas on
//music in the background that loops? snowfall-undertale  

function setup() {
    
  createCanvas(700, 800);
  noSmooth()
   textFont("Arial");
   currentDuck=duckImages[0];
   //Snowfall setup
  snow1X = random(width);
  snow1Y = random(height);
  snow1Size = random(5, 10);

  snow2X = random(width);
  snow2Y = random(height);
  snow2Size = random(5, 10);

  snow3X = random(width);
  snow3Y = random(height);
  snow3Size = random(5, 10);
}

function draw() {
 //Scene setup
  background(22, 39, 117);
  imageMode(CENTER);
  image(bg,width/2,height/2,700,800)//make snow bigger, xms tree green 
  image(currentDuck, duckX, duckY,150,150);

//Duck
updateWalkingStatus();
animateDuck();

//Dialogue box
  if (showDialogue) {
drawDialogueBox();

//Snowfall



}
}


function drawSnow(x, y, s) {
  fill(255);
  ellipse(x, y, s, s);  // tiny snow ellipse

  snow(snow1X, snow1Y, snow1Size);
  snow(snow2X, snow2Y, snow2Size);
  snow(snow3X, snow3Y, snow3Size);

  // falling speeds — tiny + slow
  snow1Y += 1;
  snow2Y += 0.7;
  snow3Y += 1.3;

  // reset when they fall off screen
  if (snow1Y > height) snow1Y = 0;
  if (snow2Y > height) snow2Y = 0;
  if (snow3Y > height) snow3Y = 0;
}

function updateSnow() {
  for (let s of snow) {
    s.y += s.speed;

    if (s.y > height) {
      s.y = 0;
      s.x = random(width);
    }
  }
}
//---------------------------------------------------------DUCK ANIMATION ----------------------------------
function animateDuck() {
  if (isWalking) {
    if (frameCount % frameDelay === 0) {
      currentFrame = currentFrame === 1 ? 2 : 1;
    }
    currentDuck = duckImages[currentFrame];
  } else {
    currentDuck = duckImages[0];  // idle
  }
}


function updateWalkingStatus() {//necessary for informing the code to change the frame to make it look like the ducks walking
  isWalking = movingLeft || movingRight;
}

function keyPressed() {
  
  if (keyCode === LEFT_ARROW) {
    duckX -= 30;
  movingLeft = true; 
  }

  if (keyCode === RIGHT_ARROW) {
    duckX += 30;
  
    movingRight = true; 
  }
  updateWalkingStatus();    
}


// I have to define what happens when the Key is released in order to stop th animation cycle from continuing when not moving 
function keyReleased() {
  if (keyCode === RIGHT_ARROW) {
    movingRight = false;
  }
  if (keyCode === LEFT_ARROW) {
    movingLeft = false;
  }

  
  updateWalkingStatus();    
  }
//---------------------------------------------------------- DIALOGUE BOX ------------------------------------------
  function drawDialogueBox() {
  fill(228, 228, 237);
  noStroke();
  rect(20, 730, width - 30, 55, 10);

  fill(0);
  textSize(18);
  textWrap(WORD);
  text(dialogue[dialogueIndex], 40, 740, width - 80);

  textSize(14);
  text("Click to continue…", 40, 795);
}