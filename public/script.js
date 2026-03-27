// ===================================
// Floating Emojis Background
// ===================================
const emojis = ['💼', '🎯', '🤖', '💡', '🚀', '⭐', '💰', '🧠', '📊', '✅', '🏆', '💬'];

function createEmoji() {
  const container = document.getElementById('emojiBg');
  const emoji = document.createElement('div');
  emoji.className = 'emoji-float';
  emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  emoji.style.left = Math.random() * 100 + 'vw';
  emoji.style.animationDuration = (Math.random() * 15 + 10) + 's';
  emoji.style.animationDelay = (Math.random() * 5) + 's';
  emoji.style.fontSize = (Math.random() * 1.5 + 1) + 'rem';
  container.appendChild(emoji);
  setTimeout(() => emoji.remove(), 25000);
}

setInterval(createEmoji, 800);
for (let i = 0; i < 15; i++) setTimeout(createEmoji, i * 200);

// ===================================
// Translations
// ===================================
const translations = {
  en: {
    title: 'AI Interview Coach',
    subtitle: 'Practice interviews with AI and get instant professional feedback',
    jobLabel: 'Job Title',
    levelLabel: 'Experience Level',
    jobPlaceholder: 'e.g. Software Engineer, Data Analyst...',
    start: '🚀 Start Interview',
    submit: 'Submit Answer ➤',
    next: 'Next Question ➤',
    evaluating: 'Evaluating your answer...',
    resultsTitle: 'Interview Complete!',
    resultsSub: 'Here\'s your performance summary',
    restart: '🔄 Try Again',
    currentLang: 'English',
    dir: 'ltr',
    progressText: (current, total) => `Question ${current}/${total}`,
    placeholder: 'Type your answer here...',
    strengths: 'Strengths',
    improvements: 'Improvements',
    betterAnswer: 'Sample Better Answer',
  },
  ar: {
    title: 'مدرب المقابلات بالذكاء الاصطناعي',
    subtitle: 'تدرب على المقابلات مع الذكاء الاصطناعي واحصل على تقييم فوري',
    jobLabel: 'المسمى الوظيفي',
    levelLabel: 'مستوى الخبرة',
    jobPlaceholder: 'مثال: مهندس برمجيات، محلل بيانات...',
    start: '🚀 ابدأ المقابلة',
    submit: 'أرسل الإجابة ➤',
    next: 'السؤال التالي ➤',
    evaluating: 'جاري تقييم إجابتك...',
    resultsTitle: 'انتهت المقابلة!',
    resultsSub: 'ملخص أدائك',
    restart: '🔄 حاول مرة أخرى',
    currentLang: 'العربية',
    dir: 'rtl',
    progressText: (current, total) => `سؤال ${current}/${total}`,
    placeholder: 'اكتب إجابتك هنا...',
    strengths: 'نقاط القوة',
    improvements: 'نقاط التحسين',
    betterAnswer: 'إجابة نموذجية أفضل',
  },
  es: {
    title: 'Coach de Entrevistas con IA',
    subtitle: 'Practica entrevistas con IA y obtén retroalimentación profesional instantánea',
    jobLabel: 'Título del Trabajo',
    levelLabel: 'Nivel de Experiencia',
    jobPlaceholder: 'ej. Ingeniero de Software, Analista de Datos...',
    start: '🚀 Iniciar Entrevista',
    submit: 'Enviar Respuesta ➤',
    next: 'Siguiente Pregunta ➤',
    evaluating: 'Evaluando tu respuesta...',
    resultsTitle: '¡Entrevista Completa!',
    resultsSub: 'Resumen de tu desempeño',
    restart: '🔄 Intentar de Nuevo',
    currentLang: 'Español',
    dir: 'ltr',
    progressText: (current, total) => `Pregunta ${current}/${total}`,
    placeholder: 'Escribe tu respuesta aquí...',
    strengths: 'Fortalezas',
    improvements: 'Mejoras',
    betterAnswer: 'Mejor Respuesta de Ejemplo',
  },
  de: {
    title: 'KI Interview Coach',
    subtitle: 'Übe Vorstellungsgespräche mit KI und erhalte sofortiges professionelles Feedback',
    jobLabel: 'Berufsbezeichnung',
    levelLabel: 'Erfahrungsniveau',
    jobPlaceholder: 'z.B. Softwareentwickler, Datenanalyst...',
    start: '🚀 Interview Starten',
    submit: 'Antwort Senden ➤',
    next: 'Nächste Frage ➤',
    evaluating: 'Antwort wird bewertet...',
    resultsTitle: 'Interview Abgeschlossen!',
    resultsSub: 'Hier ist deine Leistungsübersicht',
    restart: '🔄 Nochmal Versuchen',
    currentLang: 'Deutsch',
    dir: 'ltr',
    progressText: (current, total) => `Frage ${current}/${total}`,
    placeholder: 'Schreibe deine Antwort hier...',
    strengths: 'Stärken',
    improvements: 'Verbesserungen',
    betterAnswer: 'Bessere Beispielantwort',
  }
};

// ===================================
// State
// ===================================
let currentLang = 'en';
let selectedLevel = 'Junior';
let questions = [];
let currentQuestion = 0;
let scores = [];
let evaluations = [];

