import { AiFillPlusCircle } from "react-icons/ai";

export default function Button({
    variant,
    onClick,
    children,
}){
    const baseStyle = "flex justify-center items-center px-4 py-2"
    const variants = {
        plus : {
            icon: <AiFillPlusCircle />,
            className: "fixed bottom-[200px] right-[32px] w-[64px] h-[64px] text-2xl text-white border rounded-[16px] bg-black",
        }
    }
    const currentVariant= variants[variant]

    return(
        <button 
            onClick={onClick}
            className={`${baseStyle} ${currentVariant.className}`}
        >
            {children}
        </button>
    )
}