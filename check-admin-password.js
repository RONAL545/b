// Script para verificar la contraseña del admin actual
const { Client } = require('pg');
const bcrypt = require('bcrypt');

async function checkAdminPassword() {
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

        const result = await client.query(`
            SELECT id_usuario, email, password FROM usuario WHERE email = 'admin@ecotec.edu.pe'
        `);

        if (result.rows.length === 0) {
            console.log('❌ Usuario admin no encontrado');
            return;
        }

        const user = result.rows[0];
        console.log('📧 Email:', user.email);
        console.log('🔑 Password Hash:', user.password);

        console.log('\n🔐 Probando contraseñas comunes:');
        const passwords = [
            'admin123',
            'admin',
            '123456',
            'password',
            'admin1234',
            'ecotec123',
            'personal123'
        ];

        for (const pwd of passwords) {
            try {
                const isValid = await bcrypt.compare(pwd, user.password);
                console.log(`   - "${pwd}": ${isValid ? '✅ VÁLIDA <<<---' : '❌'}`);
                if (isValid) {
                    console.log(`\n✅✅✅ CONTRASEÑA ENCONTRADA: "${pwd}" ✅✅✅\n`);
                }
            } catch (error) {
                console.log(`   - "${pwd}": ❌ ERROR - ${error.message}`);
            }
        }

    } catch (error) {
        console.error('💥 ERROR:', error);
    } finally {
        await client.end();
    }
}

checkAdminPassword().catch(console.error);
