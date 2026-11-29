# SnapRead — plan de 20 tandas (cada 30 min)

Artefacto: slug 6cbc3974-02f5-4696-82f4-e5064473eabf · https://claude.ai/artifact/ERmjrssS6zkWHxJrSaWKKk
Código: /home/claude/snapread (index.html, seed.js, manifest.webmanifest, icon.svg)
Test: python3 /home/claude/tools/shot.py (capturas en /home/claude/tools)
Publicar: get_artifact → publish_files(slug, base_version, files) · capacidades declaradas: db, user(profile), sample(images), tts

Reglas de producto (Carlos): resumen primero; tarjetas = expresión + significado + ejemplos (nunca preguntar sin enseñar); examen solo si lo pide, con frases de contexto y pocas cada vez; nivel intermedio (saltar lo básico); todo se guarda.

1. Onboarding de 3 pasos tras el login (idioma, idioma que aprendes, nivel) + pantalla de bienvenida con ejemplo
2. Modo "Mezclar" en tarjetas + gestos de deslizar (derecha = la tengo, izquierda = repasar) + volteo animado — HECHO
3. Notas por capítulo y por tarjeta; marcar frases del resumen como favoritas — HECHO
4. Buscador global (libros, resúmenes, tarjetas) desde la cabecera — HECHO
5. Portadas: varios estilos generados + usar la foto como portada — HECHO
6. Examen con más tipos: completar el hueco, emparejar, elegir la frase correcta — HECHO
7. Estadísticas: progreso semanal (barras), calendario de racha, palabras aprendidas por libro — HECHO
8. Escaneo: reordenar/quitar fotos, rotar, contador de tiempo ahorrado — HECHO
9. Lectura express: resumen en 1 min / 5 min y escuchar el resumen (tts) — HECHO
10. Textos sueltos y artículos (no solo libros): colecciones y etiquetas — HECHO
11. Modo oscuro pulido, micro-animaciones, estados vacíos ilustrados — HECHO
12. Gamificación: XP, niveles, logros — HECHO
13. Repetición espaciada SM-2 y objetivo diario — HECHO
14. "Pregúntale al libro": chat sobre lo leído con sample — HECHO
15. Compartir: copiar resumen/tarjeta con formato bonito — HECHO
16. Interfaz en español e inglés — HECHO
17. Versión independiente para GitHub Pages/dominio propio (clave API propia, Google Sign-In real) + landing — HECHO
18. Accesibilidad, rendimiento, pruebas en 360px — HECHO
19. Pulido visual global, logo e iconos finales — HECHO
20. QA final, informe en el proyecto (claude/snapread-informe.md) y resumen para Carlos — HECHO


## GitHub (OK de Carlos, 29-nov)
- Repo público: https://github.com/calory89/snapread-app (rama main, GitHub Pages desde la raíz, sin Actions propias).
- Web: https://calory89.github.io/snapread-app/
- En cada tanda, tras publicar el artifact: `git push origin main` desde /home/claude/snapread.
