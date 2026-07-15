
const products = [

{
id:1,
name:"Audífonos Gamer RGB",
price:29.99,
image:"file_0000000019f471f5bb9cce717bda6b71.png"
},

{
id:2,
name:"Teclado Mecánico RGB",
price:49.99,
image:"file_0000000031a071f5ab80271d63331146.png"
},

{
id:3,
name:"Mouse Gamer Pro",
price:19.99,
image:"file_00000000756471f585e9e283d1efcafa.png"
},

{
id:4,
name:"Cargador USB-C 20W",
price:14.99,
image:"file_00000000970c71f7801149d26112cd38.png"
},

{
id:5,
name:"Luces LED RGB",
price:24.99,
image:"file_00000000fa6071f5883c168a534dbf3e.png"
},

{
id:6,
name:"Funda Antigolpes",
price:12.99,
image:"file_000000007f2071f5beab81569a42fed6.png"
},

{
id:7,
name:"Control Gamer",
price:39.99,
image:"file_000000005588722f903408c35d8e3c63.png"
},

{
id:8,
name:"Power Bank 10000mAh",
price:34.99,
image:"file_00000000f4c8722fb5fc1b61603b7a67.png"
}

]
// VARIABLES


const productGrid =
document.getElementById("productGrid");

const cartItems =
document.getElementById("cartItems");

const cartCount =
document.getElementById("cartCount");

const cartTotal =
document.getElementById("cartTotal");

let cart =
JSON.parse(localStorage.getItem("cart")) || [];


// MOSTRAR PRODUCTOS


function renderProducts(list){

productGrid.innerHTML = "";

list.forEach(product => {

productGrid.innerHTML += `

<div class="product">

<img src="${product.image}" alt="">

<div class="product-info">

<h3>${product.name}</h3>

<p class="price">
$${product.price}
</p>

<button onclick="addToCart(${product.id})">
Agregar al carrito
</button>

</div>

</div>

`;

});

}

renderProducts(products);

// =========================
// AGREGAR CARRITO
// =========================

function addToCart(id){

const product =
products.find(p => p.id === id);

const existing =
cart.find(item => item.id === id);

if(existing){

existing.quantity++;

}else{

cart.push({
...product,
quantity:1
});
burbuja.textContent = "🛒 ¡Producto agregado al carrito!";
}

saveCart();

}

// =========================
// GUARDAR
// =========================

function saveCart(){

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

updateCart();

}

// =========================
// ACTUALIZAR CARRITO
// =========================

function updateCart(){

cartItems.innerHTML = "";

let total = 0;
let count = 0;

if(cart.length === 0){

cartItems.innerHTML =
"<p>Tu carrito está vacío</p>";

}

cart.forEach(item => {

total += item.price * item.quantity;

count += item.quantity;

cartItems.innerHTML += `

<div class="cart-item">

<div>

<h4>${item.name}</h4>

<p>
$${item.price}
x
${item.quantity}
</p>

</div>

<div>

<button onclick="increaseItem(${item.id})">
+
</button>

<button onclick="decreaseItem(${item.id})">
-
</button>

</div>

</div>

`;

});

cartTotal.textContent =
total.toFixed(2);

cartCount.textContent =
count;

}

updateCart();

// =========================
// AUMENTAR
// =========================

function increaseItem(id){

const item =
cart.find(p => p.id === id);

item.quantity++;

saveCart();

}

// =========================
// DISMINUIR
// =========================

function decreaseItem(id){

const item =
cart.find(p => p.id === id);

item.quantity--;

if(item.quantity <= 0){

cart =
cart.filter(
p => p.id !== id
);

}

saveCart();

}

const searchInput =
document.getElementById("searchInput");

searchInput.addEventListener(
"keyup",
e => {

const text =
e.target.value.toLowerCase();

const filtered =
products.filter(product =>

product.name
.toLowerCase()
.includes(text)

);

renderProducts(filtered);

}
);



const cartBtn =
document.getElementById("cartBtn");

const cartPanel =
document.getElementById("cartPanel");

const closeCart =
document.getElementById("closeCart");

cartBtn.addEventListener(
"click",
() => {

cartPanel.classList.add("active");

}
);

closeCart.addEventListener(
"click",
() => {

cartPanel.classList.remove("active");

}
);



const loginBtn =
document.getElementById("loginBtn");

const loginPanel =
document.getElementById("loginPanel");

const closeLogin =
document.getElementById("closeLogin");

loginBtn.addEventListener(
"click",
() => {

loginPanel.classList.add("active");

}
);

closeLogin.addEventListener(
"click",
() => {

loginPanel.classList.remove("active");

}
);


document
.querySelector(".checkout")
.addEventListener(
"click",
() => {

if(cart.length === 0){

alert(
"Tu carrito está vacío"
);

return;

}

alert(
"Gracias por comprar en ARCT Tecnología"
);

cart = [];

saveCart();

}
);


const btnComprar = 
document.getElementById("btnComprar");
btnComprar.addEventListener("click",
() => {
document.getElementById("productos").scrollIntoView({
    behavior: "smooth"});
});

const hero = document.querySelector(".hero");

const imagenes = [
   "file_00000000f478720c85b76ec0d69230d1.png",
 ]  

let i = 0;

setInterval(() => {
    hero.style.opacity = "0";

    setTimeout(() => {
        i = (i + 1) % imagenes.length;

        hero.style.background =
            `linear-gradient(rgba(0,0,0,.65), rgba(0,0,0,.65)),
             url('${imagenes[i]}') center/74% no-repeat`;

        hero.style.opacity = "1";
    }, 600);

}, 5000);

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
"¿Necesitas ayuda? 😊",
"mira nuestra oferta especial de lanzamiento😊",
"Tenemos ofertas increíbles.",
"¡Revisa los nuevos productos!",
"¿Buscas algo en especial?",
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

