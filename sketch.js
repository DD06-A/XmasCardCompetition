let duck1, duck2, duck3;
let duckImages = [];
let currentDuck;
let duckX = 100;
let duckY = 650;



let currentFrame = 0;
let frameDelay = 5;

let isWalking = false;
let movingLeft = false;
let movingRight = false;
//----------------
let bg;
//----------------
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
//animtae duck using arrays 
//add text at the bottom  , tht you click and then it switches to next sentence => its needs food to regain energy to get back for XMAS 
//add little food item , when clicked scene switches through transition, food item resets (if theres time, text can say well done! and then it would dissappear )
//do 4  times on ipad (minister/ forest/ uni of alien building/derwent!) near statue)) 
// new text - he has returned for XMAS! we can all celebrate peacefully ! merry xmas on
//music in the background that loops? OMG UNDERTALE 

function setup() {
    
  createCanvas(700, 800);
  noSmooth()
   textFont("Arial");
   currentDuck=duckImages[0];
}

function draw() {
          //scene setup
  background(22, 39, 117);
  imageMode(CENTER);
  image(bg,width/2,height/2,700,800)//make snow bigger, xms tree green 
  image(currentDuck, duckX, duckY,150,150);

updateWalkingStatus();
animateDuck();

  if (showDialogue) {
   drawDialogueBox();

}
}




function animateDuck() {
  if (isWalking) {
    if (frameCount % frameDelay === 0) {
      currentFrame = currentFrame === 1 ? 2 : 1; 
    }
    currentDuck = duckImages[currentFrame];
  } else {
    currentDuck = duckImages[0];  // idle frame
  }
}

// --------- MOVEMENT ----------
function updateWalkingStatus() {//necessary for informing the code to change the frame to make it look like the ducks walking
  isWalking = movingLeft || movingRight;
}

function animateDuck() {
  if (isWalking) {
    if (frameCount % frameDelay === 0) {
      currentFrame = currentFrame === 1 ? 2 : 1;
    }
    currentDuck = duckImages[currentFrame];
  } else {
    currentDuck = duckImages[0];
  }
}
  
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



function keyPressed() {
  
  if (keyCode === LEFT_ARROW) {
    duckX -= 25;
  movingLeft = true; 
  }

  if (keyCode === RIGHT_ARROW) {
    duckX += 25;
  
    movingRight = true; 
  }
  updateWalkingStatus();    
}


// I have to define what happens when the Key is released in order to stop te animation cycle from continuing when not moving 
function keyReleased() {
  if (keyCode === RIGHT_ARROW) {
    movingRight = false;
  }
  if (keyCode === LEFT_ARROW) {
    movingLeft = false;
  }

  
  updateWalkingStatus();    
  }