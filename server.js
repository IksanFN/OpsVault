// Inisialisasi server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    database: process.env.DB_NAME,
    password: process.env.DB_PASS,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

db.getConnection((err, connection) => {
    if (err) {
        console.error('Database connection failed:', err);
    } else {
        console.log('Connected to the database.');
        connection.release();
    }
});

// Endpoint dasar
app.get('/', (req, res) => {
    res.send('Welcome to OpsVault API');
});

// Endpoint untuk mendapatkan semua snippet
app.get('/api/snippets', (req, res) => {
   const query = 'SELECT * FROM snippets ORDER BY created_at DESC';

   db.query(query, (err, results) => {
         if (err) {
            console.error('Error fetching snippets:', err);
            res.status(500).json({ error: 'Internal Server Error' });
        } else {
            res.json(results);
        }
    });
});

app.post('/api/snippets', (req, res) => {
    // Ambil data dari body request
    const { title, code_content, language, description} = req.body;

    // Validasi data
    if (!title || !code_content) {
        return res.status(400).json({ error: 'Title dan code content wajib diisi' });
    }

    // Query untuk menambahkan snippet baru
    const query = 'INSERT INTO snippets (title, code_content, language, description) VALUES (?, ?, ?, ?)';

    // Eksekusi query
    db.query(query, [title, code_content, language, description], (err, results) => {
        if (err) {
            console.error('Error adding snippet:', err);
            res.status(500).json({ error: 'Internal Server Error' });
        } else {
            res.status(201).json({ message: 'Snippet added successfully', snippetId: results.insertId });
        }
    });
});

app.put('/api/snippets/:id', (req, res) => {

    // Ambil ID snippet dari parameter URL
    const snippetId = req.params.id;

    // Ambil data dari body request
    const { title, code_content, language, description } = req.body;

    // Cek data dengan idi yang diberikan ada atau tidak
    const checkQuery = 'SELECT * FROM snippets WHERE id = ?';

    db.query(checkQuery, [snippetId], (err, results) => {
        if (err) {
            console.error('Error checking snippet:', err);
            return res.status(500).json({ error: 'Internal Server Error' });
        }

        if (results.length === 0) {
            return res.status(404).json({ error: 'Snippet not found' });
        }
    });

    // Validasi data
    if (!title || !code_content) {
        return res.status(400).json({ error: 'Title dan code content wajib diisi' });
    }

    const query = 'UPDATE snippets SET title = ?, code_content = ?, language = ?, description = ? WHERE id = ?';

    db.query(query, [title, code_content, language, description, snippetId], (err, results) => {
        if (err) {
            console.error('Error updating snippet:', err);
            res.status(500).json({ error: 'Internal Server Error' });
        } else {
            res.json({ message: 'Snippet updated successfully' });
        }
    });
});

app.delete('/api/snippets/:id', (req, res) => {
    const snippetId = req.params.id;

    const query = 'DELETE FROM snippets WHERE id = ?';
    db.query(query, [snippetId], (err, results) => {
        if (err) {
            console.error('Error deleting snippet:', err);
            res.status(500).json({ error: 'Internal Server Error' });
        } else {
            res.json({ message: 'Snippet deleted successfully' });
        }
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    console.log(`Menunggu koneksi database...`)
});

