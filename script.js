const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".side-menu");
const menuBackdrop = document.querySelector(".menu-backdrop");
const adventureToggle = document.querySelector(".adventure-toggle");
const adventureSubmenu = document.querySelector("#adventure-submenu");
const languageToggle = document.querySelector(".language-toggle");
const languageOptions = document.querySelector(".language-options");
const languageCurrentName = document.querySelector(".language-current-name");
const languageCurrentFlag = document.querySelector(".language-current-flag");
const feedbackToggle = document.querySelector(".feedback-toggle");
const feedbackForm = document.querySelector(".feedback-form");
const feedbackMessage = document.querySelector("#feedback-message");
const feedbackSubject = document.querySelector("#feedback-subject");
const feedbackSubmit = document.querySelector(".feedback-submit");
const feedbackStatus = document.querySelector(".feedback-status");
const knotViewer = document.querySelector("#knot-viewer");
const knotGuideTrigger = document.querySelector(".knot-guide-trigger");
const knotViewerClose = document.querySelector(".knot-viewer-close");
const knotViewerPrevious = document.querySelector(".knot-viewer-prev");
const knotViewerNext = document.querySelector(".knot-viewer-next");
const knotViewerImage = document.querySelector(".knot-viewer-image");
const knotViewerStep = document.querySelector(".knot-viewer-step");
const knotViewerDescription = document.querySelector(".knot-viewer-description");
const knotViewerCount = document.querySelector(".knot-viewer-count");
const knotViewerSteps = document.querySelector(".knot-viewer-steps");
const knotViewerStepTabs = [...document.querySelectorAll(".knot-viewer-step-tab")];
const knotSteps = [...document.querySelectorAll(".knot-step")];
let currentLanguage = "de";
let currentKnotStep = 0;

