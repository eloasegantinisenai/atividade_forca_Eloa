let palavrasSecretas = ["microfone", "javascript", "forca", "computador", "sistemas", "senai", "cabeça", "sesi", "carregador", "celular", "irmaos", "aniversario", "presente", "strogonoff", "cabelo", "olhos", "atividade", "trabalho", "tarefa", "óculos"];

let numeroSorteado = Math.floor(Math.random() * palavrasSecretas.length);
let palavraEscolhida = palavrasSecretas[numeroSorteado];

let codigoOculto = [];
let tentativasRestantes = 6;

for (let i = 0; i < palavraEscolhida.length; i++){
    codigoOculto.push("*");
}

let palavra = document.querySelector("#palavra");
palavra.innerHTML = codigoOculto.join(" "); //O método .join junta todos os itens de array em uma única string, colocando o que esta entre parenteses

let telaTentativas = document.querySelector("#tentativas");
let telaDescartados = document.querySelector("#descartados");
let campoDigito = document.querySelector("#campo-digito");
let btnTestar = document.querySelector("#btn-testar");
let statusMensagem = document.querySelector("#status");

btnTestar.addEventListener("click", testarCodigo);

function testarCodigo(){
    let digito = campoDigito.value; // capturar o texto que o usuário digitar
    campoDigito.value = ""; // limpa a caixa de entrada logo após pegar o valor
    campoDigito.focus(); // mantém o cursor piscando dentro da caixa de texto

    if (digito == ""){
        return;// Se o usuário clicar em testar com o campo vazio o return interrompe a função
    }

    let encontrou = false;

    //Fazer uma varredura no código de Acesso para encontrar a senha 

    for (let i = 0; i < palavraEscolhida.length; i++) {
        if(palavraEscolhida[i] == digito){
            codigoOculto[i] = digito;
            encontrou = true;
        } 
    }

    //se foi encontrado vamos atualizar a interface
        tentativasRestantes--;
    telaTentativas.innerHTML = tentativasRestantes;

    if(encontrou){
        palavra.innerHTML = codigoOculto.join(" ");
    } else {
        telaDescartados.innerHTML += `${digito} `;
    }

    //verificar a condição de vitória ou derrota
    if(tentativasRestantes == 0){
        statusMensagem.innerHTML = `<p style="color: red;"><strong>SISTEMA BLOQUEADO!</strong> O alarme disparou geral.</p>`;
        btnTestar.disabled = true;
        campoDigito.disabled = true;
    }else if (!codigoOculto.includes("*")){
        statusMensagem.innerHTML = `<p style="color: green;"><strong>ACESSO LIBERADO!</strong> Cofre aberto com sucesso.</p>`;
        btnTestar.disabled = true;
        campoDigito.disabled = true;
    }
}

let btnReiniciar = document.querySelector("#btn-reiniciar");
btnReiniciar.addEventListener("click", reiniciarJogo);

function reiniciarJogo() {
    // 1. Sorteia uma palavra nova da caixa
    numeroSorteado = Math.floor(Math.random() * palavrasSecretas.length);
    palavraEscolhida = palavrasSecretas[numeroSorteado];

    // 2. Zera as estrelinhas e monta de novo para a palavra nova
    codigoOculto = [];
    for (let i = 0; i < palavraEscolhida.length; i++) {
        codigoOculto.push("*");
    }
    palavra.innerHTML = codigoOculto.join(" ");

    // 3. Devolve as 6 tentativas e limpa a tela
    tentativasRestantes = 6;
    telaTentativas.innerHTML = tentativasRestantes;
    telaDescartados.innerHTML = "";
    statusMensagem.innerHTML = "";

    // 4. Destrava o botão e a caixinha de digitar
    btnTestar.disabled = false;
    campoDigito.disabled = false;
    campoDigito.value = "";
    campoDigito.focus();
}