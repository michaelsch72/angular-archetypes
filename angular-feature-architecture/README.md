# Angular Feature Architecture Template (Vertical Slices)

Este arquetipo demuestra cómo estructurar una aplicación Angular usando una Arquitectura basada en Features o Slices Verticales.

## Estructura de Carpetas

A diferencia de organizar por tipo de archivo (components, services, models), aquí organizamos la aplicación estrictamente por la **característica** del negocio (Features).

- **features/products/**: Contiene todo el slice vertical para la gestión de productos:
  - `data-access/`: Servicio de API específico.
  - `models/`: Tipos de datos del feature.
  - `ui/`: Componentes visuales (dumb components).
  - `products-list/`: Componente inteligente que orquestra el feature.

## Reglas de la Arquitectura
1. **Comunicación entre Features**: Un Feature no debe conocer los detalles internos de otro Feature. Si un Feature necesita interactuar con otro, debe hacerlo a través de interfaces públicas bien definidas (por ejemplo, exportando un único Service/Facade desde su `index.ts` o usando manejo de estado global acotado).
2. **Shared o UI Global**: Solamente componentes visuales realmente genéricos (un Button, un Modal genérico) deben ir en una carpeta `shared`.

## Uso
Para iniciar el entorno, simplemente instala e inicia:

```bash
npm install
npm run start
```
