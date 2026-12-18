
// Função que inicia o jogo
function iniciarJogo() {

    let jogarNovamente;

    // O jogo repete-se enquanto o jogador responder "sim"
    do {

        // O computador escolhe um número entre 1 e 20
        let numeroSecreto = Math.floor(Math.random() * 20) + 1;

        let tentativas = 0;
        let acertou = false;

        // O ciclo repete-se enquanto houver tentativas
        while (tentativas < 5 && acertou === false) {

            let resposta = prompt("Escolhe um número entre 1 e 20:");

            // Verifica se o jogador cancelou
            if (resposta === null) {
                break;
            }

            let numero = Number(resposta);

            if (numero < 1 || numero > 20 ||
                resposta.trim() === "" ||
                !Number.isInteger(numero)) {

                alert("Introduz um número inteiro entre 1 e 20!");

            } else {

                tentativas++;

                if (numero === numeroSecreto) {

                    alert("Parabéns! Acertaste!");
                    acertou = true;

                } else if (numero < numeroSecreto) {

                    alert("O número secreto é maior!");

                } else {

                    alert("O número secreto é menor!");
                }
            }
        }

        // Verifica se o jogador perdeu
        if (acertou === false && tentativas === 5) {
            alert("Fim do jogo! O número era " + numeroSecreto);
        }

        // Pergunta se o jogador quer repetir
        do {
            jogarNovamente = prompt("Queres jogar novamente? Escreve sim ou não.");

            if (jogarNovamente !== null) {
                jogarNovamente = jogarNovamente.toLowerCase().trim();
            }

        } while (jogarNovamente !== "sim" &&
                 jogarNovamente !== "não" &&
                 jogarNovamente !== null);

    } while (jogarNovamente === "sim");

    document.getElementById("mensagem").textContent =
        "Obrigado por jogares!";
}
