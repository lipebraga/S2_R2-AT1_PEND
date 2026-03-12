const input = document.getElementById("inputItem")
const botao = document.getElementById("btnAdicionar")
const lista = document.getElementById("lista")

botao.addEventListener("click", () => {

const texto = input.value

const li = document.createElement("li")

li.className = "list-group-item"

li.textContent = texto

lista.appendChild(li)

input.value = ""

})