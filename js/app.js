const WHATSAPP_PHONE = "51913449186";
const emo = (hex) => String.fromCodePoint(hex);

const products = [
  {
    id: 1,
    name: "Kit de Construcción Magnético",
    category: "Educativos",
    age: "6-9 años",
    price: 89.9,
    stock: 12,
    emoji: emo(0x1f9f2),
    bg: "#dbeafe",
    tag: "TOP",
    tagc: "#2563eb",
    desc: "Piezas magnéticas de colores para construir mundos, vehículos y formas infinitas. Incluye 42 piezas y guía de ideas.",
  },
  {
    id: 2,
    name: "Pista Turbo Rescate",
    category: "Acción",
    age: "3-5 años",
    price: 119.9,
    stock: 8,
    emoji: emo(0x1f3ce),
    bg: "#ffedd5",
    tag: "NUEVO",
    tagc: "#f97316",
    desc: "Una pista modular llena de curvas y acción. Arma tu circuito y ayuda al equipo de rescate a llegar primero.",
  },
  {
    id: 3,
    name: "Laboratorio de Slime",
    category: "Educativos",
    age: "6-9 años",
    price: 64.9,
    stock: 20,
    emoji: emo(0x1f9ea),
    bg: "#ede9fe",
    tag: "TOP",
    tagc: "#8338ec",
    desc: "Experimentos creativos y seguros para crear slimes con texturas, brillos y colores diferentes.",
  },
  {
    id: 4,
    name: "Set de Cocina Mini Chef",
    category: "Bebés",
    age: "3-5 años",
    price: 74.9,
    stock: 6,
    emoji: emo(0x1f373),
    bg: "#fef9c3",
    desc: "Juego de rol con accesorios de cocina resistentes y seguros para pequeñas recetas imaginarias.",
  },
  {
    id: 5,
    name: "Rompecabezas Perú 100 piezas",
    category: "Mesa",
    age: "6-9 años",
    price: 39.9,
    stock: 25,
    emoji: emo(0x1f9e9),
    bg: "#d1fae5",
    desc: "Descubre paisajes del Perú pieza a pieza. Ideal para jugar en familia y desarrollar la concentración.",
  },
  {
    id: 6,
    name: "Pelota Saltarina Arcoíris",
    category: "Exterior",
    age: "3-5 años",
    price: 29.9,
    stock: 18,
    emoji: emo(0x1f308),
    bg: "#fce7f3",
    desc: "Pelota ligera y resistente para saltar, correr y llenar de color las tardes de juego.",
  },
  {
    id: 7,
    name: "Dinosaurio Explorador RC",
    category: "Acción",
    age: "+10 años",
    price: 149.9,
    stock: 4,
    emoji: emo(0x1f996),
    bg: "#dcfce7",
    tag: "TOP",
    tagc: "#059669",
    desc: "Dinosaurio a control remoto con luces y sonidos. Una aventura jurásica para exploradores curiosos.",
  },
  {
    id: 8,
    name: "Sonajero Sensorial Arcoíris",
    category: "Bebés",
    age: "0-2 años",
    price: 34.9,
    stock: 30,
    emoji: emo(0x1f31f),
    bg: "#e0f2fe",
    desc: "Texturas suaves, colores contrastantes y sonidos delicados para acompañar sus primeros descubrimientos.",
  },
];

const $ = (s) => document.querySelector(s);
const money = (n) => `S/ ${n.toFixed(2)}`;
const FREE_SHIP = 150;
const LIMA_SHIP = 12;

let cart = JSON.parse(localStorage.getItem("nube-cart") || "{}");
let favs = JSON.parse(localStorage.getItem("nube-favs") || "[]");
let shippingZone = "lima";
let currentFilter = "todos";
let query = "";

function save() {
  localStorage.setItem("nube-cart", JSON.stringify(cart));
  localStorage.setItem("nube-favs", JSON.stringify(favs));
}

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove("show"), 2200);
}

