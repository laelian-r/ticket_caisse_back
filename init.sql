CREATE TABLE IF NOT EXISTS articles (
	id				INTEGER PRIMARY KEY AUTOINCREMENT,
	article			VARCHAR(255) NOT NULL,
	quantite		INTEGER NOT NULL,
	prix		    INTEGER NOT NULL
);

INSERT INTO articles (article, quantite, prix) VALUES
('Kinder Bueno', 2, 1.50),
('Pâtes', 3, 1.32),
('Steak Haché', 2, 2.40),
('Crème fraîche', 1, 1.09);