import readline from "node:readline/promises"

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const numero = Math.floor(Math.random() * 10) + 1;

console.log("Bem vindo ao jogo Qual é o número");

while (true) {
    let inputNumber = await rl.question("Digite um número de 1 a 10: ")
    inputNumber = parseInt(inputNumber);

    console.log(`Você escolheu o número ${inputNumber}`);    
    if(inputNumber === numero){
        console.log("Acertou Mizeravi!");
        break;
    }

    if (inputNumber < numero) {
        console.log("Putz, não foi dessa vez!");
        console.log(`O número é maior que ${inputNumber}.`);
    }
    if (inputNumber > numero) {
        console.log("Putz, não foi dessa vez!");
        console.log(`O número é menor que ${inputNumber}.`);
    }
}
rl.close();
