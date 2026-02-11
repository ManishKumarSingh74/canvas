const canvas = document.getElementById('gameCanvas');

canvas.width = innerWidth;
canvas.height = innerHeight;
const context = canvas.getContext('2d');



// for(let i=0;i<10;i++){

//     context.beginPath();
// context.arc(Math.random()*innerWidth,Math.random()*innerHeight, 50, 0, Math.PI * 2, true); 
// context.stroke();

// context.closePath();
// }



const boardSize = 8;
const squareSize = 80;

for (let row = 0; row < boardSize; row++) {
    for (let col = 0; col < boardSize; col++) {

        if ((row + col) % 2 === 0) {
            context.fillStyle = "white"; // light square
        } else {
            context.fillStyle = "black"; // dark square
        }

        context.fillRect(
            row * squareSize,
            col * squareSize,
            squareSize,
            squareSize
        );
        context.stroke();
    }
}



