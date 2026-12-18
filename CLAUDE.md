# App de cortes — Carpintería de aluminio

App local para el taller: a partir de las medidas de una ventana, sacar la lista de cortes de perfiles, la medida del vidrio y el reparto de cortes en barras para aprovecharlas al máximo.

## Datos
Todo está en `catalogo.json` (en esta carpeta). No inventes fórmulas: usa solo las del archivo.

- `taller`: barra de 6500 mm, disco de 4 mm por corte, sin despunte, sin retales (todo sobrante es desperdicio).
- Marco = medida de la obra − 8 mm. **L y H en todas las fórmulas son la medida del marco**, no la de la obra.
- `cortes`: ángulo de cada extremo. [45,45] inglete, [90,90] recto, [45,90] uno de cada.
- `vidrio`: fórmulas sobre L y H del marco. Si una configuración no tiene `vidrio`, mostrar "vidrio sin dato".
- No redondear: se dejan los ,5.
- Sistemas con `"activo": false` no se muestran. (La corredera fría ya es «Alba Pros 70 fría» y está activa desde 17/12/2026. «Alba abisagrada» está escondida (`activo: false`) hasta saber perfiles e inversor.)
- Las configuraciones con `"origen": "catalogo (sin comprobar en taller)"` se usan igual, pero con un aviso pequeño.

## Qué tiene que hacer
1. Crear un pedido (nombre de obra / cliente / número de pedido).
2. Añadir ventanas al pedido: nombre (T1, T2…), sistema, configuración, ancho y alto de obra en mm, cantidad.
3. Por cada ventana: medida de marco, lista de piezas (perfil, nombre, unidades, medida, ángulos) y vidrio (ancho × alto, unidades).
4. Para todo el pedido: agrupar las piezas por perfil y repartirlas en barras de 6500 mm con 4 mm de disco por corte, minimizando barras y desperdicio. Mostrar cuántas barras de cada perfil, qué cortes van en cada barra y lo que sobra.
5. Lista de vidrios de todo el pedido.
6. Vista para imprimir (A4): solo las hojas de las ventanas (dibujo + lista de piezas). Barras y vidrios se ven solo en pantalla. Que todo el pedido quepa en 1 hoja con buen tamaño; si no cabe, 2 (o las que hagan falta).

## Cómo hacerla
- Que funcione en el Mac sin instalar nada: un `index.html` que se abra con doble clic, con los datos de `catalogo.json` incrustados. Si cambio `catalogo.json`, regenera el `index.html`.
- Interfaz en español, sencilla, botones grandes (se usa en el taller).
- Guardar los pedidos en el navegador (localStorage) para no perderlos.

## Comprobaciones (deben dar exactamente esto)
- Corredera 70 RPT 2 hojas (cruce panorámico), obra 2105 × 2500 → marco 2097 / 2492, hoja vertical 2438, clásica 1026,5, perfil de cruce 2438 (2 uds, igual que la hoja vertical, 2 uds), vidrio 964,5 × 2318 (ancho cambiado de 964 a 964,5 el 17/12/2026: la nota del jefe dice vidrio ancho = hoja − 62).
- Practicable 65 RPT 1 hoja, obra 500 × 1100 → marco 492 / 1092, hoja 441 / 1041, vidrio 332 × 932.
- Practicable 65 RPT 2 hojas, obra 1230 × 1270 → marco 1222 / 1262, hoja vertical 1211, hoja horizontal 583, inversor 1140, vidrio 474 × 1102.

## App (desde 15/12/2026)
- Nombre: **Medidas y Cortes para Aluminio**. Es una web app instalable (PWA): `manifest.webmanifest`, `sw.js` (funciona sin conexión), `iconos/`.
- Se publica en GitHub Pages (repositorio `maarcl/Medidas-Cortes-Aluminio`, dirección maarcl.github.io/Medidas-Cortes-Aluminio). El repositorio es público: nunca subir pedidos ni datos de clientes; los pedidos viven solo en el navegador de cada dispositivo.
- Editar `plantilla.html` y regenerar `index.html` (`regenerar.command` en el Mac o `python3 regenerar.py`). **Subir `VERSION` en sw.js en cada cambio.**
- Barras: cada barra se puede marcar como cortada (se guarda en el pedido, `cortadas`, y va en las copias).
- Botón «Compartir» (pedido suelto o todos): abre el menú de compartir (AirDrop…) o descarga el archivo; se recibe con «Cargar copia».
- Interfaz (15/12/2026): estilo «plano técnico» elegido por Marc (fondo #0F2A47 con cuadrícula, acento amarillo #F2C14E, IBM Plex Sans/Mono en `fuentes/`). Pestañas fijas abajo (Ventanas, Barras, Vidrios, Imprimir); ventanas como fichas con dibujo; añadir ventana en 3 pasos (tocar tipo, ancho/alto, cantidad) con «Más datos» plegado y marco/vidrio en vivo. La hoja impresa no cambia.
- Junquillo (15/12/2026, Marc): en el taller casi nunca se usa (solo p. ej. con vidrio laminado). Cada ventana elige «¿Lleva junquillo?»: por defecto NO, y entonces sus piezas de junquillo no salen en piezas, barras ni impresión. `junquillo` = "" (no), "si" (sí sin grosor) o "grosor|ref". La fórmula del vidrio no cambia.
- Notas del jefe (17/12/2026), mandan sobre todo lo demás. Vidrio = hoja − X. Pros 70 cruce recto 2h: hoja H−54, L/2+9, vidrio −120 (ancho y alto); recto 3h 3 carriles: H−54, L/3+28, vidrio −120; Pros 70 panorámico 2h: H−54, L/2−22, vidrio alto −120, ancho −62; Alba abisagrada hoja pequeña: 1h L−33,4/H−33,4, 2h L/2−19,3/H−33,4, vidrio −104; hoja grande 66174: igual, vidrio −156; 65 RPT: H−51, L/2−28, vidrio −109; Pros 70 fría panorámico 2h: H−54, L/2−23, vidrio alto −115, ancho −60. Las configuraciones con `aviso` lo muestran en pequeño (piezas que faltan por saber).
- Orden alto × ancho (18/12/2026, Marc): en el taller se dice primero el alto. El formulario pide primero Alto y luego Ancho, y en pantalla todas las medidas (obra, marco, vidrio) se muestran alto × ancho. Internamente los campos siguen siendo `ancho`/`alto` y L/H; las fórmulas no cambian.
