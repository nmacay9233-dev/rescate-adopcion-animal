# rescate-adopcion-animal

Sistema de Control de Rescate y Adopción Animal.

## UI Kit (Design System)

Archivos en la carpeta `ui-kit/`: `index.html` (demostración) y `style.css` (librería).

Para usarlo, enlace la hoja de estilos (ajuste la ruta según la ubicación de la página):

```html
<link rel="stylesheet" href="ui-kit/style.css">
```

| Componente | Clases | Ejemplo |
|---|---|---|
| Botones | `btn` + `btn-primario`, `btn-secundario`, `btn-peligro` | `<button class="btn btn-primario">Enviar</button>` |
| Campos | `campo`, `etiqueta`, `control` | `<input class="control">` |
| Tarjetas | `tarjeta` | `<article class="tarjeta">...</article>` |
| Urgencia | `badge` + `badge-alta`, `badge-media`, `badge-baja` | `<span class="badge badge-alta">Alta</span>` |
| Estado | `badge` + `badge-rescatado`, `badge-tratamiento`, `badge-adopcion`, `badge-cerrado` | `<span class="badge badge-adopcion">En Adopción</span>` |
| Distribución | `contenedor`, `seccion`, `grupo`, `grupo-botones`, `rejilla` | `<div class="rejilla">...</div>` |

Los colores, la tipografía y los espacios se cambian en las variables de `:root`.

Accesibilidad: foco visible, etiquetas asociadas a cada campo y badges con texto (no dependen solo del color).
