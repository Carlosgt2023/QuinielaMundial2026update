# ⚽ Quiniela Mundial 2026 | Zseries

Aplicación web completa para gestionar la quiniela de la fase de grupos del Mundial 2026.

## Stack tecnológico

- **Backend:** Node.js + Express 5
- **Base de datos:** SQLite (sql.js — pure JavaScript, sin compilación nativa)
- **Frontend:** HTML5 + CSS3 + JavaScript vanilla (SPA)
- **Fuentes:** Barlow Condensed + Barlow (Google Fonts)

## Características

- ✅ Gestión de N participantes
- ✅ 72 partidos de la fase de grupos precargados (12 grupos × 6 partidos)
- ✅ Vaticinios por participante y por grupo
- ✅ Ingreso de resultados reales
- ✅ Tabla de posiciones en tiempo real
- ✅ Sistema de puntuación: **+3 marcador exacto**, **+1 ganador/empate correcto**
- ✅ Detalle por participante (partido a partido)
- ✅ Diseño responsivo (desktop y móvil)
- ✅ Base de datos SQLite persistente

## Instalación

### Requisitos
- Node.js 18 o superior
- npm

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar el servidor
npm start

# 3. Abrir en el navegador
# http://localhost:3000
```

## Estructura del proyecto

```
quiniela/
├── server.js              # Servidor Express principal
├── package.json
├── db/
│   ├── database.js        # Módulo SQLite (sql.js)
│   └── quiniela.db        # Base de datos (se crea automáticamente)
├── routes/
│   └── api.js             # Endpoints REST API
└── public/
    ├── index.html         # SPA shell
    ├── css/
    │   └── style.css      # Estilos
    └── js/
        └── app.js         # Lógica frontend
```

## API REST

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/participants` | Listar participantes |
| POST | `/api/participants` | Crear participante |
| DELETE | `/api/participants/:id` | Eliminar participante |
| GET | `/api/matches?group=A` | Partidos (filtro por grupo) |
| PUT | `/api/matches/:id/result` | Ingresar resultado real |
| GET | `/api/forecasts/:participantId` | Vaticinios de un participante |
| PUT | `/api/forecasts/:pid/:mid` | Guardar/actualizar vaticinio |
| GET | `/api/standings` | Tabla de posiciones calculada |
| GET | `/api/detail/:participantId` | Detalle completo de un participante |

## Criterio de puntuación

| Resultado | Puntos |
|-----------|--------|
| Marcador exacto (ej: 2-1 vaticio = 2-1 real) | **+3** |
| Ganador o empate correcto (sin acertar marcador) | **+1** |
| Resultado incorrecto | **0** |

## Cambiar puerto

```bash
PORT=8080 npm start
```
