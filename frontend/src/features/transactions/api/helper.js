async function fetchApi(url, options={}){
    const res = await fetch(url, options)

    const data = res.json()

    if (!res.ok){
        throw new Error(data.error || "Request failed")
    }

    return data
}

export default fetchApi