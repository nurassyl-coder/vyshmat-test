const TOPIC_NAMES = {
  matrices: "Матрицалар және анықтауыштар",
  systems: "Сызықтық теңдеулер жүйесі",
  vectors: "Векторлық алгебра",
  geometry: "Аналитикалық геометрия",
  limits: "Функция және шектер",
  derivatives: "Туынды және дифференциал",
  integrals: "Интегралдар және дербес туынды",
};

const STORAGE_KEY = "vyshmat_test_stats_v1";

let state = {
  mode: "practice",
  quiz: [],
  currentIndex: 0,
  answers: {}, // index -> chosen variant index
  timerSeconds: 0,
  timerId: null,
};

const el = (id) => document.getElementById(id);

function loadStats() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { solved: 0, correct: 0, mistakes: [] };
  } catch {
    return { solved: 0, correct: 0, mistakes: [] };
  }
}

function saveStats(stats) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

function updateHomeStats() {
  const stats = loadStats();
  el("total-q-count").textContent = QUESTIONS.length;
  el("solved-q-count").textContent = stats.solved;
  const acc = stats.solved > 0 ? Math.round((stats.correct / stats.solved) * 100) : 0;
  el("accuracy-stat").textContent = `${acc}%`;
}

function renderMath(container) {
  if (window.renderMathInElement) {
    window.renderMathInElement(container, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false },
      ],
      throwOnError: false,
    });
  }
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function showScreen(name) {
  ["home", "quiz", "result"].forEach((s) => {
    el(`screen-${s}`).classList.toggle("hidden", s !== name);
  });
  el("btn-home").classList.toggle("hidden", name === "home");
}

