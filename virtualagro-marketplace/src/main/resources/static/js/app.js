let allProducts = [];
let filteredCategory = "TODOS";

async function loadProducts() {
  try {
    const resp = await fetch("/api/products");
    allProducts = await resp.json();
    updateHeroCount();
    renderCategories();
    renderProducts();
    initSearchEvents();
  } catch (e) {
    console.error("Error cargando productos", e);
  }
}

function updateHeroCount() {
  const el = document.getElementById("hero-products-count");
  if (el) el.textContent = "+" + (allProducts.length || 0);
}

function renderCategories() {
  const wrap = document.getElementById("category-filters");
  if (!wrap) return;
  wrap.innerHTML = "";

  const cats = new Set();
  allProducts.forEach(p => {
    if (p.category && p.category.name) cats.add(p.category.name);
  });

  wrap.appendChild(createCatPill("TODOS", "Todos"));
  Array.from(cats).sort().forEach(c => wrap.appendChild(createCatPill(c, c)));
  setActiveCategory(filteredCategory);
}

function createCatPill(value, label) {
  const span = document.createElement("span");
  span.className = "cat-pill";
  span.dataset.value = value;
  span.textContent = label;
  span.onclick = () => {
    filteredCategory = value;
    setActiveCategory(value);
    renderProducts();
  };
  return span;
}

function setActiveCategory(value) {
  document.querySelectorAll("#category-filters .cat-pill")
    .forEach(p => p.classList.toggle("active", p.dataset.value === value));
}

function renderProducts() {
  const container = document.getElementById("products");
  const noProducts = document.getElementById("no-products");
  if (!container) return;
  container.innerHTML = "";

  const q = (document.getElementById("search-main")?.value || "").toLowerCase().trim();

  let list = allProducts.slice();

  if (filteredCategory !== "TODOS") {
    list = list.filter(p => p.category && p.category.name === filteredCategory);
  }

  if (q) {
    list = list.filter(p =>
      (p.name || "").toLowerCase().includes(q) ||
      (p.description || "").toLowerCase().includes(q)
    );
  }

  if (list.length === 0) {
    if (noProducts) noProducts.classList.remove("d-none");
    return;
  } else if (noProducts) {
    noProducts.classList.add("d-none");
  }

  list.forEach(p => {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-md-4 col-lg-3";
    col.innerHTML = buildProductCard(p);
    container.appendChild(col);
  });
}

function buildProductCard(p) {
  const img = p.imageUrl || "https://via.placeholder.com/480x320?text=Producto+agro";
  const name = p.name || "Producto agro";
  const desc = (p.description || "Producto de productor local");
  const shortDesc = desc.length > 70 ? desc.slice(0, 70) + "..." : desc;
  const cat = (p.category && p.category.name) ? p.category.name : "General";
  const unit = p.unit || "unidad";
  const price = (p.price != null) ? Number(p.price).toLocaleString("es-CO") : "0";

  return `
    <div class="card card-product h-100">
      <img src="${img}" alt="${name}">
      <div class="card-body d-flex flex-column">
        <div class="d-flex justify-content-between align-items-start mb-1">
          <h5 class="card-title mb-0">${name}</h5>
          <span class="category-label">${cat}</span>
        </div>
        <p class="card-text text-muted mb-2" style="font-size:.8rem;">${shortDesc}</p>
        <div class="mt-auto d-flex justify-content-between align-items-center">
          <div>
            <div class="price">$${price}</div>
            <div style="font-size:.7rem;" class="text-muted">/${unit}</div>
          </div>
          <button class="btn btn-sm btn-success" onclick="simularCompra('${name}')">
            Comprar
          </button>
        </div>
      </div>
    </div>
  `;
}

function simularCompra(nombre) {
  alert("Prototipo: has simulado la compra de " + nombre);
}

function initSearchEvents() {
  const searchMain = document.getElementById("search-main");
  const searchHero = document.getElementById("search-hero");
  const btnHero = document.getElementById("btn-search-hero");

  if (searchMain) searchMain.addEventListener("input", renderProducts);

  if (btnHero && searchHero && searchMain) {
    btnHero.addEventListener("click", () => {
      searchMain.value = searchHero.value;
      document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
      renderProducts();
    });
  }

  if (searchHero && searchMain) {
    searchHero.addEventListener("keypress", e => {
      if (e.key === "Enter") {
        e.preventDefault();
        searchMain.value = searchHero.value;
        document.getElementById("productos").scrollIntoView({ behavior: "smooth" });
        renderProducts();
      }
    });
  }
}

loadProducts();
