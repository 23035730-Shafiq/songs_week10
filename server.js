const express = require("express");
const mysql = require("mysql2/promise");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());


const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: Number(process.env.DB_PORT),
};

app.get("/", (req, res) => res.send("Songs API running"));

app.get("/songs", async (req, res) => {
    try {
        const conn = await mysql.createConnection(dbConfig);
        const [rows] = await conn.execute("SELECT * FROM songs ORDER BY song_id DESC");
        await conn.end();
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: String(err) });
    }
});

app.get("/songs/:id", async (req, res) => {
    try {
        const conn = await mysql.createConnection(dbConfig);
        const [rows] = await conn.execute("SELECT * FROM songs WHERE song_id = ?", [req.params.id]);
        await conn.end();
        res.json(rows[0] || {});
    } catch (err) {
        res.status(500).json({ error: String(err) });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("Server running on port", port));
