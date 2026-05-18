let aktualisTermek = [];


function loadHome() {
  const content = document.getElementById("content");
  content.innerHTML = `
    <div class="home">
      <h2>Üdv a webshopban!</h2>
      <p>Válassz kategóriát a menüből.</p>
    </div>
  `;
}

async function loadCategory(category) {
  const res = await fetch(`https://fakestoreapi.com/products/category/${category}`);
  const data = await res.json();

  aktualisTermek = data;
  displayProducts(data);
}


function displayProducts(products) {
  const content = document.getElementById("content");
  content.innerHTML = "";

  products.forEach(p => {
    const div = document.createElement("div");
    div.className = "product";

    div.innerHTML = `
      <img src="${p.image}" />
      <h4>${p.title}</h4>
      <p>${p.price} $</p>
      <button onclick="addToCart('${p.title}')">Kosárba</button>
    `;

    content.appendChild(div);
  });
}

function searchProducts() {
  const text = document.getElementById("searchInput").value.toLowerCase();

  const filtered = aktualisTermek.filter(p =>
    p.title.toLowerCase().includes(text)
  );

  displayProducts(filtered);
}

function addToCart(name) {
  alert(name + " hozzáadva a kosárhoz!");
}