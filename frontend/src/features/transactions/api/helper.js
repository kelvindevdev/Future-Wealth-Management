async function fetchApi(url, options={}){
    try{
        const res = await fetch(url, options)
        return res.json()
    }
    catch(error){
        console.error(error)
        console.log("Server error")
    }
}

export default fetchApi