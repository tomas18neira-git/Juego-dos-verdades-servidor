const express = require('express');
const http = require('http');
const { ExpressPeerServer } = require('peer');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 10000;

app.get('/', (_req, res) => {
  res.status(200).send('Dos verdades y una mentira · servidor de conexión activo.');
});
app.get('/health', (_req, res) => {
  res.set('Access-Control-Allow-Origin', '*');
  res.set('Cache-Control', 'no-store');
  res.status(200).json({ ok: true, service: 'peerjs-signaling' });
});

const peerServer = ExpressPeerServer(server, {
  debug: true,
  proxied: true,
  allow_discovery: false,
});
app.use('/peerjs', peerServer);

peerServer.on('connection', (client) => {
  console.log('[PeerJS] conectado:', client.getId());
});
peerServer.on('disconnect', (client) => {
  console.log('[PeerJS] desconectado:', client.getId());
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`PeerJS signaling server listening on 0.0.0.0:${PORT}`);
});
