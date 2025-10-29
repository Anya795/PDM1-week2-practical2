const squareWidth = 50;
const halfwidth = squareWidth / 2;

function setup(){
    createCanvas(400,400);
    rectMode(CENTER);
}

function draw(){
    background(255);
    fill(200, 70, 255)
    let squareX = mouseX;
    let squareY = mouseY;
    if(squareX < halfwidth) {
        squareX = halfwidth;
    }
    else if (squareX > width - halfwidth) {
        squareX = width - halfwidth;
    }
    if(squareY < halfwidth){
        squareY = halfwidth;
    }
    else if(squareY > height - halfwidth){
        squareY = height - halfwidth;
    }
    square(squareX, squareY, squareWidth);
}