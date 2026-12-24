// EspiroGraph
// 24/12/2026, Guilherme Ranoya
//
// Versão original, fixa
//

let a = 0;
let ra=0;
let rb=0;
let c=0;
let g=0;
let b=false;

function setup() {
  createCanvas(windowWidth, windowHeight);
  background("#FFFFFF");
  colorMode(HSB, 360, 100, 100, 1)
}

function draw() {
  console.log(windowWidth);
  push();
  translate(windowWidth/2, windowHeight/2);
  rotate(a);
  
  if(!b) {
  stroke(c, 80, 70, 1);
  } else {
  stroke("#FFFFFF");
  }
  line((windowWidth/5) + Math.cos(ra)*30,0,(windowWidth/3.3) + Math.cos(rb)*30,0);
  
  a += 0.02;
  ra += 0.15;
  rb += 0.22;
  c += 1;
  
  if(c>360) { 
    c=0;
    g++;
  }
  
  if(g>4) {
    if (!b) { b=true; } else { b=false; }
    g=0;
  }
  

}