// ===================================
// Language
// ===================================
function setLang(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = t.dir;
  document.getElementById('txt-title').textContent = t.title;
  document.getElementById('txt-subtitle').textContent = t.subtitle;
  document.getElementById('txt-job-label').textContent = t.jobLabel;
  document.getElementById('txt-level-label').textContent = t.levelLabel;
  document.getElementById('jobTitle').placeholder = t.jobPlaceholder;
  document.getElementById('txt-start').textContent = t.start;
  document.getElementById('txt-submit').textContent = t.submit;
  document.getElementById('txt-next').textContent = t.next;
  document.getElementById('txt-evaluating').textContent = t.evaluating;
  document.getElementById('txt-results-title').textContent = t.resultsTitle;
  document.getElementById('txt-results-sub').textContent = t.resultsSub;
  document.getElementById('txt-restart').textContent = t.restart;
  document.getElementById('currentLang').textContent = t.currentLang;
  document.getElementById('answerInput').placeholder = t.placeholder;
  toggleLangMenu();
}

function toggleLangMenu() {
  document.getElementById('langMenu').classList.toggle('open');
}

document.addEventListener('click', (e) => {
  if (!e.target.closest('.lang-bar')) {
    document.getElementById('langMenu').classList.remove('open');
  }
});

// ===================================
// Level Selection
// ===================================
function selectLevel(btn, level) {
  document.querySelectorAll('.level-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  selectedLevel = level;
}

// ===================================
// Start Interview
// ===================================
async function startInterview() {
  const jobTitle = document.getElementById('jobTitle').value.trim();
  if (!jobTitle) {
    alert(translations[currentLang].jobPlaceholder);
    return;
  }

  const btn = document.getElementById('startBtn');
  btn.disabled = true;
  btn.innerHTML = '<span>⏳ Loading...</span>';

  try {
    const response = await fetch('/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jobTitle, level: selectedLevel, lang: currentLang })
    });

    const data = await response.json();

    if (data.success) {
      questions = data.questions;
      currentQuestion = 0;
      scores = [];
      evaluations = [];
      showScreen('interviewScreen');
      loadQuestion();
    }
  } catch (error) {
    alert('Error generating questions. Please try again!');
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<span>${translations[currentLang].start}</span>`;
  }
}

// ===================================
// Load Question
// ===================================
function loadQuestion() {
  const t = translations[currentLang];
  document.getElementById('questionText').textContent = questions[currentQuestion];
  document.getElementById('answerInput').value = '';
  document.getElementById('evaluationBox').hidden = true;
  document.getElementById('loadingEval').hidden = true;
  document.getElementById('progressText').textContent = t.progressText(currentQuestion + 1, questions.length);
  document.getElementById('progressFill').style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
}

// ===================================
// Submit Answer
// ===================================
async function submitAnswer() {
  const answer = document.getElementById('answerInput').value.trim();
  if (!answer) return;

  document.getElementById('loadingEval').hidden = false;
  document.getElementById('answerInput').disabled = true;
  document.querySelector('.btn-submit').disabled = true;

  try {
    const response = await fetch('/evaluate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        question: questions[currentQuestion],
        answer,
        lang: currentLang
      })
    });

    const data = await response.json();

    if (data.success) {
      scores.push(data.evaluation.score);
      evaluations.push({ question: questions[currentQuestion], ...data.evaluation });
      showEvaluation(data.evaluation);
    }
  } catch (error) {
    alert('Error evaluating answer. Please try again!');
  } finally {
    document.getElementById('loadingEval').hidden = true;
    document.getElementById('answerInput').disabled = false;
    document.querySelector('.btn-submit').disabled = false;
  }
}

// ===================================
// Show Evaluation
// ===================================
function showEvaluation(evaluation) {
  const t = translations[currentLang];
  document.getElementById('scoreValue').textContent = evaluation.score;
  document.getElementById('evalContent').innerHTML = `
    <div class="eval-section">
      <h4>💬 ${t.strengths}</h4>
      <ul>${evaluation.strengths.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>
    <div class="eval-section">
      <h4>💡 ${t.improvements}</h4>
      <ul>${evaluation.improvements.map(i => `<li>${i}</li>`).join('')}</ul>
    </div>
    <div class="eval-section">
      <h4>⭐ ${t.betterAnswer}</h4>
      <p style="color:#94a3b8; line-height:1.7">${evaluation.betterAnswer}</p>
    </div>
  `;
  document.getElementById('evaluationBox').hidden = false;
  document.getElementById('evaluationBox').scrollIntoView({ behavior: 'smooth' });

  const isLast = currentQuestion === questions.length - 1;
  document.getElementById('txt-next').textContent = isLast ? '🏆 See Results' : translations[currentLang].next;
}

// ===================================
// Next Question
// ===================================
function nextQuestion() {
  currentQuestion++;
  if (currentQuestion >= questions.length) {
    showResults();
  } else {
    loadQuestion();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ===================================
// Show Results
// ===================================
function showResults() {
  const avg = (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1);
  document.getElementById('finalScore').textContent = avg;

  const list = document.getElementById('resultsList');
  list.innerHTML = evaluations.map((e) => `
    <div class="result-item">
      <div class="result-score">${e.score}/10</div>
      <p>${e.question}</p>
    </div>
  `).join('');

  showScreen('resultsScreen');
}

// ===================================
// Reset
// ===================================
function resetInterview() {
  questions = [];
  currentQuestion = 0;
  scores = [];
  evaluations = [];
  document.getElementById('jobTitle').value = '';
  showScreen('setupScreen');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ===================================
// Show Screen
// ===================================
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
  document.getElementById(screenId).classList.remove('hidden');
}