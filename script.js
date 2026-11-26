const $ = s => document.querySelector(s);
const money = n => "$" + n.toFixed(2);

const products = [
  {id:1, name:"Amber Hearth", cat:"candles", desc:"Warm amber, vanilla & cedar", price:28, badge:"Bestseller", bg:"linear-gradient(145deg,#f3d9bd,#e2a977)", color:"#b8693a"},
  {id:2, name:"Midnight Fig", cat:"candles", desc:"Dark fig, plum & smoked wood", price:32, badge:"New", bg:"linear-gradient(145deg,#d9cfe0,#a58bb5)", color:"#4a3558"},
  {id:3, name:"Sage & Sea Salt", cat:"candles", desc:"Fresh sage, driftwood & mist", price:30, badge:"", bg:"linear-gradient(145deg,#d9e6dc,#9fbfa9)", color:"#4f7a5f"},
  {id:4, name:"Honey & Oat", cat:"candles", desc:"Golden honey, oat milk & cream", price:26, badge:"", bg:"linear-gradient(145deg,#f7e8c3,#e9c36f)", color:"#c58f1f"},
  {id:5, name:"Cedar Grove Diffuser", cat:"diffusers", desc:"Cedarwood, pine & bergamot", price:38, badge:"Bestseller", bg:"linear-gradient(145deg,#dfe3d3,#a8b58a)", color:"#6b7b45"},
  {id:6, name:"Rose Petal Diffuser", cat:"diffusers", desc:"Soft rose, peony & white musk", price:38, badge:"", bg:"linear-gradient(145deg,#f6dede,#e5a7a7)", color:"#b85c5c"},
  {id:7, name:"The Cosy Trio", cat:"gifts", desc:"Three mini candles in a gift box", price:54, badge:"Gift favourite", bg:"linear-gradient(145deg,#f3d9bd,#d98a5e)", color:"#8f3d2a"},
  {id:8, name:"Home Ritual Set", cat:"gifts", desc:"Candle, diffuser & matches", price:78, badge:"Save 15%", bg:"linear-gradient(145deg,#e0d6c8,#b49b7d)", color:"#5c4430"}
];

let cart = [];
try { cart = JSON.parse(localStorage.getItem("eo-cart")) || []; } catch (e) { cart = []; }
const save = () => { try { localStorage.setItem("eo-cart", JSON.stringify(cart)); } catch (e) {} };

function icon(p) {
  if (p.cat === "diffusers") {
    return `<svg viewBox="0 0 100 130"><rect x="38" y="30" width="24" height="12" rx="3" fill="#3a2d26"/><rect x="30" y="42" width="40" height="78" rx="14" fill="${p.color}"/><rect x="40" y="52" width="20" height="30" rx="4" fill="#fff" opacity=".35"/><path d="M46 30L34 4M50 30L50 0M54 30L66 6" stroke="#6b4a33" stroke-width="2.5" stroke-linecap="round"/></svg>`;
  }
  if (p.cat === "gifts") {
    return `<svg viewBox="0 0 100 100"><rect x="12" y="38" width="76" height="52" rx="6" fill="${p.color}"/><rect x="8" y="28" width="84" height="16" rx="5" fill="#fff" opacity=".9"/><rect x="45" y="28" width="10" height="62" fill="#f3e9dc"/><path d="M50 28C38 8 22 16 34 28M50 28C62 8 78 16 66 28" fill="none" stroke="#f3e9dc" stroke-width="5" stroke-linecap="round"/></svg>`;
  }
  return `<svg viewBox="0 0 100 120"><path d="M50 6c9 11 9 19 0 25-9-6-9-14 0-25z" fill="#ffd27a"/><rect x="48" y="28" width="4" height="10" fill="#3a2d26"/><rect x="18" y="38" width="64" height="76" rx="12" fill="${p.color}"/><rect x="28" y="52" width="14" height="48" rx="6" fill="#fff" opacity=".3"/><rect x="34" y="62" width="32" height="22" rx="3" fill="#fff" opacity=".85"/></svg>`;
}

function renderProducts(filter = "all") {
  const list = filter === "all" ? products : products.filter(p => p.cat === filter);
  $("#product-grid").innerHTML = list.map(p => `
    <article class="product-card">
      <div class="product-img" style="background:${p.bg}">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
        ${icon(p)}
      </div>
      <div class="product-info">
        <p class="product-cat">${p.cat === "gifts" ? "Gift Set" : p.cat.slice(0, -1)}</p>
        <h3 class="product-name">${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-bottom">
          <span class="product-price">${money(p.price)}</span>
          <button class="add-btn" data-id="${p.id}">Add to cart</button>
        </div>
      </div>
    </article>`).join("");
}

