import Database from 'better-sqlite3'

const db = new Database("./db/transactions.db")

db.exec(`
    CREATE TABLE IF NOT EXISTS transactions (
        id TEXT PRIMARY KEY,
        amount REAL NOT NULL,
        type TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT,
        createdAt TEXT NOT NULL
    )
`)

export default db