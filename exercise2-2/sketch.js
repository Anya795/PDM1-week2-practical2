let mouseX = 300

function setup(){
    createCanvas(400,400);
    rectMode(CENTER);
}

function draw(){
    background(255);
    fill(200, 70, 255)
    square(mouseX, mouseY, 50);
    square(mouseX(width / 2))
}