const express = require("express");
const cors = require("cors");
const sqlite = require("sqlite3").verbose();
const app = express();

app.use(cors());
app.use(express.json());

const db = new sqlite.Database("./movies.db");

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS favorite_movies(
        id INTEGER PRIMARY KEY,
        name TEXT,
        date TEXT,
        rate REAL,
        desc TEXT,
        image TEXT,
        popularity REAL)`);
});

app.get("/", (req, res) => {
    db.all("SELECT * FROM favorite_movies", (err, rows) => {
        if (err) res.status(500).json({ message: "Retrieving data failed." });
        else res.json(rows);
    })
});

app.post("/", (req, res) => {
    const { id, name, date, rate, desc, image, popularity } = req.body;
    const newMovie = { id: id, name: name, date: date, rate: rate, desc: desc, image: image, popularity: popularity };
    if (!newMovie) {
        res.status(400).json({ message: "Invalid movie entry." });
    }

    const stmt = db.prepare(`INSERT INTO favorite_movies(id, name, date, rate, desc, image, popularity) VALUES (?, ?, ?, ?, ?, ?, ?)`);
    stmt.run(id, name, date, rate, desc, image, popularity, function (err) {
        if (err) res.status(500).json({ message: "Inserting movie failed." })
        else res.status(201).json(newMovie);
    })
    stmt.finalize();
});

app.delete("/favorite_movies/:id", (req, res) => {
    const id = parseInt(req.params.id);

    db.get("SELECT * FROM favorite_movies WHERE id = ?", [id], (err, row) => {
        if (err || !row) {
            res.status(404).json({ message: "Movie could not be found." });
            return;
        }

        db.run("DELETE FROM favorite_movies WHERE id = ?", [id], function (err) {
            if (err) res.status(500).json({ message: "Deleting movie failed." });
            else res.status(200).json({ message: "Movie deleted", id });
        });
    })
});


app.listen(5000, () => {
    console.log("http://localhost:5000");
})
