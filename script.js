const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".side-menu");
const menuBackdrop = document.querySelector(".menu-backdrop");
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
const supportToggle = document.querySelector(".support-toggle");
const supportPanel = document.querySelector("#support-panel");
const supportClose = document.querySelector(".support-close");
const supportForm = document.querySelector("#support-form");
const supportInput = document.querySelector("#support-input");
const supportSend = document.querySelector(".support-send");
const supportMessages = document.querySelector("#support-messages");
const supportStatus = document.querySelector(".support-status");
const supportHistory = [];
let supportBusy = false;
let currentLanguage = "de";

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
    support_button: "Support-Bot",
    support_title: "Support-Chat",
    support_intro: "Frag den Bot. Bitte keine persönlichen Daten eingeben; KI-Antworten können sich irren.",
    support_retry_note: "Dieser Bot funktioniert nicht immer. Bitte versuche es 3–5-mal. Wenn es dann noch nicht klappt, schreib uns bitte über das Feedback-Formular.",
    support_close: "Support-Chat schließen",
    support_message_label: "Deine Nachricht",
    support_placeholder: "Schreib deine Frage …",
    support_send: "Senden",
    support_welcome: "Hallo! Wobei kann ich dir helfen?",
    support_thinking: "Der Bot denkt nach …",
    support_not_ready: "Der Support-Bot ist noch nicht verbunden. Er funktioniert nach der Einrichtung und Veröffentlichung auf Vercel.",
    support_error: "Der Bot kann gerade nicht antworten. Bitte versuche es erneut.",
    logoAlt: "Pfadfinderlilie",
    adventure: "Raus ins Abenteuer",
    world_waits: "Die Welt wartet",
    outside: "draußen.",
    release: "Geplante Veröffentlichung der App",
    knots_eyebrow: "Knoten lernen",
    knots_title: "Lerne Knoten.",
    step_by_step: "Step by step.",
    knots_description: "Entdecke Schritt für Schritt, wie verschiedene Knoten geknüpft werden. Lerne viele weitere Knoten kennen, finde heraus, wofür sie sich eignen, und übe die Handgriffe, bis sie sitzen. So bist du fürs Zeltlager, Wanderungen und kleine Herausforderungen unterwegs gut vorbereitet.",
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
    support_button: "Support bot",
    support_title: "Support chat",
    support_intro: "Ask the bot. Don’t share personal details; AI answers can be wrong.",
    support_retry_note: "This bot may not always work. Please try 3–5 times. If it still doesn’t work, contact us through the feedback form.",
    support_close: "Close support chat",
    support_message_label: "Your message",
    support_placeholder: "Type your question…",
    support_send: "Send",
    support_welcome: "Hello! How can I help you?",
    support_thinking: "The bot is thinking…",
    support_not_ready: "The support bot is not connected yet. It will work after setup and deployment on Vercel.",
    support_error: "The bot can’t answer right now. Please try again.",
    logoAlt: "Scouting lily",
    adventure: "Off on an adventure",
    world_waits: "The world is waiting",
    outside: "outdoors.",
    release: "Planned app release",
    knots_eyebrow: "Learn knots",
    knots_title: "Learn knots.",
    step_by_step: "Step by step.",
    knots_description: "Discover how to tie different knots, one step at a time. Learn many more knots, find out what each one is useful for, and practice the hand movements until they become second nature. These skills will get you ready for camp, hikes, and little challenges along the way.",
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
    support_button: "Bot de ayuda",
    support_title: "Chat de ayuda",
    support_intro: "Pregunta al bot. No compartas datos personales; la IA puede equivocarse.",
    support_retry_note: "Este bot no siempre funciona. Inténtalo de 3 a 5 veces. Si sigue sin funcionar, escríbenos mediante el formulario de comentarios.",
    support_close: "Cerrar el chat de ayuda",
    support_message_label: "Tu mensaje",
    support_placeholder: "Escribe tu pregunta…",
    support_send: "Enviar",
    support_welcome: "¡Hola! ¿En qué puedo ayudarte?",
    support_thinking: "El bot está pensando…",
    support_not_ready: "El bot aún no está conectado. Funcionará cuando esté configurado y publicado en Vercel.",
    support_error: "El bot no puede responder ahora. Inténtalo de nuevo.",
    logoAlt: "Flor de lis scout",
    adventure: "Sal a la aventura",
    world_waits: "El mundo te espera",
    outside: "ahí fuera.",
    release: "Lanzamiento previsto de la app",
    knots_eyebrow: "Aprende nudos",
    knots_title: "Aprende nudos.",
    step_by_step: "Paso a paso.",
    knots_description: "Descubre paso a paso cómo hacer distintos nudos. Aprende muchos más, averigua para qué sirve cada uno y practica hasta que los movimientos te salgan con soltura. Así estarás preparado para campamentos, excursiones y pequeños retos al aire libre.",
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
    support_button: "Bot d’aide",
    support_title: "Chat d’assistance",
    support_intro: "Posez une question. Ne partagez pas de données personnelles ; l’IA peut se tromper.",
    support_retry_note: "Ce bot ne fonctionne pas toujours. Réessayez 3 à 5 fois. Si cela ne fonctionne toujours pas, contactez-nous via le formulaire de commentaires.",
    support_close: "Fermer le chat d’assistance",
    support_message_label: "Votre message",
    support_placeholder: "Écrivez votre question…",
    support_send: "Envoyer",
    support_welcome: "Bonjour ! Comment puis-je vous aider ?",
    support_thinking: "Le bot réfléchit…",
    support_not_ready: "Le bot n’est pas encore connecté. Il fonctionnera après sa configuration et sa publication sur Vercel.",
    support_error: "Le bot ne peut pas répondre pour le moment. Veuillez réessayer.",
    logoAlt: "Fleur de lys scoute",
    adventure: "En route pour l’aventure",
    world_waits: "Le monde vous attend",
    outside: "dehors.",
    release: "Lancement de l’application prévu",
    knots_eyebrow: "Apprendre les nœuds",
    knots_title: "Apprends les nœuds.",
    step_by_step: "Pas à pas.",
    knots_description: "Découvre pas à pas comment réaliser différents nœuds. Apprends-en beaucoup d’autres, découvre à quoi chacun sert et entraîne-toi jusqu’à maîtriser les gestes. Tu seras ainsi prêt pour les camps, les randonnées et les petits défis en plein air.",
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
    support_button: "Bot de apoio",
    support_title: "Chat de apoio",
    support_intro: "Pergunta ao bot. Não partilhes dados pessoais; a IA pode enganar-se.",
    support_retry_note: "Este bot pode nem sempre funcionar. Tenta 3 a 5 vezes. Se continuar sem funcionar, fala connosco através do formulário de feedback.",
    support_close: "Fechar o chat de apoio",
    support_message_label: "A tua mensagem",
    support_placeholder: "Escreve a tua pergunta…",
    support_send: "Enviar",
    support_welcome: "Olá! Em que posso ajudar?",
    support_thinking: "O bot está a pensar…",
    support_not_ready: "O bot ainda não está ligado. Funcionará depois de ser configurado e publicado na Vercel.",
    support_error: "O bot não pode responder agora. Tenta novamente.",
    logoAlt: "Flor de lis dos escuteiros",
    adventure: "Parte à aventura",
    world_waits: "O mundo espera por ti",
    outside: "lá fora.",
    release: "Lançamento da aplicação previsto",
    knots_eyebrow: "Aprender nós",
    knots_title: "Aprende nós.",
    step_by_step: "Passo a passo.",
    knots_description: "Descobre passo a passo como fazer diferentes nós. Aprende muitos outros, percebe para que serve cada um e pratica os movimentos até os fazeres com confiança. Assim estarás preparado para acampamentos, caminhadas e pequenos desafios ao ar livre.",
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
    support_button: "Бот поддержки",
    support_title: "Чат поддержки",
    support_intro: "Задайте вопрос. Не сообщайте личные данные: ИИ может ошибаться.",
    support_retry_note: "Этот бот работает не всегда. Попробуйте 3–5 раз. Если он всё ещё не работает, напишите нам через форму обратной связи.",
    support_close: "Закрыть чат поддержки",
    support_message_label: "Ваше сообщение",
    support_placeholder: "Введите вопрос…",
    support_send: "Отправить",
    support_welcome: "Здравствуйте! Чем я могу помочь?",
    support_thinking: "Бот обдумывает ответ…",
    support_not_ready: "Бот поддержки еще не подключен. Он заработает после настройки и публикации на Vercel.",
    support_error: "Бот сейчас не может ответить. Попробуйте еще раз.",
    logoAlt: "Скаутская лилия",
    adventure: "Навстречу приключениям",
    world_waits: "Мир ждет тебя",
    outside: "на природе.",
    release: "Планируемый выпуск приложения",
    knots_eyebrow: "Учимся вязать узлы",
    knots_title: "Учи узлы.",
    step_by_step: "Шаг за шагом.",
    knots_description: "Шаг за шагом узнавай, как завязывать разные узлы. Осваивай новые узлы, выясняй, для чего нужен каждый из них, и тренируй движения, пока они не станут привычными. Эти навыки пригодятся в лагере, походе и других небольших приключениях на природе.",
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