const translations = {
  de: {
    pageTitle: "Die Welt wartet draußen",
    pageDescription: "Raus ins Abenteuer. Die Welt wartet draußen.",
    navLabel: "Hauptnavigation",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    chooseLanguage: "Sprache auswählen",
    feedback_button: "Feedback schreiben",
    feedback_label: "Dein Feedback",
    feedback_placeholder: "Was möchtest du uns mitteilen?",
    feedback_submit: "Feedback senden",
    feedback_subject: "Feedback zur Pfadfinder-Website",
    feedback_sending: "Feedback wird gesendet …",
    feedback_success: "Danke! Dein Feedback wurde gesendet.",
    feedback_error: "Das Feedback konnte nicht gesendet werden. Bitte versuche es erneut.",
    logoAlt: "Pfadfinderlilie",
    adventure: "Raus ins Abenteuer",
    nav_start: "Die Welt wartet draußen.",
    nav_knots: "Lerne Knoten. Step by step.",
    nav_fire: "Finde neue Feuerarten.",
    nav_recipes: "Lerne zu kochen.",
    world_waits: "Die Welt wartet",
    outside: "draußen.",
    release: "Geplante Veröffentlichung der App",
    knots_eyebrow: "Knoten lernen",
    knots_title: "Lerne Knoten.",
    step_by_step: "Step by step.",
    knots_description: "Entdecke Schritt für Schritt, wie verschiedene Knoten geknüpft werden. Lerne viele weitere Knoten kennen, finde heraus, wofür sie sich eignen, und übe die Handgriffe, bis sie sitzen. So bist du fürs Zeltlager, Wanderungen und kleine Herausforderungen unterwegs gut vorbereitet.",
    knot_guide_title: "Weberknoten",
    knot_viewer_close: "Anleitung schließen",
    knot_viewer_previous: "Vorheriger Schritt",
    knot_viewer_next: "Nächster Schritt",
    knot_viewer_steps: "Anleitungsschritte",
    knot_step_one: "Schritt 1",
    knot_step_one_text: "Lege die beiden Seilenden über Kreuz und forme die gezeigte Schlaufe.",
    knot_step_one_alt: "Gekreuzte Seilenden als erster Schritt",
    knot_step_two: "Schritt 2",
    knot_step_two_text: "Führe die Enden wie abgebildet durch und ziehe beide Seiten gleichmäßig fest.",
    knot_step_two_alt: "Fertig geknüpfter Weberknoten",
    fire_eyebrow: "Feuer entdecken",
    fire_title: "Finde neue",
    fire_types: "Feuerarten.",
    fire_description: "Entdecke, wie vielseitig Feuerstellen sein können: Einige spenden Wärme, andere eignen sich zum Kochen oder werden zum gemütlichen Treffpunkt am Abend. Lerne ihre Unterschiede kennen und erfahre, worauf es beim sicheren Umgang ankommt. Feuer machen wir nur dort, wo es erlaubt ist, und immer gemeinsam mit erfahrenen Pfadfinderinnen und Pfadfindern.",
    cook_eyebrow: "Gemeinsam kochen",
    cook_title: "Lerne zu",
    cook_action: "kochen.",
    cook_description: "Entdecke, wie aus einfachen Zutaten draußen leckere Mahlzeiten werden. Plane, was du brauchst, bereite alles gemeinsam vor und lerne, mit einfacher Ausrüstung zu kochen. Vom warmen Frühstück bis zum Abendessen am Lagerplatz: Mit ein bisschen Übung schmeckt Selbstgemachtes gleich doppelt gut."
  },
  en: {
    pageTitle: "The World Is Waiting Outdoors",
    pageDescription: "Off on an adventure. The world is waiting outdoors.",
    navLabel: "Main navigation",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    chooseLanguage: "Choose a language",
    feedback_button: "Write feedback",
    feedback_label: "Your feedback",
    feedback_placeholder: "What would you like to tell us?",
    feedback_submit: "Send feedback",
    feedback_subject: "Feedback on the scouting website",
    feedback_sending: "Sending feedback…",
    feedback_success: "Thanks! Your feedback has been sent.",
    feedback_error: "Feedback could not be sent. Please try again.",
    logoAlt: "Scouting lily",
    adventure: "Off on an adventure",
    nav_start: "The world is waiting outdoors.",
    nav_knots: "Learn knots. Step by step.",
    nav_fire: "Explore new fire lays.",
    nav_recipes: "Learn to cook.",
    world_waits: "The world is waiting",
    outside: "outdoors.",
    release: "Planned app release",
    knots_eyebrow: "Learn knots",
    knots_title: "Learn knots.",
    step_by_step: "Step by step.",
    knots_description: "Discover how to tie different knots, one step at a time. Learn many more knots, find out what each one is useful for, and practice the hand movements until they become second nature. These skills will get you ready for camp, hikes, and little challenges along the way.",
    knot_guide_title: "Reef knot",
    knot_viewer_close: "Close instructions",
    knot_viewer_previous: "Previous step",
    knot_viewer_next: "Next step",
    knot_viewer_steps: "Instruction steps",
    knot_step_one: "Step 1",
    knot_step_one_text: "Cross the two rope ends and form the loop shown.",
    knot_step_one_alt: "Crossed rope ends, first step",
    knot_step_two: "Step 2",
    knot_step_two_text: "Pass the ends through as shown and pull both sides evenly to tighten.",
    knot_step_two_alt: "Finished reef knot",
    fire_eyebrow: "Discover fire",
    fire_title: "Explore new",
    fire_types: "fire lays.",
    fire_description: "Explore how different campfire setups are used: some provide warmth, others are better for cooking or create a cozy place to gather in the evening. Learn what makes them different and how to stay safe around fire. Only build fires where permitted, and always with experienced scouts.",
    cook_eyebrow: "Cooking together",
    cook_title: "Learn to",
    cook_action: "cook.",
    cook_description: "Discover how simple ingredients become delicious meals outdoors. Plan what you need, prep ingredients together, and learn to cook with basic gear. From a hot breakfast to dinner at camp, a little practice makes a shared meal taste even better."
  },
  es: {
    pageTitle: "El mundo te espera ahí fuera",
    pageDescription: "Sal a la aventura. El mundo te espera ahí fuera.",
    navLabel: "Navegación principal",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    chooseLanguage: "Elegir idioma",
    feedback_button: "Enviar comentarios",
    feedback_label: "Tu comentario",
    feedback_placeholder: "¿Qué te gustaría contarnos?",
    feedback_submit: "Enviar comentario",
    feedback_subject: "Comentario sobre el sitio scout",
    feedback_sending: "Enviando comentario…",
    feedback_success: "¡Gracias! Tu comentario se ha enviado.",
    feedback_error: "No se pudo enviar el comentario. Inténtalo de nuevo.",
    logoAlt: "Flor de lis scout",
    adventure: "Sal a la aventura",
    nav_start: "El mundo te espera ahí fuera.",
    nav_knots: "Aprende nudos. Paso a paso.",
    nav_fire: "Descubre nuevas formas de hacer fuego.",
    nav_recipes: "Aprende a cocinar.",
    world_waits: "El mundo te espera",
    outside: "ahí fuera.",
    release: "Lanzamiento previsto de la app",
    knots_eyebrow: "Aprende nudos",
    knots_title: "Aprende nudos.",
    step_by_step: "Paso a paso.",
    knots_description: "Descubre paso a paso cómo hacer distintos nudos. Aprende muchos más, averigua para qué sirve cada uno y practica hasta que los movimientos te salgan con soltura. Así estarás preparado para campamentos, excursiones y pequeños retos al aire libre.",
    knot_guide_title: "Nudo llano",
    knot_viewer_close: "Cerrar instrucciones",
    knot_viewer_previous: "Paso anterior",
    knot_viewer_next: "Paso siguiente",
    knot_viewer_steps: "Pasos de la guía",
    knot_step_one: "Paso 1",
    knot_step_one_text: "Cruza los dos extremos de la cuerda y forma el lazo que se muestra.",
    knot_step_one_alt: "Extremos de cuerda cruzados, primer paso",
    knot_step_two: "Paso 2",
    knot_step_two_text: "Pasa los extremos como se muestra y tira de ambos lados por igual para apretar.",
    knot_step_two_alt: "Nudo llano terminado",
    fire_eyebrow: "Descubre el fuego",
    fire_title: "Descubre nuevas",
    fire_types: "formas de hacer fuego.",
    fire_description: "Descubre los distintos usos de las fogatas: algunas dan calor, otras sirven para cocinar o se convierten en un lugar acogedor para reunirse al anochecer. Aprende qué las diferencia y cómo actuar con seguridad. Solo encendemos fuego donde está permitido y siempre con scouts con experiencia.",
    cook_eyebrow: "Cocinar en equipo",
    cook_title: "Aprende a",
    cook_action: "cocinar.",
    cook_description: "Descubre cómo convertir ingredientes sencillos en comidas deliciosas al aire libre. Planifica lo que necesitas, prepara los ingredientes en equipo y aprende a cocinar con utensilios básicos. Desde un desayuno caliente hasta la cena en el campamento: con un poco de práctica, compartir la comida sabe aún mejor."
  },
  fr: {
    pageTitle: "Le monde vous attend dehors",
    pageDescription: "En route pour l’aventure. Le monde vous attend dehors.",
    navLabel: "Navigation principale",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    chooseLanguage: "Choisir la langue",
    feedback_button: "Donner votre avis",
    feedback_label: "Votre avis",
    feedback_placeholder: "Que souhaitez-vous nous dire ?",
    feedback_submit: "Envoyer",
    feedback_subject: "Avis sur le site scout",
    feedback_sending: "Envoi de votre avis…",
    feedback_success: "Merci ! Votre avis a été envoyé.",
    feedback_error: "L’envoi a échoué. Veuillez réessayer.",
    logoAlt: "Fleur de lys scoute",
    adventure: "En route pour l’aventure",
    nav_start: "Le monde vous attend dehors.",
    nav_knots: "Apprends les nœuds. Pas à pas.",
    nav_fire: "Découvre de nouveaux types de feu.",
    nav_recipes: "Apprends à cuisiner.",
    world_waits: "Le monde vous attend",
    outside: "dehors.",
    release: "Lancement de l’application prévu",
    knots_eyebrow: "Apprendre les nœuds",
    knots_title: "Apprends les nœuds.",
    step_by_step: "Pas à pas.",
    knots_description: "Découvre pas à pas comment réaliser différents nœuds. Apprends-en beaucoup d’autres, découvre à quoi chacun sert et entraîne-toi jusqu’à maîtriser les gestes. Tu seras ainsi prêt pour les camps, les randonnées et les petits défis en plein air.",
    knot_guide_title: "Nœud plat",
    knot_viewer_close: "Fermer le guide",
    knot_viewer_previous: "Étape précédente",
    knot_viewer_next: "Étape suivante",
    knot_viewer_steps: "Étapes du guide",
    knot_step_one: "Étape 1",
    knot_step_one_text: "Croise les deux extrémités de la corde et forme la boucle montrée.",
    knot_step_one_alt: "Extrémités de corde croisées, première étape",
    knot_step_two: "Étape 2",
    knot_step_two_text: "Fais passer les extrémités comme sur l’image et tire uniformément des deux côtés pour serrer.",
    knot_step_two_alt: "Nœud plat terminé",
    fire_eyebrow: "Découvrir le feu",
    fire_title: "Découvre de nouveaux",
    fire_types: "types de feu.",
    fire_description: "Découvre les différents usages des feux de camp : certains réchauffent, d’autres permettent de cuisiner ou deviennent un lieu convivial pour se retrouver le soir. Apprends ce qui les distingue et comment rester prudent. Nous faisons du feu uniquement là où c’est autorisé et toujours avec des scouts expérimentés.",
    cook_eyebrow: "Cuisiner ensemble",
    cook_title: "Apprends à",
    cook_action: "cuisiner.",
    cook_description: "Découvre comment transformer des ingrédients simples en délicieux repas en plein air. Prévois ce qu’il te faut, prépare les ingrédients ensemble et apprends à cuisiner avec du matériel simple. Du petit-déjeuner chaud au dîner au camp, un peu de pratique rend les repas partagés encore meilleurs."
  },
  pt: {
    pageTitle: "O mundo espera por ti lá fora",
    pageDescription: "Parte à aventura. O mundo espera por ti lá fora.",
    navLabel: "Navegação principal",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    chooseLanguage: "Escolher idioma",
    feedback_button: "Enviar feedback",
    feedback_label: "O teu feedback",
    feedback_placeholder: "O que gostarias de nos dizer?",
    feedback_submit: "Enviar feedback",
    feedback_subject: "Feedback sobre o site dos escuteiros",
    feedback_sending: "A enviar feedback…",
    feedback_success: "Obrigado! O teu feedback foi enviado.",
    feedback_error: "Não foi possível enviar o feedback. Tenta novamente.",
    logoAlt: "Flor de lis dos escuteiros",
    adventure: "Parte à aventura",
    nav_start: "O mundo espera por ti lá fora.",
    nav_knots: "Aprende nós. Passo a passo.",
    nav_fire: "Descobre novos tipos de fogo.",
    nav_recipes: "Aprende a cozinhar.",
    world_waits: "O mundo espera por ti",
    outside: "lá fora.",
    release: "Lançamento da aplicação previsto",
    knots_eyebrow: "Aprender nós",
    knots_title: "Aprende nós.",
    step_by_step: "Passo a passo.",
    knots_description: "Descobre passo a passo como fazer diferentes nós. Aprende muitos outros, percebe para que serve cada um e pratica os movimentos até os fazeres com confiança. Assim estarás preparado para acampamentos, caminhadas e pequenos desafios ao ar livre.",
    knot_guide_title: "Nó direito",
    knot_viewer_close: "Fechar instruções",
    knot_viewer_previous: "Passo anterior",
    knot_viewer_next: "Passo seguinte",
    knot_viewer_steps: "Etapas do guia",
    knot_step_one: "Passo 1",
    knot_step_one_text: "Cruza as duas pontas da corda e forma a laçada mostrada.",
    knot_step_one_alt: "Pontas da corda cruzadas, primeiro passo",
    knot_step_two: "Passo 2",
    knot_step_two_text: "Passa as pontas como indicado e puxa os dois lados por igual para apertar.",
    knot_step_two_alt: "Nó direito concluído",
    fire_eyebrow: "Descobrir o fogo",
    fire_title: "Descobre novos",
    fire_types: "tipos de fogo.",
    fire_description: "Descobre as várias utilizações das fogueiras: algumas dão calor, outras servem para cozinhar ou tornam-se um ponto de encontro acolhedor ao fim do dia. Aprende as diferenças e como agir em segurança. Fazemos fogueiras apenas onde é permitido e sempre com escuteiros experientes.",
    cook_eyebrow: "Cozinhar em conjunto",
    cook_title: "Aprende a",
    cook_action: "cozinhar.",
    cook_description: "Descobre como transformar ingredientes simples em refeições deliciosas ao ar livre. Planeia o que precisas, prepara os ingredientes em conjunto e aprende a cozinhar com equipamento simples. Do pequeno-almoço quente ao jantar no acampamento, um pouco de prática torna cada refeição partilhada ainda melhor."
  },
  ru: {
    pageTitle: "Мир ждет тебя на природе",
    pageDescription: "Навстречу приключениям. Мир ждет тебя на природе.",
    navLabel: "Главная навигация",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    chooseLanguage: "Выбрать язык",
    feedback_button: "Оставить отзыв",
    feedback_label: "Ваш отзыв",
    feedback_placeholder: "Что вы хотели бы нам сообщить?",
    feedback_submit: "Отправить отзыв",
    feedback_subject: "Отзыв о сайте скаутов",
    feedback_sending: "Отправка отзыва…",
    feedback_success: "Спасибо! Ваш отзыв отправлен.",
    feedback_error: "Не удалось отправить отзыв. Попробуйте ещё раз.",
    logoAlt: "Скаутская лилия",
    adventure: "Навстречу приключениям",
    nav_start: "Мир ждет тебя на природе.",
    nav_knots: "Учи узлы. Шаг за шагом.",
    nav_fire: "Открой новые виды костров.",
    nav_recipes: "Учись готовить.",
    world_waits: "Мир ждет тебя",
    outside: "на природе.",
    release: "Планируемый выпуск приложения",
    knots_eyebrow: "Учимся вязать узлы",
    knots_title: "Учи узлы.",
    step_by_step: "Шаг за шагом.",
    knots_description: "Шаг за шагом узнавай, как завязывать разные узлы. Осваивай новые узлы, выясняй, для чего нужен каждый из них, и тренируй движения, пока они не станут привычными. Эти навыки пригодятся в лагере, походе и других небольших приключениях на природе.",
    knot_guide_title: "Прямой узел",
    knot_viewer_close: "Закрыть инструкцию",
    knot_viewer_previous: "Предыдущий шаг",
    knot_viewer_next: "Следующий шаг",
    knot_viewer_steps: "Шаги инструкции",
    knot_step_one: "Шаг 1",
    knot_step_one_text: "Перекрестите два конца веревки и сформируйте петлю, как показано на рисунке.",
    knot_step_one_alt: "Перекрещенные концы веревки, первый шаг",
    knot_step_two: "Шаг 2",
    knot_step_two_text: "Проденьте концы, как показано, и равномерно потяните за обе стороны, чтобы затянуть узел.",
    knot_step_two_alt: "Готовый прямой узел",
    fire_eyebrow: "Знакомство с огнем",
    fire_title: "Открой новые",
    fire_types: "виды костров.",
    fire_description: "Узнай, какими бывают костры: одни согревают, другие подходят для приготовления еды или становятся уютным местом для вечерних встреч. Изучи их особенности и правила безопасности. Разводи огонь только там, где это разрешено, и всегда вместе с опытными скаутами.",
    cook_eyebrow: "Готовим вместе",
    cook_title: "Учись",
    cook_action: "готовить.",
    cook_description: "Узнай, как приготовить вкусную еду на природе из простых продуктов. Планируй покупки, готовь продукты вместе с другими и учись готовить с помощью простого снаряжения. От горячего завтрака до ужина в лагере — немного практики сделает общую трапезу еще вкуснее."
  }
};

