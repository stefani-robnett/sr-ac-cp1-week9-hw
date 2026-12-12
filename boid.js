class Boid {
    constructor(x,y){
        this.position = createVector(x,y);
        this.velocity = p5.Vector.random2D();
        this.acceleration = createVector(0,0);
    }

    update(){
        this.position.add(this.velocity);
    }

    display(){
        noStroke();
        fill(0);
        ellipse(this.position.x, this.position.y, 10, 10);
    }

}