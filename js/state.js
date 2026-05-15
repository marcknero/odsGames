// --- ESTADO GLOBAL DA APLICAÇÃO ---
const state = {
    currentScreen: 'menu',
    completedMissions: {
        quiz: false,
        erros: false,
        timeline: false,
        factory: false
    }
};

function changeScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    const targetScreen = document.getElementById(`screen-${screenId}`);
    if (targetScreen) {
        targetScreen.classList.add('active');
        state.currentScreen = screenId;
    }
    if (screenId === 'map') updateMapUI();
}

function startMission(missionId) {
    if (missionId === 'quiz') { changeScreen('game-quiz'); initQuizGame(); }
    else if (missionId === 'erros') { changeScreen('game-erros'); initErrosGame(); }
    else if (missionId === 'timeline') { changeScreen('game-timeline'); initTimelineGame(); }
    else if (missionId === 'factory') { changeScreen('game-factory'); initFactoryGame(); }
}

function updateMapUI() {
    let completedCount = 0;
    const keys = Object.keys(state.completedMissions);
    
    keys.forEach(mId => {
        const badge = document.getElementById(`badge-${mId}`);
        if (state.completedMissions[mId]) {
            badge.innerText = "Concluído";
            badge.className = "badge complete";
            completedCount++;
        } else {
            badge.innerText = "Pendente";
            badge.className = "badge";
        }
    });

    const progressPercent = (completedCount / keys.length) * 100;
    document.getElementById('global-progress-fill').style.width = progressPercent + '%';

    if (completedCount === keys.length) {
        setTimeout(() => {
            alert("Excepcional, Guardião Supremo da Natureza! Você completou TODOS os 4 quadrantes da Agenda 2030!");
        }, 600);
    }
}

// Inicializador automático na primeira carga da página
window.addEventListener('DOMContentLoaded', () => {
    changeScreen('menu');
});
