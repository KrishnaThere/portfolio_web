//throug this project I wanted to try different time metric systems where completing one circle (hr hand) will complete one day.
//The idea was to see how perception of time may change with just change of metrics


let H = 24; // hours per day
let M = 60; // minutes per hour
let S = 60; // seconds per minute

function setup() {
  let cnv = createCanvas(600, 600);
  cnv.parent('sketch-holder');      // puts the canvas inside <div id="sketch-holder">
  cnv.mousePressed(changeMetric);   // only clicks ON the clock change the metric
  textAlign(CENTER, CENTER);
}

function draw() {
  background(255, 255, 0);

  // fraction of the real day that has passed
  let dayFrac = (hour() * 3600 + minute() * 60 + second()) / 86400;

  // convert to the new metric
  let totalSec = dayFrac * H * M * S;
  let s = totalSec % S;
  let m = (totalSec / S) % M;
  let h = (totalSec / (S * M)) % H;

  translate(width / 2, height / 2);
  let r = 200;

  // clock
  stroke(30);
  strokeWeight(4);
  fill(255);
  circle(0, 0, r * 2);

  // hour ticks half lands at top as 12hr in 24 lands at top
  textSize(12);
  for (let i = 1; i <= H; i++) {
    let a = (TWO_PI * i) / H;
    stroke(0);
    strokeWeight(2);
    line(sin(a) * r * 0.85, -cos(a) * r * 0.85, sin(a) * r, -cos(a) * r);
    noStroke();
    fill(30);
    text(i, sin(a) * r * 0.75, -cos(a) * r * 0.75);
  }

  // hands
  drawHand((h / H) * TWO_PI, r * 0.5, 8, color(0));
  drawHand((m / M) * TWO_PI, r * 0.75, 5, color(0));
  drawHand((s / S) * TWO_PI, r * 0.90, 2, color(255, 0, 0));

  noStroke();
  fill(30);
  circle(0, 0, 14);

  // text on the screen (for context)
  resetMatrix();
  textSize(16);
  text(H + " h/day · " + M + " min/h · " + S + " s/min", width / 2, 30);
  textSize(14);
  text(floor(h) + ":" + floor(m) + ":" + floor(s), width / 2, height - 50);
  fill(120);
  text("click to change metric", width / 2, height - 25);
}

function drawHand(angle, length, w, col) {
  push();                    // each hand rotates on its own, not on top of the previous hand
  rotate(angle);
  stroke(col);
  strokeWeight(w);
  line(0, 0, 0, -length);    // negative = points up, so 0 is at the top of the clock
  pop();
}

// was mousePressed(): renamed so clicks on the nav or Connect panel
// don't change the metric. It's attached to the canvas in setup().
function changeMetric() {
  H = floor(random(4, 101));
  M = (60 * H) / 24;
  S = (3600 * H) / 24;
}