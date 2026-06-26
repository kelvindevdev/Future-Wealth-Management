import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import useTransactions from '../hooks/useTransactions'

import PageContainer from '../../../components/PageContainer'
import BottomNavbar from '../../../components/BottomNavbar'

import Modal from '../../../components/Modal'
import TransactionList from '../components/TransactionList'
import TransactionForm from '../components/TransactionForm'

import Button from '../../../components/Button'


export default function TransactionsPage(){

    const {
        transactions,
        addTransaction,
    } = useTransactions()

    const navigate = useNavigate()

    const [amount, setAmount] = useState("")
    const [type, setType] = useState("")
    const [category, setCategory] = useState("")
    const [description, setDescription] = useState("")

    const [isModalOpen, setIsModalOpen] = useState(false)

    const [toast, setToast] = useState(null)

    function handlePositiveClick(){
        setAmount("")
        setType("")
        setCategory("")
        setDescription("")

        setIsModalOpen(true)
    }
    
    async function handleAddClick(){
        if (
            !amount.trim() ||
            !type.trim() ||
            !category.trim() || 
            !description.trim()
        ){
            setToast({
                variant: "error",
                message: "Please fill all the required field"
            }) 
            return
        }
        try{
            const newTransaction={
                amount,
                type,
                category,
                description
            }

            await addTransaction(newTransaction)

            setToast({
                variant: "success",
                message: "Transaction Added successfully"
            })

            setIsModalOpen(false)
        }
        catch{
            setToast({
                variant: "error",
                message: "Failed to add transaction"
            })
        }
    }

    return(
        <PageContainer>
            <main>
                <h1>Transactions</h1>

                <Button 
                    variant="plus"
                    onClick={() => handlePositiveClick()}
                >
                    +
                </Button>

                <TransactionList 
                    transactions={transactions}
                />
                
                {
                    isModalOpen &&(
                        <Modal
                            title={"Add Transaction"}
                            onClose={() => setIsModalOpen(false)}
                        >
                            <TransactionForm 
                                amount={amount}
                                type={type}
                                category={category}
                                description={description}

                                setAmount={setAmount}
                                setType={setType}
                                setCategory={setCategory}
                                setDescription={setDescription}

                                handleAddClick={handleAddClick}
                                handleSaveClick={null}
                                
                                isEditing={false}
                                toast={toast}
                                clearNotification={() => setToast(null)}
                            />
                        </Modal>
                    )
                }
            </main>

            <BottomNavbar />
        </PageContainer>

    )
}