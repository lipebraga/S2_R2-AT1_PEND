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

li.className = "list-group-item d-flex align-items-center gap-3"

const checkbox = document.createElement("input")

checkbox.type = "checkbox"

const span = document.createElement("span")

span.textContent = texto

checkbox.addEventListener("change", () => {

if(checkbox.checked){

span.classList.add("tarefa-concluida")

}else{

span.classList.remove("tarefa-concluida")

}

})

const btnRemover = document.createElement("button")

btnRemover.textContent = "Remover"
btnRemover.className = "btn btn-danger btn-sm ms-auto"

btnRemover.addEventListener("click", () => {

li.remove()

})

li.appendChild(checkbox)
li.appendChild(span)
li.appendChild(btnRemover)

lista.appendChild(li)

input.value = ""

mensagem.textContent = "Tarefa adicionada!"
mensagem.className = "text-success fw-bold"

})