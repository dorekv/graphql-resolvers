import db from "./db.js";

const sql = `
    BEGIN;

    CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT,
    author TEXT,
    text TEXT
    );  

    CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    postId INTEGER NOT NULL,
    text TEXT NOT NULL,
    FOREIGN KEY (postId) REFERENCES posts(id)
    );

    COMMIT;
`;

try {
    db.exec(sql);
    console.log("Database schema created successfully.");
} catch (error) {
    console.error("Error creating database schema:", error);
}