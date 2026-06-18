import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import useTransactions from '../hooks/useTransactions'

import PageContainer from '../../../components/PageContainer'
import BottomNavbar from '../../../components/BottomNavbar'

import Modal from '../../../components/Modal'
import TransactionList from '../components/TransactionList'
import TransactionForm from '../components/TransactionForm'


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

    function handlePositiveClick(){
        setAmount("")
        setType("")
        setCategory("")
        setDescription("")

        setIsModalOpen(true)
    }
    
    async function handleAddClick(){
        const newTransaction={
            amount: amount,
            type: type,
            category: category,
            description: description,
        }

        await addTransaction(newTransaction)
        setIsModalOpen(false)
    }

    return(
        <PageContainer>
            <h1>Transactions</h1>
            <button 
                onClick={() => handlePositiveClick()}
                className="border"
            >
                +
            </button>

            <main>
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
                            />
                        </Modal>
                    )
                }


                <TransactionList 
                    transactions={transactions}
                />
            </main>

            <BottomNavbar />
        </PageContainer>

    )
}