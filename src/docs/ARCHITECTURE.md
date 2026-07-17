
### `docs/ARCHITECTURE.md`

```md
# Arquitectura

## Tecnologías

- Next.js.
- TypeScript.
- React.
- Tailwind CSS.
- Supabase.
- PostgreSQL.
- Vercel.

## Modelo multiempresa

La plataforma utiliza una sola aplicación para atender múltiples negocios.

Cada negocio mantiene separados:

- Sus datos.
- Sus tarjetas.
- Sus sesiones.
- Sus comentarios privados.
- Su configuración visual.

## Identificación de tarjetas

Cada tarjeta contiene una dirección similar a:

```text
/c/RICKY001