const input = document.getElementById("inputNome")
const botao = document.getElementById("btnMostrar")
const mensagem = document.getElementById("mensagem")

botao.addEventListener("click", () => {

const nome = input.value

mensagem.textContent = "Olá, " + nome

})
