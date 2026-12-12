let b;
let boids = [];
let num = 800;

let quadtree;
let boundary;
let capacity =3;

// perceptionRadius is already declared in boid.js, so it isn't declared again here

function setup(){
  createCanvas(400, 400);

  boundary = new Rect(width/2, height/2, width/2, height/2);
  quadtree = new QuadTree(boundary, capacity);

  for (let i=0; i<num; i++){
    boids.push(new Boid(random(width), random(height)))
  }

  b = new Boid(random(width), random(height));
}

function draw(){
  background(220);

  quadtree.clearQuadtree();

  // 1. put every boid into the quadtree first
  for (let i=0; i<num; i++){
    let p = new Point(boids[i].position.x, boids[i].position.y, boids[i]);
    quadtree.insert(p);
  }

  // 2. then each boid asks the quadtree for its neighbors
  for (let i=0; i<num; i++){
    let range = new Circle(boids[i].position.x, boids[i].position.y, perceptionRadius);
    let found = quadtree.query(range, []);

    // query gives back Points; the Boid is stored in each Point's userData
    let neighbors = found.map(p => p.userData);

    boids[i].flock(neighbors);
    boids[i].update();
    boids[i].display();
  }
  quadtree.display();
}
