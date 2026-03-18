# Angular Monorepo Template

Este arquetipo demuestra cómo configurar un Workspace de Angular CLI para múltiples proyectos. En un monorepo puedes tener varias aplicaciones y bibliotecas compartidas cohabitando e interactuando en un mismo repositorio de código.

## Estructura de Carpetas

Este workspace fue creado con `--create-application=false`, es decir, no tiene una aplicación "por defecto" en la carpeta raíz `src/`, sino que aloja todo dentro de `projects/`:

- **projects/main-app/**: La aplicación Angular principal. Aquí es donde escribirás el código de tu SPA o aplicación SSR principal.
- **projects/shared-ui/**: Una biblioteca (library) interna compartida. Contiene componentes de UI (e.g., botones, campos de texto) o servicios que múltiples aplicaciones podrían necesitar.

## Beneficios
1. **Reutilización**: Puedes compartir código (y configuraciones como `tslint`/`eslint`, dependencias de `package.json`) de forma limpia entre diferentes aplicaciones generadas dentro de este mismo repositorio.
2. **Escalabilidad**: Ideal si planeas tener una `admin-app` y una `customer-app` que comparten los mismos estilos, componentes y tipados.
3. **Consistencia**: Garantizas que todos los sub-proyectos usen las mismas versiones de Angular y dependencias terceras.

## Uso
Para construir la biblioteca primero (para que la aplicación pueda importarla sin errores de compilación) y luego arrancar la aplicación:

```bash
npm install
ng build shared-ui
ng serve main-app
```

> **Nota:** Para que `main-app` pueda importar desde `shared-ui`, la ruta al dist de la librería se ha añadido al `tsconfig.json` raíz (`paths`).
