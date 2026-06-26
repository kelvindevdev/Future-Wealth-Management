import { useEffect } from 'react';
import { FaCheckCircle } from "react-icons/fa";
import { FaExclamation } from "react-icons/fa";

export default function ToastNotification({
    variant,
    message,
    clearNotification,
}){
    const baseStyle = "fixed top-4 right-4 z-50 flex items-center gap-4 px-4 py-3 rounded-lg shadow-lg"
    const variants = {
        success: {
            icon: <FaCheckCircle />, 
            className: "bg-green-500 text-white"
        },
        error: {
            icon: <FaExclamation />,
            className: "bg-red-500 text-white"
        }
    }

    const currentVariant = variants[variant]

    useEffect(() => {
        const timer = setTimeout(()  => {
            clearNotification()
        }, 4000)
    }, [message])
    return(
        <div className={`${baseStyle} ${currentVariant.className}`}>
                <span>{currentVariant.icon}</span>
                <span>{message}</span>
        </div>
    )
}