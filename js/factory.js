// --- LÓGICA DO JOGO 4: ECO-FÁBRICA ---
let factoryScore = 0;
let factoryLives = 3;
let factoryLoopInterval = null;

const factoryItemsPool = [
    { name: "Maçã Mordida", type: "organico", color: "#854d0e" },
    { name: "Garrafa PET", type: "reciclevel", color: "#3b82f6" },
    { name: "Pilha Descarregada", type: "eletronico", color: "#eab308" },
    { name: "Caixa de Papelão", type: "reciclevel", color: "#64748b" },
    { name: "Casca de Banana", type: "organico", color: "#facc15" },
    { name: "Placa de Circuito", type: "eletronico", color: "#10b981" }
];

let activeFallingItem = null;

function initFactoryGame() {
    factoryScore = 0;
    factoryLives = 3;
    document.getElementById('factory-score').innerText = factoryScore;
    document.getElementById('factory-lives').innerText = factoryLives;
    document.getElementById('factory-feedback').classList.add('hidden');
    
    spawnNewFallingItem();
    
    if (factoryLoopInterval) clearInterval(factoryLoopInterval);
    factoryLoopInterval = setInterval(updateFactoryGameFrame, 30);
}

function spawnNewFallingItem() {
    const proto = factoryItemsPool[Math.floor(Math.random() * factoryItemsPool.length)];
    activeFallingItem = {
        ...proto,
        x: 150 + Math.random() * 200,
        y: -10,
        speed: 2.5 + (factoryScore / 30)
    };
}

function updateFactoryGameFrame() {
    const canvas = document.getElementById('factoryCanvas'); if(!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Desenhar Esteira
    ctx.fillStyle = "#334155"; ctx.fillRect(50, 240, 400, 20);
    ctx.fillStyle = "#475569";
    for(let i=60; i<450; i+=30) { ctx.fillRect(i, 242, 10, 16); }

    if (activeFallingItem) {
        activeFallingItem.y += activeFallingItem.speed;

        ctx.fillStyle = activeFallingItem.color;
        ctx.beginPath(); ctx.arc(activeFallingItem.x, activeFallingItem.y, 18, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = "white"; ctx.font = "bold 11px sans-serif"; ctx.textAlign = "center";
        ctx.fillText(activeFallingItem.name, activeFallingItem.x, activeFallingItem.y + 4);

        if (activeFallingItem.y > 245) {
            factoryLives--;
            document.getElementById('factory-lives').innerText = factoryLives;
            if (factoryLives <= 0) { endFactoryGame(false); } else { spawnNewFallingItem(); }
        }
    }
}

function classifyFallingItem(playerChoice) {
    if (!activeFallingItem || factoryLives <= 0) return;

    if (playerChoice === activeFallingItem.type) {
        factoryScore += 10;
        document.getElementById('factory-score').innerText = factoryScore;
        if (factoryScore >= 60) { endFactoryGame(true); } else { spawnNewFallingItem(); }
    } else {
        factoryLives--;
        document.getElementById('factory-lives').innerText = factoryLives;
        if (factoryLives <= 0) { endFactoryGame(false); } else { spawnNewFallingItem(); }
    }
}

function stopFactoryGame() { if (factoryLoopInterval) { clearInterval(factoryLoopInterval); factoryLoopInterval = null; } }

function endFactoryGame(didWin) {
    stopFactoryGame();
    const title = document.getElementById('factory-feedback-title');
    const desc = document.getElementById('factory-feedback-text');
    const btns = document.getElementById('factory-buttons');

    if (didWin) {
        title.innerText = "🎉 SUSTENTABILIDADE ALCANÇADA!";
        title.className = "feedback-title success";
        desc.innerText = `Sensacional! Você atingiu ${factoryScore} pontos e garantiu o descarte ideal de resíduos urbanos!`;
        btns.innerHTML = `<button class="btn-main" onclick="finishFactoryMission()">Finalizar Jornada</button>`;
    } else {
        title.innerText = "⚠️ ESTEIRA SOBRECARREGADA";
        title.className = "feedback-title danger";
        desc.innerText = "Muitos resíduos perigosos e recicláveis caíram no solo da cidade de forma inadequada. Quer tentar de novo?";
        btns.innerHTML = `
            <button class="btn-main" onclick="initFactoryGame()">Tentar Novamente</button>
            <button class="btn-danger" onclick="changeScreen('map')">Voltar ao Mapa</button>
        `;
    }
    document.getElementById('factory-feedback').classList.remove('hidden');
}

function finishFactoryMission() { state.completedMissions.factory = true; changeScreen('map'); }
