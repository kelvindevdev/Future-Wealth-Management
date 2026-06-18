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

    useEffect(() => {
        async function getDbTransactions(){
            try{
                const dbTransactions = await getDbTransactionsApi()
                setTransactions(dbTransactions)
            }
            catch(error){
                console.error(error)

            }
        }
        getDbTransactions()
    }, [])

    async function getTransactionById(id){
        return await getDbTransactionByIdApi(id)
    }

    async function addTransaction({amount, type, category, description}){
        if (!amount || !type || !category || !description) {
            console.error("Please Input all required fields")
            return
        }

        const prevTransactions = [...transactions]

        const optimisticTransaction = {
            id: crypto.randomUUID(),
            amount: amount,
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
            console.error(error)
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
            console.error(error)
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
            console.error(error)
            setTransactions(prevTransactions)
        }
    }

    return {
        transactions,

        getTransactionById,
        
        addTransaction,
        deleteTransaction,
        updateTransaction,
    }

}