function setAdventureSubmenuOpen(isOpen) {
  adventureToggle.setAttribute("aria-expanded", String(isOpen));
  adventureSubmenu.hidden = !isOpen;
}

function setMenuOpen(isOpen, restoreFocus = false) {
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? translations[currentLanguage].menuClose : translations[currentLanguage].menuOpen);
  menu.setAttribute("aria-hidden", String(!isOpen));
  menu.inert = !isOpen;
  languageOptions.hidden = true;
  languageToggle.setAttribute("aria-expanded", "false");

  if (!isOpen) {
    setAdventureSubmenuOpen(false);
    feedbackForm.hidden = true;
    feedbackToggle.setAttribute("aria-expanded", "false");
  }

  if (isOpen) {
    adventureToggle.focus();
  } else if (restoreFocus) {
    menuToggle.focus();
  }
}

function setLanguage(language) {
  currentLanguage = language;
  const copy = translations[language];

  document.documentElement.lang = language;
  document.title = copy.pageTitle;
  document.querySelector("#page-description").content = copy.pageDescription;
  menu.setAttribute("aria-label", copy.navLabel);
  menuToggle.setAttribute("aria-label", menuToggle.getAttribute("aria-expanded") === "true" ? copy.menuClose : copy.menuOpen);
  languageToggle.setAttribute("aria-label", copy.chooseLanguage);
  document.querySelector(".logo").alt = copy.logoAlt;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = copy[element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = copy[element.dataset.i18nAlt];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.i18nAria]);
  });
  feedbackSubject.value = copy.feedback_subject;
  if (!feedbackStatus.hidden && feedbackStatus.dataset.state) {
    feedbackStatus.textContent = copy[`feedback_${feedbackStatus.dataset.state}`];
  }

  const selectedOption = languageOptions.querySelector(`[data-language="${language}"]`);
  languageCurrentName.textContent = selectedOption.dataset.short;
  languageCurrentFlag.replaceChildren(selectedOption.querySelector("svg").cloneNode(true));
  document.querySelectorAll(".language-option").forEach((option) => {
    option.setAttribute("aria-pressed", String(option === selectedOption));
  });
  if (knotViewer.open) renderKnotStep();
}

