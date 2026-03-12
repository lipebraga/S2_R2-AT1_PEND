const botao = document.getElementById("btnMostrar")
const input = document.getElementById("inputNome")
const mensagem = document.getElementById("mensagem")

botao.addEventListener("click", function(){

    const nome = input.value

    mensagem.textContent = "Olá " + nome + " seja bem vindo!"

})