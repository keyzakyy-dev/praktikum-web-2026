const express = require("express");
const mysql = require("mysql2");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

// Koneksi ke database
const db = mysql.createConnection({
    host : "localhost",
    user : "root",
    password : "",
    database : "db_kampus"
});

db.connect((err) => {
    if (err) {
        console.error("Koneksi Gagal:", err.message);
        return;
    }
    console.log("Terhubung ke database MySQL!");
});

// API Endpoint Sederhana
app.get("/api/mahasiswa", (req, res) => {
    db.query("SELECT * FROM mahasiswa ORDER BY id DESC", (err, result) => {
        if (err) return res.status(500).json({
            success : false,
            message : err.message
        });
        res.json(result);
    });
});

app.get("/", (req, res) => {
    res.json({
            success : true,
            message : "Backend Berjalan!",
            docs : "Akses /api/mahasiswa"
        });
});

// Tambah data Mahasiswa
app.post("/api/mahasiswa", (req,res) => {
    const {nim, nama, jurusan, email} = req.body;
    const sql = "INSERT INTO mahasiswa (nim, nama, jurusan, email) VALUES (?, ?, ?, ?)";
    db.query(sql, [nim, nama, jurusan, email], (err, result) => {
        if (err) return res.status(500).json({
            success : false,
            message : err.message
        });
        res.json({
            success : true,
            message : "Data Mahasiswa berhasil ditambahkan!"
        });
    });
});

// Edit mahasiswa
app.put("/api/mahasiswa/:id", (req, res) => {
    const {id} = req.params;
    const {nim, nama, jurusan, email} = req.body;
    const sql = "UPDATE mahasiswa SET nim = ?, nama = ?, jurusan = ?, email = ? WHERE ID = ?"

    db.query(sql, [nim, nama, jurusan, email, id], (err, result) => {
        if (err) return res.status(500).json({
            success : false,
            message : err.message
        });
        res.json({
            success : true,
            message : "Data mahasiswa berhasil diedit!"
        });
    });
});

// Hapus Mahasiswa
app.delete("/api/mahasiswa/:id", (req, res) => {
    const {id} = req.params;
    db.query("DETELE FROM mahasiswa WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({
            success : false,
            message : err.message
        });
        res.json({
            success : true,
            message : "Data mahasiswa berhasil dihapus!"
        });
    })
})

app.listen(PORT, () => {
    console.log("server berjalan pada port:", PORT);
});