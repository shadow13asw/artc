const mascota = document.getElementById("mascota");
const burbuja = document.getElementById("burbuja");
const imagen = mascota.querySelector("img");
console.log(mascota);
console.log(imagen);

let mouseX = 100;
let mouseY = 100;
let x = 100;
let y = 100;

document.addEventListener("mousemove",(e)=>{
    mouseX = e.clientX + 25;
    mouseY = e.clientY + 25;
});

function seguirCursor(){
    x += (mouseX - x) * 0.08;
    y += (mouseY - y) * 0.08;

    mascota.style.left = x + "px";
    mascota.style.top = y + "px";

    requestAnimationFrame(seguirCursor);
}

seguirCursor();

const mensajes = [
"unete a nuestra familia 😊",
"Estoy aquí para ayudarte.💙"
];

setInterval(()=>{
    burbuja.textContent =
    mensajes[Math.floor(Math.random()*mensajes.length)];
},7000);

document.getElementById("carrito").onclick=()=>{
    console.log("se hizo clic en el carrito");
    burbuja.textContent="🎉 ¡Producto agregado al carrito!";
};

let feliz=false;

imagen.onclick=()=>{
    console.log("le di clic al robot");
    feliz=!feliz;

    if(feliz){
        imagen.src="1783833096965.png";
        burbuja.textContent="😊 ¡Gracias por hacer clic!";
    }else{
        imagen.src="1783827653772.png";
        burbuja.textContent="¡Sigamos comprando!";
    }
};