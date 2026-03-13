    function certo(elemento) {

    elemento.style.backgroundColor = "green";
    elemento.style.color = "white";

    let pontos = Number(localStorage.getItem("pontos"));
    pontos++;

    localStorage.setItem("pontos", pontos);

    setTimeout(() => {
        window.location.href = "resultado.html";
    }, 800);
}
        function errado(elemento){
            elemento.style.backgroundColor = "red";
            elemento.innerHTML = "Incorreto"

     setTimeout(() => {
        window.location.href = "resultado.html";
    }, 800);

}

let tempoSegundos = 0;
    function formatarTempo(tempo) {
    let horas = Math.floor(tempo / 3600);
    let minutos = Math.floor((tempo % 3600) / 60);
    let segundos = tempo % 60;

    return `${String(horas).padStart(2, '0')}:${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}

    intervalo = setInterval(() => {
        tempoSegundos++;

        document.getElementById("tempo").innerText = 
        formatarTempo(tempoSegundos);
        if (tempoSegundos >= 10) {
            clearInterval(intervalo);
            alert("Tempo esgotado!");
            sessionStorage.clear();
            window.location.href = "resultado.html"
        }  
    }, 1000);

