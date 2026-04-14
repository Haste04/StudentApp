require('dotenv').config()
const express = require('express');
const sqlite = require("sqlite3").verbose();
const router = express.Router();

const table = 'students';
const database = process.env.DATABASE || './students.db'; // Fallback path
let conn = null;

function connect() {
    conn = new sqlite.Database(database);
}

function close() {
    if (conn != null) {
        conn.close((err) => {
            if (err) console.log("Error closing database");
        });
    }
}

// GET ALL
router.get("/", (req, res) => {
    let sql = `SELECT * FROM ${table}`;
    connect();
    conn.all(sql, (err, rows) => {
        close();
        if (err) return res.status(500).json(err);
        return res.status(200).json(rows);
    });
});

// DELETE
router.delete("/:id", (req, res) => {
    let id = req.params.id;
    let sql = `DELETE FROM ${table} WHERE id = ?`;
    connect();
    conn.run(sql, [id], function(err) {
        close();
        if (err) return res.status(500).json(err);
        return res.status(200).json({ message: 'Student Deleted' });
    });
});

// POST (Add Student)
router.post("/", (req, res) => {
    let data = req.body;
    let keys = Object.keys(data);
    let values = Object.values(data);
    
    let fld = keys.join("`,`");
    let qmarks = keys.map(() => '?').join(","); // Cleaner than the foreach loop
    
    let sql = `INSERT INTO \`${table}\` (\`${fld}\`) VALUES (${qmarks})`;
    
    connect();
    conn.run(sql, values, function(err) {
        close();
        if (err) return res.status(500).json(err);
        return res.status(200).json({ message: 'New Student Added', id: this.lastID });
    });
});

// PUT (Update Student)
router.put("/:id", (req, res) => {
    let id = req.params.id;
    let data = req.body;
    let keys = Object.keys(data);
    let values = Object.values(data);
    
    let sets = keys.map(key => `\`${key}\` = ?`).join(", ");
    let sql = `UPDATE \`${table}\` SET ${sets} WHERE id = ?`;
    
    connect();
    conn.run(sql, [...values, id], function(err) {
        close();
        if (err) return res.status(500).json(err);
        return res.status(200).json({ message: 'Student Updated' });
    });
});

module.exports = router;