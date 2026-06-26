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

// 1. GET ALL DB TRANSACTION
app.get(`/api/transactions`, (req, res) => {
    try{
        const stmt = db.prepare (`
            SELECT * FROM transactions
            ORDER BY createdAt DESC    
        `)

        const transactions = stmt.all()

        res.status(200).json(transactions)
    }
    catch(error){
        console.error(error)

        res.status(500).json({
            error: "Failed to fetch transactions"
        })
    }
})

// 2. GET TRANSACTION BY ID
app.get(`/api/transactions/:id`, (req, res) => {
    try{
        const id = req.params.id

        const stmt = db.prepare(`
            SELECT * FROM transactions
            WHERE id = ?
        `)

        const transaction = stmt.get(id)

        if (!transaction){
            return res.status(404).json({
                error: "Transaction not found"
            })
        }

        res.status(200).json(transaction)   
    }
    catch(error){
        console.error(error)

        res.status(500).json({
            error: "Failed to fetch transaction"
        })
    }
})

// 3. POST NEW TRANSACTION
app.post(`/api/transactions`, (req, res) => {
    const { amount, type, category, description } = req.body
    const parsedAmount = Number(amount)
    
    if (
        !amount ||
        !type ||
        !category ||
        !description
    ){
        return res.status(400).json({
            error: "Failed to add transaction. Please fill all the form field"
        })
    }

    if (Number.isNaN(parsedAmount)){
        return res.status(400).json({
            error: "amount dataType is invalid"
        })
    }

    try{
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

        res.status(201).json(transaction)
    }
    catch(error){
        console.error(error)

        res.status(500).json({
            error: "Failed to add transaction"
        })
    }
})

// 4. PATCH TRANSACTION BY ID
app.patch(`/api/transactions/:id`, (req, res) => {
    const id = req.params.id
    const {amount, type, category, description} = req.body

    if (
        !amount.trim() ||
        !type.trim() ||
        !category.trim() ||
        !description.trim()
    ){
        return res.status(400).json({
            error: "Failed to add transaction. Please fill all the form field"
        })
    }

    if (Number.isNaN(amount)){
        return res.status(400).json({
            error: "amount dataType is invalid"
        })
    }
    
    console.log({
        id,
        amount,
        type,
        category,
        description,
    })

    try{
        const stmt = db.prepare(`
            UPDATE transactions
            SET 
                amount = ?,    
                type = ?,
                category = ?,
                description = ?   
            WHERE id = ?
        `)

        const result = stmt.run(
            amount,
            type,
            category,
            description,
            id
        )

        if (result.changes === 0){
            return res.status(404).json({
                error: "Transaction not found"
            })
        }

        res.status(200).json({
            message: "Transaction updated"
        })
    }
    catch(error){
        console.error(error)

        res.status(500).json({
            error: "Failed to update transaction"
        })
    }
})

// 5. DELETE TRANSACTION BY ID
app.delete(`/api/transactions/:id`, (req, res) => {
    const id = req.params.id

    try{
        const stmt = db.prepare(`
            DELETE FROM transactions
            WHERE id = ?    
        `)

        const result = stmt.run(id)

        if (result.changes === 0){
            return res.status(404).json({
                error: "Transaction not found"
            })
        }

        res.status(200).json({
            message: "Transaction deleted"
        })
    }
    catch(error){
        console.error(error)

        res.status(500).json({
            error: "Failed to delete transaction"
        })
    }
})

app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`)
})
