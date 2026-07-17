# Base de datos

## Businesses

Representa cada negocio registrado en la plataforma.

Contiene:

- Nombre.
- Logo.
- Color principal.
- Mensaje de bienvenida.
- Enlace de Google Reviews.
- Usuario de Instagram.
- Estado del negocio.

## Cards

Representa cada tarjeta física con código QR.

Cada tarjeta:

- Pertenece a un negocio.
- Tiene un código público único.
- Tiene un nombre identificativo.
- Puede estar activa o desactivada.

## Feedback Sessions

Representa el recorrido iniciado cuando un cliente escanea una tarjeta.

Permite registrar:

- Negocio.
- Tarjeta utilizada.
- Calificación seleccionada.
- Clic en Google.
- Clic en Instagram.
- Fecha de creación.

## Private Feedback

Almacena los comentarios privados enviados por clientes.

Cada comentario:

- Pertenece a una sesión.
- Pertenece a un negocio.
- Contiene un mensaje.
- Tiene un estado: pendiente, leído o resuelto.

## Relaciones

```text
Business
   │
   ├── Cards
   │      │
   │      └── Feedback Sessions
   │                   │
   │                   └── Private Feedback
   │
   └── Private Feedback