function renderKnotStep() {
  const step = knotSteps[currentKnotStep];
  const image = step.querySelector("img");
  knotViewerImage.src = image.src;
  knotViewerImage.alt = image.alt;
  knotViewerStep.textContent = step.querySelector("strong").textContent;
  knotViewerDescription.textContent = step.querySelector("figcaption p").textContent;
  knotViewerCount.textContent = `${currentKnotStep + 1} / ${knotSteps.length}`;
  knotViewerPrevious.hidden = currentKnotStep === 0;
  knotViewerNext.hidden = currentKnotStep === knotSteps.length - 1;
  knotViewerSteps.dataset.activeStep = String(currentKnotStep);
  knotViewerStepTabs.forEach((tab, index) => {
    if (index === currentKnotStep) tab.setAttribute("aria-current", "step");
    else tab.removeAttribute("aria-current");
  });
}

function animateKnotStep(direction) {
  const content = knotViewer.querySelector(".knot-viewer-content");
  content.classList.remove("is-changing");
  content.dataset.direction = direction > 0 ? "next" : "previous";
  void content.offsetWidth;
  content.classList.add("is-changing");
}

function openKnotViewer(stepIndex) {
  currentKnotStep = stepIndex;
  renderKnotStep();
  knotViewer.classList.remove("is-closing");
  knotViewer.showModal();
  knotViewerClose.focus();
}

