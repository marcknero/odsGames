// --- LÓGICA DO JOGO 1: DILEMAS SOCIAIS ---
const quizData = [
    {
        question: "Uma comunidade vulnerável sofre com a falta de água tratada. Como você decide agir de forma imediata?",
        optA: "Distribuir e ensinar a montar filtros biológicos caseiros de baixo custo nas residências.",
        optB: "Focar 100% dos esforços em pressionar o governo para construir uma grande estação de tratamento local.",
        correctOpt: "A",
        feedback: "O ODS 6 indica que garantir água potável exige soluções imediatas de saneamento descentralizado para conter riscos urgentes."
    },
    {
        question: "Dois profissionais com as mesmas qualificações concorrem a um cargo alto, mas um deles pertence a uma minoria vulnerável. O que fazer?",
        optA: "Ignorar o histórico social e aplicar uma avaliação padrão idêntica.",
        optB: "Adotar critérios de equidade para promover ativamente a diversidade na liderança.",
        correctOpt: "B",
        feedback: "Os ODS 5 e 10 ensinam que a igualdade exige ações afirmativas de equidade para equilibrar assimetrias históricas."
    },
    {
        question: "Uma nova tecnologia automatiza processos industriais, ameaçando demitir dezenas de operários. Qual a postura ideal?",
        optA: "Efetuar os desligamentos focando estritamente na margem de lucro operacional.",
        optB: "Criar programas internos de requalificação profissional para realocar esses funcionários.",
        correctOpt: "B",
        feedback: "O ODS 8 enfatiza que a inovação tecnológica deve caminhar lado a lado com a proteção ao trabalhador."
    },
    {
        question: "Sua escola recebeu uma verba adiciona. Onde investir para maximizar o impacto social positivo?",
        optA: "Modernizar o laboratório de informática e oferecer internet banda larga para os alunos.",
        optB: "Construir uma nova área vip ou estúdio exclusivo para eventos corporativos da diretoria.",
        correctOpt: "A",
        feedback: "O ODS 4 preconiza a inclusão digital e o fortalecimento de ambientes de aprendizagem acessíveis."
    },
    {
        question: "Muitas famílias periféricas vivem em extrema pobreza e com insegurança alimentar. Qual a melhor saída?",
        optA: "Criar hortas comunitárias urbanas integradas a programas de transferência de renda assistida.",
        optB: "Instalar apenas cartazes informativos ensinando receitas saudáveis de alto custo.",
        correctOpt: "A",
        feedback: "Os ODS 1 e 2 exigem medidas estruturais ativas que gerem autonomia produtiva local unida ao amparo direto."
    }
];

let currentQuizIndex = 0;
let quizScore = 0;

function initQuizGame() {
    currentQuizIndex = 0;
    quizScore = 0;
    document.getElementById('quiz-score-live').innerText = quizScore;
    resetQuizActionButtons();
    showQuizQuestion();
}

function showQuizQuestion() {
    const data = quizData[currentQuizIndex];
    document.getElementById('quiz-phase').innerText = currentQuizIndex + 1;
    document.getElementById('quiz-question').innerText = data.question;
    const btnA = document.getElementById('quiz-opt-a');
    const btnB = document.getElementById('quiz-opt-b');
    btnA.innerText = data.optA; btnB.innerText = data.optB;
    btnA.className = "btn-option"; btnB.className = "btn-option";
    btnA.disabled = false; btnB.disabled = false;
    document.getElementById('quiz-feedback').classList.add('hidden');
}

function selectQuizOption(selectedOption) {
    const data = quizData[currentQuizIndex];
    const btnA = document.getElementById('quiz-opt-a');
    const btnB = document.getElementById('quiz-opt-b');
    btnA.disabled = true; btnB.disabled = true;
    
    const statusBox = document.getElementById('quiz-feedback-status');
    const feedbackText = document.getElementById('quiz-feedback-text');
    
    if (data.correctOpt === 'A') {
        btnA.classList.add('correct'); if (selectedOption === 'B') btnB.classList.add('wrong');
    } else {
        btnB.classList.add('correct'); if (selectedOption === 'A') btnA.classList.add('wrong');
    }

    if (selectedOption === data.correctOpt) {
        quizScore++;
        document.getElementById('quiz-score-live').innerText = quizScore;
        statusBox.innerText = "✓ RESPOSTA CORRETA!"; statusBox.className = "feedback-title success";
    } else {
        statusBox.innerText = "✗ RESPOSTA INCORRETA"; statusBox.className = "feedback-title danger";
    }
    feedbackText.innerText = data.feedback;

    if (currentQuizIndex === quizData.length - 1) {
        renderFinalQuizDecision();
    }
    document.getElementById('quiz-feedback').classList.remove('hidden');
}

function nextQuizQuestion() {
    currentQuizIndex++;
    if (currentQuizIndex < quizData.length) showQuizQuestion();
}

function resetQuizActionButtons() {
    document.getElementById('quiz-buttons-container').innerHTML = `<button id="quiz-next-btn" class="btn-main" onclick="nextQuizQuestion()">Continuar</button>`;
}

function renderFinalQuizDecision() {
    const statusBox = document.getElementById('quiz-feedback-status');
    const feedbackText = document.getElementById('quiz-feedback-text');
    const container = document.getElementById('quiz-buttons-container');
    const passed = quizScore >= 3;

    if (passed) {
        statusBox.innerText = `🎉 FIM DO QUIZ: MISSÃO CUMPRIDA! (${quizScore}/5)`;
        statusBox.className = "feedback-title success";
        feedbackText.innerText = `Excelente aproveitamento. O que deseja fazer a seguir?`;
        container.innerHTML = `
            <button class="btn-main" onclick="advanceToGameTwo()">Ir para o Jogo 2</button>
            <button class="btn-secondary" onclick="exitQuizToMap()">Desistir e Ir para o Mapa</button>
        `;
    } else {
        statusBox.innerText = `⚠️ FIM DO QUIZ: RECUPERAÇÃO NECESSÁRIA (${quizScore}/5)`;
        statusBox.className = "feedback-title danger";
        feedbackText.innerText = `Você não atingiu a pontuação mínima recomendada. Escolha seu caminho:`;
        container.innerHTML = `
            <button class="btn-main" onclick="initQuizGame()">Refazer o Quiz</button>
            <button class="btn-danger" onclick="exitQuizToMap()">Desistir e Ir para o Mapa</button>
        `;
    }
}

function advanceToGameTwo() { state.completedMissions.quiz = true; startMission('erros'); }
function exitQuizToMap() { if (quizScore >= 3) state.completedMissions.quiz = true; changeScreen('map'); }
