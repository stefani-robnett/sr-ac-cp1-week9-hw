let quadtree; 
let boundary;
let capacity =4;
let num =1500;
let radius =3;

let particles = [];




function setup(){
  createCanvas(400, 400);
  for (let i=0; i<num; i++) {
    particles[i] = new Particle(random(width), random(height));
  }


  boundary = new Rect(width/2, height/2, width/2, height/2);
  quadtree = new QuadTree(boundary, capacity);


  // print(quadtree);
}

function draw(){
  background(220);
  print(frameRate());

  quadtree.clearQuadtree();

  
 
  // 1. move every particle, clear last frame's collisions,
  //    and put it in the quadtree at its NEW position
  for (let i=0; i<num; i++){
    particles[i].update();
    particles[i].collided = false;

    let p = new Point(particles[i].x, particles[i].y, particles[i]);
    quadtree.insert(p);
  }

  // 2. check each particle only against its neighbors from the quadtree
  for (let i=0; i<particles.length; i++) {
    // search radius is r * 2: two particles touch when their
    // centers are closer than r + r
    let range = new Circle(particles[i].x, particles[i].y, particles[i].r * 2);
    let foundPoints = [];
    quadtree.query(range, foundPoints);

    for (let j=0; j<foundPoints.length; j++){
      let p = foundPoints[j].userData;

      if (particles[i] != p && particles[i].particleCollides(p)) {
        particles[i].collided = true;
      }
    }
  }

  quadtree.display();

  // 3. draw them, magenta if they collided this frame
  for (let i=0; i<num; i++){
    particles[i].display();
  }

  



  // let range = new Rect(mouseX, mouseY, 40, 40);
  // noFill();
  // stroke(0, 255, 0);
  // rect(range.x, range.y, range.w *2, range.h *2);

  // let range = new Circle(mouseX, mouseY, 40);
  // noFill();
  // stroke(0, 255, 0);
  // ellipse(range.x, range.y, range.r *2, range.r *2);

  // let foundPoints = [];
  // quadtree.query(range, foundPoints);
  // quadtree.display();

  // for (let i=0; i<foundPoints.length; i++){
  //   noStroke();
  //   fill(255, 255, 0);
  //   ellipse(foundPoints[i].x, foundPoints [i].y, 10, 10);
  // }
  // makes the point inside the mousepointer square to render in yellow


}