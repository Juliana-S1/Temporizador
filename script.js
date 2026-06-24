let numero = 0;
let cronometro
let tempo = document.querySelector(".tempo")

function iniciar(){
    cronometro = setInterval(function(){
        numero++
        let minutos = Math.floor(numero / 60); // arredonda o resultado para baixo
        let segundos = numero % 60; // pega o resto

    tempo.innerHTML =
    `${String(minutos).padStart(2, "0")}:${String(segundos).padStart(2, "0")}`; 
    // String transforma a variavel em texto
    // padStart acrescenta numero na frente da variavel (quantos caracteres,"qual caracter") ex: num = 2 padStar(2,"0") fica "02"
    },1000)
}
function pausar(){
    clearInterval(cronometro)
}
function resetar() {
    numero = 0;
    tempo.innerHTML = "00:00";
}