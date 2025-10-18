// Script para verificar datos en la base de datos
const { Client } = require('pg');
const bcrypt = require('bcrypt');

async function checkDatabase() {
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

        // Consultar el usuario personal2@zerowaste.com
        const query = `
            SELECT
                u.id_usuario,
                u.email,
                u.usuario,
                u.dni,
                u.password,
                u.nombre,
                u.apellido,
                u.estado,
                u.perfil_id,
                p.nombre as perfil_nombre
            FROM usuario u
            LEFT JOIN perfil p ON u.perfil_id = p.id_perfil
            WHERE u.email = $1
        `;

        const testEmails = [
            'personal2@zerowaste.com',
            'admin@zerowaste.com',
            'personal1@zerowaste.com'
        ];

        for (const email of testEmails) {
            console.log('═'.repeat(70));
            console.log(`📧 Consultando: ${email}`);
            console.log('═'.repeat(70));

            const result = await client.query(query, [email]);

            if (result.rows.length === 0) {
                console.log('❌ Usuario NO encontrado en la base de datos\n');
                continue;
            }

            const user = result.rows[0];
            console.log('✅ Usuario encontrado:');
            console.log('   - ID:', user.id_usuario);
            console.log('   - Email:', user.email);
            console.log('   - Usuario:', user.usuario);
            console.log('   - DNI:', user.dni);
            console.log('   - Nombre:', user.nombre, user.apellido);
            console.log('   - Estado:', user.estado);
            console.log('   - Perfil ID:', user.perfil_id);
            console.log('   - Perfil Nombre:', user.perfil_nombre);
            console.log('   - Password Hash:', user.password);

            // Probar bcrypt con las contraseñas conocidas
            console.log('\n🔐 Probando contraseñas:');

            const passwords = ['personal123', 'admin123', 'student123'];

            for (const pwd of passwords) {
                try {
                    const isValid = await bcrypt.compare(pwd, user.password);
                    console.log(`   - "${pwd}": ${isValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);
                } catch (error) {
                    console.log(`   - "${pwd}": ❌ ERROR - ${error.message}`);
                }
            }

            console.log('\n');
        }

        // Verificar todos los usuarios
        console.log('═'.repeat(70));
        console.log('📋 TODOS LOS USUARIOS EN LA BASE DE DATOS:');
        console.log('═'.repeat(70));

        const allUsers = await client.query(`
            SELECT
                u.id_usuario,
                u.email,
                u.usuario,
                u.estado,
                p.nombre as perfil_nombre
            FROM usuario u
            LEFT JOIN perfil p ON u.perfil_id = p.id_perfil
            ORDER BY u.id_usuario
        `);

        console.log('\n');
        allUsers.rows.forEach(user => {
            console.log(`ID: ${user.id_usuario} | Email: ${user.email.padEnd(30)} | Usuario: ${user.usuario.padEnd(15)} | Estado: ${user.estado} | Perfil: ${user.perfil_nombre}`);
        });

        console.log('\n');

    } catch (error) {
        console.error('💥 ERROR:', error.message);
        console.error(error);
    } finally {
        await client.end();
    }
}

checkDatabase().catch(console.error);
