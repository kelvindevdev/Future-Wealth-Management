import fetchApi from './helper'

const url = "http://localhost:5000/api/transactions"

export function getDbTransactionByIdApi(id){
    return fetchApi(`${url}/${id}`, {
        method: 'GET'
    })
}

export function getDbTransactionsApi(){
    return fetchApi(url, {
        method: 'GET'
    })
}

export function postDbTransactionApi(transaction){
    return fetchApi(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transaction)
    })
    console.log(transaction)
}

export function patchDbTransactionApi(id, transaction){
    return fetchApi(`${url}/${id}`, {
        method: 'PATCH',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(transaction)
    })
}

export function deleteDbTransactionApi(id){
    return fetchApi(`${url}/${id}`, {
        method: 'DELETE',
    })
}