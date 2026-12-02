
const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const botaoComecar = document.querySelector("#comecar");
const botaoReiniciar = document.querySelector("#reiniciar");
const barraProgresso = document.querySelector("#barra-progresso");
const contadorPerguntas = document.querySelector("#contador-perguntas");

const introducao = document.querySelector("#introducao");
const questionario = document.querySelector("#questionario");

// Perguntas do questionário

const perguntas = [
    {
        enunciado: "Ao sair da escola, você encontra uma nova tecnologia capaz de responder perguntas, criar imagens e produzir áudios realistas. Qual é sua primeira reação?",

        alternativas: [
            {
                texto: "Isso é assustador! Precisamos ter cuidado com essa tecnologia.",
                pontos: 0
            },
            {
                texto: "Isso é maravilhoso! Podemos descobrir muitas possibilidades.",
                pontos: 2
            }
        ]
    },

    {
        enunciado: "Sua professora pede um trabalho sobre o uso da tecnologia em sala de aula. Como você utiliza a Inteligência Artificial?",

        alternativas: [
            {
                texto: "Utilizo a IA para encontrar informações e compreender melhor o assunto, conferindo as fontes.",
                pontos: 2
            },
            {
                texto: "Prefiro realizar minhas próprias pesquisas e desenvolver o trabalho sem utilizar IA.",
                pontos: 1
            }
        ]
    },

    {
        enunciado: "Durante um debate, surge a discussão sobre como a IA pode transformar o mercado de trabalho. Qual é sua opinião?",

        alternativas: [
            {
                texto: "Precisamos nos preocupar com os empregos que podem desaparecer e proteger os trabalhadores.",
                pontos: 1
            },
            {
                texto: "A IA também pode criar novas profissões e ajudar as pessoas a desenvolver habilidades.",
                pontos: 2
            }
        ]
    },

    {
        enunciado: "Você precisa criar uma imagem que represente sua visão sobre o futuro da Inteligência Artificial. O que decide fazer?",

        alternativas: [
            {
                texto: "Criar uma imagem manualmente, utilizando uma ferramenta de desenho.",
                pontos: 1
            },
            {
                texto: "Experimentar um gerador de imagens com Inteligência Artificial.",
                pontos: 2
            }
        ]
    },

    {
        enunciado: "Seu grupo utiliza IA para produzir um trabalho de biologia, mas o resultado está praticamente igual ao texto gerado pelo chat. O que você faz?",

        alternativas: [
            {
                texto: "Reviso as informações, verifico possíveis erros e acrescento nossas próprias ideias.",
                pontos: 2
            },
            {
                texto: "Entrego o texto gerado pela IA sem fazer alterações.",
                pontos: 0
            }
        ]
    }
];

// Variáveis do questionário

let perguntaAtual = 0;
let pontuacao = 0;
let respostas = [];

// Iniciar o questionário

function iniciarQuestionario() {

    perguntaAtual = 0;
    pontuacao = 0;
    respostas = [];

    introducao.hidden = true;
    caixaResultado.hidden = true;
    botaoComecar.hidden = true;
    botaoReiniciar.hidden = true;

    questionario.hidden = false;

    atualizarProgresso();
    mostrarPergunta();
}

// Mostrar pergunta

function mostrarPergunta() {

    if (perguntaAtual >= perguntas.length) {
        mostrarResultado();
        return;
    }

    const pergunta = perguntas[perguntaAtual];

    caixaPerguntas.textContent = pergunta.enunciado;
    caixaAlternativas.innerHTML = "";

    pergunta.alternativas.forEach((alternativa, indice) => {

        const botao = document.createElement("button");

        botao.textContent = alternativa.texto;
        botao.classList.add("botao-alternativa");

        botao.addEventListener("click", () => {
            selecionarResposta(alternativa, indice);
        });

        caixaAlternativas.appendChild(botao);

    });

    atualizarProgresso();
}

// Registrar resposta

function selecionarResposta(alternativa, indice) {

    pontuacao += alternativa.pontos;

    respostas.push({
        pergunta: perguntaAtual + 1,
        resposta: indice + 1,
        pontos: alternativa.pontos
    });

    perguntaAtual++;

    mostrarPergunta();
}

// Atualizar barra de progresso

function atualizarProgresso() {

    const total = perguntas.length;

    if (barraProgresso) {
        barraProgresso.value = perguntaAtual;
        barraProgresso.max = total;
    }

    if (contadorPerguntas) {
        contadorPerguntas.textContent =
            `${perguntaAtual} de ${total}`;
    }
}

// Apresentar resultado

function mostrarResultado() {

    caixaPerguntas.textContent = "Em 2049...";

    caixaAlternativas.innerHTML = "";

    caixaResultado.hidden = false;

    const percentual = Math.round(
        (pontuacao / (perguntas.length * 2)) * 100
    );

    let resultado = "";

    if (pontuacao >= 8) {

        resultado = `
            Você demonstra entusiasmo e abertura para o futuro
            da Inteligência Artificial!

            Suas escolhas mostram que você reconhece o potencial
            da tecnologia para transformar a sociedade.

            Continue explorando as possibilidades da IA,
            sempre com responsabilidade, pensamento crítico
            e atenção aos seus impactos.
        `;

    } else if (pontuacao >= 5) {

        resultado = `
            Você apresenta uma visão equilibrada sobre
            a Inteligência Artificial!

            Suas escolhas demonstram que reconhece tanto
            as oportunidades quanto os desafios dessa tecnologia.

            O futuro da IA precisa de pessoas que saibam
            aproveitar seus benefícios sem deixar de questionar
            seus impactos na sociedade.
        `;

    } else {

        resultado = `
            Você apresenta uma postura mais cautelosa
            diante da Inteligência Artificial!

            Suas escolhas demonstram preocupação com os riscos,
            os limites e as consequências do avanço tecnológico.

            Essa reflexão é importante para construir um futuro
            em que a tecnologia seja utilizada de maneira
            consciente, ética e responsável.
        `;

    }

    textoResultado.textContent =
        resultado + ` Seu índice de escolhas foi de ${percentual}%.`;

    botaoReiniciar.hidden = false;

    atualizarProgresso();
}

// Reiniciar questionário

function reiniciarQuestionario() {

    caixaResultado.hidden = true;

    questionario.hidden = true;

    introducao.hidden = false;

    botaoComecar.hidden = false;
    botaoReiniciar.hidden = true;

    caixaPerguntas.textContent = "";
    caixaAlternativas.innerHTML = "";

    perguntaAtual = 0;
    pontuacao = 0;
    respostas = [];

    atualizarProgresso();
}

// Eventos dos botões

botaoComecar.addEventListener(
    "click",
    iniciarQuestionario
);

botaoReiniciar.addEventListener(
    "click",
    reiniciarQuestionario
);

// Estado inicial

questionario.hidden = true;
caixaResultado.hidden = true;
botaoReiniciar.hidden = true;

atualizarProgresso();
