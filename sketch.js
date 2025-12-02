let numSnow =100;
let snowX = [];
let snowY = [];
let snowSpeed =[];


let duck1, duck2, duck3;
let duckImages = [];
let currentDuck;

let duckX = 100;
let duckY = 650;


let currentFrame = 0;
let frameDelay= 10; //how fast the legs switch

let isWalking = false;
let movingLeft = false;
let movingRight = false;

//-------------------------Scene variables-----------------

let bg1;
let  gingerbreadman;
let showFood = true;


let scene =0;
let scene0; //york minster
let scene1; //dark forest
let scene2; //uni campus
let scene3; //derwent xmas statue
let currentScene= scene0;

//-------------------------



let dialogue = [

//scene 0

  "Oh no! Long Boi is lost…It's nearly Christmas, and the students have missed him!",
  "It's cold and snowy… He must make it back on time! Press the left and right arrow keys to exercise his little legs  ",
  "Help Long Boi regain his energy by clicking on the food - to make it back to the University of York where he belongs!",
   "~Click this dialogue box when you have found the food item~",



//scene 1

  "You've made it! Long Boi has regained energy!",
  "But the snow has piled up, and it's getting darker ever since he left town on his way to Uni of York, making it harder to see his energy boost!",
  "Find the food item so that the road ahead is clearer!", //hide behind a tree
"~Click this dialogue box when you have found the food item~",


//scene 2

"Amazing!",
"Long boi was lost in the forest area far far away from home, but you've helped him recover!",
"He used your help to redirect himself to the Uni campus! ",
"We're so close to home!Just find the hidden bit of lunch a student has left  somewhere!",



//scene 3

"WE'VE MADE IT HOME! Whilst Long Boi was away, they made a statue of him because they missed him so much :(",
"Thank you for returning him home, just in time for the Festive Holiday!",
"Merry Christmas!"

];



let dialogueIndex = 0;
let showDialogue = true;



function preload() {

  duck1 = loadImage("assets/duck1still.png");
   duck2 = loadImage("assets/duck2.png");
    duck3 = loadImage("assets/duck3.png");
      bg1 =loadImage("assets/bg1.png"); // clouds, ground higher, tree green, w ornaments

  duckImages=[duck1, duck2, duck3];
  gingerbreadman = loadImage("assets/gingerbreadman.png");
  forest = loadImage("assets/forest.jpg");
  uniwest = loadImage("assets/uniwest.jpg");
  derwentxmas = loadImage("assets/derwentxmas.jpg");  

    }



// ✓    add snow (star exercise)
// ✓     animtae duck using arrays
// ✓       add text at the bottom  , tht you click and then it switches to next sentence => its needs food to regain energy to get back for XMAS
//add little food item , when clicked scene switches through transition, food item resets (if theres time, text can say well done! and then it would dissappear )
//do 4  times on ipad (minister/ forest/ uni of alien building/derwent!) near statue))
// ✓  new text - he has returned for XMAS! we can all celebrate peacefully ! merry xmas on
//music in the background that loops? OMG UNDERTALE



function setup() {

  createCanvas(700, 800);

  for(let i=0; i<numSnow; i++){
  snowX[i]=random(width)
  snowY[i]=random(-height,0)
  snowSpeed[i]=random(1,3);

  }

  noSmooth()
   textFont("Arial");
   currentDuck=duckImages[0]
}



function draw() {

          //scene setup

  background(22, 39, 117);
  imageMode(CENTER);
  drawScene();//so that bg doesnt overwite everything
  image(currentDuck, duckX, duckY,150,150);
  
  image(forest)

//Duck

updateWalkingStatus();
animateDuck();

//Dialogue

  if (showDialogue) {
   drawDialogueBox();

//Snow

  }
  for(let i=0; i<numSnow; i++){// forms a loop so the nsow is infinite
    fill(255)
    ellipse(snowX[i],snowY[i],6,6);
    snowY[i] += snowSpeed[i];
   if (snowY[i] >height){
  snowX[i]=random(width)
  snowY[i]=random(-20,0)
  snowSpeed[i]=random(1,3);

   }
//GingerBreadman
if (scene === 0 && showFood) {
  image(gingerbreadman, 325, 550, 100, 100);
}
}

}
function animateDuck() {
  if (isWalking) {
    if (frameCount % frameDelay === 0) {
      currentFrame = currentFrame === 1 ? 2 : 1;
    }
    currentDuck = duckImages[currentFrame];
  } else {
    currentDuck = duckImages[0];  // index 0 is Duck1=> idle frame
  }
}

// --------- MOVEMENT ----------

function updateWalkingStatus() {//necessary for informing the code to change the frame to make it look like the ducks walking
  isWalking = movingLeft || movingRight;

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


//this is a helper function to check if a point is inside a centered rectangle wh
function pointInCenteredRect(px, py, cx, cy, w, h) {
  return (
    px >= cx - w/2 && px <= cx + w/2 &&
    py >= cy - h/2 && py <= cy + h/2
  );
}


function mousePressed(){
  if (scene === 0 && showFood) {
    if (
      mouseX > 325 && mouseX < 425 &&
      mouseY > 550 && mouseY < 650
    ) {
      handleGingerClick();
      return;   // stop so dialogue doesn’t eat the click
    }
  }

  let boxX=20;
  let boxY= 730;
  let boxWidth = width -30;
  let boxHeight =55;

    if (mouseX > boxX && mouseX < boxX + boxWidth && 
      mouseY > boxY && mouseY < boxY + boxHeight) {

    // dialogie index++; means to move onto the next line of text(index=text number)

    dialogueIndex++;
    // hide dialogue line

    if (dialogueIndex >= dialogue.length) {

      //  hide the dialogue box  when user has clicked through everything

      showDialogue = false;
        // 1. Check if the current scene is the one where the object is clickable

    
        }
    }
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



function drawScene() { //needs boolean for the switching scenes

  if (scene === 0) {
    image(bg1, width/2, height/2, 700, 800);
  }
  else if (scene === 1) {
    image(forest, width/2, height/2, 700, 800);
  }
  else if (scene === 2) {
    image(uniwest, width/2, height/2, 700, 800);
  }
  else if (scene === 3) {
    image(derwentxmas, width/2, height/2, 700, 800);

  }
}