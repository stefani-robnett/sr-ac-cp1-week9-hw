let b;
let boids = [];
let num = 100;

function setup(){
  createCanvas(400, 400);
  for (let i=0; i<num; i++){
    boids.push(new Boid(random(width), random(height)))
  }

  b = new Boid(random(width), random(height));
}

function draw(){
  background(220);

  for (let i=0; i<num; i++){
    boids[i].flock(boids);
    boids[i].update();
    boids[i].display();
  }
}
