// Estou ligando o input com o javascript via Id, sendo assim permitindo o acesso do javascript ao html
const tela = document.getElementById("tela")


//Parametros são coisas obrigatórias pra conseguir executar a função.
//Função que será chamada toda vez que quisermos adicionar um valor
function adicionarValor(valor){
    tela.value += valor

}


//Função para limpar os valores na tela
function limpar(){
    tela.value = ""
}

//Função para apagar o valor um por um
// slice para apagar apenas 1 valor
function apagar(){
    tela.value = tela.value.slice(0,-1)
}

//Função para dar o resultado
function resultado(){
    try{//Ele vai tentar calcular os números
        tela.value = eval(tela.value)//avalia a expressão textual (ex: "2+3+4" e coloca o resultado na tela)
    }
    //ATENÇÂO; eval executa código javascript para expressões  matemáticas simples, mas requer cuidado com entrada do usuário

    catch (erro){
        tela.value = "erro"
    }
}
//adicionando evento do teclado
document.addEventListener(
    "keydown", function(evento){//keydown é um evento onde eu aperto a tecla
        const tecla = evento.key

        if("0123456789+-./*".includes(tecla)){//Verificar se estes caracteres estão incluidos na tela
            adicionarValor(tecla)
           
        }
        if(tecla === "Enter" || tecla === "="){ // caso o usuario digitar = ou enter vai dar o resultado
            resultado()
        }
        if(tecla === "Backspace" ){ //se o usuario digitar backspace ele apaga um caractere por vez
            apagar()
        }
        if(tecla === "Escape"){ // Caso o usuario digitar Esc = escape ele apaga tudo na telinha
            limpar()
        }
    }
)