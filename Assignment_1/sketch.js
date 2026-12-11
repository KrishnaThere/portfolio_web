let speedx = 5;
let speedy = 4;
let posX = 0;
let posY = 0;

// bird positions and colors (declared here so they aren't accidental globals)
let b1X, b1Y, b2X, b2Y, b3X, b3Y;
let from, mid, to, res, col;

function setup() {
  let cnv = createCanvas(600, 600);
  cnv.parent('sketch-holder'); // puts the canvas inside <div id="sketch-holder">
}

function draw() {

  b1X = mouseX;
  b1Y = mouseY;
  b2X = mouseX + 190;
  b2Y = mouseY + 70;
  b3X = mouseX + 120;
  b3Y = mouseY - 60;

  background(220);

  //background

  from = color('#CCCCFF');
  mid = color('#FFAA41');
  to = color('#FFC0CB');

  res = 100;
  for (let i = 0; i < res; i += 1) {
    col = lerpColor(from, to, i * 1 / res);
    noStroke();
    fill(col);
    rect(0, i * 300 / res, width, 300);
  }

  //sun

  fill('#ffb30f');
  circle(350, 450, 100);

  //mountains

  //mountain1
  fill('#8DB600');
  triangle(0, 600, 500, 400, 800, 600);

  //bird

  // bird part1
  push();
  clip(mask, { invert: true });
  fill(40);
  ellipse(b1X, b1Y, 70, 50);
  pop();

  function mask() {
    ellipse(b1X, b1Y + 10, 70, 50);
  }

  // bird part2
  push();
  clip(mask2, { invert: true });
  fill(40);
  ellipse(b1X + 70, b1Y, 70, 50);
  pop();

  function mask2() {
    ellipse(b1X + 70, b1Y + 10, 70, 50);
  }

  //bird2

  //bird2 part 1
  push();
  clip(maskb2, { invert: true });
  fill(40);
  ellipse(b2X, b2Y, 50, 40);
  pop();

  function maskb2() {
    ellipse(b2X, b2Y + 5, 50, 40);
  }

  // bird2 part2
  push();
  clip(maskb22, { invert: true });
  fill(40);
  ellipse(b2X + 50, b2Y, 50, 40);
  pop();

  function maskb22() {
    ellipse(b2X + 50, b2Y + 5, 50, 40);
  }

  //bird3

  //bird3 part 1
  push();
  clip(maskb3, { invert: true });
  fill(40);
  ellipse(b3X, b3Y, 30, 20);
  pop();

  function maskb3() {
    ellipse(b3X, b3Y + 5, 30, 20);
  }

  // bird3 part2
  push();
  clip(maskb32, { invert: true });
  fill(40);
  ellipse(b3X + 30, b3Y, 30, 20);
  pop();

  function maskb32() {
    ellipse(b3X + 30, b3Y + 5, 30, 20);
  }

  //mountain2
  fill('#568203');
  triangle(-400, 600, 100, 300, 500, 600);

  //mountain3
  fill('#1E4D2B');
  triangle(300, 600, 600, 500, 600, 600);

  //mountain4
  fill('#004225');
  triangle(0, 450, 450, 600, 0, 600);
}