// Script de prueba para el login
const http = require('http');

async function testLogin(email, password) {
    console.log('\n╔════════════════════════════════════════════════════════════╗');
    console.log(`║  PROBANDO LOGIN: ${email.padEnd(40)}║`);
    console.log('╚════════════════════════════════════════════════════════════╝\n');

    const data = JSON.stringify({
        email: email,
        password: password
    });

    const options = {
        hostname: 'localhost',
        port: 3001,
        path: '/api/users/login',
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': data.length
        }
    };

    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';

            res.on('data', (chunk) => {
                body += chunk;
            });

            res.on('end', () => {
                console.log('📊 Status Code:', res.statusCode);
                console.log('📝 Headers:', JSON.stringify(res.headers, null, 2));
                console.log('\n📦 Response Body:');

                try {
                    const jsonBody = JSON.parse(body);
                    console.log(JSON.stringify(jsonBody, null, 2));
                } catch (e) {
                    console.log(body);
                }

                console.log('\n' + '═'.repeat(60) + '\n');
                resolve({ statusCode: res.statusCode, body });
            });
        });

        req.on('error', (error) => {
            console.error('❌ Error en la petición:', error.message);
            reject(error);
        });

        req.write(data);
        req.end();
    });
}

async function runTests() {
    console.log('\n');
    console.log('╔════════════════════════════════════════════════════════════╗');
    console.log('║           SCRIPT DE PRUEBA DE LOGIN - ZEROWASTE           ║');
    console.log('╚════════════════════════════════════════════════════════════╝');
    console.log('\n');

    // Credenciales según tu base de datos
    const testCases = [
        {
            email: 'personal2@zerowaste.com',
            password: 'personal123',
            description: 'Personal 2 - Usuario del problema'
        },
        {
            email: 'admin@zerowaste.com',
            password: 'admin123',
            description: 'Admin - Verificación'
        },
        {
            email: 'personal1@zerowaste.com',
            password: 'personal123',
            description: 'Personal 1 - Verificación'
        }
    ];

    for (const testCase of testCases) {
        console.log(`\n🧪 Test: ${testCase.description}`);
        try {
            await testLogin(testCase.email, testCase.password);
            // Esperar un poco entre peticiones
            await new Promise(resolve => setTimeout(resolve, 1000));
        } catch (error) {
            console.error('Error:', error.message);
        }
    }

    console.log('\n✅ Tests completados\n');
}

// Ejecutar tests
runTests().catch(console.error);
