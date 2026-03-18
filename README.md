# Angular Archetypes Repository

Este repositorio contiene cuatro arquetipos de referencia para proyectos Angular 21+, cada uno diseñado para resolver diferentes necesidades arquitectónicas y de escalabilidad. Todos los ejemplos están integrados con la **Platzi Fake Store API**.

## 🚀 Resumen de Arquetipos

| Arquetipo | Arquitectura | Caso de Uso Ideal | Complejidad |
| :--- | :--- | :--- | :--- |
| **[SPA Template](./angular-spa-template)** | Estándar (`core/features/shared`) | MVPs, proyectos pequeños o prototipos rápidos. | Baja |
| **[Clean Architecture](./angular-clean-architecture) ** | Capas (`Domain`, `Data`, `Presentation`) | Aplicaciones empresariales de larga duración y alta testabilidad. | Alta |
| **[Feature Architecture](./angular-feature-architecture)** | Vertical Slices | Proyectos medianos/grandes escalados por funcionalidad. | Media |
| **[Monorepo Template](./angular-monorepo-template)** | Workspace (Apps + Libs) | Ecosistemas de múltiples apps que comparten lógica y UI. | Media/Alta |

---

## 🏗️ Detalles de Uso

### 1. SPA Template (Clásico)
**Cuándo usar:**
- Necesitas velocidad de desarrollo.
- El equipo está familiarizado con la estructura por defecto de Angular.
- La lógica de negocio no es extremadamente compleja.

**Estructura:** Segregación simple por tipo de archivo y feature básica.

### 2. Clean Architecture (Empresarial)
**Cuándo usar:**
- La lógica de negocio debe ser independiente de la UI o de servicios externos.
- Requieres realizar pruebas unitarias exhaustivas sin dependencias de Angular.
- El proyecto crecerá durante años y cambiará de fuentes de datos.

**Estructura:** Basada en *Domain-Driven Design*. Las interfaces (Ports) definen el contrato y las implementaciones (Adapters) manejan el detalle técnico.

### 3. Feature Architecture (Vertical Slices)
**Cuándo usar:**
- Quieres que cada funcionalidad sea un "mini-proyecto" autónomo.
- Equipos diferentes trabajan en features diferentes simultáneamente.
- Buscas alta cohesión y bajo acoplamiento entre módulos.

**Estructura:** Todo lo relacionado a una feature (modelos, servicios, UI) vive en la misma carpeta.

### 4. Monorepo Template (Ecosistema)
**Cuándo usar:**
- Tienes más de una aplicación Angular (ej. Admin Panel + Customer App).
- Quieres centralizar tu UI (Design System) y lógica común (Auth, Helpers) en librerías.
- Buscas consistencia en todo el stack de la organización.

**Estructura:** Un solo `package.json` para múltiples proyectos y librerías en la carpeta `projects/`.

---

## 🛠️ Requerimientos Técnicos
- **Node.js:** v24.11.1+
- **Angular CLI:** v21.0.0+
- **npm:** v11.6.2+

## 📄 Licencia
Este proyecto es una guía educativa para la comunidad de desarrolladores Angular.
