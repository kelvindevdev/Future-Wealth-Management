export default function PageContainer({
    children
}){
    const container = "flex flex-col min-h-screen w-full px-8 pb-50 gap-8"

    return(
        <div className={container}>
            {children}
        </div>
    )
}