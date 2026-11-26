const WHATSAPP_PHONE = "51913449186"; // Cambia por tu número de Perú (51 + 9 dígitos)
const emo = (hex) => String.fromCodePoint(hex);

const products = [
  {
    id: 1,
    name: "Kit de Construcción Magnético",
    category: "Educativos",
    age: "6-9",
    price: 89.9,
    stock: 12,
    emoji: emo(0x1f9f2),
    color: "bg-blue-100",
    desc: "Piezas magnéticas de colores para construir mundos, vehículos y formas infinitas. Incluye 42 piezas y guía de ideas.",
  },
  {
    id: 2,
    name: "Pista Turbo Rescate",
    category: "Acción",
    age: "3-5",
    price: 119.9,
    stock: 8,
    emoji: emo(0x1f3ce),
    color: "bg-orange-100",
    desc: "Una pista modular llena de curvas y acción. Arma tu circuito y ayuda al equipo de rescate a llegar primero.",
  },
  {
    id: 3,
    name: "Laboratorio de Slime",
    category: "Educativos",
    age: "6-9",
    price: 64.9,
    stock: 20,
    emoji: emo(0x1f9ea),
    color: "bg-violet-100",
    desc: "Experimentos creativos y seguros para crear slimes con texturas, brillos y colores diferentes.",
  },
  {
    id: 4,
    name: "Set de Cocina Mini Chef",
    category: "Bebés",
    age: "3-5",
    price: 74.9,
    stock: 6,
    emoji: emo(0x1f373),
    color: "bg-yellow-100",
    desc: "Juego de rol con accesorios de cocina resistentes y seguros para pequeñas recetas imaginarias.",
  },
  {
    id: 5,
    name: "Rompecabezas Perú 100 piezas",
    category: "Mesa",
    age: "6-9",
    price: 39.9,
    stock: 25,
    emoji: emo(0x1f9e9),
    color: "bg-emerald-100",
    desc: "Descubre paisajes del Perú pieza a pieza. Ideal para jugar en familia y desarrollar la concentración.",
  },
  {
    id: 6,
    name: "Pelota Saltarina Arcoíris",
    category: "Exterior",
    age: "3-5",
    price: 29.9,
    stock: 18,
    emoji: emo(0x1f308),
    color: "bg-pink-100",
    desc: "Pelota ligera y resistente para saltar, correr y llenar de color las tardes de juego.",
  },
  {
    id: 7,
    name: "Dinosaurio Explorador RC",
    category: "Acción",
    age: "10+",
    price: 149.9,
    stock: 4,
    emoji: emo(0x1f996),
    color: "bg-green-100",
    desc: "Dinosaurio a control remoto con luces y sonidos. Una aventura jurásica para exploradores curiosos.",
  },
  {
    id: 8,
    name: "Sonajero Sensorial Arcoíris",
    category: "Bebés",
    age: "0-2",
    price: 34.9,
    stock: 30,
    emoji: emo(0x1f31f),
    color: "bg-sky-100",
    desc: "Texturas suaves, colores contrastantes y sonidos delicados para acompañar sus primeros descubrimientos.",
  },
];

let cart = JSON.parse(localStorage.getItem("nube-cart") || "{}");
let shippingZone = "lima";
const money = (n) => `S/ ${n.toFixed(2)}`;
const $ = (id) => document.getElementById(id);

function filteredProducts() {
  const q = ($("search").value || $("searchMobile").value || "").toLowerCase();
  let list = products.filter(
    (p) =>
      (!q || `${p.name} ${p.category}`.toLowerCase().includes(q)) &&
      (!$("ageFilter").value || p.age === $("ageFilter").value) &&
      (!$("categoryFilter").value || p.category === $("categoryFilter").value),
  );
  if ($("sortFilter").value === "low") list.sort((a, b) => a.price - b.price);
  if ($("sortFilter").value === "high") list.sort((a, b) => b.price - a.price);
  return list;
}

function renderProducts() {
  const list = filteredProducts();
  $("emptyState").classList.toggle("hidden", list.length > 0);
  $("productGrid").innerHTML = list
    .map(
      (p) => `
    <article class="bg-white rounded-3xl border border-slate-100 overflow-hidden group">
      <button class="w-full text-left" onclick="quickView(${p.id})">
        <div class="${p.color} aspect-square grid place-items-center text-7xl sm:text-8xl relative">
          <span class="group-hover:scale-110 transition duration-300">${p.emoji}</span>
          <span class="absolute top-3 left-3 bg-white/80 backdrop-blur rounded-full px-2 py-1 text-[10px] font-bold text-slate-600">${p.age === "10+" ? "+10" : p.age} años</span>
        </div>
        <div class="p-4">
          <p class="text-[11px] text-brand font-bold uppercase tracking-wide">${p.category}</p>
          <h3 class="font-bold mt-1 line-clamp-2 min-h-[40px] text-sm sm:text-base">${p.name}</h3>
          <p class="text-xs text-emerald-600 font-medium mt-2">● ${p.stock < 7 ? `Últimas ${p.stock} unidades` : "En stock"}</p>
          <p class="text-lg font-extrabold mt-3">${money(p.price)}</p>
        </div>
      </button>
      <div class="px-4 pb-4">
        <button class="w-full bg-ink hover:bg-brand text-white rounded-xl py-2.5 text-sm font-bold transition" onclick="addToCart(${p.id})">Agregar al carrito</button>
      </div>
    </article>
  `,
    )
    .join("");
}

