import { useNavigate } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import { id } from 'date-fns/locale'

export default function TransactionItem({transaction}){
    const navigate = useNavigate()

    const formattedAmount = new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
    }).format(Number(transaction.amount))

    const relativeDate = formatDistanceToNow(
        new Date(transaction.createdAt),
        {
            addSuffix: true,
        }
    )

    return(
        <article
            className={"flex flex-col px-8 py-4 gap-2 rounded-2xl border-2"}
            onClick={() => navigate(`/transactions/${transaction.id}`)}
        >
            <div 
                className={"flex justify-between items-center"}
            >
                <h3>{transaction.category}</h3>
                <h3>{formattedAmount}</h3>
            </div>
            <p>{transaction.description}</p>
            <time
                dateTime={transaction.createdAt}
                className={"text-gray-500"}
            >
                {relativeDate}
            </time>

        </article>
    )
}