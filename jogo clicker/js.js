let contador = 0;

function cont(){
    let som = document.getElementById("som");
    let coin = document.getElementById("coin");

    contador++;
    document.getElementById("contador").textContent = contador;

    som.currentTime = 0;
    som.play();

    coin.classList.add("animar");

    setTimeout(() => {
        coin.classList.remove("animar");
    }, 200);
}