function setMenuOpen(isOpen, restoreFocus = false) {
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? translations[currentLanguage].menuClose : translations[currentLanguage].menuOpen);
  menu.setAttribute("aria-hidden", String(!isOpen));
  menu.inert = !isOpen;
  languageOptions.hidden = true;
  languageToggle.setAttribute("aria-expanded", "false");

  if (!isOpen) {
    feedbackForm.hidden = true;
    feedbackToggle.setAttribute("aria-expanded", "false");
    supportPanel.hidden = true;
    supportToggle.setAttribute("aria-expanded", "false");
  }

  if (isOpen) {
    menu.querySelector("a").focus();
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
  supportClose.setAttribute("aria-label", copy.support_close);
  document.querySelector(".logo").alt = copy.logoAlt;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = copy[element.dataset.i18nPlaceholder];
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
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

menuBackdrop.addEventListener("click", () => setMenuOpen(false, true));

menu.querySelectorAll('a[href="#start"]').forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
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
    supportPanel.hidden = true;
    supportToggle.setAttribute("aria-expanded", "false");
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

supportToggle.addEventListener("click", () => {
  supportPanel.hidden = !supportPanel.hidden;
  supportToggle.setAttribute("aria-expanded", String(!supportPanel.hidden));
  if (!supportPanel.hidden) {
    feedbackForm.hidden = true;
    feedbackToggle.setAttribute("aria-expanded", "false");
    supportInput.focus();
  }
});

supportClose.addEventListener("click", () => {
  supportPanel.hidden = true;
  supportToggle.setAttribute("aria-expanded", "false");
  supportToggle.focus();
});

supportForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (supportBusy) return;
  supportInput.value = supportInput.value.trim();
  if (!supportInput.reportValidity()) return;
  if (location.protocol === "file:") {
    supportStatus.hidden = false;
    supportStatus.textContent = translations[currentLanguage].support_not_ready;
    return;
  }

  const message = supportInput.value;
  supportHistory.push({ role: "user", text: message });
  const requestMessages = supportHistory.slice(-8);
  if (requestMessages.length && requestMessages[0].role === "model") requestMessages.shift();

  const userBubble = document.createElement("p");
  userBubble.className = "support-message support-message--user";
  userBubble.textContent = message;
  supportMessages.append(userBubble);
  supportInput.value = "";
  supportStatus.hidden = false;
  supportStatus.textContent = translations[currentLanguage].support_thinking;
  supportBusy = true;
  supportSend.disabled = true;
  supportInput.disabled = true;

  try {
    const response = await fetch("/api/support", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language: currentLanguage, messages: requestMessages })
    });
    let data;
    try {
      data = await response.json();
    } catch (error) {
      data = {};
    }

    if (!response.ok || !data || typeof data.reply !== "string" || !data.reply.trim()) {
      supportHistory.pop();
      supportInput.value = message;
      const errorKey = response.status === 404 || (data && data.error === "not_configured")
        ? "support_not_ready"
        : "support_error";
      supportStatus.textContent = translations[currentLanguage][errorKey];
      return;
    }

    supportHistory.push({ role: "model", text: data.reply });
    const botBubble = document.createElement("p");
    botBubble.className = "support-message support-message--model";
    botBubble.textContent = data.reply;
    supportMessages.append(botBubble);
    supportMessages.scrollTop = supportMessages.scrollHeight;
    supportStatus.hidden = true;
    supportStatus.textContent = "";
  } catch (error) {
    supportHistory.pop();
    supportInput.value = message;
    supportStatus.textContent = translations[currentLanguage].support_error;
  } finally {
    supportBusy = false;
    supportSend.disabled = false;
    supportInput.disabled = false;
    if (!supportPanel.hidden) supportInput.focus();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!languageOptions.hidden) {
    languageOptions.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
    languageToggle.focus();
  } else if (!supportPanel.hidden) {
    supportPanel.hidden = true;
    supportToggle.setAttribute("aria-expanded", "false");
    supportToggle.focus();
  } else if (!feedbackForm.hidden) {
    feedbackForm.hidden = true;
    feedbackToggle.setAttribute("aria-expanded", "false");
    feedbackToggle.focus();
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
