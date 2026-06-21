const readline = require("node:readline")

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const numero = 10;

console.log("Bem vindo ao jogo Qual é o número");

console.log("Digite um número de 1 a 10");
rl.question("Digite um número de 1 a 10: ", input => {
    const inputNumber = parseInt(input)
    console.log(`Você escolheu o número ${input}`);
    if(inputNumber === numero){
        console.log("Acertou Mizeravi!");
    }

    if (inputNumber < numero) {
        console.log("Putz, não foi dessa vez!");
        console.log(`O número é maior que ${input}.`);
    }
    if (inputNumber > numero) {
        console.log("Putz, não foi dessa vez!");
        console.log(`O número é menor que ${input}.`);
    }
    rl.close()
})

