class Point {
  constructor (x, y) {
    this.x = x;
    this.y = y;

  }
}

// Rect is ths shape that we build our quadtree boundaries, capacity and points within
class Rect {
  constructor(x, y, w, h){
    this.x = x; 
    this.y = y;
    this.w = w;
    this.h = h;
  }

  contains(point){
    if (point.x >= this.x - this.w && 
        point.x < this.x + this.w &&
        point.y >= this.y - this.h &&
        point.y < this.y + this.h) {
      return true;
    }
    else {
      return false;
    }
  }
}

class QuadTree {
  constructor(boundary, capacity){
    this.boundary = boundary;
    this.capacity = capacity;
    this.points = [];
    this.divided = false;
  }

  // allows us to insert points
  insert(point){
    // if the boundary does not contain a point, return false
    if(!this.boundary.contains(point)){ 
      return false;
    }
    if (this.points.length < this.capacity){
        this.points.push(point);
        return true;
    } else{ 
        if(!this.divided) {
            this.subdivide();
        }

        if (this.northeast.insert(point)) {
            return true;
        } else if (this.northwest.insert(point)){
            return true;
        } else if (this.southeast.insert(point)){
            return true; 
        } else if (this.southwest.insert(point)) {
                return true;
        }

    }
    return false;
  }

  // subdivide the squares into smaller squares
  subdivide() {
    let x = this.boundary.x;
    let y = this.boundary.y; 
    let w = this.boundary.w; 
    let h = this.boundary.h;

    let northeastBoundary = new Rect(x +w/2, y -h/2, w/2, h/2)
    this.northeast = new QuadTree(northeastBoundary, this.capacity);

    let northwestBoundary = new Rect(x - w/2, y -h/2, w/2, h/2)
    this.northwest = new QuadTree(northwestBoundary, this.capacity);

    let southeastBoundary = new Rect(x +w/2, y +h/2, w/2, h/2)
    this.southeast = new QuadTree(southeastBoundary, this.capacity);

    let southwestBoundary = new Rect(x -w/2, y +h/2, w/2, h/2)
    this.southwest = new QuadTree(southwestBoundary, this.capacity);

    this.divided = true;
  }

  // allows us to query what's in the squares
  query(){

  }
  display() {
    noFill();
    stroke(0);
    rectMode(CENTER);
    rect(this.boundary.x, this.boundary.y, this.boundary.w *2, this.boundary.h *2);

    for (let i=0; i<this.points.length; i++){
        noStroke();
        fill(255, 0, 0);
        ellipse(this.points[i].x, this.points[i].y, 10, 10)
    }

    if (this.divided){
        this.northeast.display();
        this.northwest.display();
        this.southeast.display();
        this.southwest.display();
    }
  }


}