function closeKnotViewer() {
  if (!knotViewer.open || knotViewer.classList.contains("is-closing")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    knotViewer.close();
    return;
  }
  knotViewer.classList.add("is-closing");
}

function changeKnotStep(stepIndex) {
  if (stepIndex === currentKnotStep) return;
  const direction = stepIndex - currentKnotStep;
  currentKnotStep = stepIndex;
  renderKnotStep();
  animateKnotStep(direction);
}

knotGuideTrigger.addEventListener("click", () => openKnotViewer(0));
document.querySelectorAll(".knot-step-trigger").forEach((trigger, index) => {
  trigger.addEventListener("click", () => openKnotViewer(index));
});

knotViewerClose.addEventListener("click", closeKnotViewer);
knotViewer.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeKnotViewer();
});
knotViewer.addEventListener("animationend", (event) => {
  if (event.target !== knotViewer || event.animationName !== "knot-viewer-exit") return;
  knotViewer.classList.remove("is-closing");
  knotViewer.close();
});
knotViewer.addEventListener("close", () => knotGuideTrigger.focus());

knotViewerPrevious.addEventListener("click", () => {
  changeKnotStep(Math.max(0, currentKnotStep - 1));
});

knotViewerNext.addEventListener("click", () => {
  changeKnotStep(Math.min(knotSteps.length - 1, currentKnotStep + 1));
});

