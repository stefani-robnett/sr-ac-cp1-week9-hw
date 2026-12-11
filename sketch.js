let quadtree; 
let boundary;
let capacity =1;
let num =20;


function setup(){
  createCanvas(400, 400);
  boundary = new Rect(width/2, height/2, width/2, height/2);
  quadtree = new QuadTree(boundary, capacity);

  for (let i=0; i<num; i++){
    let p = new Point(random(width), random(height))
    quadtree.insert(p);
  }


  print(quadtree);
}

function draw(){
  background(220);

  // let range = new Rect(mouseX, mouseY, 40, 40);
  // noFill();
  // stroke(0, 255, 0);
  // rect(range.x, range.y, range.w *2, range.h *2);

  let range = new Circle(mouseX, mouseY, 40);
  noFill();
  stroke(0, 255, 0);
  ellipse(range.x, range.y, range.r *2, range.r *2);

  let foundPoints = [];
  quadtree.query(range, foundPoints);
  quadtree.display();

  for (let i=0; i<foundPoints.length; i++){
    noStroke();
    fill(255, 255, 0);
    ellipse(foundPoints[i].x, foundPoints [i].y, 10, 10);
  }
  // makes the point inside the mousepointer square to render in yellow


}