function renderProducts() {
  const q = query.toLowerCase().trim();
  const list = products.filter(
    (p) =>
      (currentFilter === "todos" || p.category === currentFilter) &&
      (!q || `${p.name} ${p.category} ${p.age}`.toLowerCase().includes(q)),
  );

  $("#prodGrid").innerHTML = list.length
    ? list
        .map(
          (p) => `
      <article class="card">
        <div class="card-img" style="background:${p.bg}" onclick="quickView(${p.id})">
          ${p.tag ? `<span class="tag" style="background:${p.tagc}">${p.tag}</span>` : ""}
          <button class="fav ${favs.includes(p.id) ? "on" : ""}" data-fav="${p.id}" aria-label="Favorito">♥</button>
          <span class="big">${p.emoji}</span>
        </div>
        <div class="card-body">
          <span class="age">${p.age} · ${p.stock < 7 ? `Últimas ${p.stock} u.` : "En stock"}</span>
          <h3 onclick="quickView(${p.id})">${p.name}</h3>
          <p class="desc">${p.desc}</p>
          <div class="card-foot">
            <div class="price">${money(p.price)}</div>
            <button class="add" data-add="${p.id}" aria-label="Añadir al carrito">+</button>
          </div>
        </div>
      </article>
    `,
        )
        .join("")
    : `<p style="grid-column:1/-1;text-align:center;font-size:1.1rem;font-weight:700">No encontramos juguetes con ese criterio.</p>`;
}

function cartEntries() {
  return Object.entries(cart)
    .map(([id, qty]) => ({ product: products.find((p) => p.id === +id), qty }))
    .filter((x) => x.product);
}

function totals() {
  const sub = cartEntries().reduce((s, x) => s + x.product.price * x.qty, 0);
  const ship =
    sub === 0
      ? 0
      : shippingZone === "provincias"
        ? 25
        : sub >= FREE_SHIP
          ? 0
          : LIMA_SHIP;
  return { sub, ship, total: sub + ship };
}

function renderCart() {
  const entries = cartEntries();
  const t = totals();
  const count = entries.reduce((s, x) => s + x.qty, 0);
  $("#cartCount").textContent = count;
  $("#favCount").textContent = favs.length;
  $("#checkoutButton").disabled = !entries.length;

  $("#cartItems").innerHTML = entries.length
    ? entries
        .map(
          (x) => `
      <div class="cart-item">
        <div class="ci-img" style="background:${x.product.bg}">${x.product.emoji}</div>
        <div class="ci-info">
          <b>${x.product.name}</b>
          <span style="font-size:.9rem;color:#64748b">${money(x.product.price)}</span>
          <div class="qty">
            <button data-dec="${x.product.id}">−</button>
            <span>${x.qty}</span>
            <button data-inc="${x.product.id}">+</button>
          </div>
        </div>
        <button class="remove" data-rm="${x.product.id}" aria-label="Eliminar">🗑️</button>
      </div>
    `,
        )
        .join("")
    : `<div class="empty"><span>${emo(0x1f9f8)}</span><p style="font-weight:700;color:var(--dark)">Tu carrito está esperando aventuras</p><small>Agrega un juguete para comenzar.</small></div>`;

  $("#subtotal").textContent = money(t.sub);
  $("#shipping").textContent =
    t.sub === 0 ? "—" : t.ship ? money(t.ship) : "Gratis 🎉";
  $("#total").textContent = money(t.total);
  $("#shipBar").style.width = Math.min(100, (t.sub / FREE_SHIP) * 100) + "%";
  $("#shipMsg").textContent =
    t.sub >= FREE_SHIP
      ? "¡Tienes envío gratis en Lima! 🚚"
      : `Te faltan ${money(Math.max(0, FREE_SHIP - t.sub))} para envío gratis en Lima`;

  save();
}

