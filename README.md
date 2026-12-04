# Blooming Store Gt

Catálogo web responsivo mobile-first para **Blooming Store Gt** (por María Fernanda), construido con **React + Vite** y conectado dinámicamente a Google Drive (vía Google Apps Script) con filtros por categoría, vista previa ampliada 9:16 y pedidos directos por WhatsApp.

## Variables de entorno

Crea un archivo `.env.local` tomando como base `.env.example`:

```env
VITE_CATALOG_API_URL=https://script.google.com/macros/s/TU_DEPLOYMENT_ID/exec
VITE_WHATSAPP_NUMBER=50200000000
VITE_PROPIETARIA=MARÍA FERNANDA
```

## Scripts

```bash
npm install
npm run dev      # Servidor de desarrollo
npm run lint     # Verificación ESLint
npm run build    # Compilación para producción en dist/
npm run preview  # Vista previa local del build de producción
```

## Despliegue en Vercel

1. Importa este repositorio en [Vercel](https://vercel.com/new).
2. Vercel detectará automáticamente **Vite** mediante `vercel.json` (`npm run build` → `dist`).
3. En **Project Settings → Environment Variables**, agrega:
   - `VITE_CATALOG_API_URL`
   - `VITE_WHATSAPP_NUMBER`
   - `VITE_PROPIETARIA`
4. Haz clic en **Deploy**.
