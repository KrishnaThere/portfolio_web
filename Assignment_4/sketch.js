function setup() {
  let cnv = createCanvas(600, 1200);
  cnv.parent('sketch-holder'); // puts the canvas inside <div id="sketch-holder">
}

function draw() {
  background(0);
  let lightDir = constrain(map(mouseX, 0, width, -1, 1), -1, 1);
  drawHead(300, 8, 0.80, lightDir);

  
 //shirt

  noStroke()

  push();
  translate(0,400);
  push()
 clip(shirtmask);
  
    let a=50;
  frameRate(4)

let Random=int(random(1,10))
let r=random(5,15)

  for(let y=0; y<a;y++){
   for(let x=0;x<a;x++){  
     
     if(x%2==0 && y%4==0)
       {fill('#ffb8f9')}
      else if(x%3==0 && y%3==0)
       {fill('#fffa5c')} 
     else if ( x%2==0 && y%2==0)
       {fill('#ff4d4d')}
     
     else if( (x*y)%(Random))
       {fill('#79c3fb') }
   
     else{fill(255)}
  
     rect(x*(width/a),y*(width/a),width/a)
   }
  }
  pop()

 //jacket pattern
   

  push()
  clip(jacketmask)
  let m = 10

   fill('white')
  triangle(150, 0, 300, 300, 0, 400);
  triangle(450,0,300,300,600,400)
  
  for(let i=0;i<600/m;i++){
    noStroke()
    fill('black')
    quad(m*i,0,m*i+m/2,0,m*i +m/2,600,m*i,600)
  }
pop()

   // collar
  push();
  noStroke();
  fill('black');
  let spin = frameCount * 0.5;              // rotation speed
  for (let k = 0; k < 8; k++) {
    let a = k * TWO_PI / 8 + spin;
    circle(300 + cos(a) * 50, sin(a) * 50, 38);
  }
  stroke('white');
  strokeWeight(3);
  circle(300, 0, 100);
  pop();

   //buttons
  for(let i=0; i<5; i++){
    button(300,65*i+100,20)
  }


  pop();

  
  push();
    translate(0, 800);
    drawPants();
  drawShoe(215, -1, '#7a3e52');
  drawShoe(385, 1, '#7a3e52');
  drawLeg(202, '#e2d1a9', '#c95f68');
  drawLeg(372, '#e2d1a9', '#c95f68');

  pop();
}
function drawPants() 
{
  noStroke();

  fill('#c95f68');
  ellipse(215, 65, 170, 175);
  ellipse(245, 90, 125, 145);
  ellipse(185, 95, 110, 130);

  fill('#7a3e52');
  ellipse(385, 65, 170, 175);
  ellipse(355, 90, 125, 145);
  ellipse(415, 95, 110, 130);

  push();

  clip(function() {ellipse(215, 65, 170, 175); ellipse(245, 90, 125, 145); ellipse(185, 95, 110, 130);});

  fill('#e2d1a9');

  for (let row = 0; row < 7; row++) 
  {
    for (let col = 0; col < 7; col++) 
    {
      circle(125 + col * 28, -15 + row * 28, 12);
    }
  }

  pop();

  push();

  clip(function() { ellipse(385, 65, 170, 175); ellipse(355, 90, 125, 145); ellipse(415, 95, 110, 130); });

  fill('#79a7b8');

  for (let i = 0; i < 9; i++) 
  {
    rect(290 + i * 25, -30, 12, 230);
  }

  pop();

  fill('#e7a5a8');
  ellipse(215, 160, 70, 35);
  ellipse(385, 160, 70, 35);
}

function drawLeg(x, legColor, stripeColor) 
{
  noStroke();

  fill(legColor);
  rect(x, 170, 26, 125);

  fill(stripeColor);

  for (let i = 0; i < 4; i++) 
  {
    rect(x, 185 + i * 30, 26, 10);
  }

  fill('#e7a5a8');
  ellipse(x + 13, 170, 45, 30);
  ellipse(x + 13, 295, 48, 32);
}

function drawShoe(x, direction, shoeColor) 
{
  noStroke();
  fill(shoeColor);

  ellipse(x + 35 * direction, 325, 100, 55);
  ellipse(x + 80 * direction, 320, 90, 45);
  ellipse(x + 115 * direction, 305, 70, 38);

  triangle(x + 105 * direction, 320, x + 155 * direction, 280, x + 135 * direction, 325 );

  fill('#e2d1a9');
  circle(x + 155 * direction, 280, 20);
}

