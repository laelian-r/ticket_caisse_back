import express from "express";
import Database from "better-sqlite3";
import cors from "cors";

const PORT = process.env.PORT ?? "3000";

const app = express();
const db = new Database("./db.sqlite");

app.use(cors());
app.use(express.json());

app.use(express.json());

app.get("/articles", (req, res) => {
	const rows = db.prepare("SELECT * FROM articles").all();
	res.json(rows);
});

app.post("/articles", (req, res) => {
	const { article, quantite, prix } = req.body;
	const stmt = db.prepare(
		"INSERT INTO articles (article, quantite, prix) VALUES (?, ?, ?)",
	);
	const result = stmt.run(article, quantite, prix);
	res.json({ id: result.lastInsertRowid });
});

app.listen(PORT, () => console.log("Serveur démarré sur le port " + PORT));
