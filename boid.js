let perceptionRadius = 30;

class Boid {
    constructor(x,y){
        this.position = createVector(x,y);
        this.velocity = p5.Vector.random2D();
        this.velocity.mult(random(-3,3));
        this.acceleration = createVector(0, 0);
        this.maxSpeed = 4;
        this.maxForce = 0.2;
    }

    edges(){
        if (this.position.x > width) {this.position.x = 0;
        } else if (this.position.x < 0) {this.position.x = width;
        }
         
        if (this.position.y > height) {
           this.position.y = 0; 
        } else if (this.position.y < 0) {
            this.position.y = height;
        }
    }

    alignment(boids){
        let steering = createVector();
        let total = 0; 
        for (let i=0; i<boids.length; i++){
            let distance = dist(this.position.x, this.position.y, boids[i].position.x, boids[i].position.y)
            if(boids[i] != this && distance < perceptionRadius){
                steering.add(boids[i].velocity);
            total += 1;
            }
        }
        if (total>0){
            steering.div(total);
            steering.setMag(this.maxSpeed);
            steering.sub(this.velocity);
            steering.limit(this.maxForce);
        }

        return steering;
    }

    cohesion(boids){
        let steering = createVector();
        let total =0;

        for (let i=0; i<boids.length; i++){
            let distance = dist(this.position.x, this.position.y, boids[i].position.x, boids[i].position.y);

            if (boids[i] != this && distance < perceptionRadius){
                steering.add(boids[i].position);
                total += 1;
            }
            
        }

        if (total>0){
            steering.div(total);
            steering.sub(this.position);
            steering.setMag(this.maxSpeed);
            steering.sub(this.velocity);
            steering.limit(this.maxForce);
        }
        return steering;
    }

    separation (boids){
        let steering = createVector();
        let total =0;

        for (let i=0; i<boids.length; i++){
            let distance = dist(this.position.x, this.position.y, boids[i].position.x, boids[i].position.y);
            if (boids[i] != this && distance< perceptionRadius){
                let neighborVector = p5.Vector.sub(this.position, boids[i].position);
                neighborVector.div(distance);
                steering.add(neighborVector);
                total += 1;
            }
        }

        if (total>0){
            steering.div(total);
            steering.setMag(this.maxSpeed);
            steering.sub(this.velocity);
            steering.limit(this.maxForce);
        }
        return steering;
    }

    flock(boids){
        let alignment = this.alignment(boids);
        let cohesion = this.cohesion(boids);
        let separation = this.separation(boids);

        this.acceleration.add(alignment);
        this.acceleration.add(cohesion);
        this.acceleration.add(separation);
    }

    update(){
        this.edges();
        this.position.add(this.velocity);
        this.velocity.add(this.acceleration);
        this.velocity.limit(this.maxSpeed);
        this.acceleration.mult(0);
    }

    display(){
        noStroke();
        fill(0);
        ellipse(this.position.x, this.position.y, 10, 10);
    }

}