//Move the player with the left and right arrow keys to catch the falling objects. 

/* VARIABLES */
let player, fallingCoin, fallingBomb;
let pixelArtFieldImage, coinImage, bombImage, playerImage;
let score;
/* PRELOAD LOADS FILES */
function preload(){
  pixelArtFieldImage = loadImage("pixelArtField.webp");
  coinImage = loadImage("coin.webp");
  bombImage = loadImage("bomb.png");
  playerImage = loadImage("player.png");
}
playerImage.resize(50, 50);
coinImage.resize(20, 20);
bombImage.resize(20, 20);

/* SETUP RUNS ONCE */
function setup() {
  createCanvas(600,400);
  background(224,224,224);

  playerImage.resize(50, 75);
  coinImage.resize(20, 20);
  bombImage.resize(20, 20);
  
  //Create player 
  player = new Sprite(200,300,50,75);
  player.physicsType = "s";
  player.collider = "k";
  player.addImage(playerImage);
  player.w=50;
  player.h=75;
  //Create falling object
  fallingCoin = new Sprite(100,0,10);
  fallingCoin.addImage(coinImage);
  fallingCoin.w=20;
  fallingCoin.h=20;
  
  fallingBomb = new Sprite(100,0,10);
  fallingBomb.addImage(bombImage);
  fallingBomb.w=20;
  fallingBomb.h=20;
  fallingBomb.vel.y = 2;
  fallingCoin.vel.y = 2;
}

/* DRAW LOOP REPEATS */
function draw() {
  image(pixelArtFieldImage,0,0,600,400);
  //player movement
  if (kb.pressing('left')) {
    player.mirror.x = true;
    player.vel.x = -5}
  else if (kb.pressing('right')) {
    player.mirror.x = false;
    player.vel.x = 5}
  else {player.vel.x = 0}

  //coins and bombs flow
  if (fallingCoin.collides(player)) {
    score+=1;
    fallingCoin.pos = {x:ra}
  }
  // Draw directions to screen
  textStyle(BOLD);
  fill(0);
  textSize(12);
  text("Move the \nlayer with the \nleft and right \narrow keys to \ncatch the falling \nobjects.", width-100, 20);

  
}