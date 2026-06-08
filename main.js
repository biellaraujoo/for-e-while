alert("Boa tarde!!")
alert("Preciso de 4 notas suas para te dar a média final.")


let Html = Number(prompt("Qual sua nota de HTML ?"))
let CSS = Number(prompt("Qual sua nota de CSS ?"))
let JS = Number(prompt("Qual sua nota de JS ?"))
let GIT = Number(prompt("Qual sua nota de GIT ?"))

let media = (Html + CSS + JS + GIT) / 4
if (media >= 7) {
    alert("Aprovado")
} else if (media >= 5) {
    alert("Aprovado pelo conselho")
}
else {
    alert("Reprovado")
}