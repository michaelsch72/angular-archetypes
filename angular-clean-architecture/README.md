# Angular Clean Architecture Template

Este arquetipo demuestra cómo estructurar una aplicación Angular usando los principios de Clean Architecture e Inversión de Dependencias. Este enfoque es ideal para proyectos grandes donde la lógica de negocio es compleja y debe ser agnóstica al framework.

## Estructura de Carpetas

La aplicación está dividida en tres capas principales que aseguran la separación de responsabilidades:

- **domain/**: (Capa más interna). Contiene las reglas del negocio. Incluye las interfaces de los repositorios (`ProductRepository`) y los casos de uso (`GetProductsUseCase`).
- **data/**: Contiene el adaptador `ProductApiRepository` que implementa el puerto definido en `domain` usando `HttpClient` para llamar a la API de Platzi Store.
- **presentation/**: Contiene los componentes de Angular que inyectan el caso de uso para obtener los datos.

## Beneficios
1. **Atención a la Regla de Dependencia**: Las capas externas dependen de las internas. El `Domain` nunca debe importar a `Data` ni `Presentation`.
2. **Altamente testeable**: Las pruebas unitarias de la lógica de negocio son sumamente rápidas ya que no requieren del ecosistema completo de Angular.
3. **Mantenibilidad**: Es muy fácil reemplazar una API por otra (o Firebase por PostgreSQL backend) simplemente modificando la capa `data` sin tocar ni un archivo de la capa `domain` o `presentation`.

## Uso
Para iniciar el entorno, simplemente instala e inicia:

```bash
npm install
npm run start
```
