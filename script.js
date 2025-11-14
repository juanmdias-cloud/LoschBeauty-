let products = JSON.parse(localStorage.getItem("products")) || [];
let cart = [];
const imageModal = document.getElementById("image-modal");
const imageView = document.getElementById("image-view");
const closeImage = document.getElementById("close-image");
/* ELEMENTOS */
const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search");
const adminPanel = document.getElementById("admin-panel");
const adminToggle = document.getElementById("admin-toggle");
const previewImg = document.getElementById("preview");

const cartButton = document.getElementById("cart-button");
const cartModal = document.getElementById("cart-modal");
const closeModal = document.getElementById("close-modal");
const backBtn = document.getElementById("back-button");

const passwordModal = document.getElementById("password-modal");
const confirmPasswordBtn = document.getElementById("confirm-password");
const passwordInput = document.getElementById("admin-password");

/* SENHA DO ADMIN */
const ADMIN_PASSWORD = "1234";

/* MOSTRAR PAINEL ADMIN (com senha) */
adminToggle.addEventListener("click", () => {
  passwordModal.style.display = "block";
});

confirmPasswordBtn.addEventListener("click", () => {
  if (passwordInput.value === ADMIN_PASSWORD) {
    passwordModal.style.display = "none";
    adminPanel.classList.add("active");
  } else {
    alert("Senha incorreta!");
  }
});

/* FECHAR MODAL SENHA */
window.addEventListener("click", (e) => {
  if (e.target === passwordModal) passwordModal.style.display = "none";
});

/* EXIBIR PRODUTOS */
function showProducts(list) {
  productList.innerHTML = "";

  list.forEach((p, index) => {
    const card = document.createElement("div");
    card.classList.add("product");

    card.innerHTML = `
      <img src="${p.image}" onclick="openImage('${p.image}')">
      <h3>${p.name}</h3>
      <p>R$ ${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${index})">Adicionar</button>
      <button class="remove-btn" onclick="removeProduct(${index})">Remover</button>
    `;

    productList.appendChild(card);
  });

  localStorage.setItem("products", JSON.stringify(products));
}

showProducts(products);

/* BUSCA */
searchInput.addEventListener("input", () => {
  const termo = searchInput.value.toLowerCase();
  showProducts(products.filter(p => p.name.toLowerCase().includes(termo)));
});

/* ADICIONAR AO CARRINHO */
function addToCart(i) {
  cart.push(products[i]);
  alert("Adicionado!");
}

/* ABRIR CARRINHO */
cartButton.addEventListener("click", () => {
  cartModal.style.display = "block";
});

/* FECHAR CARRINHO */
closeModal.addEventListener("click", () => {
  cartModal.style.display = "none";
});

/* BOTÃO VOLTAR */
backBtn.addEventListener("click", () => {
  cartModal.style.display = "none";
});

/* UPLOAD IMAGEM */
let selectedImage = "";

document.getElementById("new-image-file").addEventListener("change", function () {
  const file = this.files[0];
  const reader = new FileReader();

  reader.onload = () => {
    selectedImage = reader.result;
    previewImg.style.display = "block";
    previewImg.src = selectedImage;
  };

  if (file) reader.readAsDataURL(file);
});

/* ADICIONAR PRODUTO */
document.getElementById("add-product").addEventListener("click", () => {
  const name = document.getElementById("new-name").value.trim();
  const price = parseFloat(document.getElementById("new-price").value);

  if (!name || !price || !selectedImage) {
    alert("Preencha tudo!");
    return;
  }

  products.push({
    id: Date.now(),
    name,
    price,
    image: selectedImage
  });

  localStorage.setItem("products", JSON.stringify(products));
  showProducts(products);

  document.getElementById("new-name").value = "";
  document.getElementById("new-price").value = "";
  previewImg.style.display = "none";
  selectedImage = "";
});

/* REMOVER PRODUTO */
function removeProduct(i) {
  products.splice(i, 1);
  localStorage.setItem("products", JSON.stringify(products));
  showProducts(products);
}