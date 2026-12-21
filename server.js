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

app.put('/api/tareas/:id', async (req, res) => {
    const idTarea = Number(req.params.id);
    const estadoCompletada = req.body.completada;
    if(typeof estadoCompletada !== "boolean"){
        return res.status(400).json({ error: "El campo completada debe ser booleano"});
    }

    try {
        // 1. UPDATE tareas SET completada = ? WHERE id = ?
        const filasModificadas = await db("tareas")
            .where({ id: idTarea })
            .update({ completada: estadoCompletada });

        // Si es 0, es que no existía ninguna tarea con ese ID
        if (filasModificadas === 0) {
            return res.status(404).json({ error: "Tarea no encontrada" });
        }

        // 2. SELECT * FROM tareas WHERE id = ? LIMIT 1
        const tareaActualizada = await db("tareas")
            .where({ id: idTarea })
            .first();

        res.json(tareaActualizada);
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar la tarea" });
    }
});

app.delete('/api/tareas', async (req, res) => {
    try {
        const idTarea = Number(req.params.id);

        // DELETE FROM tareas WHERE id = ?
        const filasEliminadas = await db("tareas")
            .where({ id: idTarea })
            .del();
        if (filasEliminadas === 0) {
            return res.status(404).json({ error: "Tarea no encontrada" });
        }

        res.status(204).end();
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar la tarea" });
    }
});

app.listen(3000, () => {
    console.log("Servidor en http://localhost:3000");
});

// http://localhost:3000/api/curso
