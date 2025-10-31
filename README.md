# 🏨 Hotel API - Frontend

Frontend para sistema de gestión de habitaciones de hotel desarrollado con React y Vite.

## ✨ Características

- Interfaz moderna y responsive
- Gestión de habitaciones en tiempo real
- Comunicación con API REST
- Desarrollo rápido con Vite

## 📦 Estructura del Proyecto

frontend/
├── src/
│ ├── services/
│ │ └── api.js
│ ├── App.jsx
│ ├── App.css
│ └── main.jsx
├── index.html
├── vite.config.js
└── package.json


## 🛠️ Tecnologías

- **React** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de build y desarrollo
- **CSS** - Estilos
- **Axios/Fetch** - Cliente HTTP

## ⚙️ Instalación y Uso

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Lejos0-0/hotel-frontend.git
   cd hotel-frontend

   npm install

   cp .env.example .env

   VITE_API_URL=http://localhost:3000/api

   npm run build

   npm run preview

   🎯 Funcionalidades

    ✅ Listar habitaciones

    ✅ Ver detalles de habitación

    ✅ Crear nuevas habitaciones

    ✅ Editar habitaciones existentes

    ✅ Eliminar habitaciones

🔧 Scripts Disponibles

    npm run dev - Servidor de desarrollo

    npm run build - Build para producción

    npm run preview - Preview del build

    npm run lint - Linting del código

🌐 Configuración

Asegúrate de que el backend esté ejecutándose en http://localhost:3000 o configura la variable de entorno VITE_API_URL.

🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

    Revisa los issues existentes

    Crea una rama para tu feature

    Sigue las convenciones de código existentes

    Prueba tus cambios

    Envía un Pull Request

📄 Licencia

Distribuido bajo la Licencia MIT.


## 🚀 Para subir los README a GitHub:

### 3. **Sube los cambios a ambos repositorios:**

**Backend:**
```bash
cd ../backend
git add README.md
git commit -m "docs: add comprehensive README"
git push

Frontend:
cd ../frontend
git add README.md
git commit -m "docs: add comprehensive README"
git push
