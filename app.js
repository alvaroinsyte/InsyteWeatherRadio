// ------------------------------------
// CARGAR WIDGETS DESDE widgets.json
// ------------------------------------
async function loadWidgets() {
  try {
    const res = await fetch("widgets.json?cache=" + Date.now());
    if (!res.ok) throw new Error("Error cargando widgets");
    return await res.json();
  } catch (e) {
    console.error(e);
    return [];
  }
}

const grid = document.getElementById("widgetsGrid");

// ------------------------------------
// RENDERIZAR GRID SOLO PARA VER
// ------------------------------------
function render(widgets) {
  grid.innerHTML = "";

  if (widgets.length === 0) {
    const empty = document.createElement("div");
    empty.style.gridColumn = "1 / -1";
    empty.innerHTML =
      `<div style="padding:30px;border-radius:12px;background:var(--card);text-align:center;color:var(--muted)">
        No hay widgets configurados.
       </div>`;
    grid.appendChild(empty);
    return;
  }

  widgets.forEach(w => {
    const card = document.createElement("article");
    card.className = "card";

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.innerHTML = `
      <div>
        <div class="title">${w.name}</div>
        <div class="small">ID: ${w.id}</div>
      </div>
    `;
    card.appendChild(meta);

    const body = document.createElement("div");
    body.className = "widget-body";

    // Insertar iframe o snippet HTML
    const container = document.createElement("div");
    container.className = "embed";
    container.innerHTML = w.code;
    body.appendChild(container);

    card.appendChild(body);
    grid.appendChild(card);
  });
}

// ------------------------------------
// OCULTAR BOTONES DE EDICIÓN
// ------------------------------------
document.getElementById("addWidgetBtn").style.display = "none";

// ------------------------------------
// TEMA CLARO/OSCURO
// ------------------------------------
const themeToggle = document.getElementById("themeToggle");
const savedTheme = localStorage.getItem("portal-theme");

if (savedTheme) {
  document.body.setAttribute("data-theme", savedTheme);
}

themeToggle.addEventListener("click", () => {
  const current = document.body.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.body.setAttribute("data-theme", next);
  localStorage.setItem("portal-theme", next);
});

// ------------------------------------
// INICIO
// ------------------------------------
document.addEventListener("DOMContentLoaded", async () => {
  const widgets = await loadWidgets();
  render(widgets);
});
