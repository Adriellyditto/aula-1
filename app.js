const botãoMenssagem = document.getElementById("botao")
const nome = document.getElementById("nome")
const botaotrocarcor = document.getElementById("botaotrocarcor")

function mostrarMenssagem(){
    alert(`Olá${nome.value}!`)
}
function trocarDeCor(){
    const body = document.getElementById("body")
    const cor = document.getElementById("cor")
        body.classList = cor.value
}

botãoMenssagem.addEventListener("click", mostrarMenssagem)
botaotrocarcor.addEventListener("click", trocarDeCor)