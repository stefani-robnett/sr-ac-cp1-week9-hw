let b;
let boids = [];
let num = 800;

let quadtree;
let boundary;
let capacity =3;

// declare this in ONE file only (here), boid.js uses it too
let perceptionRadius = 30;

// how close the cursor dot has to be before boids run away
let repelRadius = 60;

// diameter of the cursor dot
let dotSize = 28;

// thickness of the tank wall around the edge of the canvas (boid.js uses it too)
let borderSize = 6;

// boid counter: remembers the last count and when it last went down
let lastCount = 0;
let lastDropTime = -10000; // start long ago so the counter begins black
let flashTime = 500;       // how long (ms) the counter stays red after a drop

function setup(){
  let canvas = createCanvas(600, 400);

  // inside the blog iframe, p5 stops getting mouse updates once the cursor
  // leaves, so track entering/leaving directly or the dot gets stuck at the edge
  canvas.elt.addEventListener("mousemove", () => mouseInside = true);
  canvas.elt.addEventListener("mouseleave", () => mouseInside = false);

  boundary = new Rect(width/2, height/2, width/2, height/2);
  quadtree = new QuadTree(boundary, capacity);

  for (let i=0; i<num; i++){
    boids.push(new Boid(random(width), random(height)))
  }

  b = new Boid(random(width), random(height));

  lastCount = boids.length;
}

function draw(){
  background(97, 191, 176);

  // 0. remove boids that were caught more than 1 second ago
  boids = boids.filter(boid => !boid.isGone());

  quadtree.clearQuadtree();

  // 1. put every boid that's still swimming into the quadtree
  //    (caught boids are left out so the others don't flock to them)
  for (let i=0; i<boids.length; i++){
    if (boids[i].isCaught()) continue;
    let p = new Point(boids[i].position.x, boids[i].position.y, boids[i]);
    quadtree.insert(p);
  }

  // 2. then each boid asks the quadtree for its neighbors
  for (let i=0; i<boids.length; i++){
    // caught boids freeze in place and stay red until they disappear
    if (boids[i].isCaught()) {
      boids[i].display();
      continue;
    }

    let range = new Circle(boids[i].position.x, boids[i].position.y, perceptionRadius);
    let found = quadtree.query(range, []);

    // query gives back Points; the Boid is stored in each Point's userData
    let neighbors = found.map(p => p.userData);

    boids[i].flock(neighbors);

    // flee has to happen before update(), because update() resets acceleration
    if (mouseOnCanvas()) {
      boids[i].flee(createVector(mouseX, mouseY), repelRadius);
    }

    boids[i].update();

    // did it bump into the cursor dot after moving?
    if (mouseOnCanvas()) {
      boids[i].checkCaught(mouseX, mouseY, dotSize);
    }

    boids[i].display();
  }
  quadtree.display();

  // the cursor dot
  if (mouseOnCanvas()) {
    noStroke();
    fill(0, 0, 148);
    ellipse(mouseX, mouseY, dotSize, dotSize);
  }

  // the tank wall, drawn last so it sits on top of everything
  drawBorder();
  drawBoidCount();
}

// shows how many boids are left in the upper right corner,
// flashing red for a moment whenever the number goes down
function drawBoidCount() {
  let count = boids.length;

  if (count < lastCount) {
    lastDropTime = millis();
  }
  lastCount = count;

  if (millis() - lastDropTime < flashTime) {
    fill(255, 0, 0);
  } else {
    fill(0);
  }

  noStroke();
  textSize(16);
  textAlign(RIGHT, TOP);
  text("Boids: " + count, width - borderSize - 8, borderSize + 8);
}

// draws the wall around the inside edge of the canvas
function drawBorder() {
  noFill();
  stroke(30, 60, 70);
  strokeWeight(borderSize);
  // the stroke is centered on the line, so move it in by half its thickness
  rectMode(CORNER);
  rect(borderSize/2, borderSize/2, width - borderSize, height - borderSize);
  strokeWeight(1); // reset so the quadtree lines stay thin
}

// true only when the cursor is inside the canvas
let mouseInside = false;

function mouseOnCanvas() {
  return mouseInside && mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height;
}
