import db from "./database.js"

async function crearTablas() {
    const existe = await db.schema.hasTable("tareas");
    if (!existe) {
        await db.schema.createTable("tareas", tabla => {
            tabla.increments("id").primary(); // Clave primaria que se aumenta sola (1, 2, 3...)
            tabla.string("titulo").notNullable(); // Texto obligatorio
            tabla.boolean("completada").notNullable().defaultTo(false); // booleano, es false por defecto
        });
    }
    console.log("Base de datos preparada");
}

crearTablas()
    .catch(console.error)
    .finally(() => db.destroy());