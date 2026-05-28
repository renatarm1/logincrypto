import express from 'express';
import sql from 'mssql';
import bcrypt from 'bcrypt';
import crypto from 'crypto';
import cors from 'cors';

const app = express();
app.use(express.json());
app.use(cors());

// Configuración de conexión a SQL Server
const dbConfig = {
    user: 'sa',
    password: 'Joshler3',
    server: 'localhost', 
    database: 'SistemaLogin',
    options: {
        encrypt: true, // true para Azure, false para local
        trustServerCertificate: true // true para desarrollo local
    }
};

// Conectar a la base de datos
sql.connect(dbConfig).then(() => console.log("💻 Conectado a SQL Server")).catch(err => console.error("Error de conexión:", err));

// ==========================================
// 1. REGISTRO (Guarda ambos hashes a la vez)
// ==========================================
app.post('/api/register', async (req, res) => {
    const { name, lastname, email, password } = req.body;

    try {
        // HASH INSEGURO: SHA256 puro (fijo, sin salt) usando el módulo nativo 'crypto'
        const hashInseguro = crypto.createHash('sha256').update(password).digest('hex');

        // HASH SEGURO: Bcrypt (genera salt automático y ronda de costo 10)
        const saltRounds = 10;
        const hashSeguro = await bcrypt.hash(password, saltRounds);

        // Guardar en SQL Server
        const pool = await sql.connect(dbConfig);
        await pool.request()
            .input('email', sql.VarChar, email)
            .input('name', sql.VarChar, name)
            .input('lastname', sql.VarChar, lastname)
            .input('passInseguro', sql.VarChar, hashInseguro)
            .input('passSeguro', sql.VarChar, hashSeguro)
            .query('INSERT INTO Usuarios (email, name, lastname, password_inseguro, password_seguro) VALUES (@email, @name, @lastname, @passInseguro, @passSeguro)');
        res.status(201).json({ message: "Usuario registrado con éxito en ambas modalidades." });
    } catch (error) {
        res.status(500).json({ error: "Error al registrar usuario o email duplicado." });
    }
});

// ==========================================
// 2. LOGIN 1: INSEGURO (SHA256 Fijo)
// ==========================================
app.post('/api/login-insecure', async (req, res) => {
    const { email, password } = req.body;

    try {
        // Hasheamos la contraseña entrante de la misma forma simple
        const hashIncoming = crypto.createHash('sha256').update(password).digest('hex');

        const pool = await sql.connect(dbConfig);
        const result = await pool.request()
            .input('email', sql.VarChar, email)
            .query('SELECT * FROM Usuarios WHERE email = @email');

        if (result.recordset.length === 0) {
            return res.status(401).json({ error: "Credenciales incorrectas" });
        }

        const user = result.recordset[0];

        // Comparación directa de strings (Vulnerable a ataques si la BD se filtra)
        if (user.password_inseguro === hashIncoming) {
            res.json({ message: "¡Login Inseguro Exitoso!", user: { name: user.name, email: user.email } });
        } else {
            res.status(401).json({ error: "Credenciales incorrectas" });
        }
    } catch (error) {
        res.status(500).json({ error: "Error en el servidor" });
    }
});

// ==========================================
// 3. LOGIN 2: SEGURO (Bcrypt con Salt)
// ==========================================
app.post('/api/login-secure', async (req, res) => {
    const { email, password } = req.body;

    try {
        const pool = await sql.connect(dbConfig);
        const result = await pool.request()
            .input('email', sql.VarChar, email)
            .query('SELECT * FROM Usuarios WHERE email = @email');

        if (result.recordset.length === 0) {
            return res.status(401).json({ error: "Credenciales incorrectas" });
        }

        const user = result.recordset[0];

        // Bcrypt extrae el salt automáticamente del hash guardado y compara de forma segura
        const match = await bcrypt.compare(password, user.password_seguro);

        if (match) {
            res.json({ message: "¡Login Seguro Exitoso!", user: { name: user.name, email: user.email } });
        } else {
            res.status(401).json({ error: "Credenciales incorrectas" });
        }
    } catch (error) {
        console.error("❌ ERROR REAL EN EL BACKEND:", error);
        res.status(500).json({ error: error.message });
    }
});

// Ruta para obtener todos los usuarios y mostrarlos en la tabla
app.get('/api/users', async (req, res) => {
  try {
    const pool = await sql.connect(dbConfig);
    const result = await pool.request().query('SELECT name, email FROM Usuarios');
    res.json(result.recordset);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ruta para eliminar un usuario por Email
app.delete('/api/users/:email', async (req, res) => {
  const { email } = req.params;
  try {
    const pool = await sql.connect(dbConfig);
    await pool.request()
      .input('email', sql.VarChar, email)
      .query('DELETE FROM Usuarios WHERE email = @email');
    
    res.json({ message: `Usuario con email ${email} eliminado correctamente.` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => console.log("🚀 Servidor backend corriendo en http://localhost:5000"));