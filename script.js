// --- Seção 1: Tokenização Visual ---
const tokenInput = document.getElementById('tokenInput');
const tokenOutput = document.getElementById('tokenOutput');

function tokenizeText(text) {
    // Uma simulação simples de tokenização (separando por espaços e pontuações)
    if (!text) return [];
    // Regex simples para dividir por espaços ou manter pontuação como token separado
    const tokens = text.match(/\w+|\s+|[^\s\w]+/g) || [];
    return tokens.filter(t => t.trim() !== ''); // Ignorar apenas espaços puros para visualização limpa
}

function renderTokens() {
    const text = tokenInput.value;
    const tokens = tokenizeText(text);
    
    tokenOutput.innerHTML = '';
    
    if(tokens.length === 0) {
        tokenOutput.innerHTML = '<span class="token-pill" style="background: transparent; color: var(--text-secondary); border: 1px dashed var(--border-color);">Sem tokens</span>';
        return;
    }

    tokens.forEach(token => {
        const span = document.createElement('span');
        span.className = 'token-pill';
        // Cores aleatórias para simular blocos diferentes
        const colors = ['var(--accent-purple)', 'var(--accent-blue)', 'var(--accent-green)', 'var(--accent-orange)'];
        const color = colors[token.length % colors.length];
        
        span.style.background = color;
        span.textContent = token;
        tokenOutput.appendChild(span);
    });
}

tokenInput.addEventListener('input', renderTokens);
// Initial render
renderTokens();

// --- Seção 2: Cards Interativos ---
function toggleCard(cardElement) {
    cardElement.classList.toggle('flipped');
}

// --- Seção 3: Chain of Thought (CoT) Toggle ---
const btnAntes = document.getElementById('btn-antes');
const btnDepois = document.getElementById('btn-depois');
const cotContent = document.getElementById('cot-content');

const contentAntes = `
<span class="comment">// Prompt Simples</span><br>
"Se eu tenho 5 maçãs, dou 2 para João, compro mais 3, e corto metade de uma ao meio, quantas maçãs inteiras eu tenho?"<br><br>

<span class="error">Resposta do Modelo (Alucinação/Erro): "Você tem 5 maçãs."</span>
`;

const contentDepois = `
<span class="comment">// Prompt com Chain of Thought (Pensar passo a passo)</span><br>
"Se eu tenho 5 maçãs, dou 2 para João, compro mais 3, e corto metade de uma ao meio, quantas maçãs inteiras eu tenho? <strong>Pense passo a passo.</strong>"<br><br>

<span class="success">Resposta do Modelo:</span><br>
"Passo 1: Você começa com 5 maçãs.<br>
Passo 2: Dá 2 para João. Restam 5 - 2 = 3 maçãs.<br>
Passo 3: Compra mais 3. Agora você tem 3 + 3 = 6 maçãs.<br>
Passo 4: Corta metade de uma ao meio. Você pegou 1 maçã inteira e cortou. Então restam 5 maçãs inteiras e 2 quartos de maçã.<br><br>
<span class="success">Conclusão: Você tem 5 maçãs inteiras."</span>
`;

function switchCot(mode) {
    if (mode === 'antes') {
        btnAntes.classList.add('active');
        btnDepois.classList.remove('active');
        cotContent.innerHTML = `<code>${contentAntes}</code>`;
    } else {
        btnAntes.classList.remove('active');
        btnDepois.classList.add('active');
        cotContent.innerHTML = `<code>${contentDepois}</code>`;
    }
}

// --- Seção 4: Vibe Coding Typing Animation ---
const editorTyping = document.getElementById('editorTyping');
const codeSequence = [
    { text: "// Human: Crie uma função para buscar o clima usando a API do OpenWeather.\n", type: "comment", delay: 1000 },
    { text: "// AI: Entendido. Criando a função `getWeather`...\n\n", type: "ai-comment", delay: 500 },
    { text: "async function ", type: "keyword", delay: 100 },
    { text: "getWeather", type: "function", delay: 100 },
    { text: "(city) {\n", type: "text", delay: 100 },
    { text: "  const apiKey = process.env.WEATHER_API_KEY;\n", type: "text", delay: 800 },
    { text: "  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;\n\n", type: "text", delay: 1000 },
    { text: "  try {\n", type: "keyword", delay: 300 },
    { text: "    const response = await fetch(url);\n", type: "text", delay: 500 },
    { text: "    const data = await response.json();\n", type: "text", delay: 500 },
    { text: "    return data;\n", type: "text", delay: 400 },
    { text: "  } catch (error) {\n", type: "keyword", delay: 300 },
    { text: "    console.error('Erro ao buscar clima:', error);\n", type: "text", delay: 500 },
    { text: "  }\n", type: "text", delay: 200 },
    { text: "}\n\n", type: "text", delay: 200 },
    { text: "// Human: Ótimo! Agora estilize isso num componente React bonito usando Tailwind.\n", type: "comment", delay: 1500 },
    { text: "// AI: Gerando componente WeatherCard.tsx...", type: "ai-comment", delay: 1000 }
];

let cursorElement = document.createElement('span');
cursorElement.className = 'typing-cursor';

async function typeCode() {
    editorTyping.innerHTML = '';
    editorTyping.appendChild(cursorElement);
    
    for (const token of codeSequence) {
        await new Promise(r => setTimeout(r, token.delay));
        
        let span = document.createElement('span');
        if (token.type === 'comment') {
            span.style.color = 'var(--accent-blue)';
        } else if (token.type === 'ai-comment') {
            span.style.color = 'var(--accent-purple)';
        } else if (token.type === 'keyword') {
            span.style.color = 'var(--accent-red)';
        } else if (token.type === 'function') {
            span.style.color = 'var(--accent-orange)';
        } else {
            span.style.color = 'var(--text-primary)';
        }
        
        // Simulando digitação caractere por caractere para o texto principal
        editorTyping.insertBefore(span, cursorElement);
        
        for(let i = 0; i < token.text.length; i++) {
            span.textContent += token.text[i];
            // Se for muito rápido não mostra caractere por caractere
            if(token.type !== 'ai-comment' && token.delay > 200) {
               await new Promise(r => setTimeout(r, 20));
            }
        }
    }
}

// Iniciar animação quando o elemento estiver visível
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            typeCode();
            observer.disconnect(); // Executar apenas uma vez
        }
    });
});

observer.observe(document.getElementById('vibe-coding'));