function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  toast(`${products.find((p) => p.id === id).name} añadido al carrito`);
}

function quickView(id) {
  const p = products.find((x) => x.id === id);
  $("#modalRoot").innerHTML = `
    <div class="modal-box">
      <button class="modal-close" onclick="closeModal()">×</button>
      <div style="background:${p.bg};height:220px;display:grid;place-items:center;font-size:6.5rem">${p.emoji}</div>
      <div style="padding:24px">
        <span style="font-size:.78rem;font-weight:800;color:var(--primary);text-transform:uppercase">${p.category} · ${p.age}</span>
        <h2 style="font-size:1.85rem;margin-top:4px">${p.name}</h2>
        <p style="margin:12px 0 20px">${p.desc}</p>
        <div style="display:flex;justify-content:space-between;align-items:center">
          <strong style="font-family:'Baloo 2';font-size:1.6rem;color:var(--dark)">${money(p.price)}</strong>
          <button class="btn btn-primary" onclick="addToCart(${p.id});closeModal();openCart()">Agregar al carrito</button>
        </div>
      </div>
    </div>
  `;
  $("#modalRoot").classList.add("open");
}

function closeModal() {
  $("#modalRoot").classList.remove("open");
}

function updateQuoteSummary() {
  const entries = cartEntries();
  const t = totals();
  if ($("#quoteSummary")) {
    $("#quoteSummary").innerHTML = `
      ${entries
        .map(
          (x) => `
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px">
          <span>${x.product.emoji} <strong>${x.product.name}</strong> × ${x.qty}</span>
          <strong>${money(x.product.price * x.qty)}</strong>
        </div>
      `,
        )
        .join("")}
      <hr style="border:none;border-top:1px solid #e2e8f0;margin:10px 0">
      <div style="display:flex;justify-content:space-between;margin-bottom:4px"><span>Subtotal</span><span>${money(t.sub)}</span></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px"><span>Envío (${shippingZone === "provincias" ? "Provincias" : "Lima"})</span><span>${t.ship ? money(t.ship) : t.sub > 0 ? "Gratis" : money(0)}</span></div>
      <div style="display:flex;justify-content:space-between;font-weight:800;font-size:1.05rem;color:var(--dark)"><span>Total estimado</span><span>${money(t.total)}</span></div>
    `;
  }
}

