# Páginas de ejemplo para negocios reales

Cada negocio tiene un archivo `<slug>.json` en esta carpeta y, si tiene fotos propias, una carpeta `<slug>/`.
El enlace es `demos/catalogo.html?b=<slug>` y el panel es `demos/admin.html?b=<slug>`.
El slug solo lleva minúsculas, números y guiones.

Hay dos clases de página:

- **Con productos propios** (por ejemplo `febrero18`, `gina-pasteleria`, `moon-ropa-americana`): usan `productos` y la carpeta de fotos.
- **De muestra** (por ejemplo `chanelle-bakery`, `twins-cakes`): usan `muestra` e `ids` y muestran productos genéricos con el nombre del negocio. Son provisionales. Cuando lleguen las fotos reales, se reemplazan por una página con productos propios **bajo el mismo slug**, para que los enlaces ya enviados sigan sirviendo.

## Formato con productos propios

```json
{
  "nombre": "Gina Pastelería",
  "tipo": "reposteria",
  "lema": "Diseños únicos para cada ocasión",
  "info": "Queques personalizados. Se cotiza por WhatsApp.",
  "color": "d9708f",
  "logo": "logo.jpg",
  "estilo": {
    "titulos": "script",
    "forma": "redonda",
    "encabezado": "claro",
    "fondo": "fff3f6",
    "alineado": "centro",
    "tarjetas": "solida"
  },
  "productos": [
    {"nombre": "Torta fría de melocotón", "precio": 0, "detalle": "Suave y fresca.", "categoria": "Tortas frías", "foto": "2.jpg"},
    {"nombre": "Bolso rosado", "precio": 16900, "detalle": "", "categoria": "Accesorios", "foto": "12.jpg", "agotado": true}
  ]
}
```

| Campo | Valores |
|---|---|
| `tipo` | `reposteria`, `ropa` o `joyeria`. Define las preguntas del pedido (fecha, talla, entrega). Con `ropa` las fotos se muestran más altas. |
| `color` | Color principal de la marca, seis dígitos hexadecimales sin `#`. Se usa en botones y, si el encabezado es `color`, en el fondo del encabezado. |
| `estilo.titulos` | `serif` (elegante), `script` (manuscrita) o `sans` (simple). Debe parecerse a la letra del logo. |
| `estilo.forma` | `redonda` (tarjetas y botones redondeados) o `recta`. |
| `estilo.encabezado` | `claro` (fondo de la página) o `color` (fondo del color de la marca). |
| `estilo.fondo` | Color de fondo de la página, hexadecimal sin `#`. Claro, casi blanco. |
| `estilo.alineado` | `centro` o `izquierda`. |
| `estilo.tarjetas` | `solida` (tarjeta blanca) o `marco` (borde del color de la marca). |
| `estilo.adornos` | Dibujos de línea alrededor del logo y, en pantallas anchas, como patrón suave a los lados: `cafe`, `reposteria`, `fiesta`, `flores`, `fresas`, `pan`, `donas`, `mascotas`, `ropa`, `joyeria` o `fino`. Elegir el que más se parezca a lo que vende. Sin este campo no hay adornos. |
| `estilo.esquinas` | Adorno de las dos esquinas de arriba del encabezado: `filigrana` (clásica, elegante), `hojas` (laurel), `bayas`, `rulos`, `flores`, `huellas` (para mascotas), `deco` (líneas rectas con abanico, art déco) o `punteado` (mínimo). Variarlo entre negocios. Si falta, se usa `filigrana`. |
| `estilo.trazo` | Color de los dibujos, hexadecimal sin `#`. Usar un acento del logo (por ejemplo, dorado sobre un encabezado azul). Si falta, se usa blanco con encabezado `color` y el color de la marca con encabezado `claro`. |
| `precio` | Número en colones. `0` se muestra como "Precio a consultar". Nunca inventar precios. |
| `agotado` | `true` muestra el producto como "Agotado". Usarlo para lo que el negocio marca como vendido. |
| `logo`, `foto` | Nombre de archivo dentro de la carpeta del negocio. Solo `.jpg`, `.png` o `.webp`, en minúsculas, sin espacios. |

## Cómo convertir una carpeta recopilada en una página

La recopilación entrega, por negocio, una carpeta con `logo.jpg`, fotos `1.jpg`, `2.jpg`, etc., un `datos.json` y a veces `notas.txt` y `precios-N.jpg`.

1. Copiar las fotos a `demos/negocios/<slug>/` reducidas: productos a 600 px de lado mayor y el logo a 300 px, JPG calidad 82. Volver a guardarlas también elimina los metadatos.
2. Escribir `demos/negocios/<slug>.json` con el formato de arriba, a partir de `datos.json`:
   - `color_fondo` pasa a `estilo.fondo`, `estilo_letra` a `estilo.titulos`, `forma` a `estilo.forma`.
   - `"vendido": true` pasa a `"agotado": true`.
   - `whatsapp`, `ambiente`, `ultima_publicacion` y `notas.txt` no van en la página; sirven para decidir el estilo y para escribirle al negocio.
   - No subir `datos.json`, `notas.txt` ni `precios-N.jpg` al repositorio.
3. Elegir `encabezado`, `alineado` y `tarjetas` según el campo `ambiente` y el logo, y variar entre negocios para que no se vean iguales. Elegir también `adornos` según lo que vende y `trazo` con un color de acento del logo.
4. Si el negocio ya tenía una página de muestra, este archivo la reemplaza (se quitan `muestra` e `ids`).
5. Probar con un servidor local, porque la página carga el `.json` con `fetch` y no funciona abriendo el archivo directamente:
   `python -m http.server 8765` en la raíz del repositorio y abrir `http://localhost:8765/demos/catalogo.html?b=<slug>` en tamaño de celular. Revisar que no haya fotos rotas, hacer un pedido de prueba y abrir el panel.
6. Hacer commit y push a `main`. Vercel publica desde ahí.

## Cuidados

- Las fotos son de cada negocio. Estas páginas existen solo para mostrarle el ejemplo a su dueño. Si no le interesa o pide que se quite, se borran el `.json` y la carpeta.
- Las páginas llevan `noindex` para que no aparezcan en buscadores.
- No incluir fotos donde se vean caras de clientes o de menores.
