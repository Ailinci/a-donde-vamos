# A Dónde Vamos - Biteware

Plataforma gastronómica integral que conecta establecimientos gastronómicos con consumidores.

## 🏗️ Arquitectura del Monorepo

```
a_donde_vamos/
├── apps/
│   ├── backend/          # API REST con Node.js + Express + TypeScript
│   └── frontend/         # Frontend con React + TypeScript (por implementar)
├── packages/
│   ├── shared-types/     # Interfaces y tipos compartidos
│   ├── ui-components/    # Componentes UI compartidos (por implementar)
│   └── config/          # Configuraciones compartidas (por implementar)
└── docs/                # Documentación del proyecto
```

## 🚀 Tecnologías

### Backend

- **Runtime**: Node.js 18+
- **Framework**: Express.js
- **Lenguaje**: TypeScript
- **Base de datos**: MongoDB + Mongoose
- **Autenticación**: JWT
- **Documentación**: Por implementar

### Herramientas de Desarrollo

- **Package Manager**: pnpm
- **Monorepo**: Turbo
- **Linting**: ESLint
- **Formatting**: Prettier

## 🛠️ Configuración Inicial

### Prerrequisitos

- Node.js 18+
- pnpm 8+
- MongoDB

### Instalación

1. **Clonar el repositorio**

```bash
git clone <repo-url>
cd a_donde_vamos
```

2. **Instalar dependencias**

```bash
pnpm install
```

3. **Configurar variables de entorno**

```bash
# Backend
cp apps/backend/.env.example apps/backend/.env
# Editar apps/backend/.env con tus valores
```

## Comandos de Desarrollo

### Desarrollo

```bash
# Iniciar todo el proyecto en modo desarrollo
pnpm dev

# Solo backend
pnpm dev:backend

# Solo frontend (cuando esté implementado)
pnpm dev:frontend
```

### Build

```bash
# Build completo
pnpm build

# Build específico
pnpm --filter backend build
pnpm --filter frontend build
```

### Testing (por implementar)

```bash
# Ejecutar todos los tests
pnpm test

# Test específico por workspace
pnpm --filter backend test
```

### Linting y Formatting

```bash
# Lint todo el código
pnpm lint

# Verificar tipos
pnpm typecheck
```

## Funcionalidades Principales

### Para Usuarios

- Registro/login y gestión de perfil
- Búsqueda y filtrado de establecimientos
- Sistema de favoritos y listas pendientes
- Creación y gestión de grupos
- Planificación grupal con votación
- Sistema de reviews y ratings
- Gestión de reservas

### Para Establecimientos

- Registro/login de administradores
- Gestión de perfil comercial
- Administración de menús y promociones
- Gestión de disponibilidad y reservas
- Analytics y métricas
- Galería de fotos

### Integraciones

- Geolocalización (Google Maps)
- Upload de imágenes
- Sistema de notificaciones

## Base de Datos

### Entidades Principales

- **Users**: Usuarios consumidores
- **Establishments**: Establecimientos gastronómicos
- **Reservations**: Sistema de reservas
- **Reviews**: Reviews y calificaciones
- **Groups**: Grupos sociales y planificación grupal
- **Analytics**: Métricas y análisis

Ver [documentación completa del DER](./der.md)

## Estructura de Archivos

### Backend (`apps/backend/`)

```
src/
├── config/          # Configuración de BD, environment, etc.
├── controllers/     # Controladores de rutas
├── services/        # Lógica de negocio
├── models/          # Modelos de MongoDB (Mongoose)
├── routes/          # Definición de rutas
├── middleware/      # Middleware personalizado
├── utils/           # Utilidades y helpers
└── types/           # Tipos específicos del backend
```

### Shared Types (`packages/shared-types/`)

```
src/
├── interfaces/      # Interfaces de todas las entidades
├── enums/           # Enumeraciones y constantes
└── constants/       # Constantes de la aplicación
```

## Configuración de Desarrollo

### Variables de Entorno (Backend)

```env
# Database
MONGODB_URI=mongodb://localhost:27017/biteware
JWT_SECRET=your-super-secret-key
PORT=3000

# APIs externas
GOOGLE_MAPS_API_KEY=your-api-key

# Ver .env.example para la lista completa
```

## Documentación Adicional

- [API Endpoints](./docs/api/) (por implementar)
- [Base de Datos](./docs/database/) (por implementar)
- [Deployment](./docs/deployment/) (por implementar)
- [Guía de Desarrollo](./docs/development/) (por implementar)

---

**Estado del Proyecto**: 🚧 En desarrollo activo
