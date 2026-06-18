import express from 'express'
import cors from 'cors'
import db from './db/database.js'
import crypto from 'crypto'

const app = express()
const PORT = 5000

// Middleware
app.use(express.json())
app.use(cors())

// API Endpoints
// 2. GET ALL DB TRANSACTION
app.get(`/api/transactions`, (req, res) => {
    const stmt = db.prepare (`
        SELECT * FROM transactions
        ORDER BY createdAt DESC    
    `)

    const transactions = stmt.all()

    res.json(transactions)
})
// 1. GET TRANSACTION BY ID
app.get(`/api/transactions/:id`, (req, res) => {
    const id = req.params.id

    const stmt = db.prepare(`
        SELECT * FROM transactions
        WHERE id = ?
    `)
    const transaction = stmt.get(id)

    res.json(transaction)
})
// 3. POST NEW TRANSACTION
app.post(`/api/transactions`, (req, res) => {
    const { amount, type, category, description } = req.body

    const transaction = {
        id: crypto.randomUUID(),
        amount,
        type,
        category,
        description,
        createdAt: new Date().toISOString()
    }

    const stmt = db.prepare(`
        INSERT INTO transactions (
            id, amount, type, category, description, createdAt
        )
        VALUES (?, ?, ?, ?, ?, ?)    
    `)

    stmt.run(
        transaction.id, 
        transaction.amount, 
        transaction.type, 
        transaction.category, 
        transaction.description, 
        transaction.createdAt
    )

    res.json(transaction)
})
// 4. PATCH TRANSACTION BY ID
app.patch(`/api/transactions/:id`, (req, res) => {
    try{
        const id = req.params.id
        const {amount, type, category, description} = req.body
        console.log({
            id,
            amount,
            type,
            category,
            description,
        })

        const stmt = db.prepare(`
            UPDATE transactions
            SET 
                amount = ?,    
                type = ?,
                category = ?,
                description = ?   
            WHERE id = ?
        `)

        stmt.run(
            amount,
            type,
            category,
            description,
            id
        )

        res.json({
            message: "Transaction updated"
        })
    }
    catch(error){
        console.error(error)

        res.status(500).json({
            error: error.message
        })
    }

})
// 5. DELETE TRANSACTION BY ID
app.delete(`/api/transactions/:id`, (req, res) => {
    const id = req.params.id

    const stmt = db.prepare(`
        DELETE FROM transactions
        WHERE id = ?    
    `)

    stmt.run(id)

    res.json({
        message: "Transaction deleted"
    })
})

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`)
})
