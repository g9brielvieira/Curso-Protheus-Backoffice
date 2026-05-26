/* ================================================================
   CONTABILIDADE PROTHEUS — LÓGICA DA APLICAÇÃO
   Navegação, render de quizzes, persistência de progresso,
   sistema de bloqueio sequencial e certificado.
   ================================================================ */

(function() {
  'use strict';

  // ============ CONFIG ============
  const STORAGE_KEY = 'curso-protheus-' + (document.body.dataset.courseId || 'default') + '-v1';
  const PASS_THRESHOLD = 4; // 4 de 5 = 80% (acima dos 70% mínimos)
  const MODULES_IN_ORDER = ['inicio', 'mod1', 'mod2', 'mod3', 'mod4', 'mod5', 'mod6', 'mod7', 'mod8', 'cert'];
  const QUIZ_MODULES = ['mod1', 'mod2', 'mod3', 'mod4', 'mod5', 'mod6', 'mod7', 'mod8'];

  // ============ STATE ============
  let state = {
    completed: {},      // { mod1: true, mod2: false, ... }
    currentModule: 'inicio',
    certName: ''
  };

  // ============ STORAGE ============
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        state = Object.assign(state, parsed);
      }
    } catch (e) {
      console.warn('Erro lendo progresso:', e);
    }
  }
  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Erro salvando progresso:', e);
    }
  }

  // ============ NAVIGATION ============
  function navigateTo(moduleId) {
    // Verifica bloqueio
    if (isLocked(moduleId)) {
      const link = document.querySelector(`.module-link[data-module="${moduleId}"]`);
      if (link) {
        link.style.animation = 'none';
        void link.offsetWidth;
        link.style.animation = 'shake 0.4s';
      }
      return;
    }

    // Esconde todos
    document.querySelectorAll('.module').forEach(m => m.classList.remove('module-active'));
    // Mostra o alvo
    const target = document.getElementById(moduleId);
    if (target) {
      target.classList.add('module-active');
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }

    // Atualiza link ativo
    document.querySelectorAll('.module-link').forEach(l => l.classList.remove('active'));
    const activeLink = document.querySelector(`.module-link[data-module="${moduleId}"]`);
    if (activeLink) activeLink.classList.add('active');

    state.currentModule = moduleId;
    saveState();

    // Fecha menu mobile se aberto
    document.getElementById('sidebar').classList.remove('open');
  }

  function isLocked(moduleId) {
    // Início, mod1 e cert nunca bloqueados (cert é a tela final, mas só "completa" com todos os quizzes)
    if (moduleId === 'inicio' || moduleId === 'mod1') return false;

    // cert exige todos os 8 módulos completos
    if (moduleId === 'cert') {
      return !QUIZ_MODULES.every(m => state.completed[m]);
    }

    // Para mod2..mod8, o anterior precisa estar completo
    const idx = MODULES_IN_ORDER.indexOf(moduleId);
    if (idx <= 0) return false;
    const prev = MODULES_IN_ORDER[idx - 1];
    if (prev === 'inicio') return false;
    return !state.completed[prev];
  }

  function updateLockStates() {
    document.querySelectorAll('.module-link').forEach(link => {
      const mod = link.dataset.module;
      if (isLocked(mod)) {
        link.classList.add('locked');
      } else {
        link.classList.remove('locked');
      }
      if (state.completed[mod]) {
        link.classList.add('completed');
      } else {
        link.classList.remove('completed');
      }
    });
  }

  // ============ PROGRESS ============
  function updateProgress() {
    const total = QUIZ_MODULES.length;
    const done = QUIZ_MODULES.filter(m => state.completed[m]).length;
    const pct = Math.round((done / total) * 100);

    const fillEl = document.getElementById('progressFill');
    const pctEl = document.getElementById('progressPercent');
    if (fillEl) fillEl.style.width = pct + '%';
    if (pctEl) pctEl.textContent = pct + '%';
  }

  // ============ QUIZ RENDERING ============
  function renderQuizzes() {
    QUIZ_MODULES.forEach(modKey => {
      const quizContainer = document.querySelector(`.quiz[data-quiz="${modKey}"] .quiz-questions`);
      if (!quizContainer || !quizData[modKey]) return;

      const questions = quizData[modKey];
      quizContainer.innerHTML = '';

      questions.forEach((q, qIdx) => {
        const qDiv = document.createElement('div');
        qDiv.className = 'quiz-q';
        qDiv.dataset.qIdx = qIdx;
        qDiv.dataset.correct = q.correct;

        const qText = document.createElement('div');
        qText.className = 'quiz-q-text';
        qText.innerHTML = `<span class="q-num">Q${String(qIdx + 1).padStart(2, '0')}</span>${escapeHTML(q.q)}`;
        qDiv.appendChild(qText);

        const opts = document.createElement('div');
        opts.className = 'quiz-options';

        q.options.forEach((opt, oIdx) => {
          const label = document.createElement('label');
          label.className = 'quiz-option';
          const radioName = `quiz-${modKey}-q${qIdx}`;
          label.innerHTML = `
            <input type="radio" name="${radioName}" value="${oIdx}">
            <span>${escapeHTML(opt)}</span>
          `;
          opts.appendChild(label);
        });

        qDiv.appendChild(opts);
        quizContainer.appendChild(qDiv);
      });
    });
  }

  function escapeHTML(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // ============ QUIZ SUBMISSION ============
  function submitQuiz(quizEl) {
    const modKey = quizEl.dataset.quiz;
    const questions = quizEl.querySelectorAll('.quiz-q');
    let score = 0;
    let unanswered = 0;

    questions.forEach(qDiv => {
      const correct = parseInt(qDiv.dataset.correct, 10);
      const selected = qDiv.querySelector('input[type="radio"]:checked');
      const options = qDiv.querySelectorAll('.quiz-option');

      // Limpa classes anteriores
      options.forEach(o => o.classList.remove('correct', 'incorrect', 'was-correct'));

      if (!selected) {
        unanswered++;
        // Marca a correta para didática
        options[correct].classList.add('was-correct');
        return;
      }

      const selValue = parseInt(selected.value, 10);
      const selOption = selected.closest('.quiz-option');

      if (selValue === correct) {
        score++;
        selOption.classList.add('correct');
      } else {
        selOption.classList.add('incorrect');
        options[correct].classList.add('was-correct');
      }

      qDiv.classList.add('locked');
    });

    const total = questions.length;
    const resultEl = quizEl.querySelector('.quiz-result');
    const nextBtn = quizEl.querySelector('.next-module-btn');
    resultEl.classList.remove('pass', 'fail', 'show');
    resultEl.classList.add('show');

    if (unanswered > 0) {
      resultEl.classList.add('fail');
      resultEl.innerHTML = `<strong>Responda todas as ${total} perguntas.</strong> Você deixou ${unanswered} em branco.`;
      // Destrava as questões pois ainda não é submissão final
      questions.forEach(qDiv => qDiv.classList.remove('locked'));
      return;
    }

    if (score >= PASS_THRESHOLD) {
      resultEl.classList.add('pass');
      resultEl.innerHTML = `<strong>Aprovado!</strong> Você acertou ${score} de ${total}. Módulo concluído.`;
      state.completed[modKey] = true;
      saveState();
      updateLockStates();
      updateProgress();
      updateCertModules();
      if (nextBtn) nextBtn.classList.add('show');
    } else {
      resultEl.classList.add('fail');
      resultEl.innerHTML = `<strong>Quase lá.</strong> Você acertou ${score} de ${total}. Precisa de pelo menos ${PASS_THRESHOLD} acertos. Releia o módulo e tente novamente.`;
      // Permitir nova tentativa
      setTimeout(() => {
        questions.forEach(qDiv => {
          qDiv.classList.remove('locked');
          qDiv.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('correct', 'incorrect', 'was-correct'));
          qDiv.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
        });
        resultEl.classList.remove('show');
      }, 4000);
    }
  }

  // ============ CERTIFICATE ============
  function updateCertModules() {
    QUIZ_MODULES.forEach(m => {
      const el = document.querySelector(`.cert-mod[data-mod="${m}"]`);
      if (el) {
        if (state.completed[m]) el.classList.add('completed');
        else el.classList.remove('completed');
      }
    });

    // Nome
    const nameEl = document.getElementById('certName');
    if (nameEl && state.certName) {
      nameEl.textContent = state.certName;
    }

    // Data
    const dateEl = document.getElementById('certDate');
    if (dateEl) {
      const today = new Date();
      const months = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
      dateEl.textContent = `${today.getDate()} de ${months[today.getMonth()]} de ${today.getFullYear()}`;
    }
  }

  window.editCertName = function() {
    const name = prompt('Digite seu nome completo para o certificado:', state.certName || '');
    if (name && name.trim()) {
      state.certName = name.trim();
      saveState();
      const nameEl = document.getElementById('certName');
      if (nameEl) nameEl.textContent = state.certName;
    }
  };

  // ============ RESET ============
  function resetProgress() {
    if (!confirm('Tem certeza? Todo seu progresso será apagado.')) return;
    state = { completed: {}, currentModule: 'inicio', certName: '' };
    localStorage.removeItem(STORAGE_KEY);
    updateLockStates();
    updateProgress();
    updateCertModules();
    // Reseta visualmente os quizzes
    document.querySelectorAll('.quiz').forEach(quiz => {
      quiz.querySelectorAll('.quiz-q').forEach(q => {
        q.classList.remove('locked');
        q.querySelectorAll('.quiz-option').forEach(o => o.classList.remove('correct','incorrect','was-correct'));
        q.querySelectorAll('input[type="radio"]').forEach(r => r.checked = false);
      });
      quiz.querySelector('.quiz-result').classList.remove('show', 'pass', 'fail');
      const btn = quiz.querySelector('.next-module-btn');
      if (btn) btn.classList.remove('show');
    });
    navigateTo('inicio');
  }

  // ============ EVENT WIRING ============
  function wireEvents() {
    // Links da sidebar
    document.querySelectorAll('.module-link').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const mod = link.dataset.module;
        navigateTo(mod);
      });
    });

    // Botões de submeter quiz
    document.querySelectorAll('.quiz-submit').forEach(btn => {
      btn.addEventListener('click', () => {
        const quiz = btn.closest('.quiz');
        if (quiz) submitQuiz(quiz);
      });
    });

    // Botões "avançar para próximo módulo"
    document.querySelectorAll('.next-module-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = btn.dataset.next;
        if (next) navigateTo(next);
      });
    });

    // Reset
    const resetBtn = document.getElementById('resetProgress');
    if (resetBtn) resetBtn.addEventListener('click', resetProgress);

    // Mobile menu
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if (mobileBtn) {
      mobileBtn.addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
      });
    }

    // Sidebar toggle (desktop) — apenas visual feedback por enquanto
    const sidebarToggle = document.getElementById('sidebarToggle');
    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => {
        document.getElementById('sidebar').classList.toggle('open');
      });
    }
  }

  // Atalho global usado pelo botão hero
  window.navigateTo = navigateTo;

  // ============ SHAKE ANIMATION (para módulos bloqueados) ============
  const styleEl = document.createElement('style');
  styleEl.textContent = `
    @keyframes shake {
      0%, 100% { transform: translateX(0); }
      25% { transform: translateX(-4px); }
      75% { transform: translateX(4px); }
    }
  `;
  document.head.appendChild(styleEl);

  // ============ INIT ============
  function init() {
    loadState();
    renderQuizzes();
    wireEvents();
    updateLockStates();
    updateProgress();
    updateCertModules();
    // Restaura módulo onde o usuário estava
    if (state.currentModule && state.currentModule !== 'inicio') {
      if (!isLocked(state.currentModule)) {
        navigateTo(state.currentModule);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
