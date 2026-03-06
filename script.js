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

