export default function Modal({
    children,
    onClose,
    title,
}){
    // style
    const container = "fixed inset-0 left-0 right-0 z-100 flex flex-col items-center bg-black/50"
    
    const container_child = "w-full max-w-lg mx-8 my-8 bg-white rounded-xl shadow-xl p-6"
    const header = "flex justify-between items-center w-full"
    const close_btn = "border-none text-red-500"

    const container_content = ""

    return(
        <div className={container}>

            <div className={container_child}>

                <div className ={header}>
                    <h2>{title}</h2>
                    <button 
                        className={close_btn}
                        onClick={() => onClose()}
                    >
                        x
                    </button>
                </div>

                <div className={container_content}>
                    {children}
                </div>

            </div>

        </div>
    )
}