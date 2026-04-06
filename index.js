const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const server = http.createServer(app);

app.use(cors());
app.use(express.json());

// Crear Base de Datos Real
const db = new sqlite3.Database('./red_ennier.sqlite', (err) => {
    if (err) console.error("Error:", err.message);
    console.log('--- Archivo red_ennier.sqlite LISTO ---');
});

// Crear las tablas que viste en tu menú
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS clientes (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT, cedula TEXT, telefono TEXT, direccion TEXT)`);
    db.run(`CREATE TABLE IF NOT EXISTS tareas (id INTEGER PRIMARY KEY AUTOINCREMENT, titulo TEXT, estado TEXT DEFAULT 'Pendiente')`);
    
    // Insertar un cliente real de prueba
    db.run(`INSERT INTO clientes (nombre, cedula, telefono, direccion) SELECT 'Cliente Prueba Red Ennier', 'V-123456', '0414-1234567', 'Puerto Ordaz' WHERE NOT EXISTS (SELECT 1 FROM clientes)`);
});

// Quitar el error de WebSocket
const io = new Server(server, { cors: { origin: "*" } });
io.on('connection', (socket) => { console.log('App conectada al WebSocket'); });

// Rutas para que la App lea los datos
app.get('/api/clientes', (req, res) => {
    db.all("SELECT * FROM clientes", [], (err, rows) => res.json(rows));
});

server.listen(5000, () => {
    console.log('-----------------------------------------');
    console.log('SERVIDOR INTEGRAL ACTIVO - PUERTO 5000');
    console.log('Dios Primero Carlos, revisa tu App ahora.');
    console.log('-----------------------------------------');
});