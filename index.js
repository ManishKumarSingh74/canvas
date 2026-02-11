const h1 = document.getElementById("h1");
const canvas = document.getElementById("gameCanvas");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d");

let score = 0;

class Circle {
    constructor(x, y, radius, dx, dy) {
        this.score = 0;
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.dx = dx;
        this.dy = dy;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        
        ctx.stroke()
        ctx.strokeStyle = "red";
        ctx.closePath();

        ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(""+this.score, this.x, this.y);
    }

    update() {
        this.x += this.dx;
        this.y += this.dy;

        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
            this.score++;
            this.dx = -this.dx;
        }

        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
            this.score++;
            this.dy = -this.dy;
        }

        this.draw();
    }
}
// let circles = [];
// for(let i = 0; i < 25; i++) {
//     let x = Math.random()*window.innerWidth;
//     let y = Math.random()*window.innerHeight;
//     let dx = (Math.random() - 0.5) * 4;
//     let dy = (Math.random() - 0.5) * 4;

    
// }

const circle = new Circle(Math.random()*window.innerWidth, Math.random()*window.innerHeight, 50, 5, 5);
const circle2 = new Circle(Math.random()*window.innerWidth, Math.random()*window.innerHeight, 40, 5, 5);

function checkCollision(c1, c2) {
    const dx = c2.x - c1.x;
    const dy = c2.y - c1.y;

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance <= c1.radius + c2.radius) {
        c1.dx = 0;
        c1.dy = 0;
        c2.dx = 0;
        c2.dy = 0;
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    circle2.update();
    circle.update();

    checkCollision(circle, circle2);
}



animate();

