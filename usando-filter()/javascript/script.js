const produtos = [
    {produto: "Microondas", valor: 400},
    {produto: "Forno", valor: 300},
    {produto: "Mixer", valor: 50},
    {produto: "Talheres", valor: 70},
    {produto: "Copos", valor: 50}
]
const res = produtos
.filter(produto =>  produto.valor >= 100)
.map(Nomeproduto => Nomeproduto.produto)
console.log(res)