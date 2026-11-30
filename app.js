(() => {
  "use strict";

  const STORAGE_KEY = "rekenrally-oppervlakte-v1";
  const lessons = [
    {
      id: "3.1", short: "Rechthoek", title: "Oppervlakte rechthoek", icon: "▭",
      lead: "De oppervlakte van een rechthoek bereken je met lengte × breedte. De lengte en breedte moeten eerst dezelfde eenheid hebben.",
      formula: "A = l × b", formulaNote: "oppervlakte = lengte × breedte",
      exampleTitle: "Rekenvoorbeeld",
      example: "Een rechthoek is 2 dm lang en 15 cm breed. Reken eerst alles om naar centimeters.",
      steps: ["2 dm = 20 cm", "A = 20 × 15", "A = 300 cm²"],
      tip: "Lang × breed. Zet de lengtes eerst in dezelfde eenheid. In het boek: 2 dm = 2 × 10 = 20 cm; daarna 20 × 15 = 300 cm². Let op: bij oppervlakte-eenheden reken je met dm² of cm², niet met gewone lengtes.",
      check: { question: "Een rechthoek is 8 cm lang en 4 cm breed. Wat is de oppervlakte?", options: ["12 cm²", "24 cm²", "32 cm²"], answer: 2, feedback: "Je vermenigvuldigt lengte en breedte: 8 × 4 = 32 cm²." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Rechthoek met lengte 8 centimeter en breedte 4 centimeter"><defs><pattern id="gridRect" width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="#9eb78c" stroke-width="1"/></pattern></defs><rect x="76" y="35" width="176" height="88" rx="3" fill="#d9edb7" stroke="#315b45" stroke-width="2"/><rect x="76" y="35" width="176" height="88" fill="url(#gridRect)"/><path d="M76 145H252M76 140V150M252 140V150" stroke="#315b45" stroke-width="1.5"/><text x="164" y="166" fill="#315b45" font-size="12" text-anchor="middle" font-weight="700">8 cm · lengte</text><path d="M58 35V123M53 35H63M53 123H63" stroke="#315b45" stroke-width="1.5"/><text x="39" y="82" fill="#315b45" font-size="12" text-anchor="middle" transform="rotate(-90 39 82)" font-weight="700">4 cm</text><text x="164" y="92" text-anchor="middle" fill="#315b45" font-size="17" font-weight="800">A = 8 × 4</text></svg>`
    },
    {
      id: "3.2", short: "Driehoek", title: "Oppervlakte driehoek", icon: "△",
      lead: "De hoogte van een driehoek staat altijd loodrecht op de zijde die erbij hoort. Elke driehoek heeft drie zijden en bij elke zijde hoort een eigen hoogte.",
      formula: "A = (b × h) ÷ 2", formulaNote: "basis × loodrechte hoogte, gedeeld door 2",
      exampleTitle: "Rekenvoorbeeld",
      example: "In het boek hoort hoogte AD bij zijde BC. BC bestaat uit 5,3 + 10,7 = 16 cm. De bijbehorende hoogte is 8,5 cm.",
      steps: ["BC = 5,3 + 10,7 = 16 cm", "A = 0,5 × 16 × 8,5", "A = 68 cm²"],
      tip: "Eerst zijde × bijbehorende hoogte, daarna × 0,5. De hoogte staat loodrecht (90°) op die zijde. Bij een stomphoekige driehoek kan de hoogte buiten de driehoek vallen: verleng dan de zijde.",
      check: { question: "Basis = 12 cm en hoogte = 5 cm. Wat is de oppervlakte?", options: ["60 cm²", "30 cm²", "17 cm²"], answer: 1, feedback: "(12 × 5) ÷ 2 = 30 cm². Vergeet het delen door 2 niet." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Driehoek met basis 10 centimeter en hoogte 6 centimeter"><path d="M62 155L291 155L217 34Z" fill="#ffe1d8" stroke="#c56b56" stroke-width="2.5"/><path d="M217 34V155" stroke="#315b45" stroke-width="2" stroke-dasharray="5 4"/><path d="M217 145H227V155" fill="none" stroke="#315b45" stroke-width="1.6"/><path d="M62 174H291M62 169V179M291 169V179" stroke="#315b45" stroke-width="1.4"/><text x="177" y="194" text-anchor="middle" fill="#315b45" font-size="12" font-weight="700">basis = 10 cm</text><text x="232" y="93" fill="#315b45" font-size="12" font-weight="700">6 cm</text><text x="169" y="123" text-anchor="middle" fill="#9d5544" font-size="15" font-weight="800">½</text></svg>`
    },
    {
      id: "3.3", short: "Parallellogram", title: "Oppervlakte parallellogram", icon: "▱",
      lead: "De oppervlakte van een parallellogram is zijde × bijbehorende hoogte. De zijde en de hoogte staan loodrecht op elkaar; dat zie je aan het rechtehoektekentje.",
      formula: "A = b × h", formulaNote: "basis × loodrechte hoogte",
      exampleTitle: "Rekenvoorbeeld",
      example: "In het boek is zijde AB = 14 + 18 = 32 mm en de bijbehorende hoogte 26 mm.",
      steps: ["AB = 14 + 18 = 32 mm", "A = 32 × 26", "A = 832 mm²"],
      tip: "Let op: de schuine zijkant is niet de hoogte. De hoogte staat loodrecht (90°) op de basis.",
      check: { question: "Welke maat gebruik je als hoogte?", options: ["De schuine zijkant", "De loodrechte afstand tot de basis", "Altijd de langste zijde"], answer: 1, feedback: "Goed! De hoogte staat haaks op de basis. De schuine zijkant gebruik je niet." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Parallellogram met basis en loodrechte hoogte"><path d="M74 151L277 151L233 54L30 54Z" fill="#d9edb7" stroke="#315b45" stroke-width="2.5"/><path d="M233 54V151" stroke="#e07b61" stroke-width="2.5" stroke-dasharray="5 4"/><path d="M222 140H233V151" fill="none" stroke="#e07b61" stroke-width="1.5"/><text x="175" y="174" text-anchor="middle" fill="#315b45" font-size="12" font-weight="700">basis (b)</text><text x="244" y="102" fill="#c3654e" font-size="12" font-weight="800">hoogte (h)</text><path d="M30 44L233 44" stroke="#9eb78c" stroke-width="1" stroke-dasharray="3 4"/><text x="151" y="27" text-anchor="middle" fill="#83927f" font-size="10">Niet de schuine zijde!</text></svg>`
    },
    {
      id: "3.4", short: "Vierhoeken", title: "Oppervlakte vierhoeken", icon: "◇",
      lead: "Vierhoeken kun je verdelen in driehoeken, vierkanten en rechthoeken. Lukt verdelen niet makkelijk, dan kun je de figuur in een rechthoek inlijsten en de ontbrekende stukken eraf halen.",
      formula: "A totaal = deel 1 + deel 2", formulaNote: "of: buitenste rechthoek − ontbrekende stukken",
      exampleTitle: "Rekenvoorbeeld",
      example: "In het boek wordt een trapezium verdeeld in twee driehoeken en een rechthoek.",
      steps: ["Driehoek 1: 0,5 × 1 × 3 = 1,5 cm²", "Rechthoek: 3 × 2 = 6 cm²; driehoek 2: 0,5 × 2 × 3 = 3 cm²", "Totaal: 1,5 + 6 + 3 = 10,5 cm²"],
      tip: "Inlijsten kan ook: buitenste rechthoek 4 × 3 = 12 cm². Trek de vier hoekdriehoeken af: 12 − 1 − 1 − 2 − 1,5 = 6,5 cm².",
      check: { question: "Je splitst een samengestelde figuur in twee rechthoeken. Wat doe je daarna?", options: ["De oppervlaktes optellen", "De lengtes optellen", "De oppervlaktes vermenigvuldigen"], answer: 0, feedback: "Precies: bereken beide rechthoeken en tel de oppervlaktes bij elkaar op." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Vierhoek in een rechthoek met twee afgesneden driehoeken"><rect x="64" y="27" width="232" height="150" fill="#e7efd9" stroke="#315b45" stroke-width="2" stroke-dasharray="6 4"/><path d="M64 27L296 27L274 177L83 177Z" fill="#d9edb7" stroke="#315b45" stroke-width="2.5"/><path d="M64 27L83 177L64 177Z" fill="#ffe1d8" stroke="#c56b56" stroke-width="1.5"/><path d="M296 27L296 177L274 177Z" fill="#ffe1d8" stroke="#c56b56" stroke-width="1.5"/><text x="180" y="105" text-anchor="middle" fill="#315b45" font-size="17" font-weight="800">A = 80 − 6</text><text x="76" y="104" fill="#a55342" font-size="9" transform="rotate(-8 76 104)">eraf</text><text x="284" y="104" fill="#a55342" font-size="9" transform="rotate(8 284 104)">eraf</text><text x="180" y="197" fill="#718077" text-anchor="middle" font-size="10">Lijst in en trek de hoekjes af</text></svg>`
    },
    {
      id: "3.5", short: "Cirkel", title: "Omtrek en oppervlakte cirkel", icon: "◯",
      lead: "Bij berekeningen met cirkels gebruik je π (pi). In het boek staat: π is ongeveer 3,14. Omtrek gaat over de rand; oppervlakte over het vlak binnen de cirkel.",
      formula: "O = π × d   ·   A = π × r²", formulaNote: "d = diameter · r = straal · π ≈ 3,14",
      exampleTitle: "Rekenvoorbeeld",
      example: "In het boek is de straal 1,5 cm. De diameter is dus 2 × 1,5 = 3 cm.",
      steps: ["O = π × 3 = 9,424… cm", "A = π × 1,5 × 1,5", "A = 7,068… cm²"],
      tip: "Omtrek = de rand, dus gewone centimeters. Oppervlakte = binnenkant, dus vierkante centimeters. Straal is de helft van de diameter.",
      check: { question: "Een cirkel heeft straal 3 cm. Welke berekening hoort bij de oppervlakte?", options: ["π × 3", "2 × π × 3", "π × 3²"], answer: 2, feedback: "Juist: oppervlakte is π × straal × straal = 9π cm² (ongeveer 28,3 cm²)." },
      visual: `<svg viewBox="0 0 360 210" role="img" aria-label="Cirkel met straal en diameter aangegeven"><circle cx="174" cy="99" r="67" fill="#ffe7bd" stroke="#c18d2e" stroke-width="2.5"/><path d="M107 99H241" stroke="#315b45" stroke-width="2" stroke-dasharray="5 4"/><path d="M174 99L221 51" stroke="#c56b56" stroke-width="3"/><circle cx="174" cy="99" r="3.5" fill="#315b45"/><text x="177" y="91" fill="#315b45" font-size="11" font-weight="800">r</text><text x="174" y="121" fill="#315b45" text-anchor="middle" font-size="10">diameter (d)</text><text x="245" y="48" fill="#c56b56" font-size="11" font-weight="800">straal</text><text x="174" y="190" fill="#856622" text-anchor="middle" font-size="11" font-weight="700">π ≈ 3,14</text></svg>`
    },
    {
      id: "3.6", short: "Ruimtefiguren", title: "Oppervlakte ruimtefiguren", icon: "▣",
      lead: "De oppervlakte van een ruimtefiguur is de oppervlakte van de buitenkant. Tel de oppervlaktes van alle zijvlakken bij elkaar op. In deze samenvatting wordt dat uitgewerkt met een balk.",
      formula: "A totaal = voor + achter + links + rechts + boven + onder", formulaNote: "Bereken elk zijvlak en tel de zes oppervlaktes op.",
      exampleTitle: "Rekenvoorbeeld",
      example: "De balk in het boek is 20 cm hoog, 10 cm breed en 5 cm diep.",
      steps: ["Voorkant: 20 × 10 = 200 cm²; achterkant: 200 cm²", "Rechter- en linkerkant: elk 20 × 5 = 100 cm²", "Boven- en onderkant: elk 10 × 5 = 50 cm²; totaal = 700 cm²"],
      tip: "Een balk heeft zes zijvlakken. In dit voorbeeld: 200 + 200 + 100 + 100 + 50 + 50 = 700 cm². Vergeet geen enkel vlak en schrijf cm² achter het antwoord.",
      check: { question: "Hoeveel zijvlakken moet je bij een balk meetellen?", options: ["4", "6", "8"], answer: 1, feedback: "Je telt alle zes de buitenvlakken mee: voor, achter, links, rechts, boven en onder." },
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
    { category: "3.6 RUIMTEFIGUUR", question: "Hoe bereken je de oppervlakte van een ruimtefiguur?", formula: "Tel de oppervlaktes van alle zijvlakken op", tip: "Bij de balk uit het boek zijn dat zes rechthoeken." }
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
    { topic: "3.6 BALK", question: "De balk uit het boek heeft zes zijvlakken. Wat is de totale oppervlakte?", answers: ["600 cm²", "650 cm²", "700 cm²", "750 cm²"], correct: 2, explanation: "200 + 200 + 100 + 100 + 50 + 50 = 700 cm². Je telt alle zes zijvlakken bij elkaar op." },
    { topic: "PRAKTIJK · CILINDER", question: "Een blikje heeft diameter 6 cm en hoogte 12 cm. Hoeveel cm² papier is nodig voor alleen het etiket? Gebruik π = 3,14.", answers: ["56,52 cm²", "18,84 cm²", "226,08 cm²", "282,60 cm²"], correct: 2, explanation: "De mantel wordt een rechthoek. De breedte is de omtrek: 3,14 × 6 = 18,84 cm. Dan 18,84 × 12 = 226,08 cm²." },
    { topic: "PRAKTIJK · CILINDER", question: "Hoeveel materiaal is nodig voor het hele gesloten blikje uit de vorige vraag?", answers: ["226,08 cm²", "282,60 cm²", "56,52 cm²", "18,84 cm²"], correct: 1, explanation: "Etiket/mantel 226,08 cm² plus twee cirkels: 2 × 3,14 × 3 × 3 = 56,52 cm². Samen 282,60 cm²." },
    { topic: "PRAKTIJK · RUIMTESONDE", question: "Een ruimtesonde is 2 m lang, 1,5 m breed en 1 m hoog. Hoeveel m² folie bedekt alle zes vlakken?", answers: ["6,5 m²", "10 m²", "13 m²", "15 m²"], correct: 2, explanation: "Voor/achter: 2 × 3 = 6 m². Links/rechts: 2 × 2 = 4 m². Boven/onder: 2 × 1,5 = 3 m². Totaal 13 m²." }
  ];

  const defaultState = { completed: [], knownCards: [], bestScore: 0, passedMiniChecks: [], quizPerfect: false, masteryPerfect: false };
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
        bestScore: Number.isFinite(parsed.bestScore) ? parsed.bestScore : 0,
        passedMiniChecks: Array.isArray(parsed.passedMiniChecks) ? parsed.passedMiniChecks : [],
        quizPerfect: parsed.quizPerfect === true,
        masteryPerfect: parsed.masteryPerfect === true
      };
    } catch (error) {
      return { ...defaultState };
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (error) { /* private browsing can disable storage */ }
    updateProgress();
    updateCheatsheetUnlock();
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

  function updateCheatsheetUnlock() {
    const miniPassed = new Set(state.passedMiniChecks || []).size;
    const quizPassed = state.quizPerfect === true;
    const masteryPassed = state.masteryPerfect === true;
    const unlocked = lessons.every(lesson => (state.passedMiniChecks || []).includes(lesson.id)) && quizPassed && masteryPassed;
    document.getElementById("mini-unlock-count").textContent = miniPassed + "/" + lessons.length;
    document.getElementById("quiz-unlock-count").textContent = quizPassed ? "12/12 ✓" : "Nog niet";
    document.getElementById("mastery-unlock-count").textContent = masteryPassed ? "10/10 ✓" : "Nog niet";
    document.getElementById("mini-unlock-step").classList.toggle("is-complete", miniPassed === lessons.length);
    document.getElementById("quiz-unlock-step").classList.toggle("is-complete", quizPassed);
    document.getElementById("mastery-unlock-step").classList.toggle("is-complete", masteryPassed);
    document.getElementById("cheatsheet-lock-icon").textContent = unlocked ? "✓" : "🔒";
    document.getElementById("cheatsheet-lock-title").textContent = unlocked ? "Je hebt het verdiend!" : "De samenvatting is nog op slot";
    document.getElementById("cheatsheet-lock-copy").textContent = unlocked
      ? "Alle onderdelen zijn foutloos afgerond. Open het briefje en schrijf het zelf over."
      : "Rond alle zes leschecks, de 12 challengevragen en de 10 open sommen foutloos af.";
    const button = document.getElementById("open-cheatsheet");
    button.disabled = !unlocked;
    button.textContent = unlocked ? "Open mijn handgeschreven spiekbriefje ↗" : "Eerst alle vragen goed beantwoorden";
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
      '<div class="mini-check" id="mini-check" hidden><h4>' + lesson.check.question + '</h4><div class="mini-options">' + lesson.check.options.map((option, index) => '<button type="button" data-option="' + index + '">' + option + '</button>').join("") + '</div><p class="mini-feedback" id="mini-feedback" aria-live="polite"></p><button class="mini-retry" id="mini-retry" type="button" hidden>Probeer opnieuw ↻</button></div>';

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
    document.getElementById("mini-retry").addEventListener("click", () => {
      document.querySelectorAll(".mini-options button").forEach(option => {
        option.disabled = false;
        option.classList.remove("correct", "incorrect");
      });
      document.getElementById("mini-feedback").textContent = "";
      document.getElementById("mini-retry").hidden = true;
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
      if (choice === lesson.check.answer) {
        if (!state.passedMiniChecks.includes(lesson.id)) state.passedMiniChecks.push(lesson.id);
        if (!state.completed.includes(lesson.id)) state.completed.push(lesson.id);
        saveState();
        renderLessonNav();
        document.getElementById("mark-lesson").classList.add("done");
        document.getElementById("mark-lesson").textContent = "✓ Geleerd";
        document.getElementById("mini-retry").hidden = true;
      } else {
        document.getElementById("mini-retry").hidden = false;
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
    if (quizScore === quizQuestions.length) state.quizPerfect = true;
    document.getElementById("finish-copy").textContent = quizScore === quizQuestions.length
      ? "12 van de 12 goed! Dit onderdeel is binnen. Ga nu voor een foutloze meesterproef."
      : "Je hebt " + quizScore + " van de quizvragen goed. Probeer opnieuw: voor het spiekbriefje moet je alle 12 vragen in één ronde goed beantwoorden.";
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

  const masteryQuestions = [{"topic":"3.1 · RECHTHOEK","question":"Een rechthoek is 2 dm lang en 15 cm breed. Bereken de oppervlakte.","context":"Zet eerst beide lengtes om naar centimeters.","unit":"cm²","answer":300,"tolerance":0.01,"solution":"2 dm = 20 cm. Oppervlakte = 20 × 15 = 300 cm²."},{"topic":"3.2 · DRIEHOEK","question":"Bij driehoek ABC is BC = 5,3 + 10,7 cm. De bijbehorende hoogte AD is 8,5 cm. Bereken de oppervlakte.","context":"Bereken eerst de hele zijde BC. Gebruik daarna 0,5 × zijde × bijbehorende hoogte.","unit":"cm²","answer":68,"tolerance":0.01,"solution":"BC = 5,3 + 10,7 = 16 cm. Oppervlakte = 0,5 × 16 × 8,5 = 68 cm²."},{"topic":"3.3 · PARALLELLOGRAM","question":"Zijde AB van een parallellogram bestaat uit 14 mm en 18 mm. De bijbehorende hoogte is 26 mm. Bereken de oppervlakte.","context":"Tel de twee stukken van zijde AB eerst bij elkaar op.","unit":"mm²","answer":832,"tolerance":0.01,"solution":"AB = 14 + 18 = 32 mm. Oppervlakte = 32 × 26 = 832 mm²."},{"topic":"3.4 · VIERHOEKEN","question":"Een trapezium is verdeeld in twee driehoeken en een rechthoek. De oppervlaktes zijn 1,5 cm², 6 cm² en 3 cm². Wat is de totale oppervlakte?","context":"Tel de drie deeloppervlaktes op.","unit":"cm²","answer":10.5,"tolerance":0.01,"solution":"1,5 + 6 + 3 = 10,5 cm²."},{"topic":"3.4 · INLIJSTEN","question":"Een rechthoek van 4 bij 3 cm wordt gebruikt om een vierhoek in te lijsten. De vier hoekdriehoeken hebben samen 5,5 cm². Wat is de oppervlakte van de vierhoek?","context":"Bereken de rechthoek en trek daarna de ontbrekende hoekstukken af.","unit":"cm²","answer":6.5,"tolerance":0.01,"solution":"Buitenste rechthoek = 4 × 3 = 12 cm². Vierhoek = 12 − 5,5 = 6,5 cm²."},{"topic":"3.5 · CIRKELOMTREK","question":"Een cirkel heeft een diameter van 3 cm. Bereken de omtrek met π = 3,14.","context":"Omtrek = π × diameter. Dit antwoord is een lengte.","unit":"cm","answer":9.42,"tolerance":0.02,"solution":"Omtrek = 3,14 × 3 = 9,42 cm. In het boek staat dit als 9,424… cm."},{"topic":"3.5 · CIRKELOPPERVLAKTE","question":"Een cirkel heeft een straal van 1,5 cm. Bereken de oppervlakte met π = 3,14 en rond af op twee decimalen.","context":"Oppervlakte = π × straal × straal. Gebruik de straal, niet de diameter.","unit":"cm²","answer":7.07,"tolerance":0.01,"solution":"3,14 × 1,5 × 1,5 = 7,065 cm². Afgerond op twee decimalen is dat 7,07 cm². Het boek toont 7,068… cm² met meer decimalen voor π."},{"topic":"3.6 · RUIMTEFIGUUR","question":"Een balk heeft afmetingen 20 cm, 10 cm en 5 cm. Bereken de totale oppervlakte van alle zes zijvlakken.","context":"Bereken de drie verschillende rechthoeken. Elk komt twee keer voor.","unit":"cm²","answer":700,"tolerance":0.01,"solution":"2 × (20 × 10) + 2 × (20 × 5) + 2 × (10 × 5) = 400 + 200 + 100 = 700 cm²."},{"topic":"PRAKTIJK · BLIKJE","question":"Een gesloten blikje heeft diameter 6 cm en hoogte 12 cm. Hoeveel cm² buitenmateriaal is nodig? Gebruik π = 3,14.","context":"Bereken de mantel als rechthoek en tel de twee cirkelvlakken erbij op.","unit":"cm²","answer":282.6,"tolerance":0.02,"solution":"Straal = 3 cm. Mantel = (3,14 × 6) × 12 = 226,08 cm². Deksel + bodem = 2 × 3,14 × 3 × 3 = 56,52 cm². Totaal = 282,60 cm²."},{"topic":"PRAKTIJK · RUIMTESONDE","question":"Een ruimtesonde is 2 m lang, 1,5 m breed en 1 m hoog. Hoeveel m² folie is nodig om alle zes vlakken te bedekken?","context":"Vergeet niet dat elk van de drie verschillende rechthoeken twee keer voorkomt.","unit":"m²","answer":13,"tolerance":0.01,"solution":"Voor/achter: 2 × 2 × 1,5 = 6 m². Links/rechts: 2 × 2 × 1 = 4 m². Boven/onder: 2 × 1,5 × 1 = 3 m². Samen 13 m²."}];
  let masteryIndex = 0;
  let masteryScore = 0;
  let masteryAnswered = false;

  function renderMasteryQuestion() {
    const question = masteryQuestions[masteryIndex];
    masteryAnswered = false;
    document.getElementById("mastery-card").hidden = false;
    document.getElementById("mastery-finish").hidden = true;
    document.getElementById("mastery-counter").textContent = "SOM " + (masteryIndex + 1) + " VAN " + masteryQuestions.length;
    document.getElementById("mastery-score").textContent = masteryScore;
    document.getElementById("mastery-progress-fill").style.width = (masteryIndex / masteryQuestions.length * 100) + "%";
    document.getElementById("mastery-topic").textContent = question.topic;
    document.getElementById("mastery-question").textContent = question.question;
    document.getElementById("mastery-context").textContent = question.context;
    document.getElementById("mastery-unit").textContent = question.unit;
    document.getElementById("mastery-answer").value = "";
    document.getElementById("mastery-answer").disabled = false;
    document.getElementById("mastery-feedback").hidden = true;
    document.getElementById("mastery-feedback").classList.remove("is-wrong");
    document.getElementById("mastery-submit").disabled = false;
    document.getElementById("mastery-next").disabled = true;
    document.getElementById("mastery-next").textContent = masteryIndex === masteryQuestions.length - 1 ? "Bekijk mijn resultaat →" : "Volgende som →";
  }

  function submitMasteryAnswer() {
    if (masteryAnswered) return;
    const field = document.getElementById("mastery-answer");
    const raw = field.value.trim().replace(",", ".");
    const value = Number(raw);
    const feedback = document.getElementById("mastery-feedback");
    if (raw === "" || !Number.isFinite(value)) {
      feedback.hidden = false;
      feedback.classList.add("is-wrong");
      feedback.innerHTML = "<strong>Vul een geldig getal in.</strong> Gebruik bijvoorbeeld 6,5 of 7,07.";
      return;
    }
    masteryAnswered = true;
    const q = masteryQuestions[masteryIndex];
    const correct = Math.abs(value - q.answer) <= q.tolerance;
    if (correct) masteryScore += 1;
    document.getElementById("mastery-score").textContent = masteryScore;
    field.disabled = true;
    document.getElementById("mastery-submit").disabled = true;
    feedback.hidden = false;
    feedback.classList.toggle("is-wrong", !correct);
    feedback.innerHTML = (correct ? "<strong>Helemaal goed!</strong> " : "<strong>Nog niet goed. Bekijk de aanpak:</strong> ") + q.solution;
    document.getElementById("mastery-next").disabled = false;
  }

  function finishMastery() {
    document.getElementById("mastery-card").hidden = true;
    document.getElementById("mastery-finish").hidden = false;
    document.getElementById("mastery-progress-fill").style.width = "100%";
    document.getElementById("mastery-finish-score").textContent = masteryScore + "/" + masteryQuestions.length;
    const ratio = masteryScore / masteryQuestions.length;
    document.getElementById("mastery-finish-title").textContent =
      ratio === 1 ? "Alles raak. Knap gedaan!" : ratio >= .9 ? "Bijna helemaal toetsklaar!" : ratio >= .7 ? "Een stevige basis!" : "We weten wat we moeten oefenen.";
    document.getElementById("mastery-finish-copy").textContent =
      ratio === 1 ? "Je hebt alle tien sommen zelfstandig goed uitgerekend." :
      "Je had " + masteryScore + " van de " + masteryQuestions.length + " goed. Bekijk de uitwerkingen en probeer de hele meesterproef opnieuw. Voor het spiekbriefje moet alles in één ronde goed zijn.";
    if (masteryScore === masteryQuestions.length) state.masteryPerfect = true;
    saveState();
  }

  document.getElementById("mastery-submit").addEventListener("click", submitMasteryAnswer);
  document.getElementById("mastery-answer").addEventListener("keydown", event => {
    if (event.key === "Enter") submitMasteryAnswer();
  });
  document.getElementById("mastery-next").addEventListener("click", () => {
    if (masteryIndex < masteryQuestions.length - 1) {
      masteryIndex += 1;
      renderMasteryQuestion();
    } else finishMastery();
  });
  document.getElementById("mastery-restart").addEventListener("click", () => {
    masteryIndex = 0;
    masteryScore = 0;
    renderMasteryQuestion();
  });

  document.getElementById("open-cheatsheet").addEventListener("click", () => {
    if (!state.quizPerfect || !state.masteryPerfect || !lessons.every(lesson => state.passedMiniChecks.includes(lesson.id))) return;
    document.getElementById("cheatsheet-content").hidden = false;
    document.getElementById("cheatsheet-content").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  document.getElementById("hide-cheatsheet").addEventListener("click", () => {
    document.getElementById("cheatsheet-content").hidden = true;
    document.getElementById("spiekbrief").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // Applications use pi = 3.14, matching the textbook approximation.
  const BOOK_PI = 3.14;
  const formatNumber = value => value.toLocaleString("nl-NL", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  function readPositive(id) {
    const field = document.getElementById(id);
    const value = Number(field.value);
    const valid = Number.isFinite(value) && value > 0;
    field.setAttribute("aria-invalid", valid ? "false" : "true");
    return valid ? value : null;
  }
  function updateCanCalculator() {
    const diameter = readPositive("can-diameter");
    const height = readPositive("can-height");
    if (diameter === null || height === null) return;
    const radius = diameter / 2;
    const circumference = BOOK_PI * diameter;
    const labelArea = circumference * height;
    const endsArea = 2 * BOOK_PI * radius * radius;
    const totalArea = labelArea + endsArea;
    document.getElementById("can-radius-result").textContent = formatNumber(radius) + " cm";
    document.getElementById("can-circumference-result").textContent = formatNumber(circumference) + " cm";
    document.getElementById("can-label-result").textContent = formatNumber(labelArea) + " cm²";
    document.getElementById("can-ends-result").textContent = formatNumber(endsArea) + " cm²";
    document.getElementById("can-total-result").textContent = formatNumber(totalArea) + " cm²";
  }
  function updateProbeCalculator() {
    const length = readPositive("probe-length");
    const width = readPositive("probe-width");
    const height = readPositive("probe-height");
    if (length === null || width === null || height === null) return;
    const frontBack = 2 * length * width;
    const leftRight = 2 * length * height;
    const topBottom = 2 * width * height;
    const total = frontBack + leftRight + topBottom;
    document.getElementById("probe-front-result").textContent = formatNumber(frontBack) + " m²";
    document.getElementById("probe-side-result").textContent = formatNumber(leftRight) + " m²";
    document.getElementById("probe-top-result").textContent = formatNumber(topBottom) + " m²";
    document.getElementById("probe-total-result").textContent = formatNumber(total) + " m²";
    document.getElementById("probe-equation").textContent =
      "2 × (" + formatNumber(length) + " × " + formatNumber(width) + ") + 2 × (" +
      formatNumber(length) + " × " + formatNumber(height) + ") + 2 × (" +
      formatNumber(width) + " × " + formatNumber(height) + ") = " + formatNumber(total) + " m²";
  }
  ["can-diameter", "can-height"].forEach(id => document.getElementById(id).addEventListener("input", updateCanCalculator));
  ["probe-length", "probe-width", "probe-height"].forEach(id => document.getElementById(id).addEventListener("input", updateProbeCalculator));
  updateCanCalculator();
  updateProbeCalculator();

  renderMasteryQuestion();
  renderLessonNav();
  renderLesson();
  showCard();
  updateProgress();
  updateCheatsheetUnlock();
  renderQuestion();
})();
