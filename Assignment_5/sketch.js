//interact with it by moving your mouse across the canvas...the sketch makes it look like the traces of drawing are moving because of the moving stripes

let trails;

function setup() {
  let cnv = createCanvas(600, 600);
  cnv.parent('sketch-holder'); // puts the canvas inside <div id="sketch-holder">
  trails = createGraphics(600, 600);
  trails.background(255);
}

function draw() {

  trails.fill(255);
  trails.stroke(0);
  trails.strokeWeight(1.5);

  // Quadrant 1 (top-left)
  let q1x = constrain(map(mouseX, 0, 600, 0, 300), 0, 300);
  let q1y = constrain(map(mouseY, 0, 600, 0, 300), 0, 300);
  trails.ellipse(q1x, q1y, mouseX / 8);

  // Quadrant 2 (top-right)
  let q2x = constrain(map(mouseX, 0, 600, 600, 300), 300, 600);
  let q2y = constrain(map(mouseY, 0, 600, 0, 300), 0, 300);
  trails.ellipse(q2x, q2y, mouseX / 8);

  // Quadrant 3 (bottom-left)
  let q3x = constrain(map(mouseX, 0, 600, 0, 300), 0, 300);
  let q3y = constrain(map(mouseY, 0, 600, 600, 300), 300, 600);
  trails.ellipse(q3x, q3y, mouseX / 8);

  // Quadrant 4 (bottom-right)
  let q4x = constrain(map(mouseX, 0, 600, 600, 300), 300, 600);
  let q4y = constrain(map(mouseY, 0, 600, 600, 300), 300, 600);
  trails.ellipse(q4x, q4y, mouseX / 8);


  background(255);
  image(trails, 0, 0);

  // Moving stripes clipped to the triangles- verticle
  push();
  clip(tri);
  noStroke();
  fill(0);
  let m = 8;
  let shift = (frameCount * 0.3) % m;
  for (let i = -1; i < width / m + 1; i++) {
    rect(m * i + shift, 0, m / 2, height);
  }
  pop();

  // Moving stripes clipped to the triangles- horizontal
  push();
  clip(tri2);
  noStroke();
  fill(0);
  let n = 8;
  let shiftn = (frameCount * 0.3) % n;
  for (let i = -1; i < height / n + 1; i++) {
    rect(0, n * i + shiftn, width, n / 2);
  }
  pop();

}

function tri() {
  triangle(0, 0, 300, 300, 0, 600);
  triangle(600, 0, 300, 300, 600, 600);
}

function tri2() {
  triangle(0, 0, 300, 300, 600, 0);
  triangle(600, 600, 300, 300, 0, 600);
}