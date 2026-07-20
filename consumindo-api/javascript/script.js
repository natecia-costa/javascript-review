const URL = "https://jsonplaceholder.typicode.com/users"

async function chamarApi() {    
    try {
        const resp = await fetch(URL)
        const dados = await resp.json()
        const nomes = dados.map(usuario => usuario.name)
        console.log(nomes)
    }catch (erro) {
        console.log("Erro: ", erro)
    }
}
chamarApi()