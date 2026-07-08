# ABT Alerta — Frontend

Interfaz web del Sistema de Gestión de Denuncias Ambientales (incendios forestales y desmontes ilegales, Bolivia). React 19 + TypeScript + Tailwind sobre la plantilla Ecme.

Backend: [ABT_ALERTA_BACKEND](https://github.com/melfarfan/ABT_ALERTA_BACKEND)

## Vistas

- **Dashboard nacional**: métricas en vivo y mapa de Bolivia (Leaflet) con las denuncias activas georreferenciadas — color por categoría, tamaño por prioridad.
- **Nueva denuncia**: formulario con selección de ubicación en mapa y foto opcional; muestra en vivo el resultado del pipeline multi-agente (ticket, derivación real por Telegram, verificación NASA FIRMS, área protegida, validación de evidencia).
- **Denuncias**: gestión de tickets con filtros, estados y comentarios de seguimiento.
- **Derivaciones**: historial de envíos por Telegram con el mensaje entregado.
- **Usuarios y Auditoría**: administración con control por rol (admin/auditor).
- **Grafana embebido**: panel de métricas para administradores.

Autenticación JWT contra el backend; el rol del usuario controla menú y rutas (guards de la plantilla).

## Desarrollo

```bash
npm install
npm run dev        # http://localhost:5173
```

Configura la URL del backend en `.env`:

```
VITE_API_URL=http://localhost:8000
```

Login inicial: el usuario admin creado en el backend (`scripts/create_admin.py`).

## Build y lint

```bash
npm run build      # producción (carpeta build/)
npm run lint       # ESLint
npm run prettier   # formato
```

## Stack

React 19 · TypeScript · Vite · Tailwind CSS · Ecme template · react-leaflet (OpenStreetMap) · axios · zustand · react-hook-form + zod
