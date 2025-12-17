const listaFilmes = document.querySelector('.listaFilmes')
const botaoAdicionar = document.querySelector('.adicionar')
const filme = document.querySelector('#filme')

function criarItem(texto){
    const li = document.createElement('li')
    const botao = document.createElement('button')
    li.textContent = texto
    botao.textContent = 'Remover'
    li.appendChild(botao)
    listaFilmes.appendChild(li)

    function removerItem(){
        listaFilmes.removeChild(li)
    }

    botao.addEventListener('click', removerItem)
}

botaoAdicionar.addEventListener('click', () => {
    const texto = filme.value.trim()
    if(texto.length > 0){
        criarItem(texto)
        filme.focus()
        filme.value = ''
    }
})