function renderCart() {
  const box = $("#cart-items");
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const total = cart.reduce((n, i) => n + i.qty * find(i.id).price, 0);
  $("#cart-count").textContent = count;
  $("#cart-total").textContent = money(total);
  if (!cart.length) {
    box.innerHTML = `<p class="empty">Your cart is empty.<br>Find something you love in the shop.</p>`;
  } else {
    box.innerHTML = cart.map(i => {
      const p = find(i.id);
      return `<div class="cart-item">
        <div class="ci-swatch" style="background:${p.bg}"></div>
        <div class="ci-info">
          <strong>${p.name}</strong>${money(p.price)}
          <div><span class="ci-qty">
            <button data-act="minus" data-id="${p.id}" aria-label="Decrease">−</button>
            ${i.qty}
            <button data-act="plus" data-id="${p.id}" aria-label="Increase">+</button>
          </span></div>
        </div>
        <button class="ci-remove" data-act="remove" data-id="${p.id}">Remove</button>
      </div>`;
    }).join("");
  }
  save();
}

const find = id => products.find(p => p.id === Number(id));

function addToCart(id) {
  const item = cart.find(i => i.id === Number(id));
  if (item) item.qty++; else cart.push({id: Number(id), qty: 1});
  renderCart();
  openCart();
}

function changeQty(id, step) {
  const item = cart.find(i => i.id === Number(id));
  if (!item) return;
  item.qty += step;
  if (item.qty <= 0) cart = cart.filter(i => i !== item);
  renderCart();
}

function openCart() { $("#cart").classList.add("open"); $("#overlay").classList.add("show"); }
function closeCart() { $("#cart").classList.remove("open"); $("#overlay").classList.remove("show"); }

function openCheckout() {
  if (!cart.length) return;
  closeCart();
  const rows = cart.map(i => {
    const p = find(i.id);
    return `<div class="sum-row"><span>${p.name} × ${i.qty}</span><span>${money(p.price * i.qty)}</span></div>`;
  }).join("");
  const sub = cart.reduce((n, i) => n + i.qty * find(i.id).price, 0);
  const ship = sub >= 60 ? 0 : 6;
  $("#summary").innerHTML = rows +
    `<div class="sum-row"><span>Shipping</span><span>${ship ? money(ship) : "Free"}</span></div>` +
    `<div class="sum-row total"><span>Total</span><span>${money(sub + ship)}</span></div>`;
  $("#checkout-view").hidden = false;
  $("#success-view").hidden = true;
  $("#modal").classList.add("show");
}

function closeModal() { $("#modal").classList.remove("show"); }

$("#filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProducts(btn.dataset.filter);
});

$("#product-grid").addEventListener("click", e => {
  const btn = e.target.closest(".add-btn");
  if (btn) addToCart(btn.dataset.id);
});

$("#cart-items").addEventListener("click", e => {
  const btn = e.target.closest("[data-act]");
  if (!btn) return;
  const id = btn.dataset.id;
  if (btn.dataset.act === "plus") changeQty(id, 1);
  if (btn.dataset.act === "minus") changeQty(id, -1);
  if (btn.dataset.act === "remove") { cart = cart.filter(i => i.id !== Number(id)); renderCart(); }
});

$("#open-cart").addEventListener("click", openCart);
$("#close-cart").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
$("#checkout-btn").addEventListener("click", openCheckout);
$("#close-modal").addEventListener("click", closeModal);
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
$("#done-btn").addEventListener("click", closeModal);

$("#checkout-form").addEventListener("submit", e => {
  e.preventDefault();
  cart = [];
  renderCart();
  e.target.reset();
  $("#checkout-view").hidden = true;
  $("#success-view").hidden = false;
});

$("#news-form").addEventListener("submit", e => {
  e.preventDefault();
  $("#news-note").textContent = "Thank you! Check your inbox for your 10% code.";
  e.target.reset();
});

$("#menu-btn").addEventListener("click", () => $("#nav").classList.toggle("open"));
$("#nav").addEventListener("click", e => { if (e.target.tagName === "A") $("#nav").classList.remove("open"); });
document.addEventListener("keydown", e => { if (e.key === "Escape") { closeCart(); closeModal(); } });

renderProducts();
renderCart();
