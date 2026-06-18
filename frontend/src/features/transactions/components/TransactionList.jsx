import TransactionItem from '../components/TransactionItem'

export default function TransactionList({transactions}){
    // console.log(transactions)
    
    return(
        <ul className={"flex flex-col w-full gap-4 list-none"}>
            {transactions.map(transaction => (
                <li 
                    key={transaction.id}
                >
                    <TransactionItem 
                        transaction={transaction}
                    />
                </li>
            ))}
        </ul>
    )
}