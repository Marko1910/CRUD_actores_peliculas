const API = "/api/peliculas";
const ACTORES_API = "/api/actores";

const tbody = document.getElementById("peliculas-tbody");
const form = document.getElementById("pelicula-form");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formMsg = document.getElementById("form-msg");
const selectActor = document.getElementById("id_actor");

async function loadActores() {
  const res = await fetch(ACTORES_API);
  const actores = await res.json();
  selectActor.innerHTML =
    `<option value="">(sin actor)</option>` +
    actores.map(a => `<option value="${a.id_actor}">${escapeHtml(a.nombre)}</option>`).join("");
}

async function loadPeliculas() {
  tbody.innerHTML = `<tr><td colspan="6" class="text-center">Cargando...</td></tr>`;
  try {
    const res = await fetch(API);
    const data = await res.json();
    if (!data.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="text-center text-muted">Sin registros</td></tr>`;
      return;
    }
    tbody.innerHTML = data.map(p => `
      <tr>
        <td>${p.id_pelicula}</td>
        <td>${escapeHtml(p.titulo)}</td>
        <td>${p.anio ?? ""}</td>
        <td>${escapeHtml(p.genero || "")}</td>
        <td>${p.actor_nombre
          ? `<span class="badge bg-info text-dark">${escapeHtml(p.actor_nombre)}</span>`
          : `<span class="text-muted small">sin actor</span>`}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-primary" data-edit='${JSON.stringify(p)}'>Editar</button>
          <button class="btn btn-sm btn-outline-danger" data-del="${p.id_pelicula}">Eliminar</button>
        </td>
      </tr>
    `).join("");
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="6" class="text-center text-danger">Error: ${err.message}</td></tr>`;
  }
}

function resetForm() {
  form.reset();
  document.getElementById("pelicula-id").value = "";
  formTitle.textContent = "Nueva pelicula";
  submitBtn.textContent = "Guardar";
  cancelBtn.hidden = true;
  formMsg.innerHTML = "";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  formMsg.innerHTML = "";
  const id = document.getElementById("pelicula-id").value;
  const body = {
    titulo: document.getElementById("titulo").value,
    anio: document.getElementById("anio").value || null,
    genero: document.getElementById("genero").value,
    id_actor: document.getElementById("id_actor").value || null,
  };

  try {
    const res = await fetch(id ? `${API}/${id}` : API, {
      method: id ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error desconocido");
    formMsg.innerHTML = `<div class="alert alert-success py-2">Guardado.</div>`;
    resetForm();
    await loadPeliculas();
  } catch (err) {
    formMsg.innerHTML = `<div class="alert alert-danger py-2">${err.message}</div>`;
  }
});

cancelBtn.addEventListener("click", resetForm);

tbody.addEventListener("click", async (e) => {
  const editBtn = e.target.closest("[data-edit]");
  const delBtn = e.target.closest("[data-del]");

  if (editBtn) {
    const p = JSON.parse(editBtn.dataset.edit);
    document.getElementById("pelicula-id").value = p.id_pelicula;
    document.getElementById("titulo").value = p.titulo;
    document.getElementById("anio").value = p.anio || "";
    document.getElementById("genero").value = p.genero || "";
    document.getElementById("id_actor").value = p.id_actor || "";
    formTitle.textContent = `Editando #${p.id_pelicula}`;
    submitBtn.textContent = "Actualizar";
    cancelBtn.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (delBtn) {
    if (!confirm("Eliminar pelicula?")) return;
    const id = delBtn.dataset.del;
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.ok) await loadPeliculas();
  }
});

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

(async () => {
  await loadActores();
  await loadPeliculas();
})();
