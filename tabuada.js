alert("Boa tarde !!!")
let numero = Number(prompt("me um número que te darei a tabuda desse número"))
console.log(numero)
for(let valor = 1; valor<=10; valor = valor + 1) {
    let resultado = valor*numero
    console.log(`${numero} x ${valor} = ${resultado}`)
}