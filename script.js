const input = document.getElementById("inputTarefa")
const botao = document.getElementById("btnAdicionar")
const lista = document.getElementById("listaTarefas")
const mensagem = document.getElementById("mensagem")

botao.addEventListener("click", () => {

const texto = input.value

if(texto === ""){

mensagem.textContent = "Tarefa vazia!"
mensagem.className = "text-danger fw-bold"

return

}

const li = document.createElement("li")

li.className = "list-group-item"

li.textContent = texto

lista.appendChild(li)

input.value = ""

mensagem.textContent = "Tarefa adicionada!"
mensagem.className = "text-success fw-bold"

})