function cartEntries() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find((p) => p.id === +id), qty }))
    .filter((x) => x.product);
}

function totals() {
  const sub = cartEntries().reduce((s, x) => s + x.product.price * x.qty, 0);
  const ship =
    sub === 0 ? 0 : shippingZone === "provincias" ? 25 : sub >= 150 ? 0 : 12;
  return { sub, ship, total: sub + ship };
}

function renderCart() {
  const entries = cartEntries(),
    t = totals(),
    count = entries.reduce((s, x) => s + x.qty, 0);
  $("cartCount").textContent = count;
  $("cartSubtitle").textContent = `${count} producto${count === 1 ? "" : "s"}`;
  $("cartSubtotal").textContent = money(t.sub);
  $("cartShipping").textContent = t.ship
    ? money(t.ship)
    : t.sub > 0
      ? "Gratis"
      : money(0);
  $("cartTotal").textContent = money(t.total);
  $("checkoutButton").disabled = !entries.length;
  $("cartItems").innerHTML = entries.length
    ? entries
        .map(
          (x) => `
    <div class="flex gap-3 py-4 border-b border-slate-100">
      <div class="${x.product.color} w-16 h-16 rounded-2xl grid place-items-center text-3xl shrink-0">${x.product.emoji}</div>
      <div class="flex-1">
        <p class="font-bold text-sm">${x.product.name}</p>
        <p class="text-sm text-slate-500 mt-1">${money(x.product.price)}</p>
        <div class="flex items-center gap-3 mt-2">
          <button class="w-7 h-7 rounded-lg bg-slate-100" onclick="changeQty(${x.product.id},-1)">−</button>
          <span class="text-sm font-bold">${x.qty}</span>
          <button class="w-7 h-7 rounded-lg bg-slate-100" onclick="changeQty(${x.product.id},1)">+</button>
          <button class="ml-auto text-xs text-slate-400" onclick="removeFromCart(${x.product.id})">Eliminar</button>
        </div>
      </div>
    </div>
  `,
        )
        .join("")
    : `<div class="h-full grid place-items-center text-center text-slate-500"><div><div class="text-6xl mb-4">${emo(0x1f9f8)}</div><p class="font-bold text-slate-700">Tu carrito está esperando aventuras</p><p class="text-sm mt-1">Agrega un juguete para comenzar.</p></div></div>`;
  localStorage.setItem("nube-cart", JSON.stringify(cart));
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  openCart();
}
function changeQty(id, delta) {
  cart[id] = (cart[id] || 0) + delta;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}
function removeFromCart(id) {
  delete cart[id];
  renderCart();
}
function openCart() {
  $("cartDrawer").classList.remove("closed");
  $("drawerOverlay").classList.remove("hidden");
}
function closeCart() {
  $("cartDrawer").classList.add("closed");
  $("drawerOverlay").classList.add("hidden");
}

function quickView(id) {
  const p = products.find((x) => x.id === id);
  $("modalRoot").innerHTML = `
    <div class="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative">
      <button onclick="closeModal()" class="absolute top-4 right-4 w-9 h-9 bg-white/80 rounded-full text-xl z-10">×</button>
      <div class="${p.color} h-64 grid place-items-center text-9xl">${p.emoji}</div>
      <div class="p-6">
        <p class="text-brand text-xs font-bold uppercase">${p.category} · ${p.age === "10+" ? "+10" : p.age} años</p>
        <h2 class="display text-3xl font-semibold mt-2">${p.name}</h2>
        <p class="text-slate-600 mt-4 leading-relaxed">${p.desc}</p>
        <div class="flex items-center justify-between mt-6">
          <span class="text-2xl font-extrabold">${money(p.price)}</span>
          <button onclick="addToCart(${p.id});closeModal()" class="bg-ink text-white rounded-xl px-5 py-3 font-bold">Agregar</button>
        </div>
      </div>
    </div>
  `;
  $("modalRoot").classList.remove("hidden");
  $("modalRoot").classList.add("flex");
}

function closeModal() {
  $("modalRoot").classList.add("hidden");
  $("modalRoot").classList.remove("flex");
}

