function contagemFor() {
    let numero, contador, mensagem = "";

    numero = prompt("Contagem até 500, digite um número menor que 500 para saber se é par ou impar: ");

    for (contador = numero; contador <= 500; contador++) {

        if (contador % 2 === 0) {
            mensagem = mensagem + contador + " - Par! \n";
        } else {
            mensagem = mensagem + contador + " - Ímpar! \n";
        }
    }

    alert(mensagem);

}

function contagemWhile() {
    let numero, contador, mensagem = "";

    numero = parseInt(prompt("Contagem até 500, digite um número menor que 500 para saber se é par ou impar: "));
    
    contador = numero;

    while (contador <= 500) {
        if (contador % 2 === 0){
            mensagem = mensagem + contador + " - Par! \n";
        } else {
            mensagem = mensagem + contador + " - Ímpar! \n";
        }
        contador = contador + 1;
    }
    alert(mensagem);
}

function contagemDO() {
    let numero, contador, mensagem = "";

    numero = parseInt(prompt("Contagem até 500, digite um número menor que 500 para saber se é par ou impar: "));
    
    contador = numero;

    do {
        if (contador % 2 ===0){
            mensagem = mensagem + contador + " - Par! \n";
        } else {
            mensagem = mensagem + contador + " - Ímpar! \n";
        }
        contador = contador + 1;
    } while (contador <= 500);

    alert(mensagem);
}

function taboada(){
    let numero, contador, mensagem = "";
    
    numero = prompt("Digite o número desejado para a taboada: ");

    while (numero <= 0) {
        alert("Número inválido! Escolha outro!: ")
        numero = prompt("Digite o número desejado para a taboada: ");
    } 

    for (contador = 1; contador <= 10; contador ++) {
        mensagem += `${numero}x${contador}=${numero*contador}\n`
    }

    alert(mensagem);
}

function iniciofim(){
    let numeroUm, numeroDois, contador, mensagem = "";

    numeroUm = parseInt(prompt("Digite o primeiro número: "));
    numeroDois = parseInt(prompt("Digite o outro número que seja diferente do primeiro: "));

    while (numeroUm === numeroDois) {
        numeroUm = parseInt(prompt("Digite números diferentes! Digite o primeiro número: "));
        numeroDois = parseInt(prompt("Digite o segundo número: "));
    } if (numeroUm > numeroDois) {
        for (contador = numeroUm; contador >= numeroDois; contador --){
            if (contador === numeroDois) {
                mensagem += `${contador} - FIM! \n`;
            } else if (contador === numeroUm) {
                mensagem += `${contador} - INÍCIO! \n`;
            } else {
                mensagem += `${contador}\n`;
            }
        }
    } else {
        for (contador = numeroUm; contador <= numeroDois; contador ++ ){
            if (contador === numeroUm) {
                mensagem += `${contador} - INÍCIO! \n`;
            } else if (contador === numeroDois) {
                mensagem += `${contador} - FIM! \n`;
            } else {
                mensagem += `${contador}\n`
            }
        }
    }

    alert(mensagem);
}