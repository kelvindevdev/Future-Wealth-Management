import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { format } from 'date-fns';

import useTransactions from '../hooks/useTransactions'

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
    useEffect(() => {
        async function getTransactionDetail(){
            const dbTransaction = await getTransactionById(id)

            console.log("dbTransaction:", dbTransaction)
            setTransactionDetail(dbTransaction)
        }
        getTransactionDetail()
    }, [id])

    const [amount, setAmount] = useState("")
    const [type, setType] = useState("")
    const [category, setCategory] = useState("")
    const [description, setDescription] = useState("")

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [toast, setToast] = useState(null)

    if (!transactionDetail) {
        return <p>Loading</p>
    }

    const formattedAmount = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(Number(transactionDetail.amount))

    const formattedDateTime = format(
        new Date(transactionDetail.createdAt), 
        'd MMMM yyyy - hh:mm a'
    )

    function handleEditClick(){
        setAmount(transactionDetail.amount)
        setType(transactionDetail.type)
        setCategory(transactionDetail.category)
        setDescription(transactionDetail.description)

        setIsModalOpen(true)
    }

    async function handleSaveClick(){
        if (
            !amount.trim() ||
            !type.trim() ||
            !category.trim() ||
            !description.trim()
        ){
            setToast({
                variant: "Error",
                message: "Please fill all the required field"
            })
            return
        }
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
                            toast={toast}
                            clearNotification={() => setToast(null)}
                        />
                    </Modal>
                )
            }

            <BottomNavbar />

            <h1>Transaction</h1>

            <dl className="flex flex-col gap-4">
                <div>
                    <dt className="font-bold">Amount:</dt>
                    <dd>{formattedAmount}</dd>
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
                    <dd>{formattedDateTime}</dd>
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