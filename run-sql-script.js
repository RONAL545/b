// Script para ejecutar el SQL de inserción
const { Client } = require('pg');
const fs = require('fs');
const path = require('path');

async function runSQLScript() {
    const client = new Client({
        host: 'localhost',
        port: 5432,
        database: 'userpost',
        user: 'postgres',
        password: 'root'
    });

    try {
        await client.connect();
        console.log('✅ Conectado a la base de datos\n');

        // Leer el archivo SQL
        const sqlPath = path.join(__dirname, 'scripts', 'insercion_datos.sql');
        const sql = fs.readFileSync(sqlPath, 'utf8');

        console.log('📄 Ejecutando script SQL...\n');

        // Ejecutar el script
        await client.query(sql);

        console.log('✅ Script SQL ejecutado correctamente\n');

        // Verificar los datos insertados
        const result = await client.query(`
            SELECT
                u.id_usuario,
                u.email,
                u.usuario,
                u.nombre,
                u.apellido,
                p.nombre as perfil_nombre
            FROM usuario u
            LEFT JOIN perfil p ON u.perfil_id = p.id_perfil
            WHERE u.email LIKE '%zerowaste%'
            ORDER BY u.id_usuario
        `);

        console.log('📋 Usuarios insertados con dominio zerowaste.com:\n');
        result.rows.forEach(user => {
            console.log(`ID: ${user.id_usuario} | Email: ${user.email.padEnd(30)} | Nombre: ${user.nombre} ${user.apellido.padEnd(15)} | Perfil: ${user.perfil_nombre}`);
        });

    } catch (error) {
        console.error('💥 ERROR:', error.message);
        console.error(error);
    } finally {
        await client.end();
    }
}

runSQLScript().catch(console.error);
