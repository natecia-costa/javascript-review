const URL = "https://jsonplaceholder.typicode.com/users"

async function chamarApi() {    
    try {
        const resp = await fetch(URL)
        const dados = await resp.json()
        console.log(dados)
    }catch (erro) {
        console.log("Erro: ", erro)
    }
}
chamarApi()