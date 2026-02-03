let fullName = "Daniel Maciel Benício"

console.log(fullname.split(" "))
let arrayString = fullname.split(" ")
console.table(arrayString)

let ArrayCount = arrayString.length
console.log(ArrayCount);

let name = arrayString[0]
let lastName = arrayString[ArrayCount - 1]

// function Welcome() {
//     console.log("Welcome! Dentro da função")
// }
// Welcome()

// function WelcomeComParams(name) {
// console.log(`Olá ${name}`);
// }
// WelcomeComParams("Welcome")

function NomeCompleto(fullName) {
    let arrayString = fullName.split(" ")
    let firstName = arrayString[0]
    let lastName = arrayString[arrayString.length - 1]

    console.log(`Olá, ${firstName}, ${lastName}`)
}
NomeCompleto("Cleo Santos de Jesus Silva Machado")
NomeCompleto("Daniel Maciel")
NomeCompleto("José Ribeiro Macedo")