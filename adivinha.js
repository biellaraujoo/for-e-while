alert("Boa Tarde !!")
alert("Tente adivinhar o número que eu escolhi")
const numero = 16
for (tentativas = 3; tentativas >= 1; tentativas = tentativas - 1) {
    let tentativa = Number(prompt("Qual o número escolhido?"))
    if (tentativa === numero) {
        alert("Acertou, Parabéns !!")
        break
    } else {
        alert("Você errou 😢")
    }
}