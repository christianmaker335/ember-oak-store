const details = {
  1:{long:"A cosy blend of warm amber and creamy vanilla over dry cedarwood. Our signature scent.",rows:[["Top","Warm amber"],["Heart","Vanilla bean"],["Base","Cedarwood"],["Size","220 g"],["Burn time","55 hours"]]},
  2:{long:"Dark fig and ripe plum wrapped in a trail of smoked wood. Rich, moody and made for evenings.",rows:[["Top","Ripe plum"],["Heart","Dark fig"],["Base","Smoked wood"],["Size","220 g"],["Burn time","55 hours"]]},
  3:{long:"Crisp sage and cool sea mist settle over soft driftwood. Fresh, clean and calming.",rows:[["Top","Fresh sage"],["Heart","Sea mist"],["Base","Driftwood"],["Size","220 g"],["Burn time","55 hours"]]},
  4:{long:"Golden honey and oat milk with a creamy musk finish. Soft, sweet and comforting.",rows:[["Top","Oat milk"],["Heart","Golden honey"],["Base","Cream & musk"],["Size","220 g"],["Burn time","50 hours"]]},
  5:{long:"A woodland walk in a bottle: bergamot, pine needle and cedarwood. Reed sticks included.",rows:[["Top","Bergamot"],["Heart","Pine needle"],["Base","Cedarwood"],["Size","100 ml"],["Lasts","About 10 weeks"]]},
  6:{long:"Soft rose and peony resting on white musk. Light and floral without being sweet.",rows:[["Top","Peony"],["Heart","Soft rose"],["Base","White musk"],["Size","100 ml"],["Lasts","About 10 weeks"]]},
  7:{long:"Three mini candles in a recyclable gift box, ready to give.",rows:[["Includes","3 × 60 g candles"],["Scents","Amber Hearth, Honey & Oat, Midnight Fig"],["Burn time","15 hours each"],["Packaging","Recyclable gift box"]]},
  8:{long:"A candle, a reed diffuser and a box of matches, wrapped together as the perfect housewarming gift.",rows:[["Includes","Candle, diffuser, matches"],["Scents","Amber Hearth & Cedar Grove"],["Packaging","Recyclable gift box"]]}
};

const pop = document.querySelector("#pop");
const popBody = document.querySelector("#pop-body");
let popId = null;
let popQty = 1;

function openPop(id) {
  const p = find(id);
  const d = details[p.id];
  popId = p.id;
  popQty = 1;
  const label = p.cat === "gifts" ? "Gift Set" : p.cat.slice(0, -1);
  popBody.innerHTML = `
    <div class="pop-visual" style="background:${p.bg}">${icon(p)}</div>
    <div class="pop-info">
      <p class="product-cat">${label}</p>
      <h3>${p.name}</h3>
      <p class="pop-price">${money(p.price)}</p>
      <p class="pop-long">${d.long}</p>
      <dl class="pop-facts">${d.rows.map(r => `<dt>${r[0]}</dt><dd>${r[1]}</dd>`).join("")}</dl>
      <div class="pop-buy">
        <span class="ci-qty">
          <button id="pop-minus" aria-label="Decrease">−</button>
          <span id="pop-qty">1</span>
          <button id="pop-plus" aria-label="Increase">+</button>
        </span>
        <button class="btn btn-primary" id="pop-add">Add to cart</button>
      </div>
    </div>`;
  pop.classList.add("show");
}

function closePop() { pop.classList.remove("show"); }

document.querySelector("#product-grid").addEventListener("click", e => {
  if (e.target.closest(".add-btn")) return;
  const card = e.target.closest(".product-card");
  if (!card) return;
  openPop(card.querySelector(".add-btn").dataset.id);
});

pop.addEventListener("click", e => {
  if (e.target === pop || e.target.closest("#close-pop")) { closePop(); return; }
  if (e.target.id === "pop-plus") popQty = Math.min(10, popQty + 1);
  else if (e.target.id === "pop-minus") popQty = Math.max(1, popQty - 1);
  else if (e.target.id === "pop-add") {
    closePop();
    for (let i = 0; i < popQty; i++) addToCart(popId);
    return;
  } else return;
  document.querySelector("#pop-qty").textContent = popQty;
});

document.addEventListener("keydown", e => { if (e.key === "Escape") closePop(); });
