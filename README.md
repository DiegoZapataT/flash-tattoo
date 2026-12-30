# Flash

Plataforma para tatuadores. Los clientes ven los diseños y envían su idea; el artista la revisa, conversa y agenda desde un panel privado.

![Galería de Flash](docs/galeria.png)

**Estado:** en construcción. Faltan la subida de fotos y la publicación.

## Qué hace

- Galería pública con filtro por estilo
- Formulario para enviar una idea, con correo o teléfono de contacto
- Panel privado para revisar, aceptar, agendar o rechazar con motivo
- Modo claro y oscuro

## Tecnologías

| Parte | Tecnología |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| API | NestJS, TypeScript, Prisma |
| Base de datos | PostgreSQL |
| Tests | Vitest |
| Entorno local | Docker |

## Decisiones

- **Estados de una solicitud:** los cambios permitidos están en una sola tabla (`transiciones.ts`). La API la hace cumplir y le dice a la web qué botones mostrar.
- **Sesión:** el token se guarda en una cookie `httpOnly`, para que JavaScript no pueda leerlo. Las claves se guardan con Argon2.
- **Contacto obligatorio:** se acepta correo o teléfono, pero al menos uno. Lo validan la API y la base de datos.
- **Estilo y tema separados:** un tatuaje de anime puede ser de estilo tradicional, así que son datos distintos.

## Cómo levantarlo

Necesitas Node.js 22 o superior y Docker.

1. Copia cada `.env.example`: el de la raíz y el de `api` como `.env`, y el de `web` como `.env.local`. Completa los valores.
2. Levanta la base de datos desde la raíz:

   ```bash
   docker compose up -d
   ```

3. Levanta la API:

   ```bash
   cd api
   npm install
   npx prisma migrate dev
   npx prisma generate
   npx prisma db seed
   npm run start:dev
   ```

4. En otra terminal, levanta la web:

   ```bash
   cd web
   npm install
   npm run dev
   ```

La web queda en `http://localhost:3000` y la API en `http://localhost:3001`.
El panel está en `/panel`, con el correo `demo@flash.cl` y la clave que pusiste en `CLAVE_DEMO`.

## Tests

```bash
cd api
npm test
```