knotViewerStepTabs.forEach((tab) => {
  tab.addEventListener("click", () => changeKnotStep(Number(tab.dataset.stepIndex)));
});

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

menuBackdrop.addEventListener("click", () => setMenuOpen(false, true));

adventureToggle.addEventListener("click", () => {
  setAdventureSubmenuOpen(adventureToggle.getAttribute("aria-expanded") !== "true");
});

menu.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false, true));
});

languageToggle.addEventListener("click", () => {
  languageOptions.hidden = !languageOptions.hidden;
  languageToggle.setAttribute("aria-expanded", String(!languageOptions.hidden));
});

languageOptions.querySelectorAll(".language-option").forEach((option) => {
  option.addEventListener("click", () => {
    setLanguage(option.dataset.language);
    languageOptions.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
    languageToggle.focus();
  });
});

feedbackToggle.addEventListener("click", () => {
  feedbackForm.hidden = !feedbackForm.hidden;
  feedbackToggle.setAttribute("aria-expanded", String(!feedbackForm.hidden));
  if (!feedbackForm.hidden) {
    feedbackStatus.hidden = true;
    feedbackStatus.textContent = "";
    feedbackStatus.removeAttribute("data-state");
    feedbackMessage.focus();
  }
});

feedbackForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  feedbackMessage.value = feedbackMessage.value.trim();
  if (!feedbackMessage.reportValidity()) return;

  feedbackSubmit.disabled = true;
  feedbackStatus.hidden = false;
  feedbackStatus.dataset.state = "sending";
  feedbackStatus.className = "feedback-status is-pending";
  feedbackStatus.textContent = translations[currentLanguage].feedback_sending;

  let response;
  try {
    response = await fetch(feedbackForm.action, {
      method: "POST",
      body: new FormData(feedbackForm),
      headers: { Accept: "application/json" }
    });
  } catch (error) {
    feedbackStatus.dataset.state = "error";
    feedbackStatus.className = "feedback-status is-error";
    feedbackStatus.textContent = translations[currentLanguage].feedback_error;
    feedbackSubmit.disabled = false;
    return;
  }

  if (response.ok) {
    feedbackMessage.value = "";
    feedbackStatus.dataset.state = "success";
    feedbackStatus.className = "feedback-status is-success";
    feedbackStatus.textContent = translations[currentLanguage].feedback_success;
  } else {
    feedbackStatus.dataset.state = "error";
    feedbackStatus.className = "feedback-status is-error";
    feedbackStatus.textContent = translations[currentLanguage].feedback_error;
  }
  feedbackSubmit.disabled = false;
});

