import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';

import useTransactions from '../hooks/useTransactions'

import { getDbTransactionByIdApi } from '../api/transactions'

import PageContainer from '../../../components/PageContainer'
import BottomNavbar from '../../../components/BottomNavbar';

import Modal from '../../../components/Modal'
import TransactionForm from '../components/TransactionForm'

export default function TransactionDetailPage(){
    const {
        getTransactionById,

        deleteTransaction,
        updateTransaction,
    } = useTransactions()

    const navigate = useNavigate()
    const { id } = useParams()
    
    const [transactionDetail, setTransactionDetail] = useState(null)

    const [amount, setAmount] = useState("")
    const [type, setType] = useState("")
    const [category, setCategory] = useState("")
    const [description, setDescription] = useState("")

    const [isModalOpen, setIsModalOpen] = useState(false)

    useEffect(() => {
        async function getTransactionDetail(){
            const dbTransaction = await getTransactionById(id)
            setTransactionDetail(dbTransaction)
        }
        getTransactionDetail()
    }, [id])


    function handleEditClick(){
        setAmount(transactionDetail.amount)
        setType(transactionDetail.type)
        setCategory(transactionDetail.category)
        setDescription(transactionDetail.description)

        setIsModalOpen(true)
    }

    async function handleSaveClick(){
        await updateTransaction(id, {
            amount,
            type,
            category,
            description,
        })

        const updatedTransaction = await getTransactionById(id)
        
        setTransactionDetail(updatedTransaction)

        setIsModalOpen(false)
    }

    async function handleDeleteClick(){
        await deleteTransaction(id)
        navigate("/transactions")
    }

    if (!transactionDetail) {
        return <p>Loading</p>
    }
    return(

        <PageContainer className={""}>

            {
                isModalOpen && (
                    <Modal
                        title="Transaction Form"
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

                            handleAddClick={null}
                            handleSaveClick={handleSaveClick}

                            isEditing={true}
                        />
                    </Modal>
                )
            }

            <BottomNavbar />

            <h1>Transaction</h1>

            <dl className="flex flex-col gap-4">
                <div>
                    <dt className="font-bold">Amount:</dt>
                    <dd>{transactionDetail.amount}</dd>
                </div>

                <div>
                    <dt className="font-bold">Type:</dt>
                    <dd>{transactionDetail.type}</dd>
                </div>

                <div>
                    <dt className="font-bold">Category:</dt>
                    <dd>{transactionDetail.category}</dd>
                </div>

                <div>
                    <dt className="font-bold">Date:</dt>
                    <dd>{transactionDetail.createdAt}</dd>
                </div>
            </dl>

            <div className="flex gap-4">
                <button 
                    onClick={() => handleEditClick()}
                    className="border p-4"
                > 
                    Edit
                </button>
                <button 
                    onClick={() => handleDeleteClick()}
                    className="border p-4"
                >
                    Delete
                </button>
            </div>

        </PageContainer>
    )
}