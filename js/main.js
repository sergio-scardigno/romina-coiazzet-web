// Interacciones de interfaz únicamente (sin lógica de negocio).

// Menú en celulares
const botonMenu = document.querySelector(".menu-boton");
const navegacion = document.querySelector(".navegacion");
if (botonMenu && navegacion) {
  botonMenu.addEventListener("click", () => {
    const abierto = navegacion.classList.toggle("abierta");
    botonMenu.setAttribute("aria-expanded", String(abierto));
  });
}

// Selector de idioma (solo visual)
document.querySelectorAll(".idioma button").forEach((boton, _, todos) => {
  boton.addEventListener("click", () => {
    todos.forEach((b) => b.setAttribute("aria-pressed", "false"));
    boton.setAttribute("aria-pressed", "true");
  });
});

// Galería de la ficha de producto
const principal = document.querySelector(".galeria__principal img");
document.querySelectorAll(".galeria__miniaturas button").forEach((boton, _, todos) => {
  boton.addEventListener("click", () => {
    const img = boton.querySelector("img");
    principal.src = img.src;
    principal.alt = img.alt;
    todos.forEach((b) => b.removeAttribute("aria-current"));
    boton.setAttribute("aria-current", "true");
  });
});

// Selector de cantidad
document.querySelectorAll(".cantidad").forEach((caja) => {
  const campo = caja.querySelector("input");
  const [menos, mas] = caja.querySelectorAll("button");
  menos.addEventListener("click", () => { campo.value = Math.max(1, Number(campo.value) - 1); });
  mas.addEventListener("click", () => { campo.value = Number(campo.value) + 1; });
});
