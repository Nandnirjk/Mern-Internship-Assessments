
const productsContainer =
document.getElementById("products");

const categorySelect =
document.getElementById("category");

const searchInput =
document.getElementById("search");

const loader =
document.getElementById("loader");

const count =
document.getElementById("count");

let allProducts = [];
let cart = 0;

// fetch products

async function getProducts(){

loader.style.display="block";

const res = await fetch(
"https://dummyjson.com/products?limit=100"
);

const data = await res.json();

allProducts = data.products;

showProducts(allProducts);

loadCategories();

loader.style.display="none";
}

function loadCategories(){

const categories = [
...new Set(
allProducts.map(
p => p.category
))
];

categories.forEach(cat=>{

const option =
document.createElement("option");

option.value = cat;

option.textContent = cat;

categorySelect.appendChild(option);

});
}

function showProducts(products){

count.textContent =
`Total Products: ${products.length}`;

productsContainer.innerHTML="";

products.forEach(product=>{

const stars =
"⭐".repeat(
Math.round(product.rating)
);

const card =
document.createElement("div");

card.className="card";

card.innerHTML=`

<img src="${product.thumbnail}">

<div class="card-content">

<h3>${product.title}</h3>

<p>
${product.description.slice(0,60)}...
</p>

<p class="price">
$${product.price}
</p>

<p class="rating">
${stars}
</p>

<div class="btns">

<button
class="details"
onclick="openModal(${product.id})"
>
Details
</button>

<button
class="cartBtn"
onclick="addToCart()"
>
Add Cart
</button>

</div>

</div>

`;

productsContainer.appendChild(card);

});

}

// search

searchInput.addEventListener("input",filterProducts);

categorySelect.addEventListener("change",filterProducts);

function filterProducts(){

const search =
searchInput.value.toLowerCase();

const category =
categorySelect.value;

let filtered =
allProducts.filter(product=>{

const matchSearch =
product.title
.toLowerCase()
.includes(search);

const matchCategory =
category === "all"
||
product.category === category;

return matchSearch &&
matchCategory;

});

showProducts(filtered);

}

// cart

function addToCart(){

cart++;

document.getElementById(
"cartCount"
).textContent = cart;

}

// modal

function openModal(id){

const product =
allProducts.find(
p => p.id === id
);

document.getElementById(
"modalImg"
).src =
product.thumbnail;

document.getElementById(
"modalTitle"
).textContent =
product.title;

document.getElementById(
"modalDesc"
).textContent =
product.description;

document.getElementById(
"modalPrice"
).textContent =
`Price: $${product.price}`;

document.getElementById(
"modalRating"
).textContent =
`Rating: ${product.rating}`;

document.getElementById(
"modal"
).style.display =
"flex";

}

document
.querySelector(".close")
.onclick=()=>{

document.getElementById(
"modal"
).style.display="none";

};

window.onclick=e=>{

if(e.target.id==="modal"){

document.getElementById(
"modal"
).style.display="none";

}

};

getProducts();