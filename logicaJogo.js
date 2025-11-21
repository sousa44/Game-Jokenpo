class Jokenpo {
  constructor() {
    this.valores = [];
  }
  listarJogadas() {
    let jogadas = document.querySelectorAll(".jogadas");

    jogadas.forEach((item) => {
      item.addEventListener("click", () => {
        const jogador = item.dataset;

        const computador = this.jogadasAleatorias();

        // atualizar imagens
        const resultadoImagem = document.getElementById("resultado");

        if (computador.value == "punho fechado") {
          resultadoImagem.style.backgroundImage = "url('mao.png')";
          resultadoImagem.style.backgroundSize = "cover";

        } else if (computador.value == "dedos cruzados") {
          resultadoImagem.style.backgroundImage = "url('dedos-cruzados.png')";
          resultadoImagem.style.backgroundSize = "cover";

        }else if(computador.value == "mao aberta"){
             resultadoImagem.style.backgroundImage = "url('mao-aberta.png')";
          resultadoImagem.style.backgroundSize = "cover";

        }

        this.compararJogadas(jogador, computador);
      });
    });
  }

  jogadasAleatorias() {
    const listaJogadas = document.querySelectorAll(".jogadas");

    const lista = Array.from(listaJogadas).map((item) => ({
      ...item.dataset,
    }));

    let listaIndice = Math.floor(Math.random() * lista.length);

    const jogadaDoComputador = lista[listaIndice];

    console.log("Computador escolheu ", jogadaDoComputador);

    return jogadaDoComputador;
  }

  compararJogadas(jogador, computador) {
    const j = jogador.value;
    const c = computador.value;

    // resultado jogada

    let textoResultado = document.createElement("p");

    const caixaResultado = document.getElementById("caixaResultado");
    caixaResultado.innerHTML = "";
    caixaResultado.appendChild(textoResultado);

    if (j === c) {
      textoResultado.innerText = "EMPATE!!";

      textoResultado.classList = "text-danger fw-bold text-center mt-5 tamanhoTextoResultado";

      return;
    }

    if (
      (j === "punho fechado" && c === "dedos cruzados") ||
      (j === "dedos cruzados" && c === "mao aberta") ||
      (j === "mao aberta" && c === "punho fechado")
    ) {
      textoResultado.innerText = "VOCÊ VENCEU!!";
      textoResultado.classList = "text-primary fw-bold text-center mt-5 tamanhoTextoResultado";
    } else {
      textoResultado.innerText = "VOCÊ PERDEU!!";
      textoResultado.classList = "text-dark fw-bold text-center mt-5 tamanhoTextoResultado";
    }
  }
}

const jogadas = new Jokenpo();

jogadas.listarJogadas();
