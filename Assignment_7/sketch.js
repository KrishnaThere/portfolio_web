//The game is about journey and as a kid I used to and still find it really cool if someone can do quick mental math so I tried to make a practice never ending game to do quick math.

let points = 0;
let xpos = 260;
let bardirection = 0;
let numbers = [];
let nextNumber = 0;
let popups = [];
let startTime = 0;
let gameOver = false;
let horizon = 100;
let vx = 300;
let vy = -10;
let question = "";
let answer = 0;
let asked = 0;
let pencil;
let Right;           
let Wrong;           

// load the pencil and sounds before the game starts (p5 1.x way)
function preload() {
  pencil = loadImage('Pencil.png');
  Right = loadSound('right.mp3');
  Wrong = loadSound('wrong.mp3');
}

function setup() {
  let cnv = createCanvas(600, 600);
  cnv.parent('sketch-holder'); // puts the canvas inside <div id="sketch-holder">
  resetGame();
}

function draw() {
  let t = (millis() - startTime) / 1000;
  let level = floor(t) + 1;

  drawSky();
  drawFloor(t);

  // game over
  // if (gameOver || t >= gametime) {
  //   gameOver = true;
  //   noStroke();
  //   fill(235);
  //   textAlign(CENTER, CENTER);
  //   textSize(30);
  //   text("Time's up!", width / 2, 250);
  //   textSize(18);
  //   text("Score: " + points + " / " + asked + " questions", width / 2, 290);
  //   text("Press Space to restart", width / 2, 320);
  //   return;
  // }

  //send out a new number every so often
  if (millis() > nextNumber) {
    nextNumber = millis() + random(600, 1400);

    //pick the number: 1 in 4 times it is the right answer
    let value;
    if (random() < 0.25) {
      value = answer;
    } else {
      let off = floor(random(1, 15));     // a wrong number, close to the answer
      if (random() < 0.5) {
        value = answer + off;
      } else {
        value = answer - off;
      }
    }

    let n = { x: vx, y: vy, endX: random(-60, width + 60), size: 6, value: value };
    numbers.push(n);
  }

  //arrow keys
  if (keyIsDown(LEFT_ARROW)) bardirection = -1;
  if (keyIsDown(RIGHT_ARROW)) bardirection = 1;
  if (keyIsDown(DOWN_ARROW)) bardirection = 0;

  //bar glides and bounces off the edges
  xpos += bardirection * (4 + level * 0.15);
  if (xpos < 0) { xpos = 0; bardirection = 1; }
  if (xpos > width - 80) { xpos = width - 80; bardirection = -1; }

  //numbers interactions
  let fall = 1 + level * 0.1;
  let gotItRight = false;

  noStroke();
  textAlign(CENTER, CENTER);

  for (let i = numbers.length - 1; i >= 0; i--) {
    let n = numbers[i];

    n.y = n.y + fall;

    let progress = (n.y - vy) / (height - vy);

    n.x = vx + (n.endX - vx) * progress;
    n.size = 6 + 34 * progress;

    if (onBar(n)) {
      if (n.value == answer) {
        points = points + 1;
        gotItRight = true;
        popups.push({ x: n.x, y: n.y, value: n.value, size: n.size, life: 30, colour: "lime" });
        playSound(Right);
      } else {
        points = points - 1;
        popups.push({ x: n.x, y: n.y, value: n.value, size: n.size, life: 30, colour: "red" });
        playSound(Wrong);
      }
      numbers.splice(i, 1);           // remove it from the list
    }

    else if (n.y > height + 20) {
      numbers.splice(i, 1);
    }

    else {
      fill(235);
      textSize(n.size);
      text(n.value, n.x, n.y);
    }
  }

  if (gotItRight) {
    newQuestion();
  }

//right or wrong answers
  for (let i = popups.length - 1; i >= 0; i--) {
    let p = popups[i];
    p.size = p.size + 2;
    p.life = p.life - 1;

    if (p.life <= 0) {
      popups.splice(i, 1);
    } else {
      fill(p.colour);
      textSize(p.size);
      text(p.value, p.x, p.y - 20);
    }
  }

//pencil
  let pencilHeight = pencil.height * 80 / pencil.width;
  image(pencil, xpos, 525 - pencilHeight / 2, 80, pencilHeight);

//score
  noStroke();
  fill(235);
  textAlign(LEFT, TOP);
  textSize(20);
  text("Points: " + points, 12, 12);
  textSize(28);
  text(question + " = ?", 12, 42);
}

// restart the sound from the beginning so quick catches don't get swallowed
function playSound(s) {
  if (!s) return;
  s.stop();
  s.play();
}

//new equation
function newQuestion() {
  let a = floor(random(10, 100));
  let b = floor(random(10, 100));
  if (random() < 0.5) {
    question = a + " + " + b;
    answer = a + b;
  } else {
    if (b > a) { let s = a; a = b; b = s; }
    question = a + " - " + b;
    answer = a - b;
  }
  numbers = [];   // clear the old numbers
  asked++;        // count this question
}

//top sky
function drawSky() {
  noStroke();
  fill(0);
  rect(0, 0, width, horizon);
}

//floor
function drawFloor(t) {
  //clip
  push();
  drawingContext.beginPath();
  drawingContext.rect(0, horizon, width, height - horizon);
  drawingContext.clip();
//floor grid
  noStroke();
  fill(0);
  rect(0, horizon, width, height - horizon);

  stroke(255);
  strokeWeight(2);

  for (let i = -5; i <= 5; i++) {
    line(vx, vy, vx + i * 400, height);
  }

  for (let k = 0; k < 10; k++) {
    let z = 1 + (k - t % 1);
    if (z <= 0.2) continue;
    let y = vy + (height - vy) / z;
    line(0, y, width, y);
  }

  pop();
}

//bar touching
function onBar(n) {
  return n.y > 500 && n.y < 540 && n.x > xpos - 20 && n.x < xpos + 100;
}

function keyPressed() {
  if (key === 'ArrowLeft') bardirection = -1;
  if (key === 'ArrowRight') bardirection = 1;
  if (key === 'ArrowDown') bardirection = 0;
  if (gameOver && key === ' ') resetGame();

  if (key === 'ArrowLeft' || key === 'ArrowRight' || key === 'ArrowDown' || key === ' ') {
    return false;
  }
}

function mousePressed() {
  userStartAudio();   // browsers block sound until the user interacts
  focus();
}

function resetGame() {
  points = 0;
  xpos = 260;
  bardirection = 0;
  startTime = millis();
  nextNumber = millis() + 500;
  gameOver = false;
  popups = [];
  asked = 0;
  newQuestion();
}