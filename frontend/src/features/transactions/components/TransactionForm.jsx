import ToastNotification from "../../../components/ToastNotification"

export default function TransactionForm({
    amount,
    type,
    category,
    description,

    setAmount,
    setType,
    setCategory,
    setDescription,

    handleAddClick,
    handleSaveClick,

    isEditing,
    toast,
    clearNotification,
}){

    // Style
    const container = "flex flex-col w-full gap-4 border"
    const inputContainer = "flex flex-col"
    const inputStyle = "p-4 border rounded-2xl"

    return(
        <div className={container}>

            <div className={inputContainer}>
                <p>Amount:</p>
                <input 
                    name="Amount field"
                    type="number" 
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="eg. 52000"
                    className={inputStyle} 
                />
            </div>

            <div className={inputContainer}>
                <p>Type</p>
                <input 
                    name="Type field"
                    type="text" 
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    placeholder="eg. Spending / Income"
                    className={inputStyle} 
                />
            </div>

            <div className={inputContainer}>
                <p>Category:</p>
                <input 
                    name="Category field"
                    type="text" 
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    placeholder="eg. Spending / Income"
                    className={inputStyle} 
                />
            </div>

            <div className={inputContainer}>
                <p>Description:</p>
                <textarea 
                    name="Description textarea"
                    type="text" 
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="eg. Spending / Income"
                    className={inputStyle} 
                />
            </div>

            <div>
                <button 
                    onClick={isEditing ? handleSaveClick : handleAddClick}
                    className="border p-4"
                >
                    {isEditing ? "Save" : "Add"}
                </button>
                <button onClick={() => console.log(amount, type, category, description)}>
                    console
                </button>
            </div>

            {/* Toast Notification */}
            { toast &&(
                <ToastNotification 
                    variant= {toast.variant}
                    message={toast.message}
                    clearNotification={clearNotification}
                />
            )}
        </div>
    )
}