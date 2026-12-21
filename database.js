import knex from 'knex';

const db = knex({
    client: 'sqlite3',
    connection: {
        filename: './tareas.db' // Aqui guardamos los datos
    },
    useNullAsDefault: true
});

export default db;