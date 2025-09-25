const divPai = document.querySelector(".collapsible");

divPai.addEventListener('click', callback)

function callback (evento) {
    const elemento = evento.target
    
    if(!elemento.matches('.item')) return false

    const jaAtivo = elemento.classList.contains('ativo')

    desativarDivs()
    
    if (!jaAtivo) {
        ativarDiv(elemento)
    }
}


/* -- Aux function --*/

function ativarDiv (div) {
    if(!div) return false

    const classe = 'ativo'
    div.classList.add(classe)
}

function desativarDivs () {
    const divs = divPai.querySelectorAll('.collapsible .item')
    const classe = 'ativo'

    for (const div of divs){
        div.classList.remove(classe)
    }
}