function openCheckoutModal() {
  const entries = cartEntries();
  if (!entries.length) return;
  closeCart();

  $("#modalRoot").innerHTML = `
    <div class="modal-box" style="padding:24px">
      <button class="modal-close" onclick="closeModal()">×</button>
      <span style="font-size:.78rem;font-weight:800;color:var(--primary);text-transform:uppercase">Cotización directa</span>
      <h2 style="font-size:1.85rem;margin-top:2px">Enviar por WhatsApp</h2>
      <p style="font-size:.92rem;margin:6px 0 16px">Te enviaremos el detalle a WhatsApp para confirmar stock, envío y coordinar el pago contigo.</p>

      <div id="quoteSummary" style="background:#f8fafc;border-radius:16px;padding:14px;font-size:.9rem;margin-bottom:16px"></div>

      <form id="quoteForm">
        <div class="field">
          <label>Tu nombre</label>
          <input required name="customer_name" placeholder="Ej. Valeria">
        </div>
        <div class="field">
          <label>Zona de entrega</label>
          <select id="shippingSelect" name="shipping_zone">
            <option value="lima" ${shippingZone === "lima" ? "selected" : ""}>Lima Metropolitana — S/ 12 (gratis desde S/ 150)</option>
            <option value="provincias" ${shippingZone === "provincias" ? "selected" : ""}>Provincias — S/ 25</option>
          </select>
        </div>
        <div class="field">
          <label>Distrito o ciudad <span style="font-weight:400;color:#64748b">(opcional)</span></label>
          <input name="district" placeholder="Ej. Miraflores / Arequipa">
        </div>
        <button type="submit" class="btn btn-whatsapp" style="width:100%">Enviar cotización a WhatsApp</button>
      </form>
    </div>
  `;

  updateQuoteSummary();
  $("#modalRoot").classList.add("open");

  $("#shippingSelect").addEventListener("change", (e) => {
    shippingZone = e.target.value;
    renderCart();
    updateQuoteSummary();
  });

  $("#quoteForm").addEventListener("submit", (e) => {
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

document.addEventListener("click", (e) => {
  const t = e.target.closest(
    "[data-add],[data-fav],[data-inc],[data-dec],[data-rm]",
  );
  if (!t) return;
  const d = t.dataset;
  if (d.add) {
    addToCart(+d.add);
    openCart();
  }
  if (d.fav) {
    const id = +d.fav;
    favs = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
    save();
    renderProducts();
    renderCart();
    toast(favs.includes(id) ? "Añadido a favoritos" : "Eliminado de favoritos");
  }
  if (d.inc) {
    cart[+d.inc] = (cart[+d.inc] || 0) + 1;
    renderCart();
  }
  if (d.dec) {
    const id = +d.dec;
    cart[id] = (cart[id] || 0) - 1;
    if (cart[id] <= 0) delete cart[id];
    renderCart();
  }
  if (d.rm) {
    delete cart[+d.rm];
    renderCart();
  }
});

function setFilter(f) {
  currentFilter = f;
  document
    .querySelectorAll(".filter")
    .forEach((b) => b.classList.toggle("active", b.dataset.f === f));
  renderProducts();
}

document
  .querySelectorAll(".filter")
  .forEach((b) => b.addEventListener("click", () => setFilter(b.dataset.f)));
document.querySelectorAll(".cat").forEach((c) =>
  c.addEventListener("click", () => {
    setFilter(c.dataset.cat);
    $("#productos").scrollIntoView();
  }),
);

$("#searchInput").addEventListener("input", (e) => {
  query = e.target.value;
  renderProducts();
});

const openCart = () => {
  $("#cart").classList.add("open");
  $("#overlay").classList.add("open");
};
const closeCart = () => {
  $("#cart").classList.remove("open");
  $("#overlay").classList.remove("open");
};

$("#cartBtn").onclick = openCart;
$("#closeCart").onclick = closeCart;
$("#overlay").onclick = closeCart;
$("#checkoutButton").onclick = openCheckoutModal;
$("#modalRoot").onclick = (e) => {
  if (e.target.id === "modalRoot") closeModal();
};
$("#burger").onclick = () => $("#menu").classList.toggle("open");
document
  .querySelectorAll(".menu a")
  .forEach((a) => (a.onclick = () => $("#menu").classList.remove("open")));

$("#favBtn").onclick = () => {
  toast(`Tienes ${favs.length} favorito${favs.length === 1 ? "" : "s"}`);
  $("#productos").scrollIntoView();
};

$("#nlForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  toast("¡Gracias por suscribirte al club Nube!");
});

let end = +localStorage.getItem("nube_end");
if (!end || end < Date.now()) {
  end = Date.now() + 3 * 864e5;
  localStorage.setItem("nube_end", end);
}
function tick() {
  const diff = Math.max(0, end - Date.now());
  const pad = (n) => String(n).padStart(2, "0");
  $("#d").textContent = pad(Math.floor(diff / 864e5));
  $("#h").textContent = pad(Math.floor(diff / 36e5) % 24);
  $("#m").textContent = pad(Math.floor(diff / 6e4) % 60);
  $("#s").textContent = pad(Math.floor(diff / 1e3) % 60);
}
tick();
setInterval(tick, 1000);

const io = new IntersectionObserver(
  (es) =>
    es.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        io.unobserve(en.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

$("#year").textContent = new Date().getFullYear();
renderProducts();
renderCart();
