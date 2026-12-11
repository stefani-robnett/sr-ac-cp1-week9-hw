// let quadtree; 
// let boundary;
// let capacity =1;
// let num =100;

let particles = [];
let num = 100;




function setup(){
  createCanvas(400, 400);
  for (let i=0; i<num; i++) {
    particles[i] = new Particle(random(width), random(height));
  }


  // boundary = new Rect(width/2, height/2, width/2, height/2);
  // quadtree = new QuadTree(boundary, capacity);

  // for (let i=0; i<num; i++){
  //   let p = new Point(random(width), random(height))
  //   quadtree.insert(p);
  // }


  // print(quadtree);
}

function draw(){
  background(220);
  // print(frameRate());

  // 1. move every particle and clear last frame's collisions
  for (let i = 0; i<num; i++){
    particles[i].update();
    particles[i].collided = false;
  }

  // 2. check every pair of particles for collisions
  for (let i=0; i<particles.length; i++) {
    for (let j=0; j<particles.length; j++){
      if (particles[i] != particles[j] && particles[i].particleCollides(particles[j]))
        particles[i].collided = true;
      }
  }

  // 3. draw them, magenta if they collided this frame
  for (let i = 0; i<num; i++){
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