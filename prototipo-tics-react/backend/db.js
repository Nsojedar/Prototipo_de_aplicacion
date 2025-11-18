const sql = require('mssql');

const config = {
    server: 'Localhost',      // nombre de tu servidor, ej. localhost\SQLEXPRESS
    database: 'prototipotics_db',
    options: {
        encrypt: false,              // si es local
        trustServerCertificate: true
    },
     // Esto indica que usará la cuenta de Windows que ejecuta Node
    authentication: {
        type: 'ntlm',
        options: {
            domain: '',              // deja vacío si es usuario local de Windows
            userName: '',            // deja vacío para usar usuario actual
            password: ''             // deja vacío para usar usuario actual
        }
    }
};

async function connectDB() {
    try {
        await sql.connect(config);
        console.log("Conexión a SQL Server exitosa (Windows Auth)");
    } catch (err) {
        console.error("Error en la conexión: ", err);
    }
}

module.exports = { sql, connectDB };