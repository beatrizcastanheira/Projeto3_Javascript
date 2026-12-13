
// O computador escolhe um número aleatório entre 1 e 20
let numeroSecreto = Math.floor(Math.random() * 20) + 1;

// Variáveis que controlam o jogo
let numeroEscolhido = 0;
let tentativas = 0;
let historico = [];
let jogoTerminado = false;

// Função que verifica o número introduzido
function verificarNumero() {

    // Vai buscar o número escrito pelo jogador
    let resposta = document.getElementById("palpite").value;
    numeroEscolhido = Number(resposta);

    // Verifica se o número é válido
    if (resposta === "" || !Number.isInteger(numeroEscolhido) ||
        numeroEscolhido < 1 || numeroEscolhido > 20) {

        document.getElementById("mensagem").textContent =
            "Escreve um número inteiro entre 1 e 20!";

        return;
    }

    // Impede novas tentativas depois do fim do jogo
    if (jogoTerminado) {
        return;
    }

    // Regista a tentativa
    tentativas++;
    historico.push(numeroEscolhido);

    // Verifica se o jogador acertou
    if (numeroEscolhido === numeroSecreto) {

        document.getElementById("mensagem").textContent =
            "Parabéns! Descobriste o número!";

        jogoTerminado = true;

    } else if (numeroEscolhido < numeroSecreto) {

        document.getElementById("mensagem").textContent =
            "O número secreto é maior!";

    } else {

        document.getElementById("mensagem").textContent =
            "O número secreto é menor!";
    }

    // Atualiza o contador de tentativas
    document.getElementById("tentativas").textContent =
        "Tentativas: " + tentativas + " / 5";

    // Verifica se o jogador esgotou as tentativas
    if (tentativas === 5 && !jogoTerminado) {

        document.getElementById("mensagem").textContent =
            "Fim do jogo! O número era " + numeroSecreto;

        jogoTerminado = true;
    }

    // Atualiza o histórico utilizando o ciclo while
    atualizarHistorico();

    // Bloqueia o botão quando o jogo termina
    if (jogoTerminado) {
        document.getElementById("botaoAdivinhar").disabled = true;
    }

    // Limpa o campo para a próxima tentativa
    document.getElementById("palpite").value = "";
}


// Função que percorre o histórico de tentativas
function atualizarHistorico() {

    let texto = "Histórico: ";
    let i = 0;

    // O ciclo percorre todos os números guardados no histórico
    while (i < historico.length) {

        texto += historico[i];

        if (i < historico.length - 1) {
            texto += ", ";
        }

        i++;
    }

    document.getElementById("historico").textContent = texto;
}


// Função para reiniciar o jogo
function reiniciarJogo() {

    let jogarNovamente;

    // O ciclo do...while valida a resposta do jogador
    do {

        jogarNovamente = prompt(
            "Queres jogar novamente? Escreve sim ou não."
        );

        // Se o jogador cancelar, considera-se que não quer jogar
        if (jogarNovamente === null) {
            jogarNovamente = "não";
        } else {
            jogarNovamente = jogarNovamente.toLowerCase().trim();
        }

    } while (jogarNovamente !== "sim" && jogarNovamente !== "não");

    // Se a resposta for sim, começa uma nova partida
    if (jogarNovamente === "sim") {

        numeroSecreto = Math.floor(Math.random() * 20) + 1;

        tentativas = 0;
        numeroEscolhido = 0;
        historico = [];
        jogoTerminado = false;

        document.getElementById("mensagem").textContent =
            "Novo jogo! Tenta descobrir o número.";

        document.getElementById("tentativas").textContent =
            "Tentativas: 0 / 5";

        document.getElementById("historico").textContent =
            "Histórico: ainda sem tentativas.";

        document.getElementById("palpite").value = "";

        document.getElementById("botaoAdivinhar").disabled = false;

    } else {

        document.getElementById("mensagem").textContent =
            "Obrigado por jogares!";
        
        jogoTerminado = true;
        document.getElementById("botaoAdivinhar").disabled = true;
    }
}
