const input = document.getElementById("inputTarefa")
const botao = document.getElementById("btnAdicionar")
const lista = document.getElementById("listaTarefas")

botao.addEventListener("click", () => {

const texto = input.value

const li = document.createElement("li")

li.className = "list-group-item d-flex justify-content-between"

li.textContent = texto

const btnRemover = document.createElement("button")

btnRemover.textContent = "Remover"
btnRemover.className = "btn btn-danger btn-sm"

btnRemover.addEventListener("click", () => {

li.remove()

})

li.appendChild(btnRemover)

lista.appendChild(li)

input.value = ""

})