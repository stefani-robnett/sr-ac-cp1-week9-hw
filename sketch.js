let b;

function setup(){
  createCanvas(400, 400);
  b = new Boid(random(width), random(height));
}

function draw(){
  background(220);
  b.update();
  b.display();
}
