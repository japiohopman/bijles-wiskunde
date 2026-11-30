(() => {
  "use strict";

  const STORAGE_KEY = "rekenrally-oppervlakte-v1";
  const lessons = [
    {
      id: "3.1", short: "Rechthoek", title: "Oppervlakte rechthoek", icon: "▭",
      lead: "Een rechthoek is opgebouwd uit rijen en kolommen. Vermenigvuldig de lengte met de breedte en je weet hoeveel vierkante vakjes erin passen.",
      formula: "A = l × b", formulaNote: "oppervlakte = lengte × breedte",
      exampleTitle: "Rekenvoorbeeld",
      example: "Een rechthoek is 2 dm lang en 15 cm breed. Reken eerst alles om naar centimeters.",
      steps: ["2 dm = 20 cm", "A = 20 × 15", "A = 300 cm²"],
      tip: "Lang × breed. Zet lengtes eerst in dezelfde eenheid: 2 dm = 20 cm. Let op: 1 dm² = 100 cm² en 1 m² = 10.000 cm².",
      check: { question: "Een rechthoek is 8 cm lang en 4 cm breed. Wat is de oppervlakte?", options: ["12 cm²", "24 cm²", "32 cm²"], answer: 2, feedback: "Je vermenigvuldigt lengte en breedte: 8 × 4 = 32 cm²." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Rechthoek met lengte 8 centimeter en breedte 4 centimeter"><defs><pattern id="gridRect" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#9eb78c" stroke-width="1"/></pattern></defs><rect x="76" y="35" width="176" height="88" rx="3" fill="#d9edb7" stroke="#315b45" stroke-width="2"/><rect x="76" y="35" width="176" height="88" fill="url(#gridRect)"/><path d="M76 145H252M76 140V150M252 140V150" stroke="#315b45" stroke-width="1.5"/><text x="164" y="166" fill="#315b45" font-size="12" text-anchor="middle" font-weight="700">8 cm · lengte</text><path d="M58 35V123M53 35H63M53 123H63" stroke="#315b45" stroke-width="1.5"/><text x="39" y="82" fill="#315b45" font-size="12" text-anchor="middle" transform="rotate(-90 39 82)" font-weight="700">4 cm</text><text x="164" y="92" text-anchor="middle" fill="#315b45" font-size="17" font-weight="800">A = 8 × 4</text></svg>`
    },
    {
      id: "3.2", short: "Driehoek", title: "Oppervlakte driehoek", icon: "△",
      lead: "Twee dezelfde driehoeken passen samen in een rechthoek of parallellogram. Eén driehoek is dus precies de helft van basis × hoogte.",
      formula: "A = (b × h) ÷ 2", formulaNote: "basis × loodrechte hoogte, gedeeld door 2",
      exampleTitle: "Rekenvoorbeeld",
      example: "Een driehoek heeft een basis van 10 cm en een loodrechte hoogte van 6 cm.",
      steps: ["A = (10 × 6) ÷ 2", "A = 60 ÷ 2", "A = 30 cm²"],
      tip: "Eerst basis × hoogte, daarna delen door 2. De hoogte staat altijd recht op de basis (90°).",
      check: { question: "Basis = 12 cm en hoogte = 5 cm. Wat is de oppervlakte?", options: ["60 cm²", "30 cm²", "17 cm²"], answer: 1, feedback: "(12 × 5) ÷ 2 = 30 cm². Vergeet het delen door 2 niet." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Driehoek met basis 10 centimeter en hoogte 6 centimeter"><path d="M62 155L291 155L217 34Z" fill="#ffe1d8" stroke="#c56b56" stroke-width="2.5"/><path d="M217 34V155" stroke="#315b45" stroke-width="2" stroke-dasharray="5 4"/><path d="M217 145H227V155" fill="none" stroke="#315b45" stroke-width="1.6"/><path d="M62 174H291M62 169V179M291 169V179" stroke="#315b45" stroke-width="1.4"/><text x="177" y="194" text-anchor="middle" fill="#315b45" font-size="12" font-weight="700">basis = 10 cm</text><text x="232" y="93" fill="#315b45" font-size="12" font-weight="700">6 cm</text><text x="169" y="123" text-anchor="middle" fill="#9d5544" font-size="15" font-weight="800">½</text></svg>`
    },
    {
      id: "3.3", short: "Parallellogram", title: "Oppervlakte parallellogram", icon: "▱",
      lead: "Een parallellogram is eigenlijk een rechthoek die een stukje is verschoven. De oppervlakte blijft basis × loodrechte hoogte.",
      formula: "A = b × h", formulaNote: "basis × loodrechte hoogte",
      exampleTitle: "Rekenvoorbeeld",
      example: "Een parallellogram heeft een basis van 8 cm en een loodrechte hoogte van 5 cm.",
      steps: ["A = 8 × 5", "A = 40 cm²"],
      tip: "Let op: de schuine zijkant is niet de hoogte. De hoogte staat loodrecht (90°) op de basis.",
      check: { question: "Welke maat gebruik je als hoogte?", options: ["De schuine zijkant", "De loodrechte afstand tot de basis", "Altijd de langste zijde"], answer: 1, feedback: "Goed! De hoogte staat haaks op de basis. De schuine zijkant gebruik je niet." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Parallellogram met basis en loodrechte hoogte"><path d="M74 151L277 151L233 54L30 54Z" fill="#d9edb7" stroke="#315b45" stroke-width="2.5"/><path d="M233 54V151" stroke="#e07b61" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M222 140H233V151" fill="none" stroke="#e07b61" stroke-width="1.5"/><text x="175" y="174" text-anchor="middle" fill="#315b45" font-size="12" font-weight="700">basis (b)</text><text x="244" y="102" fill="#c3654e" font-size="12" font-weight="800">hoogte (h)</text><path d="M30 44L233 44" stroke="#9eb78c" stroke-width="1" stroke-dasharray="3 4"/><text x="151" y="27" text-anchor="middle" fill="#83927f" font-size="10">Niet de schuine zijde!</text></svg>`
    },
    {
      id: "3.4", short: "Vierhoeken", title: "Oppervlakte vierhoeken", icon: "◇",
      lead: "Een lastige vierhoek kun je vaak veranderen in vormen die je al kent. Verdeel de figuur in rechthoeken en driehoeken, of teken er een rechthoek omheen.",
      formula: "A totaal = deel 1 + deel 2", formulaNote: "of: buitenste rechthoek − ontbrekende stukken",
      exampleTitle: "Rekenvoorbeeld",
      example: "Een rechthoek van 10 × 8 cm heeft twee driehoekjes van elk 2 × 3 cm afgesneden.",
      steps: ["Buitenste rechthoek: 10 × 8 = 80", "Twee driehoeken: 2 × ((2 × 3) ÷ 2) = 6", "A = 80 − 6 = 74 cm²"],
      tip: "Verdeel en tel op, of lijst in en trek de ontbrekende driehoeken af. Kijk welke route het makkelijkst is.",
      check: { question: "Je splitst een samengestelde figuur in twee rechthoeken. Wat doe je daarna?", options: ["De oppervlaktes optellen", "De lengtes optellen", "De oppervlaktes vermenigvuldigen"], answer: 0, feedback: "Precies: bereken beide rechthoeken en tel de oppervlaktes bij elkaar op." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Vierhoek in een rechthoek met twee afgesneden driehoeken"><rect x="64" y="27" width="232" height="150" fill="#e7efd9" stroke="#315b45" stroke-width="2" stroke-dasharray="6 4"/><path d="M64 27L296 27L274 177L83 177Z" fill="#d9edb7" stroke="#315b45" stroke-width="2.5"/><path d="M64 27L83 177L64 177Z" fill="#ffe1d8" stroke="#c56b56" stroke-width="1.5"/><path d="M296 27L296 177L274 177Z" fill="#ffe1d8" stroke="#c56b56" stroke-width="1.5"/><text x="180" y="105" text-anchor="middle" fill="#315b45" font-size="17" font-weight="800">A = 80 − 6</text><text x="76" y="104" fill="#a55342" font-size="9" transform="rotate(-8 76 104)">eraf</text><text x="284" y="104" fill="#a55342" font-size="9" transform="rotate(8 284 104)">eraf</text><text x="180" y="197" fill="#718077" text-anchor="middle" font-size="10">Lijst in en trek de hoekjes af</text></svg>`
    },
    {
      id: "3.5", short: "Cirkel", title: "Omtrek en oppervlakte cirkel", icon: "◯",
      lead: "Bij een cirkel zijn er twee verschillende vragen: hoe lang is de rand (omtrek), en hoeveel ruimte zit er binnenin (oppervlakte)?",
      formula: "O = π × d   ·   A = π × r²", formulaNote: "d = diameter · r = straal · π ≈ 3,14",
      exampleTitle: "Rekenvoorbeeld",
      example: "Een cirkel heeft een straal van 4 cm. Bereken de omtrek en de oppervlakte.",
      steps: ["O = 2 × π × 4 ≈ 25,1 cm", "A = π × 4² = π × 16", "A ≈ 50,3 cm²"],
      tip: "Omtrek = de rand, dus gewone centimeters. Oppervlakte = binnenkant, dus vierkante centimeters. Straal is de helft van de diameter.",
      check: { question: "Een cirkel heeft straal 3 cm. Welke berekening hoort bij de oppervlakte?", options: ["π × 3", "2 × π × 3", "π × 3²"], answer: 2, feedback: "Juist: oppervlakte is π × straal × straal = 9π cm² (ongeveer 28,3 cm²)." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Cirkel met straal en diameter aangegeven"><circle cx="174" cy="99" r="67" fill="#ffe7bd" stroke="#c18d2e" stroke-width="2.5"/><path d="M107 99H241" stroke="#315b45" stroke-width="2" stroke-dasharray="5 4"/><path d="M174 99L221 51" stroke="#c56b56" stroke-width="3"/><circle cx="174" cy="99" r="3.5" fill="#315b45"/><text x="177" y="91" fill="#315b45" font-size="11" font-weight="800">r</text><text x="174" y="121" fill="#315b45" text-anchor="middle" font-size="10">diameter (d)</text><text x="245" y="48" fill="#c56b56" font-size="11" font-weight="800">straal</text><text x="174" y="190" fill="#856622" text-anchor="middle" font-size="11" font-weight="700">π ≈ 3,14</text></svg>`
    },
    {
      id: "3.6", short: "Ruimtefiguren", title: "Oppervlakte ruimtefiguren", icon: "▣",
      lead: "Bij een ruimtefiguur tel je de oppervlaktes van alle buitenvlakken op. Een uitslag helpt: vouw de figuur als het ware open en leg alle vlakken plat.",
      formula: "Balk: A = 2(lb + lh + bh)", formulaNote: "Kubus: A = 6 × rib² · Cilinder: A = 2πr² + 2πrh",
      exampleTitle: "Rekenvoorbeeld",
      example: "Een balk is 4 cm lang, 3 cm breed en 2 cm hoog.",
      steps: ["A = 2 × (4×3 + 4×2 + 3×2)", "A = 2 × (12 + 8 + 6)", "A = 52 cm²"],
      tip: "Een balk heeft 3 paren gelijke rechthoeken. Een kubus heeft 6 gelijke vierkanten. Vergeet geen enkel buitenvlak.",
      check: { question: "Hoeveel vlakken heeft een kubus?", options: ["4", "6", "8"], answer: 1, feedback: "Een kubus heeft 6 gelijke vierkante vlakken. Tel ze op in de uitslag." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Uitslag van een balk met zes rechthoekige vlakken"><g fill="#d9edb7" stroke="#315b45" stroke-width="1.7"><rect x="51" y="77" width="58" height="70"/><rect x="109" y="77" width="91" height="70" fill="#c4e49a"/><rect x="200" y="77" width="58" height="70"/><rect x="258" y="77" width="91" height="70" fill="#c4e49a"/><rect x="109" y="7" width="91" height="70" fill="#ffe1d8" stroke="#c56b56"/><rect x="109" y="147" width="91" height="55" fill="#ffe1d8" stroke="#c56b56"/></g><g fill="#315b45" font-size="10" font-weight="800" text-anchor="middle"><text x="80" y="115">zij</text><text x="154" y="115">voor</text><text x="229" y="115">zij</text><text x="303" y="115">achter</text><text x="154" y="45">boven</text><text x="154" y="179">onder</text></g></svg>`
    }
  ];

  const flashcards = [
    { category: "3.1 RECHTHOEK", question: "Hoe bereken je de oppervlakte van een rechthoek?", formula: "A = lengte × breedte", tip: "Lang × breed = oppervlakte." },
    { category: "3.2 DRIEHOEK", question: "Hoe bereken je de oppervlakte van een driehoek?", formula: "A = (basis × hoogte) ÷ 2", tip: "Basis × hoogte en dan halveren." },
    { category: "3.3 PARALLELLOGRAM", question: "Hoe bereken je de oppervlakte van een parallellogram?", formula: "A = basis × loodrechte hoogte", tip: "De schuine zijde is niet de hoogte." },
    { category: "3.4 VIERHOEKEN", question: "Wat doe je bij een lastige vierhoek?", formula: "Verdelen en optellen óf inlijsten en aftrekken", tip: "Maak bekende vormen: rechthoeken en driehoeken." },
    { category: "3.5 CIRKELOMTREK", question: "Hoe bereken je de omtrek van een cirkel?", formula: "O = π × diameter", tip: "Of: O = 2 × π × straal." },
    { category: "3.5 CIRKELOPPERVLAKTE", question: "Hoe bereken je de oppervlakte van een cirkel?", formula: "A = π × straal²", tip: "Straal × straal × 3,14." },
    { category: "3.6 BALK", question: "Hoe bereken je de totale oppervlakte van een balk?", formula: "A = 2(lb + lh + bh)", tip: "Drie paren gelijke rechthoeken." },
    { category: "3.6 KUBUS", question: "Hoe bereken je de oppervlakte van een kubus?", formula: "A = 6 × rib²", tip: "Zes gelijke vierkante vlakken." },
    { category: "3.6 CILINDER", question: "Waaruit bestaat de oppervlakte van een cilinder?", formula: "A = 2πr² + 2πrh", tip: "Twee cirkels + de mantel (uitgerolde rechthoek)." }
  ];

  const questions = [
    { topic: "3.1 RECHTHOEK", question: "Een rechthoek is 20 cm lang en 15 cm breed. Wat is de oppervlakte?", answers: ["35 cm²", "300 cm²", "70 cm²", "300 cm"], correct: 1, explanation: "20 × 15 = 300. Oppervlakte schrijf je in cm²." },
    { topic: "3.1 EENHEDEN", question: "Hoeveel centimeter is 2 dm?", answers: ["0,2 cm", "2 cm", "20 cm", "200 cm"], correct: 2, explanation: "1 dm = 10 cm, dus 2 × 10 = 20 cm." },
    { topic: "3.2 DRIEHOEK", question: "Een driehoek heeft basis 12 cm en hoogte 5 cm. Wat is de oppervlakte?", answers: ["60 cm²", "30 cm²", "17 cm²", "34 cm²"], correct: 1, explanation: "(12 × 5) ÷ 2 = 30 cm². Je deelt door 2 omdat een driehoek een halve parallellogram is." },
    { topic: "3.3 PARALLELLOGRAM", question: "Een parallellogram heeft basis 9 cm en hoogte 4 cm. Wat is de oppervlakte?", answers: ["13 cm²", "18 cm²", "36 cm²", "72 cm²"], correct: 2, explanation: "9 × 4 = 36 cm². Gebruik de loodrechte hoogte, niet de schuine zijde." },
    { topic: "3.3 HOOGTE", question: "Welke lijn is de hoogte van een parallellogram?", answers: ["De schuine zijkant", "De loodrechte afstand vanaf de basis", "Altijd de kortste zijde", "De onderkant"], correct: 1, explanation: "De hoogte staat loodrecht op de basis: er zit een hoek van 90° tussen." },
    { topic: "3.4 VIERHOEKEN", question: "Je splitst een samengestelde vierhoek in twee bekende vormen. Wat doe je daarna?", answers: ["De oppervlaktes optellen", "Alle zijden optellen", "De oppervlaktes delen", "Alle lengtes vermenigvuldigen"], correct: 0, explanation: "Bereken de losse oppervlaktes en tel ze bij elkaar op. Bij inlijsten kun je ontbrekende stukken juist aftrekken." },
    { topic: "3.5 CIRKELOMTREK", question: "Een cirkel heeft een diameter van 10 cm. Welke berekening geeft de omtrek?", answers: ["π × 10²", "2 × π × 10", "π × 10", "10 ÷ π"], correct: 2, explanation: "O = π × diameter = π × 10 ≈ 31,4 cm. De uitkomst is een lengte." },
    { topic: "3.5 CIRKELOPPERVLAKTE", question: "Een cirkel heeft een straal van 3 cm. Wat is de oppervlakteformule?", answers: ["π × 3", "2 × π × 3", "π × 3²", "3 × 3 ÷ 2"], correct: 2, explanation: "A = π × r² = π × 3 × 3 = 9π ≈ 28,3 cm²." },
    { topic: "3.6 BALK", question: "Een balk is 4 cm lang, 3 cm breed en 2 cm hoog. Wat is de totale oppervlakte?", answers: ["24 cm²", "26 cm²", "52 cm²", "48 cm²"], correct: 2, explanation: "A = 2 × (4×3 + 4×2 + 3×2) = 2 × 26 = 52 cm²." },
    { topic: "3.6 KUBUS", question: "Een kubus heeft ribben van 3 cm. Wat is de totale oppervlakte?", answers: ["9 cm²", "18 cm²", "27 cm²", "54 cm²"], correct: 3, explanation: "Een kubus heeft 6 gelijke vierkanten. 6 × 3² = 6 × 9 = 54 cm²." }
  ];

  const defaultState = { completed: [], knownCards: [], bestScore: 0 };
  let state = loadState();
  let selectedLesson = 0;
  let activeCard = 0;
  let cardRevealed = false;
  let quizIndex = 0;
  let quizScore = 0;
  let answered = false;

  function loadState() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
      if (!parsed || typeof parsed !== "object") return { ...defaultState };
      return {
        completed: Array.isArray(parsed.completed) ? parsed.completed : [],
        knownCards: Array.isArray(parsed.knownCards) ? parsed.knownCards : [],
        bestScore: Number.isFinite(parsed.bestScore) ? parsed.bestScore : 0
      };
    } catch (error) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (error) { /* private browsing can disable storage */ }
    updateProgress();
  }

  function updateProgress() {
    const total = lessons.length + flashcards.length;
    const earned = state.completed.length + state.knownCards.length;
    const percent = Math.round((earned / total) * 100);
    document.getElementById("overall-progress-fill").style.width = percent + "%";
    document.getElementById("overall-progress").setAttribute("aria-valuenow", String(percent));
    document.getElementById("progress-percent").textContent = percent + "%";
    document.getElementById("progress-copy").textContent = state.completed.length === 0 ? "Je avontuur begint hier." : state.completed.length + " van de 6 levels afgerond.";
    document.getElementById("known-count").textContent = state.knownCards.length;
    document.getElementById("total-cards").textContent = flashcards.length;
  }

  function renderLessonNav() {
    const nav = document.getElementById("lesson-nav");
    nav.innerHTML = lessons.map((lesson, index) => {
      const active = selectedLesson === index ? " active" : "";
      const done = state.completed.includes(lesson.id);
      return '<button type="button" class="' + active + '" data-lesson="' + index + '" aria-current="' + (selectedLesson === index ? "page" : "false") + '">' +
        '<span class="lesson-number">' + lesson.id + '</span><span>' + lesson.short + '</span><span class="lesson-check">' + (done ? "✓" : "") + '</span></button>';
    }).join("");
    nav.querySelectorAll("button").forEach(button => button.addEventListener("click", () => {
      selectedLesson = Number(button.dataset.lesson);
      renderLessonNav();
      renderLesson();
    }));
  }

  function renderLesson() {
    const lesson = lessons[selectedLesson];
    const done = state.completed.includes(lesson.id);
    const panel = document.getElementById("lesson-panel");
    panel.innerHTML =
      '<div class="lesson-panel-head"><div><div class="lesson-kicker">LEVEL ' + lesson.id + ' / 3 · OPPERVLAKTE</div><h3>' + lesson.title + '</h3></div>' +
      '<button class="lesson-done' + (done ? " done" : "") + '" id="mark-lesson">' + (done ? "✓ Geleerd" : "Markeer als geleerd") + '</button></div>' +
      '<p class="lesson-lead">' + lesson.lead + '</p>' +
      '<div class="lesson-columns"><div class="lesson-visual">' + lesson.visual + '</div><div class="lesson-text">' +
      '<div class="formula-box"><span>DE FORMULE / AANPAK</span><strong>' + lesson.formula + '</strong><small>' + lesson.formulaNote + '</small></div>' +
      '<div class="example-box"><span>' + lesson.exampleTitle.toUpperCase() + '</span><p>' + lesson.example + '</p><div class="example-steps">' + lesson.steps.map(step => '<div>' + step + '</div>').join("") + '</div></div>' +
      '<div class="tip-box"><span>ONTHOUD DIT</span>' + lesson.tip + '</div></div></div>' +
      '<div class="lesson-bottom"><small>Heb je de uitleg begrepen? Test jezelf met één vraag.</small><button class="mini-check-button" id="open-mini-check">Mini-check <span aria-hidden="true">→</span></button></div>' +
      '<div class="mini-check" id="mini-check" hidden><h4>' + lesson.check.question + '</h4><div class="mini-options">' + lesson.check.options.map((option, index) => '<button type="button" data-option="' + index + '">' + option + '</button>').join("") + '</div><p class="mini-feedback" id="mini-feedback" aria-live="polite"></p></div>';

    document.getElementById("mark-lesson").addEventListener("click", () => {
      if (state.completed.includes(lesson.id)) state.completed = state.completed.filter(id => id !== lesson.id);
      else state.completed.push(lesson.id);
      saveState(); renderLessonNav(); renderLesson();
    });
    document.getElementById("open-mini-check").addEventListener("click", () => {
      const check = document.getElementById("mini-check");
      check.hidden = !check.hidden;
      if (!check.hidden) check.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    document.querySelectorAll(".mini-options button").forEach(button => button.addEventListener("click", () => {
      const choice = Number(button.dataset.option);
      const feedback = document.getElementById("mini-feedback");
      document.querySelectorAll(".mini-options button").forEach((option, index) => {
        option.disabled = true;
        if (index === lesson.check.answer) option.classList.add("correct");
        else if (index === choice) option.classList.add("incorrect");
      });
      feedback.textContent = (choice === lesson.check.answer ? "Goed gedaan! " : "Bijna! ") + lesson.check.feedback;
      if (choice === lesson.check.answer && !state.completed.includes(lesson.id)) {
        state.completed.push(lesson.id); saveState(); renderLessonNav();
        document.getElementById("mark-lesson").classList.add("done");
        document.getElementById("mark-lesson").textContent = "✓ Geleerd";
      }
    }));
  }

  function showCard() {
    const card = flashcards[activeCard];
    document.getElementById("flashcard-category").textContent = "FORMULEKAART " + String(activeCard + 1).padStart(2, "0");
    document.getElementById("flashcard-question").textContent = card.question;
    document.getElementById("flashcard-formula").textContent = card.formula;
    document.getElementById("flashcard-tip").textContent = card.tip;
    document.getElementById("flashcard-index").textContent = String(activeCard + 1).padStart(2, "0") + " / " + String(flashcards.length).padStart(2, "0");
    document.getElementById("flashcard-answer").hidden = !cardRevealed;
    document.getElementById("flashcard-symbol").textContent = cardRevealed ? "✓" : "?";
    document.getElementById("reveal-card").hidden = cardRevealed;
    document.getElementById("rating-controls").hidden = !cardRevealed;
  }

  function advanceCard(markKnown) {
    const card = flashcards[activeCard];
    if (markKnown && !state.knownCards.includes(activeCard)) state.knownCards.push(activeCard);
    if (!markKnown) state.knownCards = state.knownCards.filter(index => index !== activeCard);
    saveState();
    activeCard = (activeCard + 1) % flashcards.length;
    cardRevealed = false;
    showCard();
    renderLessonNav();
  }

  function shuffleQuestions() {
    return questions.map(question => ({ ...question, answers: [...question.answers] })).sort(() => Math.random() - 0.5);
  }
  let quizQuestions = shuffleQuestions();

  function renderQuestion() {
    const question = quizQuestions[quizIndex];
    answered = false;
    document.getElementById("quiz-card").hidden = false;
    document.getElementById("quiz-finish").hidden = true;
    document.getElementById("quiz-round-label").textContent = "VRAAG " + (quizIndex + 1) + " VAN " + quizQuestions.length;
    document.getElementById("quiz-score").textContent = quizScore;
    document.getElementById("quiz-progress-fill").style.width = ((quizIndex) / quizQuestions.length * 100) + "%";
    document.getElementById("quiz-topic").textContent = question.topic;
    document.getElementById("quiz-question").textContent = question.question;
    document.getElementById("quiz-feedback").hidden = true;
    document.getElementById("quiz-next").disabled = true;
    document.getElementById("quiz-next").textContent = quizIndex === quizQuestions.length - 1 ? "Bekijk mijn score →" : "Volgende vraag →";
    const grid = document.getElementById("answer-grid");
    grid.innerHTML = question.answers.map((answer, index) =>
      '<button type="button" class="answer-option" data-answer="' + index + '"><span class="answer-letter">' + String.fromCharCode(65 + index) + '</span><span>' + answer + '</span></button>'
    ).join("");
    grid.querySelectorAll("button").forEach(button => button.addEventListener("click", () => chooseAnswer(Number(button.dataset.answer))));
  }

  function chooseAnswer(choice) {
    if (answered) return;
    answered = true;
    const question = quizQuestions[quizIndex];
    const correct = choice === question.correct;
    if (correct) quizScore += 1;
    document.getElementById("quiz-score").textContent = quizScore;
    document.querySelectorAll(".answer-option").forEach((button, index) => {
      button.disabled = true;
      if (index === question.correct) button.classList.add("correct");
      else if (index === choice) button.classList.add("incorrect");
    });
    const feedback = document.getElementById("quiz-feedback");
    feedback.hidden = false;
    feedback.innerHTML = "<strong>" + (correct ? "Yes! Helemaal goed. " : "Goede poging! ") + "</strong>" + question.explanation;
    document.getElementById("quiz-next").disabled = false;
  }

  function finishQuiz() {
    document.getElementById("quiz-card").hidden = true;
    document.getElementById("quiz-finish").hidden = false;
    document.getElementById("quiz-progress-fill").style.width = "100%";
    document.getElementById("finish-score").textContent = quizScore + "/" + quizQuestions.length;
    const pct = quizScore / quizQuestions.length;
    document.getElementById("finish-title").textContent = pct === 1 ? "Perfecte score!" : pct >= .7 ? "Lekker bezig!" : pct >= .5 ? "Je bent op weg!" : "Nog even oefenen!";
    document.getElementById("finish-copy").textContent = pct >= .7 ? "Je hebt de meeste formules en aanpakken goed toegepast. Geef jezelf een high five." : "Kijk de onderwerpen die lastig waren nog eens door en probeer het daarna opnieuw.";
    state.bestScore = Math.max(state.bestScore, quizScore);
    saveState();
  }

  document.getElementById("reveal-card").addEventListener("click", () => { cardRevealed = true; showCard(); });
  document.getElementById("card-known").addEventListener("click", () => advanceCard(true));
  document.getElementById("card-again").addEventListener("click", () => advanceCard(false));
  document.getElementById("next-card").addEventListener("click", () => {
    activeCard = (activeCard + 1) % flashcards.length;
    cardRevealed = false;
    showCard();
  });
  document.getElementById("quiz-next").addEventListener("click", () => {
    if (quizIndex < quizQuestions.length - 1) { quizIndex += 1; renderQuestion(); }
    else finishQuiz();
  });
  document.getElementById("restart-quiz").addEventListener("click", () => {
    quizQuestions = shuffleQuestions(); quizIndex = 0; quizScore = 0; renderQuestion();
  });

  renderLessonNav();
  renderLesson();
  showCard();
  updateProgress();
  renderQuestion();
})();
