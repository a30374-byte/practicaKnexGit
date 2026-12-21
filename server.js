import express from 'express';
import cors from 'cors';
import db from "/database.js"
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get('/api/saludo', (req, res) => {
    res.json({ mensaje: "Hola desde el servidor"});
});

app.get('/api/curso', (req, res) => {
    res.json({ curso: "1º DAW", alumnos: 18});
});

app.get('/api/tareas', async (req, res) => {
    try {
        // SELECT * FROM tareas;
        const tareas = await db("tareas").select("*");
        res.json(tareas);
    } catch (error) {
        res.status(500).json({error: "No se pudieron consultar las tareas"})
    }
});

// INSERT INTO tareas (titulo, completada) VALUES ('...', false);
app.post('/api/tareas', async (req, res) => {
    const titulo = req.body.titulo;
    if (tareas[titulo] !== undefined) {
        return res.status(400).json({ error: "El titulo ya existe" });
    }
    if (typeof titulo !== "string" || !titulo.trim()) {
        return res.status(400).json({ error: "El titulo es obligatorio" });
    }

    try {
        // 1. Insertamos la base de datos y extraemos el id
        const[id] = await db("tareas").insert({
            titulo: titulo.trim(),
            completada: false
        });

        // 2. Devolvemos 201 y el objeto completo creado
        res.status(201).json({
            id: id,
            titulo: titulo.trim(),
            completada: false
        });
    } catch (error) {
        res.status(500).json({ error: "Error al guardar la tarea" })
    }
});

app.delete('/api/tareas', (req, res) => {
    const titulo = req.params.titulo;
    const existe = tareas.find(t => t.id === t.id);
    if (!existe) {
        return res.status(404).json({
            error: 'No se ha podido encontrar la ciudad'
        });
    }

    delete tareas[titulo];

    return res.status(204).end();
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});

// http://localhost:3000/api/curso