function jacketmask() {
  fill('white')
  triangle(150, 0, 300, 300, 0, 400);
  triangle(450,0,300,300,600,400)
}

function shirtmask(){
    quad(150,0,450,0,600,400,0,400);
}

function button(x,y,r){
  fill('black')
  circle(x,y,r)
  fill('white')
  circle(x,y,r-15)
}


//Bangcheng Fu -- Head
function drawHead(x, y, scaleFac, lightDir) {
  push();
  translate(x, y);
  scale(scaleFac);
  noStroke();
  let light = constrain(lightDir, -1, 1);
  fill('#ec7d80');
  ellipse(0, 20, 64, 40);
  fill('#e2d1a9');
  headOutline();
  fill('#b95f73');
  beginShape();
  vertex(-89, 209);
  maskCurve(-108, 72, -76, 34, 0, 34);
  maskCurve(88, 30, 103, 79, 89, 207);
  maskCurve(64, 143, 46, 105, 34, 110);
  maskCurve(9, 121, 14, 224, 13, 273);
  vertex(-13, 273);
  maskCurve(-15, 224, -9, 119, -35, 111);
  maskCurve(-53, 106, -74, 164, -89, 209);
  endShape(CLOSE);
  for (let side of [-1, 1]) {
    push();
    scale(side, 1);
    fill(81, 37, 47, 28 + max(0, -side * light) * 65);
    beginShape();
    vertex(16, 226);
    maskCurve(29,160, 55, 145, 77, 195);
    maskCurve(56, 172, 37, 183, 16, 226);
    endShape(CLOSE);
    fill('#e97b80');
    beginShape();
    vertex(15, 234);
    maskCurve(5, 180, 18, 109, 36, 106);
    maskCurve(57, 99, 84, 157, 88, 208);
    maskCurve(76, 226, 75, 181, 58, 171);
    maskCurve(36, 149, 29, 191, 15, 234);
    endShape(CLOSE);
    pop();
  }
  fill('#b95f73');
  rect(-13, 176, 26, 105, 7);
  fill('#e97b80');
  beginShape();
  vertex(-14, 276);
  maskCurve(-12, 294, -31, 320, -25, 333);
  maskCurve(-19, 340, -10, 330, 0, 332);
  maskCurve(11, 330, 20, 340, 26, 332);
  maskCurve(32, 320, 13, 294, 14, 276);
  endShape(CLOSE);
  push();
  
  clip(headOutline); // AI Assisted
  for (let side of [-1, 1]) {
    push();
    scale(side, 1);
    fill(74, 30, 41, 10 + max(0, -side * light) * 65);
    beginShape();
    vertex(95, 91);
    maskCurve(104, 218, 77, 388, 20, 400);
    maskCurve(58, 304, 66, 187, 95, 91);
    endShape(CLOSE);
    //AI Assisted
    fill(255, 277, 178, 2 + max(0, side * light) * 11);
    for (let layer = 0; layer < 4; layer++) {
      ellipse(55, 275, 46 - layer * 7, 172 - layer * 15);
    }
    fill(74, 30, 41, 8 + max(0, -side * light) * 68);
    quad(13, 197, 24, 208, 35, 322, 13, 331);
    fill(255, 224, 179, 12 + max(0, side * light) * 68);
    quad(2, 159, 10, 172, 10, 275, 2, 272);
    pop();
  }
  pop();
  
  fill('#777049');
  ellipse(-25, 253, 15, 18);
  ellipse(25, 253, 15, 18);
  stroke('#403b27');
  strokeWeight(3);
  line(-31, 255, -19, 256);
  line(19, 256, 31, 255);

  noFill();
  stroke('#c66478');
  strokeWeight(5);
  bezier(-36, 370, -17, 345, 17, 345, 36, 370);
  strokeWeight(2);
  bezier(-23, 357, -8, 364, 8, 364, 23, 357);
  pop();
}

function headOutline() {
  beginShape();
  vertex(0, 34);
  maskCurve(80, 29, 99, 65, 94, 156);
  maskCurve(90, 252, 74, 341, 44, 384);
  maskCurve(24, 406, -24, 406, -44, 384);
  maskCurve(-74, 341, -90, 252, -94, 156);
  maskCurve(-99, 65, -80, 29, 0, 34);
  endShape(CLOSE);
}

// works in p5 1.x (the version your other pages use):
// one bezierVertex call with all three points
function maskCurve(x1, y1, x2, y2, x3, y3) {
  bezierVertex(x1, y1, x2, y2, x3, y3);
}