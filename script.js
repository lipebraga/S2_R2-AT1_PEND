const input = document.getElementById("inputTarefa")
const botao = document.getElementById("btnAdicionar")
const lista = document.getElementById("listaTarefas")

botao.addEventListener("click", () => {

const texto = input.value

const li = document.createElement("li")

li.className = "list-group-item d-flex align-items-center gap-3"

const checkbox = document.createElement("input")

checkbox.type = "checkbox"

const span = document.createElement("span")

span.textContent = texto

checkbox.addEventListener("change", () => {

if(checkbox.checked){

span.style.textDecoration = "line-through"

}else{

span.style.textDecoration = "none"

}

})

const btnRemover = document.createElement("button")

btnRemover.textContent = "Remover"
btnRemover.className = "btn btn-danger btn-sm"

btnRemover.addEventListener("click", () => {

li.remove()

})

li.appendChild(checkbox)
li.appendChild(span)
li.appendChild(btnRemover)

lista.appendChild(li)

input.value = ""

})