function updateQuoteSummary() {
  const entries = cartEntries();
  const t = totals();
  if ($("quoteSummary")) {
    $("quoteSummary").innerHTML = `
      ${entries
        .map(
          (x) => `
        <div class="flex justify-between gap-2">
          <span>${x.product.emoji} <strong>${x.product.name}</strong> × ${x.qty}</span>
          <span class="font-bold">${money(x.product.price * x.qty)}</span>
        </div>
      `,
        )
        .join("")}
      <div class="border-t pt-2 mt-2 flex justify-between text-slate-600">
        <span>Subtotal</span>
        <span>${money(t.sub)}</span>
      </div>
      <div class="flex justify-between text-slate-600">
        <span>Envío (${shippingZone === "provincias" ? "Provincias" : "Lima"})</span>
        <span>${t.ship ? money(t.ship) : t.sub > 0 ? "Gratis" : money(0)}</span>
      </div>
      <div class="flex justify-between font-extrabold text-base pt-1">
        <span>Total estimado</span>
        <span>${money(t.total)}</span>
      </div>
    `;
  }
}

function checkout() {
  const entries = cartEntries();
  if (!entries.length) return;

  closeCart();

  $("modalRoot").innerHTML = `
    <div class="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative">
      <button onclick="closeModal()" class="absolute top-4 right-4 w-9 h-9 bg-slate-100 rounded-full text-xl">×</button>
      <div class="p-6">
        <p class="text-brand text-xs font-bold uppercase tracking-wide">Cotización directa</p>
        <h2 class="display text-3xl font-semibold mt-1">Enviar por WhatsApp</h2>
        <p class="text-sm text-slate-600 mt-2">
          Te enviaremos el detalle a WhatsApp para confirmar stock, envío y coordinar el pago contigo.
        </p>

        <div id="quoteSummary" class="mt-4 bg-slate-50 rounded-2xl p-4 space-y-2 text-sm"></div>

        <form id="quoteForm" class="mt-5 space-y-4">
          <label class="block">
            <span class="text-sm font-bold">Tu nombre</span>
            <input required name="customer_name" class="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-2.5" placeholder="Ej. Valeria" />
          </label>
          <label class="block">
            <span class="text-sm font-bold">Zona de entrega</span>
            <select id="shippingSelect" name="shipping_zone" class="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-2.5">
              <option value="lima" ${shippingZone === "lima" ? "selected" : ""}>Lima Metropolitana — S/ 12 (gratis desde S/ 150)</option>
              <option value="provincias" ${shippingZone === "provincias" ? "selected" : ""}>Provincias — S/ 25</option>
            </select>
          </label>
          <label class="block">
            <span class="text-sm font-bold">Distrito o ciudad <span class="text-slate-400 font-normal">(opcional)</span></span>
            <input name="district" class="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-2.5" placeholder="Ej. Miraflores / Arequipa" />
          </label>
          <button type="submit" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl py-3.5 font-bold transition">
            Enviar cotización a WhatsApp
          </button>
        </form>
      </div>
    </div>
  `;

  updateQuoteSummary();
  $("modalRoot").classList.remove("hidden");
  $("modalRoot").classList.add("flex");

  $("shippingSelect").addEventListener("change", (e) => {
    shippingZone = e.target.value;
    renderCart();
    updateQuoteSummary();
  });

  $("quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const nombre = (formData.get("customer_name") || "").toString().trim();
    const distrito = (formData.get("district") || "").toString().trim();
    const currentTotals = totals();
    const currentEntries = cartEntries();

    const zonaTexto =
      shippingZone === "provincias"
        ? `Provincias${distrito ? ` — ${distrito}` : ""}`
        : `Lima Metropolitana${distrito ? ` — ${distrito}` : ""}`;

    const envioTexto = currentTotals.ship
      ? money(currentTotals.ship)
      : "Gratis";

    let msg = `★ *JUGUETERÍA NUBE* ★\n`;
    msg += `▸ *SOLICITUD DE COTIZACIÓN*\n`;
    msg += `──────────────────────\n`;
    msg += `• *Cliente:* ${nombre}\n`;
    msg += `• *Entrega:* ${zonaTexto}\n\n`;
    msg += `▸ *Detalle del pedido:*\n`;

    currentEntries.forEach((x, i) => {
      const itemTotal = money(x.product.price * x.qty);
      msg += `  ${i + 1}. *${x.product.name}*\n`;
      msg += `     Cant.: ${x.qty}  |  Unit.: ${money(x.product.price)}  |  *${itemTotal}*\n`;
    });

    msg += `\n──────────────────────\n`;
    msg += `• *Subtotal:* ${money(currentTotals.sub)}\n`;
    msg += `• *Envío:* ${envioTexto}\n`;
    msg += `• *TOTAL ESTIMADO:* *${money(currentTotals.total)}*\n`;
    msg += `──────────────────────\n`;
    msg += `✓ ¡Hola! Quisiera confirmar stock y coordinar el método de pago.`;

    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");

    cart = {};
    renderCart();
    closeModal();
  });
}

$("cartButton").onclick = openCart;
$("closeCart").onclick = closeCart;
$("drawerOverlay").onclick = closeCart;
$("checkoutButton").onclick = checkout;
$("modalRoot").onclick = (e) => {
  if (e.target.id === "modalRoot") closeModal();
};
["search", "searchMobile", "ageFilter", "categoryFilter", "sortFilter"].forEach(
  (id) => $(id).addEventListener("input", renderProducts),
);
renderProducts();
renderCart();
