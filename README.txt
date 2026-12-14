DOS VERDADES Y UNA MENTIRA - SERVIDOR RENDER

ESTRUCTURA
- server.js: servidor de señalización PeerJS
- package.json: dependencias y comando de inicio
- render.yaml: configuración de despliegue Render
- index.html: juego preparado para usar el servidor propio

PASOS
1. Sube esta carpeta a un repositorio NUEVO de GitHub.
2. En Render, elige New > Blueprint y conecta ese repositorio, o New > Web Service.
3. Si usas Web Service manual:
   - Runtime: Node
   - Build Command: npm install
   - Start Command: npm start
   - Plan: Free
4. Espera a que Render indique Live. Abre https://TU-SERVICIO.onrender.com/health
   Debe responder: {"ok":true,"service":"peerjs-signaling"}
5. Copia el dominio exacto, sin https://. Ejemplo: dos-verdades-peer-server.onrender.com
6. En index.html, busca esta línea:
   const SIGNALING_HOST='PON-AQUI-TU-SERVICIO.onrender.com';
   y reemplaza el texto entre comillas por tu dominio real.
7. Sube ese index.html a Netlify para reemplazar el anterior.

IMPORTANTE
- No compartas contraseñas ni códigos de acceso.
- El servidor de Render solo coordina el inicio de las conexiones. El juego usa WebRTC para el intercambio directo entre jugadores.
- El plan gratuito puede dormir por inactividad; la primera conexión después de un tiempo puede tardar en despertar.
