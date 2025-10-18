// Script para insertar el usuario personal2@zerowaste.com para pruebas
const { Client } = require('pg');
const bcrypt = require('bcrypt');

async function insertTestUser() {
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

        // Hash de la contraseña "personal123" con bcrypt 12 rounds (igual que en el SQL)
        const password = 'personal123';
        console.log(`🔐 Generando hash de la contraseña "${password}"...\n`);

        const hashedPassword = await bcrypt.hash(password, 12);
        console.log('Hash generado:', hashedPassword);

        // Primero verificar si ya existe el perfil "Personal" (id=2)
        const perfilCheck = await client.query(`SELECT id_perfil FROM perfil WHERE nombre = 'Personal'`);

        if (perfilCheck.rows.length === 0) {
            console.log('❌ El perfil "Personal" no existe. Creándolo...');
            await client.query(`INSERT INTO perfil (nombre, descripcion, estado) VALUES ('Personal', 'Empleado o responsable de recolección', 1)`);
            console.log('✅ Perfil "Personal" creado');
        }

        // Verificar si el usuario ya existe
        const userCheck = await client.query(`SELECT id_usuario FROM usuario WHERE email = 'personal2@zerowaste.com'`);

        if (userCheck.rows.length > 0) {
            console.log('\n⚠️ El usuario personal2@zerowaste.com ya existe. Actualizándolo...\n');

            await client.query(`
                UPDATE usuario
                SET
                    usuario = 'personal2',
                    dni = '45671234',
                    password = $1,
                    nombre = 'Laura',
                    apellido = 'Fernandez',
                    telefono = '966554433',
                    perfil_id = (SELECT id_perfil FROM perfil WHERE nombre = 'Personal' LIMIT 1),
                    estado = 1
                WHERE email = 'personal2@zerowaste.com'
            `, [hashedPassword]);

            console.log('✅ Usuario actualizado correctamente\n');
        } else {
            console.log('\n➕ Insertando nuevo usuario personal2@zerowaste.com...\n');

            await client.query(`
                INSERT INTO usuario (email, usuario, dni, password, nombre, apellido, telefono, perfil_id, estado)
                VALUES (
                    'personal2@zerowaste.com',
                    'personal2',
                    '45671234',
                    $1,
                    'Laura',
                    'Fernandez',
                    '966554433',
                    (SELECT id_perfil FROM perfil WHERE nombre = 'Personal' LIMIT 1),
                    1
                )
            `, [hashedPassword]);

            console.log('✅ Usuario insertado correctamente\n');
        }

        // Verificar el usuario insertado/actualizado
        const result = await client.query(`
            SELECT
                u.id_usuario,
                u.email,
                u.usuario,
                u.dni,
                u.nombre,
                u.apellido,
                u.telefono,
                u.estado,
                u.password,
                p.nombre as perfil_nombre
            FROM usuario u
            LEFT JOIN perfil p ON u.perfil_id = p.id_perfil
            WHERE u.email = 'personal2@zerowaste.com'
        `);

        if (result.rows.length > 0) {
            const user = result.rows[0];
            console.log('══════════════════════════════════════════════════════════════');
            console.log('📋 DATOS DEL USUARIO:');
            console.log('══════════════════════════════════════════════════════════════');
            console.log('ID:', user.id_usuario);
            console.log('Email:', user.email);
            console.log('Usuario:', user.usuario);
            console.log('DNI:', user.dni);
            console.log('Nombre:', user.nombre, user.apellido);
            console.log('Teléfono:', user.telefono);
            console.log('Estado:', user.estado);
            console.log('Perfil:', user.perfil_nombre);
            console.log('Password Hash:', user.password);
            console.log('══════════════════════════════════════════════════════════════');

            // Verificar que la contraseña funcione
            console.log('\n🔐 Verificando contraseña...');
            const isValid = await bcrypt.compare('personal123', user.password);
            console.log(`Resultado: ${isValid ? '✅ VÁLIDA' : '❌ INVÁLIDA'}`);

            if (isValid) {
                console.log('\n✅✅✅ TODO LISTO PARA PROBAR ✅✅✅');
                console.log('\nCredenciales de prueba:');
                console.log('   Email: personal2@zerowaste.com');
                console.log('   Password: personal123\n');
            }
        }

    } catch (error) {
        console.error('💥 ERROR:', error.message);
        console.error(error);
    } finally {
        await client.end();
    }
}

insertTestUser().catch(console.error);
