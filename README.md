# PokeFight 🥊

A web application for creating Pokémon teams and simulating battles between them.

## 🌐 Live Demo

**Try the app live:** [https://www.pokefight.pabloaviles.dev/](https://www.pokefight.pabloaviles.dev/)

## 📋 Installation and Setup Instructions

### Prerequisites
- Node.js (version 18 or higher)
- pnpm (recommended) or npm

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pokefight
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   ```

3. **Run in development mode**
   ```bash
   pnpm dev
   # or
   npm run dev
   ```

4. **Open in browser**
   The application will be available at `http://localhost:5173`

### Available Scripts

- `pnpm dev` - Run in development mode
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Check code with Biome
- `pnpm lint:fix` - Automatically fix linting issues
- `pnpm test:unit` - Run unit tests
- `pnpm test:e2e` - Run end-to-end tests with Playwright

## 🔧 Used Versions

### Core Technologies
- **Node.js**: 18+ (recommended)
- **React**: 19.1.1
- **Vite**: 7.1.0
- **Tailwind CSS**: 4.1.11

### Key Dependencies
- **React Query** (@tanstack/react-query): 5.84.1 - For server state management
- **Zustand**: 5.0.7 - For local state management
- **DND Kit**: 6.3.1 - For drag & drop functionality
- **UUID**: 11.1.0 - For unique ID generation

### Development Tools
- **Biome**: 2.2.0 - Linter and formatter
- **Jest**: 30.0.5 - Unit testing
- **Playwright**: 1.54.2 - End-to-end testing
- **SWC**: React plugin for Vite

## 🏗️ Folder Structure and Architecture

### Main Structure
```
src/
├── components/         # Reusable components
├── features/           # Domain-organized features
├── engine/             # Business logic (battle engine)
├── hooks/              # Custom React hooks
├── lib/                # Utilities and helpers
├── services/           # External API services
├── stores/             # Zustand stores
└── providers.jsx       # Context providers
```

### Feature-based Architecture

#### 🎯 Features/Teams
- **Components**: Pokémon team management
- **Features**: Create, edit, reorder teams
- **Stores**: `teams-store.js` - Team state

#### 🎯 Features/Pokemons
- **Components**: Pokémon browser
- **Features**: Search, filtering, pagination
- **Services**: `pokemon-repository.js` - Pokémon API

#### 🎯 Features/Fight
- **Components**: Battle simulator
- **Features**: Battle configuration, logs, controls
- **Engine**: `fight-engine.js` - Combat logic
- **Stores**: `fight-store.js` - Battle state

### Architectural Patterns

1. **Feature-based Architecture**: Each functionality is organized in its own folder
2. **Component Composition**: Modular and reusable components
3. **State Management**: 
   - Zustand for global state
   - React Query for server state
4. **Custom Hooks**: Reusable logic encapsulated in hooks
5. **Service Layer**: Separation of business logic and APIs

### Technologies and Libraries

- **Frontend**: React 19 with JSX
- **Styling**: Tailwind CSS with custom utilities
- **State Management**: Zustand + React Query
- **Build Tool**: Vite with SWC
- **Testing**: Jest + Playwright
- **Code Quality**: Biome for linting and formatting
- **Drag & Drop**: DND Kit for team reordering

## 🚀 Deployment

The application is configured for Docker deployment:

```bash
# Build image
docker build -t pokefight .

# Run container
docker run -p 4173:4173 pokefight
```

The application will be available at `http://localhost:4173`

## 📱 Features

- **Team Builder**: Create and manage Pokémon teams with drag & drop
- **Pokémon Browser**: Search and filter through the complete Pokédex
- **Battle Simulator**: Configure and run battles between teams
- **Real-time Logs**: Watch battle progress with detailed combat logs
- **Responsive Design**: Works seamlessly on desktop and mobile devices
