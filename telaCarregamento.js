class TelaCarregamento {
  carregar() {
    const progress = document.getElementsByClassName("progress-bar")[0];

    let valorProgress = 0;

    setInterval(() => {
      valorProgress += 10;

      switch (valorProgress) {
        case 10:
          progress.style.backgroundColor = "red";

          break;

        case 20:
          progress.style.backgroundColor = "#ff0040 ";

          break;

        case 30:
          progress.style.backgroundColor = "#ff0080";

          break;

        case 40:
          progress.style.backgroundColor = "#ff00bf";

          break;

        case 50:
          progress.style.backgroundColor = "#df00ff";

          break;

        case 60:
          progress.style.backgroundColor = "#9f00ff";

          break;

        case 70:
          progress.style.backgroundColor = "#6000ff";

          break;

        case 80:
          progress.style.backgroundColor = "#2000ff";

          break;

        case 90:
          progress.style.backgroundColor = " #0010ff";

          break;

        case 100:
          progress.style.backgroundColor = "blue";

          break;
      }

      progress.style.width = valorProgress + "%";

      progress.innerText = valorProgress + "%";

      if (valorProgress >= 100) {
        window.location.href = "index.htm";
      }
    }, 2000);
  }
}

function pegarValores() {
  const carregar = new TelaCarregamento();
  carregar.carregar();
}

pegarValores();