function startQuiz() {
  const topic = el("topic-select").value;
  const countVal = el("count-select").value;
  const shuffleQ = el("shuffle-questions").checked;
  const shuffleV = el("shuffle-variants").checked;
  const stats = loadStats();

  let pool = QUESTIONS.filter((q) => topic === "all" || q.topic === topic);

  if (state.mode === "mistakes") {
    pool = pool.filter((q) => stats.mistakes.includes(q.id));
    if (pool.length === 0) {
      alert("Қазірше қате жауап берілген сұрақтар жоқ! Алдымен жаттығу немесе емтихан режимінде тест тапсырыңыз.");
      return;
    }
  }

  if (shuffleQ) pool = shuffleArray(pool);
  if (countVal !== "all") {
    pool = pool.slice(0, parseInt(countVal, 10));
  }

  state.quiz = pool.map((q) => {
    if (!shuffleV) return { ...q };
    const indexed = q.variants.map((text, idx) => ({ text, isCorrect: idx === q.correct }));
    const mixed = shuffleArray(indexed);
    return {
      ...q,
      variants: mixed.map((v) => v.text),
      correct: mixed.findIndex((v) => v.isCorrect),
    };
  });

  state.currentIndex = 0;
  state.answers = {};
  stopTimer();

  if (state.mode === "exam") {
    state.timerSeconds = state.quiz.length * 60;
    el("timer-box").classList.remove("hidden");
    updateTimerDisplay();
    state.timerId = setInterval(() => {
      state.timerSeconds--;
      updateTimerDisplay();
      if (state.timerSeconds <= 0) {
        finishQuiz();
      }
    }, 1000);
  } else {
    el("timer-box").classList.add("hidden");
  }

  showScreen("quiz");
  renderQuestion();
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

function updateTimerDisplay() {
  const m = String(Math.floor(state.timerSeconds / 60)).padStart(2, "0");
  const s = String(state.timerSeconds % 60).padStart(2, "0");
  el("timer-text").textContent = `${m}:${s}`;
}

function renderQuestion() {
  const q = state.quiz[state.currentIndex];
  const total = state.quiz.length;
  el("q-counter").textContent = `${state.currentIndex + 1} / ${total}`;
  el("q-topic-badge").textContent = TOPIC_NAMES[q.topic] || q.topic;
  el("progress-fill").style.width = `${((state.currentIndex + 1) / total) * 100}%`;

  el("question-text").innerHTML = q.q;
  const list = el("variants-list");
  list.innerHTML = "";

  const chosen = state.answers[state.currentIndex];
  const showFeedback = state.mode !== "exam" && chosen !== undefined;
  const letters = ["A", "B", "C", "D", "E"];

  q.variants.forEach((vText, idx) => {
    const btn = document.createElement("button");
    btn.className = "variant-btn";
    if (chosen === idx) btn.classList.add("selected");
    if (showFeedback) {
      btn.disabled = true;
      if (idx === q.correct) btn.classList.add("correct");
      else if (idx === chosen) btn.classList.add("wrong");
    }
    btn.innerHTML = `<span class="variant-letter">${letters[idx]}</span><span class="variant-content">${vText}</span>`;
    btn.addEventListener("click", () => selectVariant(idx));
    list.appendChild(btn);
  });

  const fb = el("feedback-box");
  if (showFeedback) {
    fb.classList.remove("hidden", "correct", "wrong");
    if (chosen === q.correct) {
      fb.classList.add("correct");
      fb.innerHTML = "✅ <strong>Дұрыс!</strong>";
    } else {
      fb.classList.add("wrong");
      fb.innerHTML = `❌ <strong>Қате.</strong> Дұрыс жауап: <strong>${letters[q.correct]}</strong>`;
    }
  } else {
    fb.classList.add("hidden");
  }

  el("btn-prev").disabled = state.currentIndex === 0;
  el("btn-next").textContent = state.currentIndex === total - 1 ? "Аяқтау →" : "Келесі →";

  renderMath(el("screen-quiz"));
}

function selectVariant(idx) {
  if (state.mode !== "exam" && state.answers[state.currentIndex] !== undefined) return;
  state.answers[state.currentIndex] = idx;
  renderQuestion();
}

function finishQuiz() {
  stopTimer();
  const stats = loadStats();
  let correctCount = 0;
  let wrongItems = [];

  state.quiz.forEach((q, i) => {
    const chosen = state.answers[i];
    const isRight = chosen === q.correct;
    if (chosen !== undefined) {
      stats.solved++;
      if (isRight) {
        stats.correct++;
        stats.mistakes = stats.mistakes.filter((id) => id !== q.id);
      } else {
        if (!stats.mistakes.includes(q.id)) stats.mistakes.push(q.id);
      }
    }
    if (isRight) {
      correctCount++;
    } else {
      wrongItems.push({ q, chosen });
    }
  });

  saveStats(stats);
  updateHomeStats();

  const total = state.quiz.length;
  const wrongCount = total - correctCount;
  const percent = total > 0 ? Math.round((correctCount / total) * 100) : 0;

  el("res-correct").textContent = correctCount;
  el("res-wrong").textContent = wrongCount;
  el("res-percent").textContent = `${percent}%`;

  if (percent >= 80) {
    el("result-emoji").textContent = "🏆";
    el("result-title").textContent = "Тамаша нәтиже!";
  } else if (percent >= 50) {
    el("result-emoji").textContent = "👍";
    el("result-title").textContent = "Жақсы! Тағы сәл дайындалу керек.";
  } else {
    el("result-emoji").textContent = "📚";
    el("result-title").textContent = "Қайталап шығу ұсынылады";
  }

  el("result-subtitle").textContent = `${total} сұрақтың ${correctCount}-іне дұрыс жауап бердіңіз.`;
  el("btn-review").classList.toggle("hidden", wrongItems.length === 0);

  const reviewList = el("review-list");
  reviewList.classList.add("hidden");
  reviewList.innerHTML = "";
  wrongItems.forEach(({ q, chosen }) => {
    const div = document.createElement("div");
    div.className = "review-item";
    div.innerHTML = `
      <div class="q-title">${q.q}</div>
      <div class="ans-row user-wrong">Сіздің жауабыңыз: ${chosen !== undefined ? q.variants[chosen] : "Жауап берілмеді"}</div>
      <div class="ans-row right-ans">Дұрыс жауап: ${q.variants[q.correct]}</div>
    `;
    reviewList.appendChild(div);
  });

  showScreen("result");
}

// Event Listeners
document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.mode = btn.dataset.mode;
  });
});

el("btn-start").addEventListener("click", startQuiz);
el("btn-prev").addEventListener("click", () => {
  if (state.currentIndex > 0) {
    state.currentIndex--;
    renderQuestion();
  }
});
el("btn-next").addEventListener("click", () => {
  if (state.currentIndex < state.quiz.length - 1) {
    state.currentIndex++;
    renderQuestion();
  } else {
    finishQuiz();
  }
});
el("btn-finish").addEventListener("click", finishQuiz);
el("btn-retry").addEventListener("click", startQuiz);
el("btn-review").addEventListener("click", () => {
  const rl = el("review-list");
  rl.classList.toggle("hidden");
  renderMath(rl);
});
el("btn-home").addEventListener("click", () => {
  stopTimer();
  showScreen("home");
});
el("btn-result-home").addEventListener("click", () => showScreen("home"));

el("btn-theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");
  el("btn-theme").textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

document.addEventListener("keydown", (e) => {
  if (el("screen-quiz").classList.contains("hidden")) return;
  if (e.key >= "1" && e.key <= "5") {
    const idx = parseInt(e.key, 10) - 1;
    if (idx < state.quiz[state.currentIndex].variants.length) selectVariant(idx);
  } else if (e.key === "ArrowRight" || e.key === "Enter") {
    el("btn-next").click();
  } else if (e.key === "ArrowLeft") {
    el("btn-prev").click();
  }
});

window.addEventListener("DOMContentLoaded", () => {
  updateHomeStats();
});
