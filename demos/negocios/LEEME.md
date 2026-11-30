# Ejemplos con productos reales

Cada negocio tiene un archivo `<slug>.json` y una carpeta `<slug>/` con sus fotos.
El enlace es `demos/catalogo.html?b=<slug>`. El slug solo lleva minúsculas, números y guiones.

```json
{
  "nombre": "Nombre del negocio",
  "tipo": "ropa",
  "lema": "Texto corto de su perfil",
  "info": "Envíos, horario o forma de pago, si lo dicen",
  "color": "5b3fa0",
  "logo": "logo.jpg",
  "productos": [
    {"nombre": "Vestido rosado", "precio": 15000, "detalle": "Talla M", "categoria": "Vestidos", "foto": "1.jpg"}
  ]
}
```

- `tipo` es `reposteria`, `ropa` o `joyeria`. Define las preguntas del pedido (talla, fecha, entrega).
- `color` son seis dígitos hexadecimales, sin `#`.
- `logo` y `foto` son nombres de archivo dentro de la carpeta del negocio.
- Las fotos son del negocio. Estas páginas son solo para mostrarle el ejemplo a su dueño; si no le interesa, se borran.
