const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./university.db", (err) => {
  if (err) {
    return console.error("Error creating database:", err.message);
  }
  console.log("Connected to university.db database.");
});

db.run(`
  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    courseCode TEXT,
    title TEXT,
    credits INTEGER,
    description TEXT,
    semester TEXT
  )
`, (err) => {
  if (err) {
    return console.error("Error creating courses table:", err.message);
  }
  console.log("Courses table created successfully.");
});

db.close((err) => {
  if (err) {
    return console.error("Error closing database:", err.message);
  }
  console.log("Database connection closed.");
});