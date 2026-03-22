<div align="center">

  <h1>TaskFlow</h1>
  <p>Gestor de tareas full-stack con autenticación segura</p>

  <p>
    <strong>Proyecto personal MERN</strong> creado por <strong>Alan Daniel</strong> • Lima, Perú • 2026
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=json-web-tokens&logoColor=white" alt="JWT" />
  </p>

</div>

## Descripción

**TaskFlow** es un gestor de tareas moderno y seguro desarrollado desde cero con el stack **MERN** (MongoDB, Express, React, Node.js).  
Incluye registro/login con autenticación JWT, CRUD completo de tareas y una interfaz limpia y responsive.

Creado como proyecto personal para practicar y demostrar habilidades full-stack.

## Características

- Registro e inicio de sesión con validación y JWT
- Creación, edición, eliminación y listado de tareas
- Persistencia de datos en MongoDB Atlas
- Protección de rutas privadas (solo usuarios autenticados ven sus tareas)
- Interfaz oscura moderna y responsive
- Validación de formularios con Zod + React Hook Form
- Mensajes de error claros y amigables

## Tecnologías utilizadas

- **Frontend**: React 18 + Vite + Tailwind CSS (o tus estilos personalizados)
- **Backend**: Node.js + Express
- **Base de datos**: MongoDB (Atlas)
- **Autenticación**: JWT + bcrypt
- **Validación**: Zod + React Hook Form
- **Otras**: dayjs (manejo de fechas), cookie-parser, cors, morgan

## Instalación y ejecución (sin Docker)

### Requisitos previos

- Node.js ≥ 18
- MongoDB Atlas (cuenta gratuita) → crea un cluster y obtén la URI

### Paso a paso

1. Clona el repositorio

   ```bash
   git clone https://github.com/alan27153/TaskFlow.git
   cd TaskFlow
