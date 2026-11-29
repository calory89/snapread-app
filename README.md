# SnapRead

Haz una foto a cualquier texto (libro, artículo, apuntes) y SnapRead te da:

- **Un resumen corto** con la idea clave.
- **Tarjetas** para aprender el idioma: expresión, significado y ejemplos.
- **Repaso espaciado**, deslizar tarjetas, modo mezcla, exámenes (significado, rellenar hueco, elige la frase, emparejar).
- Biblioteca con portadas, frases favoritas, notas y búsqueda global.

Web + PWA: ábrela en el móvil y usa «Añadir a pantalla de inicio».

> Versión GitHub Pages = vista previa: guarda en el propio navegador e incluye el libro de ejemplo.
> La lectura de fotos con IA y la sincronización entre dispositivos funcionan hoy en la versión de Claude, y llegan a esta versión en la tanda 17 del ROADMAP.

## Versión independiente (GitHub Pages / dominio propio)
- `landing.html`: página de presentación (ES/EN). La primera visita a la web pública va ahí; "Empezar gratis" abre la app.
- `config.js`: pon `googleClientId` (Google Cloud → Credenciales → ID de cliente OAuth web; añade el dominio en "Orígenes autorizados") para el botón real de Google, y `proxyUrl` si montas un proxy hacia la API de Claude.
- Sin proxy, cada usuario pega su propia clave de Anthropic en Perfil → IA y cuenta (se guarda solo en su dispositivo).
- Dentro de Claude, `standalone.js` no hace nada: IA, cuenta y nube las pone Claude.
