const canvas = document.getElementById('floresta');
const ctx = canvas.getContext('2d');


const fundo =new Image();
fundo.src ='pixil-frame-0 (2).png';//Cria o background


const owlImg =new Image();
owlImg.src ='pixilart-drawing.gif';


let owl = {
    x : 50,
    y : 50,
    width : 50,
    height : 50
};


let wallImg =new Image();//cria arvore(obstaculo)
wallImg.src ='pixil-frame-0 (4).png'

let walls =[ 
    { x : canvas.width, y : 300, width : 100, height : 250, Speed : 3},
    { x : canvas.width+20, y : 250, width : 75, height : 300, Speed : 2},
    { x : canvas.width+30, y : 370, width : 150, height : 150, Speed : 4}
]


function update() {
    /*ctx.clearRect(0, 0, canvas.width, canvas.height);//limpa a tela*/

    //contexto
    ctx.drawImage(fundo, 0, 0, canvas.width, canvas.height);

    ctx.drawImage(owlImg, owl.x, owl.y, owl.width, owl.height);

    //percorre todas as arvores
    walls.forEach(w=> {
    ctx.drawImage(wallImg, w.x, w.y, w.width, w.height);


w.x = w.x - w.Speed;

if (w.x + w.width<0) {
    w.x = canvas.width+Math.random()*400;
}
    });
    requestAnimationFrame(update);
}

update();