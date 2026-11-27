// Menu Responsivo //

const menuBotao = document.getElementById("menuBotao");
const navegacao = document.getElementById("navegacao");
menuBotao.addEventListener("click", function() {
    navegacao.classList.toggle("aberta");

});

// Faq // 

const perguntas = document.querySelectorAll(".faq-pergunta");

perguntas.forEach(function(pergunta) {
    pergunta.addEventListener("click", function() {
        const item = pergunta.parentElement;

        item.classList.toggle("aberto");

        const simbolo = pergunta.querySelector("span");

        if (item.classList.contains("aberto")) {
            simbolo.textContent = "x";

        } else {
            simbolo.textContent = "+";
        }
    });
});

// Modal de acesso ao sistema //

const botoesAbrir = document.querySelectorAll(".abrir-modal");
const modalFundo = document.getElementById("modalFundo");
const fecharModal = document.getElementById("fecharModal");

// Abrir o modal //

botoesAbrir.forEach(function(botao){
    botao.addEventListener("click", function(){
        modalFundo.classList.add("visivel");

    });
});

// Fechar modal //

fecharModal.addEventListener("click", function(){
    modalFundo.classList.remove("visivel");
});

// Fechar clicando fora da janela //

modalFundo.addEventListener("click", function(evento) {
    if (evento.target === modalFundo) {
        modalFundo.classList.remove("visivel");
    }
});

// Formulário Demonstrativo 

const formulario = document.getElementById("formLogin");
formulario.addEventListener("submit", function(evento) {
    evento.preventDefault();
    const usuario = document.getElementById("usuario").value;
    const mensagem = document.getElementById("mensagemForm");
    mensagem.textContent = "Bem-vindo, " + usuario + "! Esta é uma demonstração do sistema."
});

// Botão Voltar ao topo //

const voltarTopo = document.getElementById("voltarTopo");
window.addEventListener("scroll", function() {
    if (window.scrolly > 350) {
        voltarTopo.classList.add("visivel");
    } else {
        voltarTopo.classList.remove("visivel");
    }
});

voltarTopo.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Girar a logo //

const selo = document.getElementById("selo");
let rotacao = 0;
let arrastando = false;
let ultimaPosicao = 0;

// Giro Automatico //

function girarLogo() {
    if (!arrastando) {
        rotacao += 0.5;
    }

    selo.style.transform = "rotateY(" + rotacao + "deg)";
    requestAnimationFrame(girarLogo);
}

girarLogo();

// Começar a arrastar //

selo.addEventListener("pointerdown", function(evento) {
    arrastando = true;
    ultimaPosicao = evento.clientX;
    selo.setPointerCapture(evento.pointerId);

});

// Girar com o mouse //

selo.addEventListener("pointermove", function(evento) {
    if (arrastando) {
        let diferenca = evento.clientX - ultimaPosicao;
        rotacao += diferenca;
        ultimaPosicao = evento.clientX;
        selo.style.transform = "rotateY(" + rotacao + "deg)";
    }
});

// Parar de arrastar //

selo.addEventListener("pointerup", function() {
    arrastando = false;
});

selo.addEventListener("pointercancel", function() {
    arrastando = false;
});