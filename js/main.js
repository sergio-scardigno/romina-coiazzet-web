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

// Selector de idioma: cambia los textos entre español e italiano
const DICCIONARIO = window.TRADUCCIONES_IT || {};
const ATRIBUTOS = ["alt", "placeholder", "aria-label"];
const originales = new Map();
const tituloOriginal = document.title;

function guardarOriginales() {
  const recorrido = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) => (n.parentElement.closest("script, style") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
  });
  while (recorrido.nextNode()) {
    const nodo = recorrido.currentNode;
    const texto = nodo.nodeValue.replace(/\s+/g, " ").trim();
    if (DICCIONARIO[texto]) originales.set(nodo, nodo.nodeValue);
  }
  document.querySelectorAll("*").forEach((el) => {
    ATRIBUTOS.forEach((attr) => {
      const valor = el.getAttribute(attr);
      if (valor && DICCIONARIO[valor.trim()]) originales.set({ el, attr }, valor);
    });
  });
}

function aplicarIdioma(idioma) {
  originales.forEach((valor, clave) => {
    const traducido = idioma === "it" ? DICCIONARIO[valor.replace(/\s+/g, " ").trim()] : valor;
    if (clave.nodeType === Node.TEXT_NODE) {
      const inicio = valor.match(/^\s*/)[0];
      const fin = valor.match(/\s*$/)[0];
      clave.nodeValue = idioma === "it" ? inicio + traducido + fin : valor;
    } else {
      clave.el.setAttribute(clave.attr, traducido);
    }
  });
  document.title = idioma === "it" ? DICCIONARIO[tituloOriginal] || tituloOriginal : tituloOriginal;
  document.documentElement.lang = idioma;
  // Las frases que ya estaban en italiano pasan a mostrarse en español
  document.querySelectorAll("[data-lang-original]").forEach((el) => {
    el.lang = idioma === "it" ? "es" : el.dataset.langOriginal;
  });
  document.querySelectorAll(".idioma button").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.idioma === idioma));
  });
  try { localStorage.setItem("idioma", idioma); } catch (e) { /* sin almacenamiento */ }
}

guardarOriginales();
document.querySelectorAll("[lang]:not(html)").forEach((el) => { el.dataset.langOriginal = el.lang; });
document.querySelectorAll(".idioma button").forEach((boton) => {
  boton.addEventListener("click", () => aplicarIdioma(boton.dataset.idioma));
});
let idiomaGuardado = "es";
try { idiomaGuardado = localStorage.getItem("idioma") || "es"; } catch (e) { /* sin almacenamiento */ }
if (idiomaGuardado === "it") aplicarIdioma("it");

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
