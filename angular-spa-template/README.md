# Angular SPA Template

Este arquetipo demuestra una estructura estándar de Single Page Application (SPA) para proyectos medianos en Angular 19+ (usando Angular CLI 21+).

## Estructura de Carpetas

La aplicación está dividida en tres módulos principales dentro de `src/app/`:

- **core/**: Contiene los servicios singleton, interceptores HTTP, guards y configuraciones globales que se cargan una sola vez al inicio de la aplicación.
- **shared/**: Contiene componentes visuales, pipes y directivas genéricas que se reutilizan en múltiples partes de la aplicación (e.g., botones, modales, tarjetas).
- **features/**: Contiene la lógica de negocio dividida por dominios. Cada carpeta aquí representa una sección de la aplicación (e.g., `auth`, `dashboard`) y típicamente se carga de manera perezosa (lazy loading) a través de rutas.

## Dependencias
Este proyecto se generó con Angular CLI. Está configurado por defecto con componentes Standalone y enrutamiento.

## Uso
Copia este arquetipo como base cuando necesites una estructura escalable tradicional de carpetas.

```bash
npm install
npm run start
```
