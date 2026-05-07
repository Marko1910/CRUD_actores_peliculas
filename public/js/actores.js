const API = "/api/actores";

const tbody = document.getElementById("actores-tbody");
const form = document.getElementById("actor-form");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formMsg = document.getElementById("form-msg");

async function loadActores() {
  tbody.innerHTML = `<tr><td colspan="5" class="text-center">Cargando...</td></tr>`;
  try {
    const res = await fetch(API);
    const data = await res.json();
    if (!data.length) {
      tbody.innerHTML = `<tr><td colspan="5" class="text-center text-muted">Sin registros</td></tr>`;
      return;
    }
    tbody.innerHTML = data.map(a => `
      <tr>
        <td>${a.id_actor}</td>
        <td>${a.foto
          ? `<img src="/uploads/${a.foto}" alt="" style="height:48px;width:48px;object-fit:cover;border-radius:4px" />`
          : `<span class="text-muted small">sin foto</span>`}</td>
        <td>${escapeHtml(a.nombre)}</td>
        <td>${escapeHtml(a.nacionalidad || "")}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-primary" data-edit='${JSON.stringify(a)}'>Editar</button>
          <button class="btn btn-sm btn-outline-danger" data-del="${a.id_actor}">Eliminar</button>
        </td>
      </tr>
    `).join("");
  } catch (err) {
    tbody.innerHTML = `<tr><td colspan="5" class="text-center text-danger">Error: ${err.message}</td></tr>`;
  }
}

function resetForm() {
  form.reset();
  document.getElementById("actor-id").value = "";
  formTitle.textContent = "Nuevo actor";
  submitBtn.textContent = "Guardar";
  cancelBtn.hidden = true;
  formMsg.innerHTML = "";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  formMsg.innerHTML = "";
  const id = document.getElementById("actor-id").value;
  const fd = new FormData();
  fd.append("nombre", document.getElementById("nombre").value);
  fd.append("nacionalidad", document.getElementById("nacionalidad").value);
  const fotoInput = document.getElementById("foto");
  if (fotoInput.files[0]) fd.append("foto", fotoInput.files[0]);

  try {
    const res = await fetch(id ? `${API}/${id}` : API, {
      method: id ? "PUT" : "POST",
      body: fd,
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Error desconocido");
    formMsg.innerHTML = `<div class="alert alert-success py-2">Guardado.</div>`;
    resetForm();
    await loadActores();
  } catch (err) {
    formMsg.innerHTML = `<div class="alert alert-danger py-2">${err.message}</div>`;
  }
});

cancelBtn.addEventListener("click", resetForm);

tbody.addEventListener("click", async (e) => {
  const editBtn = e.target.closest("[data-edit]");
  const delBtn = e.target.closest("[data-del]");

  if (editBtn) {
    const a = JSON.parse(editBtn.dataset.edit);
    document.getElementById("actor-id").value = a.id_actor;
    document.getElementById("nombre").value = a.nombre;
    document.getElementById("nacionalidad").value = a.nacionalidad || "";
    document.getElementById("foto").value = "";
    formTitle.textContent = `Editando #${a.id_actor}`;
    submitBtn.textContent = "Actualizar";
    cancelBtn.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (delBtn) {
    if (!confirm("Eliminar actor?")) return;
    const id = delBtn.dataset.del;
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.ok) await loadActores();
  }
});

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

loadActores();
