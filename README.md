# Romina Coiazzet: tienda y cursos (maqueta de front)

Maqueta estática para mostrar cómo quedaría una web que vende productos de cosmética y cursos de estética en el mismo sitio. Es solo front: no tiene backend, carrito real, pagos ni inicio de sesión.

## Cómo verla

Abrir `index.html` en el navegador. No necesita instalar nada ni compilar.

Para publicarla como muestra se puede subir la carpeta tal cual a Vercel, Netlify o cualquier hosting estático.

## Páginas

| Archivo | Contenido |
| --- | --- |
| `index.html` | Inicio: portada, línea de productos, cursos, sobre Romina y diagnóstico de piel |
| `tienda.html` | Catálogo con filtros (visuales) |
| `producto.html` | Ficha del Sérum Elixir al Melograno |
| `cursos.html` | Listado de cursos |
| `curso.html` | Ficha del curso Diagnóstico de piel con tecnología, con programa |
| `carrito.html` | Carrito con un producto y un curso juntos |

## Estructura

```
css/estilos.css   estilos y paleta
js/main.js        interacciones de interfaz (menú, galería, cantidad, idioma)
js/traducciones.js textos en italiano
img/              fotos tomadas del Instagram @romina_coiazzet y la firma como logo
```

## Identidad visual

- Logo: la firma manuscrita de Romina, recortada de sus publicaciones (`img/firma-oscura.png` y `img/firma-clara.png`).
- Colores: marfil `#f2ece5`, rosa empolvado `#e9d6cc`, sepia `#2b2420` (caja del producto), oro champagne `#a8834f` y rojo `#a8202b` para los botones principales.
- Tipografías: Bodoni Moda para títulos y Jost para textos (Google Fonts).
- Recurso gráfico: fotos enmarcadas en arco, por la arquitectura romana que aparece en sus fotos.
- Frases en español con su versión en italiano, como en sus publicaciones.

## A tener en cuenta

- Productos, precios, cuotas y cursos son de ejemplo y hay que validarlos con la clienta.
- Las fotos son de baja resolución (640 px, lo que entrega Instagram). Para la versión final conviene pedir los originales.
- El selector ES / IT traduce todos los textos al italiano (`js/traducciones.js`) y recuerda la elección al cambiar de página. Los precios quedan en pesos.