document.addEventListener("keydown", (event) => {
  if (knotViewer.open) {
    if (event.key === "Escape") {
      event.preventDefault();
      closeKnotViewer();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      knotViewerPrevious.click();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      knotViewerNext.click();
    }
    return;
  }
  if (event.key !== "Escape") return;
  if (!languageOptions.hidden) {
    languageOptions.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
    languageToggle.focus();
  } else if (!feedbackForm.hidden) {
    feedbackForm.hidden = true;
    feedbackToggle.setAttribute("aria-expanded", "false");
    feedbackToggle.focus();
  } else if (adventureToggle.getAttribute("aria-expanded") === "true") {
    setAdventureSubmenuOpen(false);
    adventureToggle.focus();
  } else if (menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false, true);
  }
});

const revealElements = document.querySelectorAll(".scroll-reveal");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !reduceMotion) {
  document.body.classList.add("js-ready");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18 });

  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

function launchShootingStar() {
  const star = document.createElement("span");
  const width = window.innerWidth;
  const height = window.innerHeight;
  const fromLeft = Math.random() < 0.5;
  const horizontalDistance = width + 180;
  const startY = height * Math.random() * 0.25;
  const maxDownAngle = Math.min(Math.PI / 4, Math.atan2(height - startY, horizontalDistance));
  const minDownAngle = Math.min(10 * (Math.PI / 180), maxDownAngle);
  const downwardAngle = minDownAngle + Math.random() * (maxDownAngle - minDownAngle);
  const travelX = (fromLeft ? 1 : -1) * horizontalDistance;
  const travelY = Math.tan(downwardAngle) * horizontalDistance;
  const travelAngle = fromLeft ? downwardAngle : Math.PI - downwardAngle;
  const angle = (travelAngle - (fromLeft ? 0 : Math.PI)) * (180 / Math.PI);
  const starLength = Math.max(80, Math.min(150, width * 0.13));

  star.className = fromLeft ? "shooting-star is-reversed" : "shooting-star";
  star.setAttribute("aria-hidden", "true");
  star.style.left = `${fromLeft ? -starLength : width}px`;
  star.style.top = `${startY}px`;
  star.style.setProperty("--star-travel-x", `${travelX}px`);
  star.style.setProperty("--star-travel-y", `${travelY}px`);
  star.style.setProperty("--star-angle", `${angle}deg`);
  star.style.setProperty("--star-duration", `${2.2 + Math.random() * 1.1}s`);
  document.body.append(star);
  star.addEventListener("animationend", () => star.remove(), { once: true });
}

function scheduleShootingStar(isFirst = false) {
  if (reduceMotion) return;
  const delay = isFirst ? 2000 + Math.random() * 3000 : 8000 + Math.random() * 10000;

  window.setTimeout(() => {
    if (!document.hidden) launchShootingStar();
    scheduleShootingStar();
  }, delay);
}

scheduleShootingStar(true);
