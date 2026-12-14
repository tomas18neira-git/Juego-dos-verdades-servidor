# 🎮 Dos verdades y una mentira

**Un juego multijugador para compartir, descubrir y poner a prueba cuánto conoces a tus amigos.**


## 📌 Descripción del proyecto

Este proyecto consiste en un juego web multijugador en el que los participantes comparten tres afirmaciones: dos son verdaderas y una es mentira.

Los demás jugadores deben analizar las respuestas y descubrir cuál es la afirmación falsa.

El objetivo es ofrecer una experiencia interactiva, divertida y visualmente atractiva, permitiendo crear salas y compartirlas mediante un código QR.

## ✨ Características principales

- 🎯 Creación de salas multijugador.
- 🔗 Invitación de participantes mediante enlace.
- 📱 Acceso a salas mediante código QR.
- 💬 Comunicación entre jugadores en tiempo real.
- 🎨 Interfaz visual moderna con diseño CLUB 01.
- 🌐 Acceso desde diferentes dispositivos.

## 🛠️ Tecnologías utilizadas

- **HTML5:** estructura de la aplicación.
- **CSS3:** diseño y estilos visuales.
- **JavaScript:** lógica e interactividad.
- **PeerJS:** conexión entre participantes.
- **WebRTC:** comunicación entre navegadores.
- **Node.js:** entorno del servidor.
- **Express:** gestión del servidor.
- **Render:** alojamiento del servidor de conexión.
- **Netlify:** publicación de la aplicación web.

## 📁 Estructura del proyecto

```text
dos-verdades/
│
├── index.html
├── server.js
├── package.json
├── render.yaml
└── README.md
```

## 🚀 Instalación y despliegue

### 1. Servidor de conexión

El servidor utiliza Node.js, Express y PeerJS.

Para instalar las dependencias:

```bash
npm install
```

Para iniciar el servidor:

```bash
npm start
```

### 2. Publicación en Render

El servidor se despliega en Render utilizando el archivo `render.yaml`.

La ruta de comprobación del servicio es:

```text
/health
```

### 3. Publicación en Netlify

La interfaz del juego se publica en Netlify.

En `index.html` se debe configurar el dominio correspondiente al servidor de Render en la variable `SIGNALING_HOST`.

## 🌐 Arquitectura del proyecto

- **Netlify:** aloja la interfaz del juego.
- **Render:** mantiene el servidor de señalización PeerJS.
- **WebRTC:** permite establecer la conexión entre los participantes.

## 🎯 Objetivo

Desarrollar una aplicación web interactiva que permita conectar personas mediante una experiencia de juego sencilla, dinámica y accesible desde cualquier dispositivo.

https://dos-verdades-una-mentira.netlify.app/
---

**Desarrollado por Raúl Tomás Neira Pérez** 🥷
Técnico Auxiliar en Desarrollo de Software y Apps.
