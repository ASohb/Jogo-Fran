const Motor = Matter.Engine,
    Mundo = Matter.World,
    Corpos = Matter.Bodies;
    Mouse = Matter.Mouse;

let motor, mundo;
let jogador;
let fundo;
let plat;
let nivel = 1
let plataformas = [];

function preload(){

    imagemFundo = loadImage('assets/fundo.png')

}

function setup() {
    createCanvas(windowWidth, windowHeight);
  
    motor = Motor.create();
    mundo= motor.world;

    fundo = createSprite (windowWidth/2, windowHeight/2 )
    fundo.addImage(imagemFundo)
    fundo.scale = 2.0

   
} 

function draw() {
    drawSprites()
  
    Motor.update(motor);

    if (nivel == 1) {
        nivel1()
    }

    drawSprites()
    Matter.Body.setPosition(plat.corpo,{

        x:mouseX,
        y:mouseY

    })

    jogador.mostrar();

    for (let plataforma of plataformas){

        plataforma.mostrar()

    }

   
   
    

}

function nivel1(){
    plat = new Plataformas(mouseX, mouseY, 50 , 10)

    jogador = new Jogador(150, height-170, 100,100);
    plataformas.push (new Plataformas(200, height -150, 200, 20))
    plataformas.push (new Plataformas(300, height -300, 200, 20))
}


function keyPressed(){

    if(keyCode === 32){

        jogador.pular()

    }

    else if(keyCode === 65){
        jogador.mover(-0.05);
    }

    else if (keyCode === 68){

        jogador.mover(0.05)

    }

}

function windowResized(){
    resizeCanvas (windowWidth, windowHeight)

}