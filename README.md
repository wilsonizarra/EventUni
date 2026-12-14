EventUni – Sistema de Gestión de Eventos Universitarios
1. Descripción del proyecto

EventUni es un proyecto que desarrollé para el curso de Ingeniería Web. La idea principal surgió de la necesidad de contar con un sistema que permita organizar y administrar eventos académicos dentro de una universidad, como conferencias, talleres y seminarios.

Con esta aplicación busco facilitar el registro de eventos, la administración de participantes y el control de las inscripciones. También permite visualizar la información de manera ordenada mediante una interfaz sencilla y fácil de utilizar.

2. Objetivo del proyecto

El objetivo principal es desarrollar una aplicación web que ayude a mejorar la organización de los eventos universitarios, evitando que toda la información tenga que manejarse de forma manual.

Durante el desarrollo puse en práctica los conocimientos adquiridos en el curso, especialmente en el uso de React, JavaScript, Python y bases de datos.

3. Tecnologías utilizadas

Para desarrollar EventUni utilicé las siguientes herramientas y tecnologías:

Frontend:

React: para construir la interfaz de la aplicación.

JavaScript: para desarrollar las funcionalidades del sistema.

Vite: para crear y ejecutar el proyecto.

React Router: para la navegación.

Axios: para realizar las solicitudes al backend.

CSS: para los estilos y la presentación visual.

Backend:

Python: como lenguaje de programación.

Flask: para desarrollar la API REST.

Flask-CORS: para permitir la comunicación entre frontend y backend.

SQLite: para almacenar la información del sistema.

Pruebas:

Jest.

React Testing Library.

Babel.

4. Funcionalidades del sistema

Durante el desarrollo de EventUni implementé diferentes funcionalidades para administrar la información:

Panel principal: permite visualizar la sección de inicio del sistema.

Gestión de eventos: permite registrar, consultar, editar y eliminar eventos académicos.

Gestión de participantes: permite registrar y administrar los datos de las personas que participan en los eventos.

Gestión de inscripciones: permite registrar participantes en los eventos y consultar o cancelar sus inscripciones.

Conexión con el backend: permite enviar y recibir información mediante solicitudes HTTP.

Almacenamiento de datos: utiliza SQLite para conservar la información registrada.

5. Organización del proyecto

Para mantener el código ordenado, separé el proyecto en dos partes principales: el frontend y el backend.

La carpeta src contiene los componentes y archivos principales de React. Por otro lado, la carpeta backend contiene el servidor desarrollado con Flask y el archivo de dependencias.

EventUni/
│
├── backend/
│   ├── app.py
│   └── requirements.txt
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx
│   │   ├── Events.jsx
│   │   ├── Header.jsx
│   │   ├── Participants.jsx
│   │   ├── Registrations.jsx
│   │   └── Sidebar.jsx
│   │
│   ├── __tests__/
│   │   └── App.test.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── api.js
│   ├── index.css
│   ├── main.jsx
│   └── setupTests.js
│
├── .gitignore
├── babel.config.cjs
├── jest.config.cjs
├── package.json
├── package-lock.json
├── index.html
├── README.md
└── vite.config.js
6. Instalación y ejecución

Para ejecutar EventUni desde otra computadora, primero se debe descargar el proyecto desde mi repositorio de GitHub.

Descargar el proyecto

git clone https://github.com/wilsonizarra/EventUni.git
cd EventUni

Instalar las dependencias del frontend

Una vez dentro de la carpeta principal, instalar las dependencias necesarias:

npm install

Preparar el backend

Ingresar a la carpeta backend y crear el entorno virtual de Python:

cd backend
py -m venv venv

Después, instalar las dependencias:

.\venv\Scripts\python.exe -m pip install -r requirements.txt

Iniciar el servidor backend

Desde la carpeta backend, ejecutar:

.\venv\Scripts\python.exe app.py

El servidor quedará ejecutándose y permitirá la comunicación con el frontend.

### Preparar el backend

Ingresar a la carpeta backend y crear el entorno virtual:
cd backend
py -m venv venv

Instalar las dependencias:
.\venv\Scripts\python.exe -m pip install -r requirements.txt

Iniciar el frontend

Abrir una segunda terminal en la carpeta principal del proyecto y ejecutar:

npm run dev

Finalmente, abrir el navegador e ingresar a:

http://localhost:5173/

Repositorio del proyecto

https://github.com/wilsonizarra/EventUni
