
### `docs/CHANGELOG.md`

```md
# Changelog

## 17 de julio de 2026

### Agregado

- Proyecto inicial de Next.js.
- TypeScript.
- Tailwind CSS.
- React Compiler.
- Integración con Supabase.
- Tablas `businesses`, `cards`, `feedback_sessions` y `private_feedback`.
- Negocio de prueba Barbería Ricky.
- Tarjeta de prueba con código `RICKY001`.
- Ruta dinámica para cargar tarjetas.
- Pantalla personalizada de tarjeta no encontrada.
- Componentes `WelcomeStep` y `RatingStep`.
- Journey Engine.
- Separación entre componentes, servicios y tipos.

### Estado actual

El cliente puede abrir una tarjeta, iniciar el recorrido y seleccionar una calificación.

Las calificaciones de 4 o 5 estrellas llevan al paso provisional de Google.

Las calificaciones de 1 a 3 estrellas llevan al paso provisional de retroalimentación privada.