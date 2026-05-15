// --- LÓGICA DO JOGO 2: 7 ERROS ECOSSISTEMAS ---
let errosAlvo = [
    { x: 120, y: 260, r: 28, encontrado: false, desc: "Cano industrial despejando efluentes químicos sem tratamento! (ODS 6)" },
    { x: 260, y: 295, r: 25, encontrado: false, desc: "Descarte em massa de sacolas e garrafas plásticas flutuando! (ODS 14)" },
    { x: 480, y: 105, r: 35, encontrado: false, desc: "Chaminés antigas expelindo densa fumaça de CO2! (ODS 13)" },
    { x: 375, y: 195, r: 25, encontrado: false, desc: "Queimada criminosa e desmatamento florestal! (ODS 15)" }
];

function initErrosGame() {
    errosAlvo.forEach(e => e.encontrado = false);
    document.getElementById('erros-count').innerText = "0";
    document.getElementById('erros-feedback').classList.add('hidden');
    const canvas = document.getElementById('errosCanvas');
    if(canvas) { canvas.onclick = handleCanvasClick; renderErrosCanvas(); }
}

function renderErrosCanvas() {
    const canvas = document.getElementById('errosCanvas'); if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    let skyGrad = ctx.createLinearGradient(0, 0, 0, 180); skyGrad.addColorStop(0, "#0c4a6e"); skyGrad.addColorStop(1, "#38bdf8");
    ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, canvas.width, 180);
    
    let sunGrad = ctx.createRadialGradient(520, 60, 2, 520, 60, 35); sunGrad.addColorStop(0, "#ffffff"); sunGrad.addColorStop(0.2, "#fef08a"); sunGrad.addColorStop(1, "rgba(254, 240, 138, 0)");
    ctx.fillStyle = sunGrad; ctx.beginPath(); ctx.arc(520, 60, 35, 0, Math.PI * 2); ctx.fill();
    
    ctx.fillStyle = "#15803d"; ctx.fillRect(0, 180, canvas.width, 170);
    ctx.fillStyle = "#16a34a"; ctx.beginPath(); ctx.moveTo(0, 180); ctx.quadraticCurveTo(150, 140, 350, 180); ctx.quadraticCurveTo(500, 160, 600, 180); ctx.lineTo(600, 180); ctx.closePath(); ctx.fill();
    
    let waterGrad = ctx.createLinearGradient(0, 240, 600, 350); waterGrad.addColorStop(0, "#0284c7"); waterGrad.addColorStop(1, "#0369a1");
    ctx.fillStyle = waterGrad; ctx.beginPath(); ctx.moveTo(0, 250); ctx.bezierCurveTo(180, 210, 280, 330, 600, 250); ctx.lineTo(600, 350); ctx.lineTo(0, 350); ctx.closePath(); ctx.fill();

    // Desenhando poluidores
    ctx.fillStyle = "#334155"; ctx.fillRect(70, 242, 50, 22); ctx.fillStyle = "#1e293b"; ctx.fillRect(115, 242, 6, 22);
    let toxicGrad = ctx.createRadialGradient(130, 265, 2, 135, 270, 25); toxicGrad.addColorStop(0, "rgba(120, 53, 4, 0.9)"); toxicGrad.addColorStop(1, "rgba(2, 132, 199, 0)");
    ctx.fillStyle = toxicGrad; ctx.beginPath(); ctx.arc(130, 265, 25, 0, Math.PI * 2); ctx.fill();
    
    ctx.fillStyle = "rgba(255, 255, 255, 0.85)"; ctx.beginPath(); ctx.ellipse(250, 292, 12, 7, Math.PI / 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ef4444"; ctx.fillRect(265, 295, 15, 7);
    
    ctx.fillStyle = "#475569"; ctx.fillRect(450, 115, 80, 65); ctx.fillStyle = "#94a3b8"; ctx.fillRect(460, 75, 18, 40);
    ctx.fillStyle = "rgba(71, 85, 105, 0.9)"; ctx.beginPath(); ctx.arc(460, 65, 16, 0, Math.PI*2); ctx.fill(); ctx.beginPath(); ctx.arc(480, 50, 22, 0, Math.PI*2); ctx.fill();
    
    ctx.fillStyle = "#451a03"; ctx.fillRect(350, 195, 35, 10); ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(370, 205); ctx.lineTo(385, 175); ctx.lineTo(400, 205); ctx.closePath(); ctx.fill();

    errosAlvo.forEach(e => {
        if (e.encontrado) {
            ctx.strokeStyle = "#22c55e"; ctx.lineWidth = 4; ctx.shadowColor = "#22c55e"; ctx.shadowBlur = 10;
            ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.stroke(); ctx.shadowBlur = 0;
        }
    });
}

function handleCanvasClick(event) {
    const canvas = document.getElementById('errosCanvas'); const rect = canvas.getBoundingClientRect();
    const clickX = (event.clientX - rect.left) * (canvas.width / rect.width);
    const clickY = (event.clientY - rect.top) * (canvas.height / rect.height);
    
    for (let erro of errosAlvo) {
        if (!erro.encontrado) {
            const distancia = Math.sqrt((clickX - erro.x)**2 + (clickY - erro.y)**2);
            if (distancia <= erro.r) {
                erro.encontrado = true;
                const totalEncontrados = errosAlvo.filter(e => e.encontrado).length;
                document.getElementById('erros-count').innerText = totalEncontrados;
                showErrosFeedback(erro.desc); renderErrosCanvas();
                if (totalEncontrados === errosAlvo.length) {
                    setTimeout(() => {
                        alert("Sensacional! Bioma limpo com êxito!"); state.completedMissions.erros = true; changeScreen('map');
                    }, 800);
                }
                break;
            }
        }
    }
}
function showErrosFeedback(texto) { const box = document.getElementById('erros-feedback'); document.getElementById('erros-feedback-text').innerText = `Resolvido: ${texto}`; box.classList.remove('hidden'); }
