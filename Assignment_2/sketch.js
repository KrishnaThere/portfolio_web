// I tried to experiment with different shapes and expressions as mouse moves across X or across Y. Moreover, I struggled a bit with the eyebrows but they workedout fine. I also tried to use mouse pressed function for different shapes of the face.

let faceShape = 0;

function setup() {
  let cnv = createCanvas(600, 600);
  cnv.parent('sketch-holder');   // puts the canvas inside <div id="sketch-holder">
  cnv.mousePressed(changeFace);  // only clicks ON the sketch change the face
  rectMode(CENTER);
}

function draw() {
  background(0);
  noStroke();
  let EX1 = map(mouseX, 0, 600, 200, 250);
  let EX2 = map(mouseX, 0, 600, 350, 400);
  let EY = map(mouseX, 0, 600, 0, 9);

  let PX1 = map(mouseX, 0, 600, 190, 255);
  let PX2 = map(mouseX, 0, 600, 340, 405);

  let PY = map(mouseY, 0, 600, 220, 275);

  let MX = map(mouseX, 0, 600, 350, 250);
  let MY = map(mouseY, 0, 600, 50, 100);

  let SL = map(mouseX, 0, 600, 400, 250);

  let SY = map(mouseX, 0, 600, 150, 350);

  let NX = map(mouseX, 0, 600, 280, 320);
  let NY = map(mouseY, 0, 600, 320, 335);

  let BY = map(mouseY, 0, 600, 170, 185);
  let tilt = map(mouseY, 0, 600, -10, 10);

  fill('white');
  text('move and press mouse', 20, 30);

  // faces
  if (faceShape == 0) {
    fill('orange');
    circle(width / 2, height / 2, 300);
  }

  if (faceShape == 1) {
    fill('#FB607F');
    square(width / 2, height / 2, 300);
  }

  if (faceShape == 2) {
    fill('#03C03C');
    triangle(150, 150, 450, 150, 300, 450);
  }

  //nose
  fill('yellow');
  if (faceShape == 0) {
    ellipse(NX, NY, 35, 30);
  }
  if (faceShape == 1) {
    triangle(NX, NY - 25, NX - 20, NY + 15, NX + 20, NY + 15);
  }
  if (faceShape == 2) {
    square(NX, NY, 25);
  }

  //eyes
  fill('white');
  ellipse(EX1, 250, 75, 100);
  ellipse(EX2, 250, 75, 100);

  //pupil
  fill('black');
  circle(PX1, PY, 40);
  circle(PX2, PY, 40);

  //mouth
  fill('white');
  ellipse(MX, 390, MY, 50);

  //eyebrows
  push();
  stroke('black');
  strokeWeight(10);
  strokeCap(ROUND);
  line(EX1 - 35, BY + tilt, EX1 + 35, BY - tilt);
  line(EX2 - 35, BY - tilt, EX2 + 35, BY + tilt);
  pop();

  //light
  push();
  // blendMode(DIFFERENCE);
  fill(255, 100);
  triangle(SL - 150, 500, SL + 150, 500, SY, 0);
  pop();

  //shadow
  fill(180);
  ellipse(SL, 500, 300, 80);
}

// was mousePressed(): renamed so clicks on the nav or Connect panel
// don't change the face. It's attached to the canvas in setup().
function changeFace() {
  faceShape++;

  if (faceShape > 2) {
    faceShape = 0;
  }
}