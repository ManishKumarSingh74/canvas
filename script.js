const canvas = document.querySelector("#gameCanvas");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const ctx = canvas.getContext("2d");

// ctx.beginPath();
// ctx.arc(100, 100, 50,0, Math.PI * 2);

// ctx.stroke()

class Circle{
    constructor(x,y,radius,speed){
        this.x = x;
        this.y = y;
        this.radius = radius;
        this.speed = speed;
    }

    draw(){
        ctx.beginPath();
        ctx.arc(this.x+this.speed, this.y+this.speed, this.radius,0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,0,0,0.5)";
        ctx.fill();
        
    }
}

let circle = new Circle(200,200,70,1);

// let circles = [];
// for(let i=0;i<5;i++){
//     const x = Math.random()*window.innerWidth;
//     const y = Math.random()*window.innerHeight;
    
//     const circle1 = new Circle(x,y,70);
//     circles.push(circle1);
    
// }

// circles.forEach(circle => {
//     circle.draw();
// });
let x= Math.random()*window.innerWidth
let y = Math.random()*window.innerHeight
let dx = 10
let dy = 10
let radius = 30
function animate()
{
    requestAnimationFrame(animate);
    ctx.clearRect(0,0,window.innerWidth, window.innerHeight);
    ctx.beginPath();
    ctx.arc(x,y,radius,0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,255,0.5)";
    ctx.fill();
   
    if(x+ radius > innerWidth || x-radius < 0){
        dx = -dx
    }
    if(y+ radius > innerHeight || y-radius < 0){
        dy = -dy
    }


    y+=dy
    x+=dx

}
animate();


