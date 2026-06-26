import { useState, useEffect } from 'react';

import {
    getDbTransactionsApi,
    getDbTransactionByIdApi,
    postDbTransactionApi,
    patchDbTransactionApi,
    deleteDbTransactionApi,
} from '../api/transactions'

export default function useTransactions(){
    const [transactions, setTransactions] = useState([])
    const [loading, setLoading] = useState(null)
    const [error, setError] = useState(null)

    useEffect(() => {
        async function getDbTransactions(){
            try{
                const dbTransactions = await getDbTransactionsApi()
                setTransactions(dbTransactions)
            }
            catch(error){
                setError(error.message)
            }
        }
        getDbTransactions()
    }, [])

    async function getTransactionById(id){
        try{
            return await getDbTransactionByIdApi(id)
        }
        catch(error){
            setError(error.message)
        }
    }

    async function addTransaction({amount, type, category, description}){
        if (!amount.trim() || !type.trim() || !category.trim() || !description.trim()) {
            console.error("Please Input all required fields")
            setError("Please fill all required fields")
            return
        }

        const prevTransactions = [...transactions]

        const optimisticTransaction = {
            id: crypto.randomUUID(),
            amount: Number(amount),
            type: type,
            category: category,
            description: description,
            createdAt: new Date().toISOString(),
        }

        setTransactions(prev => [
            ...prev, optimisticTransaction
        ])

        try{
            await postDbTransactionApi(optimisticTransaction)
            const dbTransactions = await getDbTransactionsApi()
            setTransactions(dbTransactions)
        }
        catch(error){
            setError(error.message)
            setTransactions(prevTransactions)
        }
    }

    async function deleteTransaction(id){
        const prevTransactions = [...transactions]

        setTransactions(prev =>
            prev.filter(transaction => transaction.id !== id)
        )
        try{
            await deleteDbTransactionApi(id)
        }
        catch(error){
            setError(error.message)
            setTransactions(prevTransactions)
        }
    }

    async function updateTransaction(id, transaction){
        const prevTransactions = [...transactions]
        
        setTransactions(prev => 
            prev.map(t => t.id === id
                ? transaction
                : t
            )
        )

        try{
            await patchDbTransactionApi(id, transaction)
        }
        catch(error){
            setError(error.message)
            setTransactions(prevTransactions)
        }
    }

    return {
        transactions,

        getTransactionById,
        addTransaction,
        deleteTransaction,
        updateTransaction,

        loading,
        error,
    }
}
