const express = require("express");
const path = require("path");
const cors = require("cors");
const sqlite3 = require("sqlite3");
const { open } = require("sqlite");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

let db;
(async () => {
    db = await open({
        filename: path.join(__dirname, "../data/database.db"),
        driver: sqlite3.Database
    });
    // Crear tabla de tareas si no existe
    await db.exec("CREATE TABLE IF NOT EXISTS tasks (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, status TEXT)");
    console.log("Base de datos conectada y lista.");
})();

app.get("/api/tasks", async (req, res) => {
    const tasks = await db.all("SELECT * FROM tasks");
    res.json(tasks);
});

app.post("/api/tasks", async (req, res) => {
    const { title } = req.body;
    await db.run("INSERT INTO tasks (title, status) VALUES (?, ?)", [title, "pending"]);
    res.status(201).json({ message: "Tarea guardada" });
});

// SOLUCIÓN: Usamos app.use() en lugar de app.get("*") para Express 5+
app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Servidor corriendo en http://localhost:${PORT}`));
