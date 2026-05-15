// --- LÓGICA DO JOGO 3: LINHA DO TEMPO ---
const timelineDataOriginal = [
    { id: "t1", label: "Invenção do motor a combustão comercial", weight: 1876, tip: "O marco que acelerou as emissões de CO2 na atmosfera terrestre." },
    { id: "t2", label: "Criação do primeiro painel solar moderno", weight: 1954, tip: "Desenvolvido nos Laboratórios Bell, abrindo caminho para o ODS 7." },
    { id: "t3", label: "Protocolo de Kyoto é assinado", weight: 1997, tip: "O primeiro grande tratado global para a redução de gases estufa." },
    { id: "t4", label: "Assinatura do Acordo de Paris", weight: 2015, tip: "Tratado histórico que uniu o mundo para frear o aquecimento global a 1.5°C." }
];

function initTimelineGame() {
    document.getElementById('timeline-feedback').classList.add('hidden');
    
    for (let i = 0; i < 4; i++) {
        const slot = document.getElementById(`slot-${i}`);
        slot.innerHTML = `Slot ${i + 1} ${i === 0 ? '(Mais Antigo)' : i === 3 ? '(Mais Recente)' : ''}`;
        slot.style.borderStyle = "dashed";
        slot.style.borderColor = "#475569";
    }

    const shuffled = [...timelineDataOriginal].sort(() => Math.random() - 0.5);
    const pool = document.getElementById('cards-pool');
    pool.innerHTML = "";
    
    shuffled.forEach(card => {
        const cardEl = document.createElement('div');
        cardEl.className = "timeline-card";
        cardEl.id = card.id;
        cardEl.draggable = true;
        cardEl.innerText = card.label;
        cardEl.ondragstart = dragCard;
        pool.appendChild(cardEl);
    });
}

function allowDrop(ev) { ev.preventDefault(); }
function dragCard(ev) { ev.dataTransfer.setData("text", ev.target.id); }

function dropCard(ev) {
    ev.preventDefault();
    const dataId = ev.dataTransfer.getData("text");
    const draggedElement = document.getElementById(dataId);
    let target = ev.target;

    if (target.classList.contains('timeline-card')) {
        target = target.parentNode;
    }

    if (target.classList.contains('timeline-slot') || target.id === 'cards-pool') {
        target.appendChild(draggedElement);
        if (target.classList.contains('timeline-slot')) {
            target.style.borderStyle = "solid";
            target.style.borderColor = "#38bdf8";
        }
    }
}

function validateTimelineOrder() {
    let correctCount = 0;
    const answerIds = [];

    for (let i = 0; i < 4; i++) {
        const slot = document.getElementById(`slot-${i}`);
        const childCard = slot.querySelector('.timeline-card');
        if (childCard) {
            answerIds.push(childCard.id);
        }
    }

    if (answerIds.length < 4) {
        alert("Por favor, posicione todos os 4 cartões nos slots antes de enviar!");
        return;
    }

    const isCorrect = answerIds[0] === "t1" && answerIds[1] === "t2" && answerIds[2] === "t3" && answerIds[3] === "t4";
    
    const title = document.getElementById('timeline-feedback-title');
    const desc = document.getElementById('timeline-feedback-text');
    const btns = document.getElementById('timeline-buttons');

    if (isCorrect) {
        title.innerText = "✓ LINHA DO TEMPO PERFEITA!";
        title.className = "feedback-title success";
        desc.innerText = "Incrível! Você compreendeu perfeitamente a evolução climática global.\n\n1876: Motor Combustão -> 1954: Painel Solar -> 1997: Kyoto -> 2015: Paris.";
        btns.innerHTML = `
            <button class="btn-main" onclick="advanceToFactory()">Avançar para o Jogo 4</button>
            <button class="btn-secondary" onclick="changeScreen('map')">Voltar ao Mapa</button>
        `;
        state.completedMissions.timeline = true;
    } else {
        title.innerText = "✗ CRONOLOGIA DESALINHADA";
        title.className = "feedback-title danger";
        desc.innerText = "Alguns eventos históricos estão fora de ordem! Quer tentar novamente a análise ou desistir?";
        btns.innerHTML = `
            <button class="btn-main" onclick="initTimelineGame()">Tentar Novamente</button>
            <button class="btn-danger" onclick="changeScreen('map')">Desistir e Voltar</button>
        `;
    }
    document.getElementById('timeline-feedback').classList.remove('hidden');
}

function advanceToFactory() { state.completedMissions.timeline = true; startMission('factory'); }
