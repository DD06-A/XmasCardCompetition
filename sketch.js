let duck1,duck2,duck3
let currentDuck;
let duckX= 40;
let duckY= 650;
//----------------
let bg;
//----------------
let dialogue = [
  "Oh no! The duck is lost… and it's nearly Christmas.",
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
}

function draw() {
  background(22, 39, 117);
  imageMode(CENTER);
  currentDuck=duck1
   image(bg,width/2,height/2,700,800)//make snow bigger, xms tree green 
  image(currentDuck, duckX, duckY,150,150);


  if (showDialogue) {
    drawDialogueBox();
  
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
  text("Click to continue…", 40, 775);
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
