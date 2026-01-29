const valor = document.querySelector(".preco");
console.log(valor)

function valorDeCompra() {
  fetch("https://blockchain.info/ticker")
    .then((response) => response.json())
    .then((dados) => {
      valor.innerText = dados.BRL.buy.toLocaleString("pt-br", {
        style: "currency",
        currency: "BRL",  
      }) + 
      " • Atualizado às " + 
        new Date().toLocaleTimeString("pt-BR")
    })
    .catch((erro) =>{
      console.log('Erro ao buscar Bitcoin:', erro)
      valor.innerText = "Erro ao carregar"
    })
}

setInterval(valorDeCompra, 5000);
valorDeCompra();
