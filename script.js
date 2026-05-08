// Dados do teste
const testData = {
    areas: [
        {
            id: 'conexao',
            name: 'Conexão Emocional',
            questions: [
                {
                    id: 'q1',
                    text: 'Você sente que seu parceiro(a) presta atenção em você de verdade?',
                    options: ['Sim, me ouve e se importa', 'Às vezes, mas distrai fácil', 'Raramente, parece ausente', 'Não, ignora o que digo'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q2',
                    text: 'Quando vocês estão juntos, você sente presença ou distração?',
                    options: ['Presença total, foco em mim', 'Presença com distrações (celular, etc)', 'Mais distraído que presente', 'Completamente ausente'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q3',
                    text: 'Você sente vontade de contar coisas do seu dia para essa pessoa?',
                    options: ['Sim, é meu primeiro impulso', 'Às vezes, depende do assunto', 'Pouco, prefiro guardar pra mim', 'Não, não vejo ponto em contar'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q4',
                    text: 'Você sente que ainda existe carinho espontâneo entre vocês?',
                    options: ['Muito, beijos e abraços naturais', 'Médio, mas geralmente por iniciativa', 'Pouco, carinho é raro', 'Quase nenhum, parece robótico'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q5',
                    text: 'Você se sente escolhido(a) no relacionamento?',
                    options: ['Sim, sou prioridade', 'Às vezes, depende do momento', 'Não muito, fico em segundo plano', 'Não, sinto que não sou prioridade'],
                    scores: [10, 7, 4, 1]
                }
            ]
        },
        {
            id: 'comunicacao',
            name: 'Comunicação',
            questions: [
                {
                    id: 'q6',
                    text: 'Quando algo incomoda, vocês conversam ou deixam acumular?',
                    options: ['Conversamos aberto e resolvemos', 'Tentamos conversar, mas vira briga', 'Evitamos o assunto', 'Deixa acumular até explodir'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q7',
                    text: 'Você consegue falar o que sente sem medo da reação?',
                    options: ['Sim, sem filtro', 'Às vezes, depende do assunto', 'Raramente, tenho medo', 'Não, prefiro ficar quieto'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q8',
                    text: 'Quando vocês discutem, o objetivo é resolver ou vencer?',
                    options: ['Resolver juntos', 'Depende do dia', 'Vencer a discussão', 'Machucar e culpar'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q9',
                    text: 'Você sente que suas opiniões são levadas a sério?',
                    options: ['Sim, sempre me ouve', 'Às vezes, mas nem sempre', 'Pouco, descarta minha opinião', 'Nunca, só faz o que quer'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q10',
                    text: 'Depois de uma briga, vocês conseguem se reconectar?',
                    options: ['Sim, rápido e bem', 'Demora, fica constrangimento', 'Fica estranho por dias', 'Nunca resolve de verdade'],
                    scores: [10, 7, 4, 1]
                }
            ]
        },
        {
            id: 'desejo',
            name: 'Desejo e Intimidade',
            questions: [
                {
                    id: 'q11',
                    text: 'Você sente que ainda existe desejo entre vocês?',
                    options: ['Sim, bastante, frequente', 'Sim, mas varia muito', 'Pouco, está raro', 'Quase nada, perdemos'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q12',
                    text: 'A intimidade de vocês parece natural ou virou obrigação?',
                    options: ['Natural, fluida e gostosa', 'Geralmente natural', 'Meio mecânica e sem clima', 'Parece obrigação'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q13',
                    text: 'Quem costuma procurar mais contato físico?',
                    options: ['Eu procuro mais', 'Ela/Ele procura mais', 'Os dois buscam igual', 'Ninguém procura'],
                    scores: [7, 7, 10, 1]
                },
                {
                    id: 'q14',
                    text: 'Você se sente desejado(a) pelo seu parceiro(a)?',
                    options: ['Sim, muito, me sinto atraente', 'Às vezes, depende do dia', 'Pouco, sinto falta disso', 'Não, sinto-me invisível'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q15',
                    text: 'Depois dos momentos íntimos, você costuma se sentir como?',
                    options: ['Mais conectado e satisfeito', 'Normal, tranquilo', 'Um pouco distante', 'Inseguro ou vazio'],
                    scores: [10, 7, 4, 1]
                }
            ]
        },
        {
            id: 'rotina',
            name: 'Rotina e Admiração',
            questions: [
                {
                    id: 'q16',
                    text: 'Você sente que a relação caiu na rotina?',
                    options: ['Não, ainda é fresco', 'Um pouco, mas tem novidade', 'Bastante, é sempre igual', 'Totalmente, virou monotôno'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q17',
                    text: 'Vocês ainda fazem coisas novas juntos?',
                    options: ['Sempre, buscamos novidade', 'Às vezes, quando lembram', 'Raramente, é raro sair da rotina', 'Nunca, só a mesma coisa'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q18',
                    text: 'Você ainda admira a pessoa com quem está?',
                    options: ['Muito, vejo qualidades nela', 'Sim, mas menos que antes', 'Pouco, as coisas mudaram', 'Não sei mais'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q19',
                    text: 'Você sente que ela/ele ainda te admira?',
                    options: ['Sim, demonstra', 'Às vezes, mas pouco', 'Pouco, sinto que decepcionei', 'Não, perdeu o respeito'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q20',
                    text: 'Vocês riem juntos com frequência?',
                    options: ['Muito, nos divertimos', 'Às vezes, mas cada vez menos', 'Pouco, tudo é sério', 'Quase nunca, é tenso'],
                    scores: [10, 7, 4, 1]
                }
            ]
        },
        {
            id: 'respeito',
            name: 'Respeito, Limites e Confiança',
            questions: [
                {
                    id: 'q21',
                    text: 'Você sente que seus limites são respeitados?',
                    options: ['Sim, sempre respeita', 'Às vezes, depende', 'Pouco, invade meus limites', 'Não, ignora meus limites'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q22',
                    text: 'Existe confiança real entre vocês?',
                    options: ['Sim, confio totalmente', 'Mais ou menos, com dúvidas', 'Pouca, tenho suspeitas', 'Não, não confio'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q23',
                    text: 'O ciúmes entre vocês é saudável ou desgastante?',
                    options: ['Quase não existe', 'Normal e saudável', 'Desgastante e frequente', 'Muito problemático'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q24',
                    text: 'Você sente liberdade para ser você mesmo(a)?',
                    options: ['Sim, totalmente', 'Às vezes, com cuidado', 'Pouco, preciso me controlar', 'Não, tenho que fingir'],
                    scores: [10, 7, 4, 1]
                },
                {
                    id: 'q25',
                    text: 'Você sente que precisa pisar em ovos para evitar conflito?',
                    options: ['Nunca, sou natural', 'Às vezes, em certos assuntos', 'Frequentemente, tenho cuidado', 'Sempre, qualquer coisa causa briga'],
                    scores: [10, 7, 4, 1]
                }
            ]
        },
        {
            id: 'satisfacao',
            name: 'Satisfação Individual',
            questions: [
                {
                    id: 'q26',
                    text: 'De 0 a 10, quanto você está satisfeito(a) com o relacionamento hoje?',
                    type: 'scale',
                    min: 0,
                    max: 10
                },
                {
                    id: 'q27',
                    text: 'O que mais está faltando hoje?',
                    options: ['Mais carinho e afeto', 'Mais conversa profunda', 'Mais desejo e paixao', 'Mais respeito', 'Mais tempo juntos', 'Mais novidade e aventura', 'Mais segurança', 'Mais atitude dele', 'Mais leveza e humor'],
                    scores: [1, 1, 1, 1, 1, 1, 1, 1, 1]
                },
                {
                    id: 'q28',
                    text: 'Você sente que a relação está evoluindo, parada ou piorando?',
                    options: ['Evoluindo, melhorando', 'Parada, sem mudanças', 'Piorando, distanciando', 'Não sei mais'],
                    scores: [10, 5, 1, 5]
                }
            ]
        }
    ]
};

// Estado da aplicação
let appState = {
    currentScreen: 'home',
    mode: null,
    currentQuestionIndex: 0,
    currentAreaIndex: 0,
    answers: {},
    partAAnswers: {},
    partBAnswers: {},
    isPartB: false
};

// Renderizar a aplicação
function render() {
    const app = document.getElementById('app');
    
    switch(appState.currentScreen) {
        case 'home':
            renderHome(app);
            break;
        case 'modeSelection':
            renderModeSelection(app);
            break;
        case 'test':
            renderTest(app);
            break;
        case 'results':
            renderResults(app);
            break;
    }
}

function renderHome(app) {
    app.innerHTML = `
        <div class="container">
            <header>
                <h1>🌡️ Termômetro do Casal</h1>
                <p class="subtitle">Descubra como está a saúde do seu relacionamento</p>
                <p class="description">
                    Responda algumas perguntas rápidas sobre conexão, desejo, comunicação e rotina do casal. 
                    No final, receba um diagnóstico simples com pontos fortes, sinais de alerta e próximos passos.
                </p>
                <p class="description" style="font-weight: 600; color: var(--accent-gold);">⏱️ Leva menos de 3 minutos</p>
                
                <button class="btn btn-primary" onclick="goToModeSelection()">
                    Começar Teste Gratuito
                </button>
                
                <div class="disclaimer">
                    ⚠️ Este teste não substitui terapia ou aconselhamento profissional. 
                    Ele serve como uma reflexão sobre a dinâmica do casal.
                </div>
            </header>
        </div>
    `;
}

function renderModeSelection(app) {
    app.innerHTML = `
        <div class="container">
            <header>
                <h1>Como você quer responder?</h1>
                <p class="subtitle">Escolha o modo que melhor se encaixa na sua situação</p>
            </header>
            
            <div class="mode-selection">
                <div class="mode-card" style="cursor: pointer;" onclick="selectMode('solo')">
                    <h3>👤 Responder Sozinho</h3>
                    <p>Você responde baseado na sua própria percepção sobre o relacionamento</p>
                    <button class="btn btn-secondary" type="button">Escolher</button>
                </div>
                
                <div class="mode-card" style="cursor: pointer;" onclick="selectMode('couple')">
                    <h3>👥 Responder em Casal</h3>
                    <p>Vocês respondem juntos e vemos onde estão alinhados ou desalinhados</p>
                    <button class="btn btn-secondary" type="button">Escolher</button>
                </div>
            </div>
        </div>
    `;
}

function renderTest(app) {
    const currentArea = testData.areas[appState.currentAreaIndex];
    const currentQuestion = currentArea.questions[appState.currentQuestionIndex];
    const totalQuestions = testData.areas.reduce((sum, area) => sum + area.questions.length, 0);
    const answeredQuestions = Object.keys(appState.mode === 'solo' ? appState.answers : (appState.isPartB ? appState.partBAnswers : appState.partAAnswers)).length;
    const progress = (answeredQuestions / totalQuestions) * 100;
    
    let questionContent = '';
    
    if (currentQuestion.type === 'scale') {
        questionContent = `
            <div class="options">
                ${Array.from({length: 11}, (_, i) => `
                    <label style="display: flex; align-items: center; padding: 10px;">
                        <input type="radio" name="answer" value="${i}" 
                            ${(appState.mode === 'solo' ? appState.answers[currentQuestion.id] : (appState.isPartB ? appState.partBAnswers[currentQuestion.id] : appState.partAAnswers[currentQuestion.id])) === String(i) ? 'checked' : ''}
                            onchange="selectAnswer('${currentQuestion.id}', '${i}')">
                        <span style="margin-left: 10px;">${i}</span>
                    </label>
                `).join('')}
            </div>
        `;
    } else {
        questionContent = `
            <div class="options">
                ${currentQuestion.options.map((option, idx) => `
                    <label class="option ${(appState.mode === 'solo' ? appState.answers[currentQuestion.id] : (appState.isPartB ? appState.partBAnswers[currentQuestion.id] : appState.partAAnswers[currentQuestion.id])) === String(idx) ? 'selected' : ''}">
                        <input type="radio" name="answer" value="${idx}" 
                            ${(appState.mode === 'solo' ? appState.answers[currentQuestion.id] : (appState.isPartB ? appState.partBAnswers[currentQuestion.id] : appState.partAAnswers[currentQuestion.id])) === String(idx) ? 'checked' : ''}
                            onchange="selectAnswer('${currentQuestion.id}', '${idx}')">
                        <span>${option}</span>
                    </label>
                `).join('')}
            </div>
        `;
    }
    
    app.innerHTML = `
        <div class="container">
            <header>
                <h1>🌡️ Termômetro do Casal</h1>
                ${appState.mode === 'couple' && appState.isPartB ? `<p class="subtitle">Parte B respondendo</p>` : ''}
            </header>
            
            <div class="progress-container">
                <div class="progress-text">Progresso: ${Math.round(progress)}%</div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
            </div>
            
            <div class="question-card">
                <div class="question-number">Área: ${currentArea.name}${appState.mode === 'couple' && appState.isPartB ? ' - Sua outra metade respondendo' : ''}</div>
                <div class="question-text">${currentQuestion.text}</div>
                ${questionContent}
            </div>
            
            <div style="display: flex; gap: 15px; justify-content: space-between;">
                <button class="btn btn-outline" onclick="previousQuestion()" ${answeredQuestions === 0 ? 'disabled' : ''}>← Anterior</button>
                <button class="btn btn-primary" onclick="nextQuestion()">Próxima →</button>
            </div>
        </div>
    `;
}

function renderResults(app) {
    const answers = appState.mode === 'solo' ? appState.answers : (appState.isPartB ? appState.partBAnswers : appState.partAAnswers);
    const scores = calculateScores(answers);
    const diagnosis = getDiagnosis(scores);
    
    let resultsHTML = `
        <div class="container">
            <header>
                <h1>🌡️ Seu Diagnóstico</h1>
            </header>
            
            <div class="result-header">
                <h2 class="result-title">${diagnosis.title}</h2>
                <p class="result-description">${diagnosis.description}</p>
            </div>
            
            <div class="scores-grid">
                ${Object.entries(scores).map(([areaId, score]) => {
                    const areaName = testData.areas.find(a => a.id === areaId)?.name || areaId;
                    return `
                        <div class="score-item">
                            <div class="score-label">${areaName}</div>
                            <div class="score-bar">
                                <div class="score-fill" style="width: ${score}%"></div>
                            </div>
                            <div class="score-number">${Math.round(score)}%</div>
                        </div>
                    `;
                }).join('')}
            </div>
            
            <div class="recommendation">
                <h3>💡 Seu Maior Ponto de Atenção</h3>
                <p>${diagnosis.recommendation}</p>
            </div>
            
            <div class="cta-section">
                <h2>🔥 Saiba Como Conquistar Ela de Verdade</h2>
                <p>Se o teste mostrou sinais de afastamento, rotina ou queda de desejo, não é hora de desistir. É hora de aprender as técnicas que realmente funcionam para reconstruir conexão, desejo e intimidade.</p>
                <p style="margin-top: 15px; font-weight: 600; color: var(--accent-gold);">O Manual do Combo te ensina exatamente como melhorar a intimidade com sua parceira e fazer ela se sentir desejada novamente.</p>
                <a href="https://go.hotmart.com/V105662670S" target="_blank" rel="noopener noreferrer" class="cta-button" style="display: inline-block; text-decoration: none;">
                    ACESSAR O MANUAL DO COMBO AGORA
                </a>
            </div>
            
            <div class="action-buttons">
                <button class="btn btn-secondary" onclick="shareResult()">📤 Compartilhar Resultado</button>
                <button class="btn btn-outline" onclick="resetTest()">🔄 Refazer Teste</button>
            </div>
            
            <div style="text-align: center; margin: 30px 0;">
                <a href="https://go.hotmart.com/V105662670S" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 15px 40px; font-size: 1.1rem; text-decoration: none; display: inline-block;">
                    🔥 ACESSAR MANUAL DO COMBO
                </a>
            </div>
            
            <div class="privacy-notice">
                🔒 Suas respostas não são publicadas. O resultado é salvo apenas no seu navegador.
            </div>
        </div>
    `;
    
    app.innerHTML = resultsHTML;
}

function selectAnswer(questionId, optionIndex) {
    if (appState.mode === 'solo') {
        appState.answers[questionId] = String(optionIndex);
    } else {
        if (appState.isPartB) {
            appState.partBAnswers[questionId] = String(optionIndex);
        } else {
            appState.partAAnswers[questionId] = String(optionIndex);
        }
    }
    saveToLocalStorage();
    render();
}

function nextQuestion() {
    const currentArea = testData.areas[appState.currentAreaIndex];
    const currentQuestion = currentArea.questions[appState.currentQuestionIndex];
    const answers = appState.mode === 'solo' ? appState.answers : (appState.isPartB ? appState.partBAnswers : appState.partAAnswers);
    
    if (!answers[currentQuestion.id]) {
        alert('Por favor, responda a pergunta antes de continuar');
        return;
    }
    
    if (appState.currentQuestionIndex < currentArea.questions.length - 1) {
        appState.currentQuestionIndex++;
    } else if (appState.currentAreaIndex < testData.areas.length - 1) {
        appState.currentAreaIndex++;
        appState.currentQuestionIndex = 0;
    } else {
        if (appState.mode === 'couple' && !appState.isPartB) {
            appState.isPartB = true;
            appState.currentAreaIndex = 0;
            appState.currentQuestionIndex = 0;
            appState.partBAnswers = {};
        } else {
            appState.currentScreen = 'results';
        }
    }
    
    saveToLocalStorage();
    render();
}

function previousQuestion() {
    if (appState.currentQuestionIndex > 0) {
        appState.currentQuestionIndex--;
    } else if (appState.currentAreaIndex > 0) {
        appState.currentAreaIndex--;
        appState.currentQuestionIndex = testData.areas[appState.currentAreaIndex].questions.length - 1;
    }
    saveToLocalStorage();
    render();
}

function calculateScores(answers) {
    const scores = {};
    
    testData.areas.forEach(area => {
        let totalScore = 0;
        let maxScore = 0;
        
        area.questions.forEach(question => {
            if (answers[question.id] !== undefined) {
                const answerIndex = parseInt(answers[question.id]);
                if (question.type === 'scale') {
                    totalScore += answerIndex;
                    maxScore += 10;
                } else {
                    totalScore += question.scores[answerIndex];
                    maxScore += 10;
                }
            }
        });
        
        scores[area.id] = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;
    });
    
    return scores;
}

function getDiagnosis(scores) {
    const avgScore = Object.values(scores).reduce((a, b) => a + b, 0) / Object.values(scores).length;
    const lowestArea = Object.entries(scores).sort((a, b) => a[1] - b[1])[0];
    const lowestAreaName = testData.areas.find(a => a.id === lowestArea[0])?.name;
    
    let diagnosis = {};
    
    if (avgScore >= 75) {
        diagnosis.title = '✅ Relacionamento em Equilíbrio';
        diagnosis.description = 'Vocês parecem ter boa conexão, comunicação funcional e sinais positivos de parceria. Ainda assim, pequenos ajustes podem fortalecer ainda mais a relação.';
    } else if (avgScore >= 60) {
        diagnosis.title = '⚠️ Alerta Amarelo';
        diagnosis.description = 'A relação ainda tem base, mas existem sinais de rotina, desalinhamento ou queda de conexão. Esse é o momento ideal para ajustar antes que vire afastamento.';
    } else if (avgScore >= 40) {
        diagnosis.title = '⏸️ Relação no Automático';
        diagnosis.description = 'Vocês podem estar convivendo mais do que se conectando. A rotina, a falta de conversa ou a queda no desejo podem estar criando distância aos poucos.';
    } else {
        diagnosis.title = '🚨 Risco de Desconexão';
        diagnosis.description = 'Existem sinais importantes de afastamento emocional, baixa comunicação ou perda de desejo. O próximo passo não é cobrar mais, mas entender o que está criando distância.';
    }
    
    const recommendations = {
        'conexao': 'Seu maior ponto de atenção é a conexão emocional. Vocês talvez estejam se distanciando emocionalmente. Retomar momentos de presença genuína é essencial.',
        'comunicacao': 'Seu maior ponto de atenção é a comunicação. Vocês talvez estejam evitando conversas difíceis ou transformando tudo em discussão. Aprender a conversar sem defensivas é crucial.',
        'desejo': 'Seu maior ponto de atenção é desejo e intimidade. Isso não deve ser tratado como cobrança, mas como sinal de que a conexão e o clima precisam ser reconstruídos.',
        'rotina': 'Seu maior ponto de atenção é a rotina. Quando a relação cai no automático, o desejo e a admiração também começam a perder força. Pequenas mudanças podem fazer grande diferença.',
        'respeito': 'Seu maior ponto de atenção é respeito e confiança. Sem esses pilares, é difícil construir intimidade e segurança. Retomar a confiança é o primeiro passo.',
        'satisfacao': 'Seu maior ponto de atenção é a satisfação individual. Quando um ou ambos não estão satisfeitos, o relacionamento sofre. É hora de conversar sobre necessidades reais.'
    };
    
    diagnosis.recommendation = recommendations[lowestArea[0]] || 'Trabalhe em fortalecer os pontos mais frágeis do relacionamento.';
    
    return diagnosis;
}

function goToModeSelection() {
    appState.currentScreen = 'modeSelection';
    render();
}

function selectMode(mode) {
    appState.mode = mode;
    appState.currentScreen = 'test';
    appState.currentAreaIndex = 0;
    appState.currentQuestionIndex = 0;
    appState.answers = {};
    appState.partAAnswers = {};
    appState.partBAnswers = {};
    appState.isPartB = false;
    saveToLocalStorage();
    render();
}

function shareResult() {
    const text = 'Fiz o teste "Termômetro do Casal" e descobri como está a saúde do meu relacionamento. Quer fazer também? 🌡️';
    
    // Codificar o resultado em base64 para compartilhar via URL
    const resultData = {
        answers: appState.mode === 'solo' ? appState.answers : (appState.isPartB ? appState.partBAnswers : appState.partAAnswers),
        mode: appState.mode,
        isPartB: appState.isPartB
    };
    
    const encoded = btoa(JSON.stringify(resultData));
    const shareUrl = window.location.href.split('?')[0] + '?result=' + encoded;
    const fullText = text + '\n\n' + shareUrl;
    
    if (navigator.share) {
        navigator.share({
            title: 'Termômetro do Casal',
            text: text,
            url: shareUrl
        }).catch(err => {
            copyToClipboard(fullText);
        });
    } else {
        copyToClipboard(fullText);
    }
}

function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
            alert('✅ Link copiado! Compartilhe com seus amigos.');
        }).catch(() => {
            fallbackCopy(text);
        });
    } else {
        fallbackCopy(text);
    }
}

function fallbackCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand('copy');
    document.body.removeChild(textarea);
    alert('✅ Link copiado! Compartilhe com seus amigos.');
}

function resetTest() {
    appState.currentScreen = 'home';
    appState.mode = null;
    appState.answers = {};
    appState.partAAnswers = {};
    appState.partBAnswers = {};
    appState.isPartB = false;
    appState.currentAreaIndex = 0;
    appState.currentQuestionIndex = 0;
    localStorage.removeItem('termometroState');
    render();
}

function saveToLocalStorage() {
    localStorage.setItem('termometroState', JSON.stringify(appState));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('termometroState');
    if (saved) {
        appState = JSON.parse(saved);
    }
}

// Carregar resultado compartilhado da URL
function loadSharedResult() {
    const params = new URLSearchParams(window.location.search);
    const sharedResult = params.get('result');
    
    if (sharedResult) {
        try {
            const decoded = JSON.parse(atob(sharedResult));
            // Restaurar o estado com os dados compartilhados
            appState.answers = decoded.answers || {};
            appState.partBAnswers = decoded.answers || {};
            appState.mode = decoded.mode || 'solo';
            appState.isPartB = decoded.isPartB || false;
            appState.currentScreen = 'results';
        } catch (e) {
            console.error('Erro ao carregar resultado compartilhado:', e);
        }
    }
}

// Inicializar
loadFromLocalStorage();
loadSharedResult();
render();
