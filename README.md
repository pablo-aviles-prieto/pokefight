# PokeFight 🥊

Una aplicación web para crear equipos de Pokémon y simular batallas entre ellos.

## 📋 Instrucciones de Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 18 o superior)
- pnpm (recomendado) o npm

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <url-del-repositorio>
   cd pokefight
   ```

2. **Instalar dependencias**
   ```bash
   pnpm install
   # o
   npm install
   ```

3. **Ejecutar en modo desarrollo**
   ```bash
   pnpm dev
   # o
   npm run dev
   ```

4. **Abrir en el navegador**
   La aplicación estará disponible en `http://localhost:5173`

### Scripts Disponibles

- `pnpm dev` - Ejecutar en modo desarrollo
- `pnpm build` - Construir para producción
- `pnpm preview` - Vista previa de la build de producción
- `pnpm lint` - Verificar código con Biome
- `pnpm lint:fix` - Corregir problemas de linting automáticamente
- `pnpm test:unit` - Ejecutar tests unitarios
- `pnpm test:e2e` - Ejecutar tests end-to-end con Playwright

## 🔧 Versiones Usadas

### Tecnologías Principales
- **Node.js**: 18+ (recomendado)
- **React**: 19.1.1
- **Vite**: 7.1.0
- **Tailwind CSS**: 4.1.11

### Dependencias Clave
- **React Query** (@tanstack/react-query): 5.84.1 - Para gestión de estado del servidor
- **Zustand**: 5.0.7 - Para gestión de estado local
- **DND Kit**: 6.3.1 - Para funcionalidad drag & drop
- **UUID**: 11.1.0 - Para generación de IDs únicos

### Herramientas de Desarrollo
- **Biome**: 2.2.0 - Linter y formateador
- **Jest**: 30.0.5 - Testing unitario
- **Playwright**: 1.54.2 - Testing end-to-end
- **SWC**: Plugin de React para Vite

## 🏗️ Estructura de Carpetas y Arquitectura

### Estructura Principal
```
src/
├── components/          # Componentes reutilizables
├── features/           # Funcionalidades organizadas por dominio
├── engine/             # Lógica de negocio (motor de batalla)
├── hooks/              # Custom hooks de React
├── lib/                # Utilidades y helpers
├── services/           # Servicios para APIs externas
├── stores/             # Stores de Zustand
└── providers.jsx       # Proveedores de contexto
```

### Arquitectura por Features

#### 🎯 Features/Teams
- **Componentes**: Gestión de equipos de Pokémon
- **Funcionalidades**: Crear, editar, reordenar equipos
- **Stores**: `teams-store.js` - Estado de equipos

#### 🎯 Features/Pokemons
- **Componentes**: Navegador de Pokémon
- **Funcionalidades**: Búsqueda, filtrado, paginación
- **Servicios**: `pokemon-repository.js` - API de Pokémon

#### 🎯 Features/Fight
- **Componentes**: Simulador de batallas
- **Funcionalidades**: Configuración de batalla, logs, controles
- **Engine**: `fight-engine.js` - Lógica de combate
- **Stores**: `fight-store.js` - Estado de batalla

### Patrones de Arquitectura

1. **Feature-based Architecture**: Cada funcionalidad está organizada en su propia carpeta
2. **Component Composition**: Componentes modulares y reutilizables
3. **State Management**: 
   - Zustand para estado global
   - React Query para estado del servidor
4. **Custom Hooks**: Lógica reutilizable encapsulada en hooks
5. **Service Layer**: Separación de lógica de negocio y APIs

### Tecnologías y Librerías

- **Frontend**: React 19 con JSX
- **Styling**: Tailwind CSS con utilidades personalizadas
- **State Management**: Zustand + React Query
- **Build Tool**: Vite con SWC
- **Testing**: Jest + Playwright
- **Code Quality**: Biome para linting y formateo
- **Drag & Drop**: DND Kit para reordenamiento de equipos

## 🚀 Despliegue

La aplicación está configurada para despliegue con Docker:

```bash
# Construir imagen
docker build -t pokefight .

# Ejecutar contenedor
docker run -p 4173:4173 pokefight
```

La aplicación estará disponible en `http://localhost:4173`
