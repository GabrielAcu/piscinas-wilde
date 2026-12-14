# Piscinas Wilde — Sitio Web Oficial

Sitio web informativo y catálogo de obras para **Piscinas Wilde** (*Wilde, Avellaneda y Zona Sur*), desarrollado con el stack estándar: **React + Vite + Tailwind CSS + Framer Motion + Lucide**, listo para desplegar en **Vercel**, con mini-backend opcional en **Vercel Functions + Neon PostgreSQL + Cloudinary** para subir y administrar fotos y videos de obras desde `/admin`.

## Características principales

- **Landing page informativa completa**: Hero, comparación **Hormigón Armado vs. Fibra**, grilla filtrable de **10 servicios**, proceso constructivo en 4 etapas, galería de obras con lightbox de fotos y videos, preguntas frecuentes y constructor rápido de presupuestos por **WhatsApp (`11 6976-4506`)**.
- **Funciona 100% sin backend**: Si todavía no conectás base de datos, el sitio muestra automáticamente la galería base sin errores.
- **Mini-backend liviano opcional para fotos y videos (`/admin`)**:
  - `api/auth.js`: acceso con contraseña (`ADMIN_PASSWORD`).
  - `api/upload-signature.js`: subida directa de fotos y videos desde el celular a **Cloudinary** (sin límite de 4.5 MB de Vercel).
  - `api/media.js`: guarda y lista los registros en **Neon PostgreSQL**.

## Desarrollo local

```bash
npm.cmd install
npm.cmd run dev
```

La vista previa abre en `http://localhost:5174`.

## Despliegue en Vercel (con galería autogestionable)

1. Subí el proyecto a GitHub e importalo en Vercel (Framework: `Vite`).
2. Si querés habilitar `/admin` para subir fotos y videos de obras reales, agregá estas variables en **Vercel → Settings → Environment Variables** (plan gratuito):
   - `DATABASE_URL` (desde Neon PostgreSQL)
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (desde Cloudinary)
   - `ADMIN_PASSWORD` (ej. `piscinaswilde2026`)
3. Opcionalmente podés crear la tabla ejecutando `database/schema.sql` en Neon (también se auto-crea en la primera consulta a `/api/media`).
