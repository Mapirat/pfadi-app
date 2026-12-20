const menuToggle = document.querySelector(".menu-toggle");
const logoMenuToggle = document.querySelector(".logo-menu-toggle");
const menu = document.querySelector(".side-menu");
const menuBackdrop = document.querySelector(".menu-backdrop");
const logoMenu = document.querySelector(".logo-menu");
const logoMenuBackdrop = document.querySelector(".logo-menu-backdrop");
const logoMenuClose = document.querySelector(".logo-menu-close");
const designOptions = [...document.querySelectorAll(".design-option")];
const designSectionToggle = document.querySelector(".design-section-toggle");
const austriaDesignOptions = document.querySelector("#austria-design-options");
const adventureToggle = document.querySelector(".adventure-toggle");
const adventureSubmenu = document.querySelector("#adventure-submenu");
const accountToggle = document.querySelector(".account-toggle");
const accountPreview = document.querySelector("#account-preview");
const accountAuth = document.querySelector("#account-auth");
const accountModeButtons = [...document.querySelectorAll(".account-mode-button")];
const accountRequestForm = document.querySelector("#account-request-form");
const accountEmail = document.querySelector("#account-email");
const accountVerifyForm = document.querySelector("#account-verify-form");
const accountCode = document.querySelector("#account-code");
const accountChangeEmail = document.querySelector(".account-change-email");
const accountStatus = document.querySelector("#account-status");
const accountSignedIn = document.querySelector("#account-signed-in");
const accountUserEmail = document.querySelector("#account-user-email");
const accountSignOut = document.querySelector("#account-sign-out");
const languageToggle = document.querySelector(".language-toggle");
const languageOptions = document.querySelector(".language-options");
const languageCurrentName = document.querySelector(".language-current-name");
const languageCurrentFlag = document.querySelector(".language-current-flag");
const feedbackToggle = document.querySelector(".feedback-toggle");
const feedbackPanel = document.querySelector(".feedback-panel");
const fireTypeCard = document.querySelector(".fire-type-card");
const fireTypeViewer = document.querySelector("#fire-type-viewer");
const fireTypeViewerClose = document.querySelector(".fire-type-viewer-close");
const knotViewer = document.querySelector("#knot-viewer");
const knotViewerClose = document.querySelector(".knot-viewer-close");
const knotViewerPrevious = document.querySelector(".knot-viewer-prev");
const knotViewerNext = document.querySelector(".knot-viewer-next");
const knotViewerImage = document.querySelector(".knot-viewer-image");
const knotViewerStep = document.querySelector(".knot-viewer-step");
const knotViewerDescription = document.querySelector(".knot-viewer-description");
const knotViewerCount = document.querySelector(".knot-viewer-count");
const knotViewerSteps = document.querySelector(".knot-viewer-steps");
const authGate = document.querySelector("#auth-gate");
const authGateRequestForm = document.querySelector("#auth-gate-request-form");
const authGateEmail = document.querySelector("#auth-gate-email");
const authGateVerifyForm = document.querySelector("#auth-gate-verify-form");
const authGateCode = document.querySelector("#auth-gate-code");
const authGateStatus = document.querySelector("#auth-gate-status");
const authGateChangeEmail = document.querySelector(".auth-gate-change-email");
const authGateModeButtons = [...document.querySelectorAll(".auth-gate-mode")];
let currentLanguage = "de";
let currentKnotStep = 0;
let currentKnotSteps = [];
let currentKnotTitle = "";
let knotViewerReturnTarget = null;
let accountMode = "login";
let pendingAccountEmail = "";
let accountSession = null;
let supabaseClient = null;
let accountInitMessageKey = "account_config_missing";
let authGatePendingEmail = "";
let knotViewerUsedKeyboard = false;

document.addEventListener("pointerdown", () => {
  knotViewerUsedKeyboard = false;
}, true);
document.addEventListener("keydown", () => {
  knotViewerUsedKeyboard = true;
}, true);

const translations = {
  de: {
    pageTitle: "Die Welt wartet draußen",
    pageDescription: "Raus ins Abenteuer. Die Welt wartet draußen.",
    navLabel: "Hauptnavigation",
    logo_menu_title: "Design",
    account_gate_title: "Anmelden oder registrieren",
    account_gate_text: "Melde dich an oder registriere dich, bevor du die Website nutzen kannst.",
    design_standard: "Standard (Tirol)",
    design_wien: "Wien",
    design_kaernten: "Kärnten",
    design_vorarlberg: "Vorarlberg",
    design_niederoesterreich: "Niederösterreich",
    design_oberoesterreich: "Oberösterreich",
    design_salzburg: "Salzburg",
    design_burgenland: "Burgenland 🌾",
    menuOpen: "Menü öffnen",
    menuClose: "Menü schließen",
    chooseLanguage: "Sprache auswählen",
    feedback_button: "Feedback oder Fragen",
    feedback_contact_text: "Für Fragen und Feedback melden Sie sich bitte bei:",
    account_button: "Konto",
    account_preview_message: "Melde dich an oder registriere dich mit deiner E-Mail-Adresse und einem achtstelligen Bestätigungscode.",
    account_mode_aria: "Anmeldeart",
    account_mode_login: "Anmelden",
    account_mode_register: "Registrieren",
    account_email_label: "E-Mail-Adresse",
    account_email_placeholder: "name@beispiel.de",
    account_send_code: "Code senden",
    account_code_label: "8-stelliger Bestätigungscode",
    account_code_placeholder: "12345678",
    account_verify_code: "Code bestätigen",
    account_change_email: "E-Mail-Adresse ändern",
    account_code_sent: "Falls die Adresse zu einem Konto gehört, wurde ein Code an {email} gesendet.",
    account_config_missing: "Für den Codeversand fehlen die Supabase-Projektdaten in supabase-config.js.",
    account_service_error: "Der Anmeldedienst ist gerade nicht erreichbar.",
    account_logged_in: "Angemeldet als",
    account_sign_out: "Abmelden",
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
    knot_show_more: "Mehr anzeigen",
    knot_show_less: "Weniger anzeigen",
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
    crossed_knot_title: "Gekreuzter Weberknoten",
    crossed_knot_step_one: "Schritt 1",
    crossed_knot_step_one_text: "Führe die beiden Seilenden wie auf dem Bild gezeigt über Kreuz durch die Schlaufe.",
    crossed_knot_step_one_alt: "Seilenden werden durch die Schlaufe des gekreuzten Weberknotens geführt",
    crossed_knot_step_two: "Schritt 2",
    crossed_knot_step_two_text: "Ziehe die freien Seilenden in entgegengesetzte Richtungen, bis der Knoten fest sitzt.",
    crossed_knot_step_two_alt: "Gekreuzter Weberknoten mit beiden freien Seilenden",
    timber_knot_title: "Zimmermannsknoten",
    timber_knot_step_one: "Schritt 1",
    timber_knot_step_one_text: "Lege das Seil um den Stock und führe das lose Ende um das stehende Seil herum zurück.",
    timber_knot_step_one_alt: "Rotes Seil wird um einen braunen Stock gelegt",
    timber_knot_step_two: "Schritt 2",
    timber_knot_step_two_text: "Zieh das stehende Ende in Zugrichtung fest. Die Wicklungen klemmen am Stock und ziehen sich unter Last zu.",
    timber_knot_step_two_alt: "Zimmermannsknoten mit Zugrichtung am Seil",
    mastwurf_knot_title: "Mastwurf",
    mastwurf_knot_step_one: "Schritt 1",
    mastwurf_knot_step_one_text: "Forme zwei Laschen und lege die rechte oder linke Lasche über die andere Lasche.",
    mastwurf_knot_step_one_alt: "Erste Form des Mastwurfs mit Zugrichtung",
    mastwurf_knot_step_two: "Schritt 2",
    mastwurf_knot_step_two_text: "Stecke einen Stock durch die beiden Laschen und ziehe danach beide Seilenden auseinander. Die Laschen spannen den Mastwurf um den Stock.",
    mastwurf_knot_step_two_alt: "Mastwurf mit zwei Schlaufen und Zugrichtung",
    palstek_knot_title: "Palstek / Rettungsschlinge",
    palstek_knot_step_one: "Schritt 1",
    palstek_knot_step_one_text: "Lege eine große Schlaufe in das Seil und halte den stehenden Teil fest.",
    palstek_knot_step_one_alt: "Palstek erste Schlaufe",
    palstek_knot_step_two: "Schritt 2",
    palstek_knot_step_two_text: "Führe das lose Ende durch die Schlaufe und lege es anschließend um das stehende Seil.",
    palstek_knot_step_two_alt: "Palstek zweite Schritt mit der Schlaufe",
    palstek_knot_step_three: "Schritt 3",
    palstek_knot_step_three_text: "Führe das lose Ende wieder in die Schlaufe zurück und ziehe den Knoten vorläufig zu.",
    palstek_knot_step_three_alt: "Palstek fast fertig",
    palstek_knot_step_four: "Schritt 4",
    palstek_knot_step_four_text: "Ziehe stehendes Ende und loses Ende fest. Die Schlaufe bleibt belastbar offen und kann für eine Rettungsschlinge verwendet werden.",
    palstek_knot_step_four_alt: "Fertig gebundener Palstek",
    fire_eyebrow: "Feuer entdecken",
    fire_title: "Finde neue",
    fire_types: "Feuerarten.",
    fire_description: "Entdecke, wie vielseitig Feuerstellen sein können: Einige spenden Wärme, andere eignen sich zum Kochen oder werden zum gemütlichen Treffpunkt am Abend. Lerne ihre Unterschiede kennen und erfahre, worauf es beim sicheren Umgang ankommt. Feuer machen wir nur dort, wo es erlaubt ist, und immer gemeinsam mit erfahrenen Pfadfinderinnen und Pfadfindern.",
    block_fire_title: "Blockfeuer",
    block_fire_description: "Ein Blockfeuer besteht aus Holzstücken, die quadratisch übereinandergeschichtet werden. In die Mitte kommen Zünder und kleinere Holzstücke. Darum werden größere Holzstücke abwechselnd quer übereinandergelegt, sodass eine Art Turm entsteht. Dadurch kann das Feuer gleichmäßig brennen.",
    block_fire_alt: "Blockfeuer aus quadratisch übereinandergeschichteten Holzstücken",
    fire_type_viewer_close: "Vollbildansicht schließen",
    cook_eyebrow: "Gemeinsam kochen",
    cook_title: "Lerne zu",
    cook_action: "kochen.",
    cook_description: "Entdecke, wie aus einfachen Zutaten draußen leckere Mahlzeiten werden. Plane, was du brauchst, bereite alles gemeinsam vor und lerne, mit einfacher Ausrüstung zu kochen. Vom warmen Frühstück bis zum Abendessen am Lagerplatz: Mit ein bisschen Übung schmeckt Selbstgemachtes gleich doppelt gut."
  },
  en: {
    pageTitle: "The World Is Waiting Outdoors",
    pageDescription: "Off on an adventure. The world is waiting outdoors.",
    navLabel: "Main navigation",
    logo_menu_title: "Design",
    account_gate_title: "Sign in or register",
    account_gate_text: "Sign in or register before you can use the website.",
    design_standard: "Standard (Tirol)",
    design_wien: "Vienna",
    design_kaernten: "Carinthia",
    design_vorarlberg: "Vorarlberg",
    design_niederoesterreich: "Lower Austria",
    design_oberoesterreich: "Upper Austria",
    design_salzburg: "Salzburg",
    design_burgenland: "Burgenland 🌾",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    chooseLanguage: "Choose a language",
    feedback_button: "Write feedback",
    feedback_contact_text: "For questions or feedback, please contact:",
    account_button: "Account",
    account_preview_message: "Sign in or register with your email address and an eight-digit verification code.",
    account_mode_aria: "Sign-in method",
    account_mode_login: "Sign in",
    account_mode_register: "Register",
    account_email_label: "Email address",
    account_email_placeholder: "name@example.com",
    account_send_code: "Send code",
    account_code_label: "8-digit verification code",
    account_code_placeholder: "12345678",
    account_verify_code: "Verify code",
    account_change_email: "Change email address",
    account_code_sent: "If an account matches this address, a code has been sent to {email}.",
    account_config_missing: "Supabase project details are missing from supabase-config.js.",
    account_service_error: "The sign-in service is currently unavailable.",
    account_logged_in: "Signed in as",
    account_sign_out: "Sign out",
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
    knot_show_more: "Show more",
    knot_show_less: "Show less",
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
    crossed_knot_title: "Crossed reef knot",
    crossed_knot_step_one: "Step 1",
    crossed_knot_step_one_text: "Pass the two rope ends over each other through the loop, as shown.",
    crossed_knot_step_one_alt: "Rope ends crossing through the loop of a crossed reef knot",
    crossed_knot_step_two: "Step 2",
    crossed_knot_step_two_text: "Pull the loose rope ends in opposite directions until the knot is tight.",
    crossed_knot_step_two_alt: "Crossed reef knot with both loose ends",
    timber_knot_title: "Timber hitch",
    timber_knot_step_one: "Step 1",
    timber_knot_step_one_text: "Place the rope around the pole and bring the loose end back around the standing rope.",
    timber_knot_step_one_alt: "Red rope placed around a brown pole",
    timber_knot_step_two: "Step 2",
    timber_knot_step_two_text: "Pull the standing end in the pulling direction. The turns grip the pole and tighten under load.",
    timber_knot_step_two_alt: "Timber hitch with pulling direction on the rope",
    mastwurf_knot_title: "Clove hitch",
    mastwurf_knot_step_one: "Step 1",
    mastwurf_knot_step_one_text: "Form two loops and place the right or left loop over the other loop.",
    mastwurf_knot_step_one_alt: "First form of a clove hitch with pulling direction",
    mastwurf_knot_step_two: "Step 2",
    mastwurf_knot_step_two_text: "Push a stick through both loops, then pull both rope ends apart. The loops tighten the clove hitch around the stick.",
    mastwurf_knot_step_two_alt: "Clove hitch with two loops and pulling direction",
    palstek_knot_title: "Bowline / rescue loop",
    palstek_knot_step_one: "Step 1",
    palstek_knot_step_one_text: "Make a large loop in the rope and hold the standing part in place.",
    palstek_knot_step_one_alt: "Bowline, first loop",
    palstek_knot_step_two: "Step 2",
    palstek_knot_step_two_text: "Pass the loose end through the loop, then place it around the standing part.",
    palstek_knot_step_two_alt: "Bowline, second step with the loop",
    palstek_knot_step_three: "Step 3",
    palstek_knot_step_three_text: "Pass the loose end back into the loop and tighten the knot loosely.",
    palstek_knot_step_three_alt: "Bowline nearly finished",
    palstek_knot_step_four: "Step 4",
    palstek_knot_step_four_text: "Tighten both the standing and loose ends. The loop remains open under load and can be used as a rescue loop.",
    palstek_knot_step_four_alt: "Finished bowline",
    fire_eyebrow: "Discover fire",
    fire_title: "Explore new",
    fire_types: "fire lays.",
    fire_description: "Explore how different campfire setups are used: some provide warmth, others are better for cooking or create a cozy place to gather in the evening. Learn what makes them different and how to stay safe around fire. Only build fires where permitted, and always with experienced scouts.",
    block_fire_title: "Log cabin fire",
    block_fire_description: "A log cabin fire is built by stacking pieces of wood in alternating square layers. Place tinder and smaller kindling in the center. Add larger logs crosswise, alternating each layer to form a tower. This helps the fire burn evenly.",
    block_fire_alt: "Log cabin fire made from square layers of stacked wood",
    fire_type_viewer_close: "Close full-screen view",
    cook_eyebrow: "Cooking together",
    cook_title: "Learn to",
    cook_action: "cook.",
    cook_description: "Discover how simple ingredients become delicious meals outdoors. Plan what you need, prep ingredients together, and learn to cook with basic gear. From a hot breakfast to dinner at camp, a little practice makes a shared meal taste even better."
  },
  es: {
    pageTitle: "El mundo te espera ahí fuera",
    pageDescription: "Sal a la aventura. El mundo te espera ahí fuera.",
    navLabel: "Navegación principal",
    logo_menu_title: "Diseño",
    account_gate_title: "Iniciar sesión o registrarse",
    account_gate_text: "Inicia sesión o regístrate antes de poder usar el sitio.",
    design_standard: "Estándar (Tirol)",
    design_wien: "Viena",
    design_kaernten: "Carintia",
    design_vorarlberg: "Vorarlberg",
    design_niederoesterreich: "Baja Austria",
    design_oberoesterreich: "Alta Austria",
    design_salzburg: "Salzburgo",
    design_burgenland: "Burgenland 🌾",
    menuOpen: "Abrir menú",
    menuClose: "Cerrar menú",
    chooseLanguage: "Elegir idioma",
    feedback_button: "Enviar comentarios",
    feedback_contact_text: "Si tienes preguntas o comentarios, ponte en contacto con:",
    account_button: "Cuenta",
    account_preview_message: "Inicia sesión o regístrate con tu correo electrónico y un código de verificación de ocho dígitos.",
    account_mode_aria: "Método de acceso",
    account_mode_login: "Iniciar sesión",
    account_mode_register: "Registrarse",
    account_email_label: "Correo electrónico",
    account_email_placeholder: "nombre@ejemplo.com",
    account_send_code: "Enviar código",
    account_code_label: "Código de verificación de 8 dígitos",
    account_code_placeholder: "12345678",
    account_verify_code: "Verificar código",
    account_change_email: "Cambiar correo electrónico",
    account_code_sent: "Si existe una cuenta con esta dirección, se ha enviado un código a {email}.",
    account_config_missing: "Faltan los datos del proyecto Supabase en supabase-config.js.",
    account_service_error: "El servicio de inicio de sesión no está disponible en este momento.",
    account_logged_in: "Sesión iniciada como",
    account_sign_out: "Cerrar sesión",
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
    knot_show_more: "Mostrar más",
    knot_show_less: "Mostrar menos",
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
    crossed_knot_title: "Nudo llano cruzado",
    crossed_knot_step_one: "Paso 1",
    crossed_knot_step_one_text: "Pasa los dos extremos de la cuerda cruzados por el lazo, como se muestra.",
    crossed_knot_step_one_alt: "Extremos de cuerda cruzados pasando por el lazo del nudo llano",
    crossed_knot_step_two: "Paso 2",
    crossed_knot_step_two_text: "Tira de los extremos libres en direcciones opuestas hasta que el nudo quede apretado.",
    crossed_knot_step_two_alt: "Nudo llano cruzado con los dos extremos libres",
    timber_knot_title: "Nudo de leñador",
    timber_knot_step_one: "Paso 1",
    timber_knot_step_one_text: "Coloca la cuerda alrededor del palo y lleva el extremo suelto de vuelta alrededor de la parte fija.",
    timber_knot_step_one_alt: "Cuerda roja colocada alrededor de un palo marrón",
    timber_knot_step_two: "Paso 2",
    timber_knot_step_two_text: "Tira de la parte fija en la dirección de arrastre. Las vueltas aprietan el palo y se tensan bajo carga.",
    timber_knot_step_two_alt: "Nudo de leñador con dirección de arrastre",
    mastwurf_knot_title: "Ballestrinque",
    mastwurf_knot_step_one: "Paso 1",
    mastwurf_knot_step_one_text: "Forma dos vueltas y coloca la vuelta derecha o izquierda sobre la otra.",
    mastwurf_knot_step_one_alt: "Primera forma del ballestrinque con dirección de arrastre",
    mastwurf_knot_step_two: "Paso 2",
    mastwurf_knot_step_two_text: "Introduce un palo por las dos vueltas y tira después de ambos extremos de la cuerda. Las vueltas tensan el nudo alrededor del palo.",
    mastwurf_knot_step_two_alt: "Ballestrinque con dos vueltas y dirección de arrastre",
    palstek_knot_title: "Bucle de palstek / rescate",
    palstek_knot_step_one: "Paso 1",
    palstek_knot_step_one_text: "Forma una vuelta grande en la cuerda y sujeta la parte fija.",
    palstek_knot_step_one_alt: "Primera vuelta del palstek",
    palstek_knot_step_two: "Paso 2",
    palstek_knot_step_two_text: "Pasa el extremo libre por la vuelta y colócalo alrededor de la parte fija.",
    palstek_knot_step_two_alt: "Segundo paso del palstek con la vuelta",
    palstek_knot_step_three: "Paso 3",
    palstek_knot_step_three_text: "Pasa el extremo libre de nuevo por la vuelta y aprieta el nudo provisionalmente.",
    palstek_knot_step_three_alt: "Palstek casi terminado",
    palstek_knot_step_four: "Paso 4",
    palstek_knot_step_four_text: "Aprieta el extremo fijo y el extremo libre. La vuelta permanece abierta bajo carga y puede usarse como bucle de rescate.",
    palstek_knot_step_four_alt: "Palstek terminado",
    fire_eyebrow: "Descubre el fuego",
    fire_title: "Descubre nuevas",
    fire_types: "formas de hacer fuego.",
    fire_description: "Descubre los distintos usos de las fogatas: algunas dan calor, otras sirven para cocinar o se convierten en un lugar acogedor para reunirse al anochecer. Aprende qué las diferencia y cómo actuar con seguridad. Solo encendemos fuego donde está permitido y siempre con scouts con experiencia.",
    block_fire_title: "Fuego en pagoda",
    block_fire_description: "Una fogata en pagoda se construye apilando leños en capas cuadradas. En el centro se colocan la yesca y ramas pequeñas. Alrededor, se ponen leños más grandes en capas alternas y cruzadas, formando una especie de torre. Así, el fuego puede arder de manera uniforme.",
    block_fire_alt: "Fuego en pagoda hecho con capas cuadradas de leña",
    fire_type_viewer_close: "Cerrar vista a pantalla completa",
    cook_eyebrow: "Cocinar en equipo",
    cook_title: "Aprende a",
    cook_action: "cocinar.",
    cook_description: "Descubre cómo convertir ingredientes sencillos en comidas deliciosas al aire libre. Planifica lo que necesitas, prepara los ingredientes en equipo y aprende a cocinar con utensilios básicos. Desde un desayuno caliente hasta la cena en el campamento: con un poco de práctica, compartir la comida sabe aún mejor."
  },
  fr: {
    pageTitle: "Le monde vous attend dehors",
    pageDescription: "En route pour l’aventure. Le monde vous attend dehors.",
    navLabel: "Navigation principale",
    logo_menu_title: "Design",
    account_gate_title: "Se connecter ou s’inscrire",
    account_gate_text: "Connecte-toi ou inscris-toi avant de pouvoir utiliser le site.",
    design_standard: "Standard (Tyrol)",
    design_wien: "Vienne",
    design_kaernten: "Carinthie",
    design_vorarlberg: "Vorarlberg",
    design_niederoesterreich: "Basse-Autriche",
    design_oberoesterreich: "Haute-Autriche",
    design_salzburg: "Salzbourg",
    design_burgenland: "Burgenland 🌾",
    menuOpen: "Ouvrir le menu",
    menuClose: "Fermer le menu",
    chooseLanguage: "Choisir la langue",
    feedback_button: "Donner votre avis",
    feedback_contact_text: "Pour toute question ou remarque, contacte-nous à l’adresse :",
    account_button: "Compte",
    account_preview_message: "Connectez-vous ou inscrivez-vous avec votre adresse e-mail et un code de vérification à huit chiffres.",
    account_mode_aria: "Méthode de connexion",
    account_mode_login: "Se connecter",
    account_mode_register: "S’inscrire",
    account_email_label: "Adresse e-mail",
    account_email_placeholder: "nom@exemple.fr",
    account_send_code: "Envoyer le code",
    account_code_label: "Code de vérification à 8 chiffres",
    account_code_placeholder: "12345678",
    account_verify_code: "Vérifier le code",
    account_change_email: "Changer d’adresse e-mail",
    account_code_sent: "Si un compte correspond à cette adresse, un code a été envoyé à {email}.",
    account_config_missing: "Les informations du projet Supabase manquent dans supabase-config.js.",
    account_service_error: "Le service de connexion est momentanément indisponible.",
    account_logged_in: "Connecté en tant que",
    account_sign_out: "Se déconnecter",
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
    knot_show_more: "Afficher plus",
    knot_show_less: "Afficher moins",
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
    crossed_knot_title: "Nœud plat croisé",
    crossed_knot_step_one: "Étape 1",
    crossed_knot_step_one_text: "Fais passer les deux extrémités de la corde en les croisant dans la boucle, comme sur l’image.",
    crossed_knot_step_one_alt: "Extrémités de corde croisées passant dans la boucle du nœud plat",
    crossed_knot_step_two: "Étape 2",
    crossed_knot_step_two_text: "Tire sur les extrémités libres dans des directions opposées jusqu’à ce que le nœud soit serré.",
    crossed_knot_step_two_alt: "Nœud plat croisé avec ses deux extrémités libres",
    timber_knot_title: "Nœud de bois",
    timber_knot_step_one: "Étape 1",
    timber_knot_step_one_text: "Place la corde autour du bâton et ramène le bout libre autour du brin porteur.",
    timber_knot_step_one_alt: "Corde rouge placée autour d’un bâton marron",
    timber_knot_step_two: "Étape 2",
    timber_knot_step_two_text: "Tire le brin porteur dans la direction de traction. Les tours serrent le bâton et se resserrent sous charge.",
    timber_knot_step_two_alt: "Nœud de bois avec direction de traction",
    mastwurf_knot_title: "Nœud de cabestan",
    mastwurf_knot_step_one: "Étape 1",
    mastwurf_knot_step_one_text: "Forme deux boucles et place la boucle droite ou gauche sur l’autre boucle.",
    mastwurf_knot_step_one_alt: "Première forme du nœud de cabestan avec direction de traction",
    mastwurf_knot_step_two: "Étape 2",
    mastwurf_knot_step_two_text: "Passe un bâton à travers les deux boucles, puis tire les deux extrémités de la corde. Les boucles serrent le nœud autour du bâton.",
    mastwurf_knot_step_two_alt: "Nœud de cabestan avec deux boucles et direction de traction",
    palstek_knot_title: "Nœud de bouline / boucle de sauvetage",
    palstek_knot_step_one: "Étape 1",
    palstek_knot_step_one_text: "Forme une grande boucle dans la corde et maintiens le brin porteur.",
    palstek_knot_step_one_alt: "Première boucle du nœud de bouline",
    palstek_knot_step_two: "Étape 2",
    palstek_knot_step_two_text: "Passe le bout libre dans la boucle puis autour du brin porteur.",
    palstek_knot_step_two_alt: "Deuxième étape du nœud de bouline",
    palstek_knot_step_three: "Étape 3",
    palstek_knot_step_three_text: "Repasse le bout libre dans la boucle et serre provisoirement le nœud.",
    palstek_knot_step_three_alt: "Nœud de bouline presque terminé",
    palstek_knot_step_four: "Étape 4",
    palstek_knot_step_four_text: "Serre le brin porteur et le bout libre. La boucle reste ouverte sous charge et peut servir de boucle de sauvetage.",
    palstek_knot_step_four_alt: "Nœud de bouline terminé",
    fire_eyebrow: "Découvrir le feu",
    fire_title: "Découvre de nouveaux",
    fire_types: "types de feu.",
    fire_description: "Découvre les différents usages des feux de camp : certains réchauffent, d’autres permettent de cuisiner ou deviennent un lieu convivial pour se retrouver le soir. Apprends ce qui les distingue et comment rester prudent. Nous faisons du feu uniquement là où c’est autorisé et toujours avec des scouts expérimentés.",
    block_fire_title: "Feu en pagode",
    block_fire_description: "Un feu en pagode se construit en empilant des morceaux de bois en carré. Place de l’amadou et du petit bois au centre. Dispose ensuite de plus grosses bûches en alternant leur orientation pour former une sorte de tour. Le feu peut ainsi brûler régulièrement.",
    block_fire_alt: "Feu en pagode constitué de bûches empilées en carré",
    fire_type_viewer_close: "Fermer la vue plein écran",
    cook_eyebrow: "Cuisiner ensemble",
    cook_title: "Apprends à",
    cook_action: "cuisiner.",
    cook_description: "Découvre comment transformer des ingrédients simples en délicieux repas en plein air. Prévois ce qu’il te faut, prépare les ingrédients ensemble et apprends à cuisiner avec du matériel simple. Du petit-déjeuner chaud au dîner au camp, un peu de pratique rend les repas partagés encore meilleurs."
  },
  pt: {
    pageTitle: "O mundo espera por ti lá fora",
    pageDescription: "Parte à aventura. O mundo espera por ti lá fora.",
    navLabel: "Navegação principal",
    logo_menu_title: "Design",
    account_gate_title: "Entrar ou registar",
    account_gate_text: "Entra ou regista-te antes de poderes usar o site.",
    design_standard: "Padrão (Tirol)",
    design_wien: "Viena",
    design_kaernten: "Caríntia",
    design_vorarlberg: "Vorarlberg",
    design_niederoesterreich: "Baixa Áustria",
    design_oberoesterreich: "Alta Áustria",
    design_salzburg: "Salzburgo",
    design_burgenland: "Burgenland 🌾",
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    chooseLanguage: "Escolher idioma",
    feedback_button: "Enviar feedback",
    feedback_contact_text: "Para dúvidas ou comentários, contacta-nos através de:",
    account_button: "Conta",
    account_preview_message: "Inicia sessão ou regista-te com o teu endereço de e-mail e um código de confirmação de oito dígitos.",
    account_mode_aria: "Método de início de sessão",
    account_mode_login: "Iniciar sessão",
    account_mode_register: "Registar",
    account_email_label: "Endereço de e-mail",
    account_email_placeholder: "nome@exemplo.pt",
    account_send_code: "Enviar código",
    account_code_label: "Código de confirmação de 8 dígitos",
    account_code_placeholder: "12345678",
    account_verify_code: "Confirmar código",
    account_change_email: "Alterar endereço de e-mail",
    account_code_sent: "Se existir uma conta para este endereço, foi enviado um código para {email}.",
    account_config_missing: "Faltam os dados do projeto Supabase em supabase-config.js.",
    account_service_error: "O serviço de início de sessão está indisponível neste momento.",
    account_logged_in: "Sessão iniciada como",
    account_sign_out: "Terminar sessão",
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
    knot_show_more: "Mostrar mais",
    knot_show_less: "Mostrar menos",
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
    crossed_knot_title: "Nó direito cruzado",
    crossed_knot_step_one: "Passo 1",
    crossed_knot_step_one_text: "Passa as duas pontas da corda cruzadas pela laçada, como indicado.",
    crossed_knot_step_one_alt: "Pontas da corda cruzadas a passar pela laçada do nó direito",
    crossed_knot_step_two: "Passo 2",
    crossed_knot_step_two_text: "Puxa as pontas soltas em direções opostas até o nó ficar bem apertado.",
    crossed_knot_step_two_alt: "Nó direito cruzado com as duas pontas soltas",
    timber_knot_title: "Nó de lenhador",
    timber_knot_step_one: "Passo 1",
    timber_knot_step_one_text: "Coloca a corda à volta do pau e passa a ponta solta à volta do cabo fixo.",
    timber_knot_step_one_alt: "Corda vermelha à volta de um pau castanho",
    timber_knot_step_two: "Passo 2",
    timber_knot_step_two_text: "Puxa o cabo fixo na direção da força. As voltas seguram o pau e apertam sob carga.",
    timber_knot_step_two_alt: "Nó de lenhador com direção de tração",
    mastwurf_knot_title: "Nó de amarração",
    mastwurf_knot_step_one: "Passo 1",
    mastwurf_knot_step_one_text: "Forma duas voltas e coloca a volta direita ou esquerda por cima da outra.",
    mastwurf_knot_step_one_alt: "Primeira forma do nó de amarração com direção de tração",
    mastwurf_knot_step_two: "Passo 2",
    mastwurf_knot_step_two_text: "Passa um pau pelas duas voltas e depois puxa as duas pontas da corda. As voltas apertam o nó à volta do pau.",
    mastwurf_knot_step_two_alt: "Nó de amarração com duas voltas e direção de tração",
    palstek_knot_title: "Nó de escota / alça de resgate",
    palstek_knot_step_one: "Passo 1",
    palstek_knot_step_one_text: "Forma uma grande alça na corda e segura a parte fixa.",
    palstek_knot_step_one_alt: "Primeira alça do nó de escota",
    palstek_knot_step_two: "Passo 2",
    palstek_knot_step_two_text: "Passa a ponta solta pela alça e depois à volta da parte fixa.",
    palstek_knot_step_two_alt: "Segundo passo do nó de escota com a alça",
    palstek_knot_step_three: "Passo 3",
    palstek_knot_step_three_text: "Passa a ponta solta de novo pela alça e aperta o nó provisoriamente.",
    palstek_knot_step_three_alt: "Nó de escota quase terminado",
    palstek_knot_step_four: "Passo 4",
    palstek_knot_step_four_text: "Aperta a parte fixa e a ponta solta. A alça permanece aberta sob carga e pode ser usada como alça de resgate.",
    palstek_knot_step_four_alt: "Nó de escota terminado",
    fire_eyebrow: "Descobrir o fogo",
    fire_title: "Descobre novos",
    fire_types: "tipos de fogo.",
    fire_description: "Descobre as várias utilizações das fogueiras: algumas dão calor, outras servem para cozinhar ou tornam-se um ponto de encontro acolhedor ao fim do dia. Aprende as diferenças e como agir em segurança. Fazemos fogueiras apenas onde é permitido e sempre com escuteiros experientes.",
    block_fire_title: "Fogueira em pagode",
    block_fire_description: "Uma fogueira em pagode é feita empilhando pedaços de madeira em camadas quadradas. Coloca acendalhas e pedaços menores no centro. À volta, dispõe toras maiores alternadamente em cruz, formando uma espécie de torre. Assim, o fogo pode arder de forma uniforme.",
    block_fire_alt: "Fogueira em pagode feita com camadas quadradas de madeira",
    fire_type_viewer_close: "Fechar vista em ecrã inteiro",
    cook_eyebrow: "Cozinhar em conjunto",
    cook_title: "Aprende a",
    cook_action: "cozinhar.",
    cook_description: "Descobre como transformar ingredientes simples em refeições deliciosas ao ar livre. Planeia o que precisas, prepara os ingredientes em conjunto e aprende a cozinhar com equipamento simples. Do pequeno-almoço quente ao jantar no acampamento, um pouco de prática torna cada refeição partilhada ainda melhor."
  },
  ru: {
    pageTitle: "Мир ждет тебя на природе",
    pageDescription: "Навстречу приключениям. Мир ждет тебя на природе.",
    navLabel: "Главная навигация",
    logo_menu_title: "Дизайн",
    account_gate_title: "Войти или зарегистрироваться",
    account_gate_text: "Войдите или зарегистрируйтесь, прежде чем использовать сайт.",
    design_standard: "Стандартный (Тироль)",
    design_wien: "Вена",
    design_kaernten: "Каринтия",
    design_vorarlberg: "Форарльберг",
    design_niederoesterreich: "Нижняя Австрия",
    design_oberoesterreich: "Верхняя Австрия",
    design_salzburg: "Зальцбург",
    design_burgenland: "Бургенланд 🌾",
    menuOpen: "Открыть меню",
    menuClose: "Закрыть меню",
    chooseLanguage: "Выбрать язык",
    feedback_button: "Оставить отзыв",
    feedback_contact_text: "По вопросам и отзывам обращайтесь по адресу:",
    account_button: "Аккаунт",
    account_preview_message: "Войдите или зарегистрируйтесь с помощью электронной почты и восьмизначного кода подтверждения.",
    account_mode_aria: "Способ входа",
    account_mode_login: "Войти",
    account_mode_register: "Зарегистрироваться",
    account_email_label: "Адрес эл. почты",
    account_email_placeholder: "name@example.com",
    account_send_code: "Отправить код",
    account_code_label: "Восьмизначный код подтверждения",
    account_code_placeholder: "12345678",
    account_verify_code: "Подтвердить код",
    account_change_email: "Изменить адрес эл. почты",
    account_code_sent: "Если для этого адреса есть аккаунт, код отправлен на {email}.",
    account_config_missing: "В supabase-config.js не указаны данные проекта Supabase.",
    account_service_error: "Сервис входа сейчас недоступен.",
    account_logged_in: "Вы вошли как",
    account_sign_out: "Выйти",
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
    knot_show_more: "Показать больше",
    knot_show_less: "Показать меньше",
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
    crossed_knot_title: "Перекрёстный прямой узел",
    crossed_knot_step_one: "Шаг 1",
    crossed_knot_step_one_text: "Перекрестите концы верёвки и проденьте их через петлю, как показано на рисунке.",
    crossed_knot_step_one_alt: "Концы верёвки перекрещены и продеты через петлю узла",
    crossed_knot_step_two: "Шаг 2",
    crossed_knot_step_two_text: "Потяните свободные концы в противоположные стороны, пока узел не затянется.",
    crossed_knot_step_two_alt: "Перекрёстный прямой узел с двумя свободными концами",
    timber_knot_title: "Лесничий узел",
    timber_knot_step_one: "Шаг 1",
    timber_knot_step_one_text: "Положите верёвку вокруг жерди и проведите свободный конец вокруг натяжной части.",
    timber_knot_step_one_alt: "Красная верёвка вокруг коричневой жерди",
    timber_knot_step_two: "Шаг 2",
    timber_knot_step_two_text: "Потяните натяжную часть в направлении тяги. Витки захватывают жердь и затягиваются под нагрузкой.",
    timber_knot_step_two_alt: "Лесничий узел с направлением тяги",
    mastwurf_knot_title: "Узел для мачты",
    mastwurf_knot_step_one: "Шаг 1",
    mastwurf_knot_step_one_text: "Сделайте две петли и положите правую или левую петлю поверх другой.",
    mastwurf_knot_step_one_alt: "Первая форма узла для мачты с направлением тяги",
    mastwurf_knot_step_two: "Шаг 2",
    mastwurf_knot_step_two_text: "Проденьте палку через обе петли, затем потяните оба конца верёвки. Петли затягивают узел вокруг палки.",
    mastwurf_knot_step_two_alt: "Узел для мачты с двумя петлями и направлением тяги",
    palstek_knot_title: "Выбленочный узел / спасательная петля",
    palstek_knot_step_one: "Шаг 1",
    palstek_knot_step_one_text: "Сделайте большую петлю на верёвке и удерживайте натяжную часть.",
    palstek_knot_step_one_alt: "Первая петля выбленочного узла",
    palstek_knot_step_two: "Шаг 2",
    palstek_knot_step_two_text: "Проведите свободный конец через петлю, затем вокруг натяжной части.",
    palstek_knot_step_two_alt: "Второй шаг выбленочного узла",
    palstek_knot_step_three: "Шаг 3",
    palstek_knot_step_three_text: "Снова проведите свободный конец в петлю и предварительно затяните узел.",
    palstek_knot_step_three_alt: "Выбленочный узел почти готов",
    palstek_knot_step_four: "Шаг 4",
    palstek_knot_step_four_text: "Затяните натяжную и свободную части. Петля остаётся открытой под нагрузкой и может служить спасательной.",
    palstek_knot_step_four_alt: "Готовый выбленочный узел",
    fire_eyebrow: "Знакомство с огнем",
    fire_title: "Открой новые",
    fire_types: "виды костров.",
    fire_description: "Узнай, какими бывают костры: одни согревают, другие подходят для приготовления еды или становятся уютным местом для вечерних встреч. Изучи их особенности и правила безопасности. Разводи огонь только там, где это разрешено, и всегда вместе с опытными скаутами.",
    block_fire_title: "Костёр-колодец",
    block_fire_description: "Костёр-колодец складывают из поленьев, укладывая их квадратными слоями. В центр помещают растопку и мелкие щепки. Вокруг укладывают более крупные поленья, чередуя их направление, чтобы получилась башенка. Так костёр может гореть равномерно.",
    block_fire_alt: "Костёр-колодец из поленьев, сложенных квадратными слоями",
    fire_type_viewer_close: "Закрыть полноэкранный просмотр",
    cook_eyebrow: "Готовим вместе",
    cook_title: "Учись",
    cook_action: "готовить.",
    cook_description: "Узнай, как приготовить вкусную еду на природе из простых продуктов. Планируй покупки, готовь продукты вместе с другими и учись готовить с помощью простого снаряжения. От горячего завтрака до ужина в лагере — немного практики сделает общую трапезу еще вкуснее."
  }
};

function isPublicSupabaseKey(key) {
  if (typeof key !== "string") return false;
  if (/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) return true;

  const segments = key.split(".");
  if (segments.length !== 3) return false;

  try {
    const encodedPayload = segments[1].replace(/-/g, "+").replace(/_/g, "/");
    const paddedPayload = encodedPayload + "=".repeat((4 - encodedPayload.length % 4) % 4);
    return JSON.parse(window.atob(paddedPayload)).role === "anon";
  } catch (error) {
    return false;
  }
}

function setAccountAuthControlsEnabled(isEnabled) {
  accountRequestForm.querySelector('button[type="submit"]').disabled = !isEnabled;
  accountVerifyForm.querySelector('button[type="submit"]').disabled = !isEnabled;
}

function initializeAccountAuth() {
  const config = window.SUPABASE_CONFIG;
  if (!config || typeof config.url !== "string" || !config.url || !isPublicSupabaseKey(config.anonKey)) {
    accountInitMessageKey = "account_config_missing";
    setAccountAuthControlsEnabled(false);
    setAuthGateStatus(accountInitMessageKey, "error");
    return;
  }

  if (!window.supabase || typeof window.supabase.createClient !== "function") {
    accountInitMessageKey = "account_service_error";
    setAccountAuthControlsEnabled(false);
    setAuthGateStatus(accountInitMessageKey, "error");
    return;
  }

  let projectUrl;
  try {
    projectUrl = new URL(config.url);
  } catch (error) {
    accountInitMessageKey = "account_config_missing";
    setAccountAuthControlsEnabled(false);
    setAuthGateStatus(accountInitMessageKey, "error");
    return;
  }

  const isLocalHttp = projectUrl.protocol === "http:" && ["localhost", "127.0.0.1"].includes(projectUrl.hostname);
  if (projectUrl.protocol !== "https:" && !isLocalHttp) {
    accountInitMessageKey = "account_config_missing";
    setAccountAuthControlsEnabled(false);
    setAuthGateStatus(accountInitMessageKey, "error");
    return;
  }

  try {
    supabaseClient = window.supabase.createClient(config.url, config.anonKey);
  } catch (error) {
    accountInitMessageKey = "account_service_error";
    setAccountAuthControlsEnabled(false);
    setAuthGateStatus(accountInitMessageKey, "error");
    return;
  }

  accountInitMessageKey = "";
  setAccountAuthControlsEnabled(true);
  supabaseClient.auth.onAuthStateChange((event, session) => renderAccountSession(session));
  supabaseClient.auth.getSession().then(({ data, error }) => {
    if (error) {
      showAccountAuthError(error);
      return;
    }
    renderAccountSession(data.session);
  }).catch(showAccountAuthError);
}

function setAccountStatus(key, state, values = {}) {
  const email = typeof values.email === "string" ? values.email : "";
  accountStatus.hidden = false;
  accountStatus.dataset.state = state;
  accountStatus.dataset.translationKey = key;
  accountStatus.dataset.email = email;
  accountStatus.textContent = translations[currentLanguage][key].replace("{email}", email);
}

function showAccountAuthError(error) {
  const message = error && typeof error.message === "string" && error.message.trim()
    ? error.message
    : translations[currentLanguage].account_service_error;
  accountStatus.hidden = false;
  accountStatus.dataset.state = "error";
  delete accountStatus.dataset.translationKey;
  delete accountStatus.dataset.email;
  accountStatus.textContent = message;
}

function clearAccountStatus() {
  accountStatus.hidden = true;
  accountStatus.textContent = "";
  delete accountStatus.dataset.state;
  delete accountStatus.dataset.translationKey;
  delete accountStatus.dataset.email;
}

function setAccountMode(mode) {
  accountMode = mode;
  accountModeButtons.forEach((button) => {
    const isSelected = button.dataset.accountMode === mode;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function resetAccountFlow() {
  pendingAccountEmail = "";
  accountEmail.disabled = false;
  accountCode.value = "";
  accountCode.disabled = false;
  accountRequestForm.hidden = false;
  accountVerifyForm.hidden = true;
  accountModeButtons.forEach((button) => {
    button.disabled = false;
  });
  clearAccountStatus();
  setAccountMode("login");
}

function setAuthGateOpen(isOpen) {
  authGate.setAttribute("aria-hidden", String(!isOpen));
  document.body.classList.toggle("auth-gate-open", isOpen);
  document.querySelectorAll(".masthead, main, .side-menu, .logo-menu").forEach((element) => {
    element.inert = isOpen;
  });
  if (isOpen) {
    window.requestAnimationFrame(() => authGateEmail.focus());
  }
}

function renderAccountSession(session) {
  const wasSignedIn = Boolean(accountSession);
  accountSession = session && session.user ? session : null;
  accountAuth.hidden = Boolean(accountSession);
  accountSignedIn.hidden = !accountSession;

  if (accountSession) {
    accountUserEmail.textContent = accountSession.user.email || "";
    clearAccountStatus();
    setAuthGateOpen(false);
  } else if (wasSignedIn) {
    resetAccountFlow();
    setAuthGateOpen(true);
  }
}

function setAdventureSubmenuOpen(isOpen) {
  adventureToggle.setAttribute("aria-expanded", String(isOpen));
  setCollapsibleOpen(adventureSubmenu, isOpen);
}

function setCollapsibleOpen(panel, isOpen) {
  if (!panel) return;
  window.clearTimeout(panel.collapsibleTimeout);

  if (isOpen) {
    panel.hidden = false;
    requestAnimationFrame(() => {
      panel.classList.add("is-open");
      panel.collapsibleTimeout = window.setTimeout(() => {
        panel.dataset.open = "true";
      }, 350);
    });
  } else {
    panel.classList.remove("is-open");
    panel.collapsibleTimeout = window.setTimeout(() => {
      panel.hidden = true;
      delete panel.dataset.open;
    }, 350);
  }
}

function setMenuOpen(isOpen, restoreFocus = false) {
  if (isOpen && logoMenuToggle.getAttribute("aria-expanded") === "true") {
    setLogoMenuOpen(false);
  }
  document.body.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? translations[currentLanguage].menuClose : translations[currentLanguage].menuOpen);
  menu.setAttribute("aria-hidden", String(!isOpen));
  menu.inert = !isOpen;
  languageOptions.hidden = true;
  languageToggle.setAttribute("aria-expanded", "false");

  if (!isOpen) {
    setAdventureSubmenuOpen(false);
    setCollapsibleOpen(accountPreview, false);
    setCollapsibleOpen(feedbackPanel, false);
    accountToggle.setAttribute("aria-expanded", "false");
    feedbackToggle.setAttribute("aria-expanded", "false");
  }

  if (isOpen) {
    adventureToggle.focus();
  } else if (restoreFocus) {
    menuToggle.focus();
  }
}

function setLogoMenuOpen(isOpen, restoreFocus = false) {
  if (isOpen && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
  }
  document.body.classList.toggle("logo-menu-open", isOpen);
  logoMenuToggle.setAttribute("aria-expanded", String(isOpen));
  logoMenuToggle.setAttribute("aria-label", isOpen ? translations[currentLanguage].menuClose : translations[currentLanguage].menuOpen);
  logoMenu.setAttribute("aria-hidden", String(!isOpen));
  logoMenu.inert = !isOpen;

  if (isOpen) {
    languageOptions.hidden = true;
    languageToggle.setAttribute("aria-expanded", "false");
    logoMenuClose.focus();
  } else if (restoreFocus) {
    logoMenuToggle.focus();
  }
}

function setDesign(design) {
  document.documentElement.dataset.design = design;
  designOptions.forEach((option) => {
    option.setAttribute("aria-pressed", String(option.dataset.designOption === design));
  });
}

function setLanguage(language) {
  currentLanguage = language;
  const copy = translations[language];

  document.documentElement.lang = language;
  document.title = copy.pageTitle;
  document.querySelector("#page-description").content = copy.pageDescription;
  menu.setAttribute("aria-label", copy.navLabel);
  menuToggle.setAttribute("aria-label", menuToggle.getAttribute("aria-expanded") === "true" ? copy.menuClose : copy.menuOpen);
  logoMenuToggle.setAttribute("aria-label", logoMenuToggle.getAttribute("aria-expanded") === "true" ? copy.menuClose : copy.menuOpen);
  languageToggle.setAttribute("aria-label", copy.chooseLanguage);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = copy[element.dataset.i18n];
  });
  const knotMoreToggle = document.querySelector(".knot-more-toggle");
  if (knotMoreToggle) {
    knotMoreToggle.querySelector("[data-i18n]").textContent =
      copy[knotMoreToggle.getAttribute("aria-expanded") === "true" ? "knot_show_less" : "knot_show_more"];
  }
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = copy[element.dataset.i18nPlaceholder];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
    element.alt = copy[element.dataset.i18nAlt];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", copy[element.dataset.i18nAria]);
  });
  if (!accountStatus.hidden && accountStatus.dataset.translationKey) {
    accountStatus.textContent = copy[accountStatus.dataset.translationKey]
      .replace("{email}", accountStatus.dataset.email || "");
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
  const step = currentKnotSteps[currentKnotStep];
  if (!step) return;
  const image = step.querySelector("img");
  const title = knotViewer.querySelector("#knot-viewer-title");
  title.textContent = currentKnotTitle;
  knotViewerImage.src = image.src;
  knotViewerImage.alt = image.alt;
  knotViewerStep.textContent = step.querySelector("strong").textContent;
  knotViewerDescription.textContent = step.querySelector("figcaption p").textContent;
  knotViewerCount.textContent = `${currentKnotStep + 1} / ${currentKnotSteps.length}`;
  knotViewerPrevious.hidden = currentKnotStep === 0;
  knotViewerNext.hidden = currentKnotStep === currentKnotSteps.length - 1;
  knotViewerSteps.hidden = currentKnotSteps.length < 2;
  knotViewerSteps.dataset.activeStep = String(currentKnotStep);
  knotViewerSteps.style.width = `min(${Math.max(132, currentKnotSteps.length * 48 + 92)}px, calc(100% - 32px))`;
  knotViewerSteps.replaceChildren();

  currentKnotSteps.forEach((guideStep, index) => {
    const tab = document.createElement("button");
    tab.className = "knot-viewer-step-tab";
    tab.type = "button";
    tab.dataset.stepIndex = String(index);
    const stepText = guideStep.querySelector("strong").textContent.trim();
    const numberMatch = stepText.match(/\d+/);
    const number = numberMatch ? numberMatch[0] : String(index + 1);
    const prefix = stepText.replace(number, "").trim();
    tab.setAttribute("aria-label", stepText);
    if (index === currentKnotStep) tab.setAttribute("aria-current", "step");
    const prefixElement = document.createElement("span");
    prefixElement.className = "knot-viewer-step-prefix";
    prefixElement.textContent = prefix;
    const numberElement = document.createElement("span");
    numberElement.className = "knot-viewer-step-number";
    numberElement.textContent = number;
    tab.append(prefixElement, numberElement);
    tab.addEventListener("click", () => changeKnotStep(index));
    knotViewerSteps.append(tab);
  });
  requestAnimationFrame(updateKnotStepBubble);
}

function updateKnotStepBubble() {
  if (!knotViewerSteps || knotViewerSteps.hidden) return;
  const tabs = [...knotViewerSteps.querySelectorAll(".knot-viewer-step-tab")];
  if (!tabs.length) return;
  const styles = getComputedStyle(knotViewerSteps);
  const gap = parseFloat(styles.columnGap) || 0;
  const paddingLeft = parseFloat(styles.paddingLeft) || 0;
  const paddingRight = parseFloat(styles.paddingRight) || 0;
  const availableWidth = knotViewerSteps.clientWidth - paddingLeft - paddingRight;
  const bubbleWidth = (availableWidth - gap * (tabs.length - 1)) / tabs.length;
  const bubbleLeft = paddingLeft + currentKnotStep * (bubbleWidth + gap);
  knotViewerSteps.style.setProperty("--bubble-width", `${bubbleWidth}px`);
  knotViewerSteps.style.setProperty("--bubble-left", `${bubbleLeft}px`);
}

window.addEventListener("resize", updateKnotStepBubble);

function animateKnotStep(direction) {
  const content = knotViewer.querySelector(".knot-viewer-content");
  content.classList.remove("is-changing");
  content.dataset.direction = direction > 0 ? "next" : "previous";
  void content.offsetWidth;
  content.classList.add("is-changing");
}

function openKnotViewer(stepIndex, guide, returnTarget) {
  currentKnotSteps = [...guide.querySelectorAll(".knot-step")];
  currentKnotTitle = guide.querySelector(".knot-guide-trigger span").textContent;
  currentKnotStep = stepIndex;
  knotViewerReturnTarget = returnTarget || guide.querySelector(".knot-guide-trigger");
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
  const previousActiveTab = knotViewerSteps.querySelector('[aria-current="step"]');
  const previousRect = previousActiveTab?.getBoundingClientRect();
  currentKnotStep = stepIndex;
  renderKnotStep();
  requestAnimationFrame(() => {
    const activeTab = knotViewerSteps.querySelector('[aria-current="step"]');
    if (!activeTab || !previousRect) return;
    const activeRect = activeTab.getBoundingClientRect();
    const travel = previousRect.left - activeRect.left;
    activeTab.style.setProperty("--bubble-travel", `${travel}px`);
    activeTab.animate(
      [
        { transform: `translateX(${travel}px) scale(.92)` },
        { transform: "translateX(0) scale(1)" }
      ],
      { duration: 280, easing: "cubic-bezier(.2,.75,.25,1)" }
    );
  });
  animateKnotStep(direction);
}

document.querySelectorAll(".knot-guide").forEach((guide) => {
  const guideTrigger = guide.querySelector(".knot-guide-trigger");
  guideTrigger.addEventListener("click", () => openKnotViewer(0, guide, guideTrigger));
  guide.querySelectorAll(".knot-step-trigger").forEach((trigger, index) => {
    trigger.addEventListener("click", () => openKnotViewer(index, guide, trigger));
  });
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
knotViewer.addEventListener("close", () => {
  if (knotViewerUsedKeyboard && knotViewerReturnTarget) {
    knotViewerReturnTarget.focus();
  } else if (knotViewerReturnTarget) {
    knotViewerReturnTarget.blur();
  }
});

knotViewer.addEventListener("click", (event) => {
  const previousButton = event.target.closest(".knot-viewer-prev");
  if (previousButton) {
    changeKnotStep(Math.max(0, currentKnotStep - 1));
    return;
  }

  const nextButton = event.target.closest(".knot-viewer-next");
  if (nextButton) {
    changeKnotStep(Math.min(currentKnotSteps.length - 1, currentKnotStep + 1));
  }
});

const knotMoreToggle = document.querySelector(".knot-more-toggle");
const additionalKnotGuides = document.querySelector(".additional-knot-guides");

knotMoreToggle.addEventListener("click", () => {
  const isOpening = knotMoreToggle.getAttribute("aria-expanded") !== "true";
  knotMoreToggle.setAttribute("aria-expanded", String(isOpening));
  additionalKnotGuides.classList.toggle("is-open", isOpening);
  additionalKnotGuides.setAttribute("aria-hidden", String(!isOpening));
  knotMoreToggle.querySelector("[data-i18n]").textContent =
    translations[currentLanguage][isOpening ? "knot_show_less" : "knot_show_more"];
});

const knotGraphic = document.querySelector(".knot-graphic");
const knotGraphicCore = document.querySelector(".knot-graphic-core");
let knotOuterRotation = 0;
let knotOvalResetTimeout = null;
let knotOvalActionLocked = false;

function rotateOuterKnotOvals() {
  if (!knotGraphic || knotOvalActionLocked) return;
  knotOvalActionLocked = true;
  window.setTimeout(() => {
    knotOvalActionLocked = false;
  }, 250);
  knotGraphic.classList.remove("is-user-rotated");
  void knotGraphic.offsetWidth;
  knotGraphic.classList.add("is-user-rotated");
  window.setTimeout(() => knotGraphic.classList.remove("is-user-rotated"), 4850);
}

document.addEventListener("click", (event) => {
  if (event.target.closest(".knot-graphic-core")) rotateOuterKnotOvals();
});
document.addEventListener("keydown", (event) => {
  if (!event.target.closest(".knot-graphic-core")) return;
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  rotateOuterKnotOvals();
});

const cookPotTrigger = document.querySelector(".cook-pot-trigger");
const cookSliderPanel = document.querySelector(".cook-slider-panel");
const cookHeat = document.querySelector("#cook-heat");

if (cookPotTrigger) cookPotTrigger.addEventListener("click", () => {
  const isOpening = cookPotTrigger.getAttribute("aria-expanded") !== "true";
  cookPotTrigger.setAttribute("aria-expanded", String(isOpening));
  cookSliderPanel.hidden = !isOpening;
  if (isOpening) cookHeat.focus();
});

if (cookHeat) {
  cookHeat.addEventListener("input", () => {
    document.querySelector(".cook-graphic").style.setProperty("--cook-heat", String(Number(cookHeat.value) / 100));
  });
}

function closeFireTypeViewer() {
  if (!fireTypeViewer.open || fireTypeViewer.classList.contains("is-closing")) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    fireTypeViewer.close();
    return;
  }
  fireTypeViewer.classList.add("is-closing");
}

fireTypeCard.addEventListener("click", () => {
  fireTypeViewer.classList.remove("is-closing");
  fireTypeViewer.showModal();
  fireTypeViewerClose.focus();
});

fireTypeViewerClose.addEventListener("click", closeFireTypeViewer);
fireTypeViewer.addEventListener("cancel", (event) => {
  event.preventDefault();
  closeFireTypeViewer();
});
fireTypeViewer.addEventListener("click", (event) => {
  if (event.target === fireTypeViewer) closeFireTypeViewer();
});
fireTypeViewer.addEventListener("animationend", (event) => {
  if (event.target !== fireTypeViewer || event.animationName !== "fire-type-viewer-exit") return;
  fireTypeViewer.classList.remove("is-closing");
  fireTypeViewer.close();
});
fireTypeViewer.addEventListener("close", () => fireTypeCard.focus());

const secretFire = document.querySelector(".fire-graphic-secret");
let secretFireClicks = [];
let secretFireTimeout = null;

function triggerSecretFire() {
  if (secretFire.classList.contains("is-secret-giant")) return;
  secretFire.classList.add("is-secret-giant");
  window.clearTimeout(secretFireTimeout);
  secretFireTimeout = window.setTimeout(() => {
    secretFire.classList.remove("is-secret-giant");
  }, 5000);
}

function registerSecretFireClick() {
  const now = Date.now();
  secretFireClicks = secretFireClicks.filter((time) => now - time <= 3000);
  secretFireClicks.push(now);
  if (secretFireClicks.length >= 5) {
    secretFireClicks = [];
    triggerSecretFire();
  }
}

secretFire.addEventListener("click", registerSecretFireClick);
secretFire.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    registerSecretFireClick();
  }
});

const moon = document.querySelector(".moon");
let moonLongPressTimeout = null;
let moonExplosionAnimation = null;

function startMoonLongPress(event) {
  if (moon.classList.contains("is-exploding")) return;
  window.clearTimeout(moonLongPressTimeout);
  moonLongPressTimeout = window.setTimeout(() => {
    const moonTransform = getComputedStyle(moon).transform;
    const moonOpacity = getComputedStyle(moon).opacity;
    moon.style.animation = "none";
    moon.style.transform = moonTransform === "none" ? "" : moonTransform;
    moon.style.opacity = moonOpacity;
    moon.classList.add("is-exploding");
    moonExplosionAnimation?.cancel();
    moonExplosionAnimation = moon.animate([
      { transform: moon.style.transform, opacity: moonOpacity, filter: "brightness(1)" },
      { transform: `${moon.style.transform} scale(1.28)`, opacity: moonOpacity, filter: "brightness(2.8)", offset: .35 },
      { transform: `${moon.style.transform} scale(.08)`, opacity: 0, filter: "brightness(4)" }
    ], { duration: 900, easing: "cubic-bezier(.1,.8,.2,1)", fill: "forwards" });
    window.setTimeout(() => {
      moonExplosionAnimation?.cancel();
      moonExplosionAnimation = null;
      moon.classList.remove("is-exploding");
      moon.style.removeProperty("animation");
      moon.style.removeProperty("transform");
      moon.style.removeProperty("opacity");
    }, 1000);
  }, 3000);
  if (event.pointerId !== undefined) moon.setPointerCapture?.(event.pointerId);
}

function cancelMoonLongPress(event) {
  window.clearTimeout(moonLongPressTimeout);
  if (event?.pointerId !== undefined && moon.hasPointerCapture?.(event.pointerId)) {
    moon.releasePointerCapture(event.pointerId);
  }
}

moon.addEventListener("pointerdown", startMoonLongPress);
moon.addEventListener("pointerup", cancelMoonLongPress);
moon.addEventListener("pointercancel", cancelMoonLongPress);
moon.addEventListener("pointerleave", cancelMoonLongPress);
moon.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  event.preventDefault();
  if (!moonLongPressTimeout) startMoonLongPress(event);
});
moon.addEventListener("keyup", (event) => {
  if (event.key === "Enter" || event.key === " ") cancelMoonLongPress(event);
});

menuToggle.addEventListener("click", () => {
  const isOpening = menuToggle.getAttribute("aria-expanded") !== "true";
  setMenuOpen(isOpening);
});

logoMenuToggle.addEventListener("click", () => {
  const isOpening = logoMenuToggle.getAttribute("aria-expanded") !== "true";
  setLogoMenuOpen(isOpening);
});

designOptions.forEach((option) => {
  option.addEventListener("click", () => setDesign(option.dataset.designOption));
});

designSectionToggle.addEventListener("click", () => {
  const isOpening = designSectionToggle.getAttribute("aria-expanded") !== "true";
  designSectionToggle.setAttribute("aria-expanded", String(isOpening));
  austriaDesignOptions.setAttribute("aria-hidden", String(!isOpening));
  austriaDesignOptions.inert = !isOpening;
});

menuBackdrop.addEventListener("click", () => setMenuOpen(false, true));
logoMenuClose.addEventListener("click", () => setLogoMenuOpen(false, true));
logoMenuBackdrop.addEventListener("click", () => setLogoMenuOpen(false, true));

adventureToggle.addEventListener("click", () => {
  const isOpening = adventureToggle.getAttribute("aria-expanded") !== "true";
  setAdventureSubmenuOpen(isOpening);
  if (isOpening) {
    setCollapsibleOpen(accountPreview, false);
    accountToggle.setAttribute("aria-expanded", "false");
    setCollapsibleOpen(feedbackPanel, false);
    feedbackToggle.setAttribute("aria-expanded", "false");
  }
});

const sideMenuSectionLinks = [...menu.querySelectorAll('a[href^="#"]')];

function setSelectedSideMenuLink(hash) {
  sideMenuSectionLinks.forEach((link) => {
    const isSelected = link.getAttribute("href") === hash;
    link.classList.toggle("is-selected", isSelected);
    if (isSelected) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

sideMenuSectionLinks.forEach((link) => {
  link.addEventListener("click", () => {
    setSelectedSideMenuLink(link.getAttribute("href"));
    setMenuOpen(false, true);
  });
});

setSelectedSideMenuLink(window.location.hash || "#start");
window.addEventListener("hashchange", () => setSelectedSideMenuLink(window.location.hash || "#start"));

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
  const isOpening = feedbackToggle.getAttribute("aria-expanded") !== "true";
  setCollapsibleOpen(feedbackPanel, isOpening);
  feedbackToggle.setAttribute("aria-expanded", String(isOpening));
  if (isOpening) {
    setCollapsibleOpen(accountPreview, false);
    accountToggle.setAttribute("aria-expanded", "false");
    setAdventureSubmenuOpen(false);
  }
});

accountToggle.addEventListener("click", () => {
  const isOpening = accountToggle.getAttribute("aria-expanded") !== "true";
  setCollapsibleOpen(accountPreview, isOpening);
  accountToggle.setAttribute("aria-expanded", String(isOpening));
  if (isOpening) {
    setCollapsibleOpen(feedbackPanel, false);
    feedbackToggle.setAttribute("aria-expanded", "false");
    setAdventureSubmenuOpen(false);
    if (!supabaseClient) {
      setAccountStatus(accountInitMessageKey, "error");
    } else if (!accountSession) {
      accountEmail.focus();
    }
  }
});

accountModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setAccountMode(button.dataset.accountMode);
    if (supabaseClient) clearAccountStatus();
    else setAccountStatus(accountInitMessageKey, "error");
  });
});

accountRequestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient) {
    setAccountStatus(accountInitMessageKey, "error");
    return;
  }

  accountEmail.value = accountEmail.value.trim();
  if (!accountRequestForm.reportValidity()) return;

  const email = accountEmail.value;
  const submitButton = accountRequestForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  clearAccountStatus();
  try {
    const { error } = await supabaseClient.auth.signInWithOtp({
      email,
      options: { shouldCreateUser: accountMode === "register" }
    });
    if (error) {
      showAccountAuthError(error);
      return;
    }

    pendingAccountEmail = email;
    accountRequestForm.hidden = true;
    accountEmail.disabled = true;
    accountModeButtons.forEach((button) => {
      button.disabled = true;
    });
    accountCode.value = "";
    accountVerifyForm.hidden = false;
    setAccountStatus("account_code_sent", "success", { email });
    accountCode.focus();
  } catch (error) {
    showAccountAuthError(error);
  } finally {
    submitButton.disabled = false;
  }
});

accountVerifyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient || !pendingAccountEmail || !accountVerifyForm.reportValidity()) return;

  const submitButton = accountVerifyForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  clearAccountStatus();
  try {
    const { data, error } = await supabaseClient.auth.verifyOtp({
      email: pendingAccountEmail,
      token: accountCode.value.trim(),
      type: "email"
    });
    if (error) {
      showAccountAuthError(error);
      return;
    }
    if (!data.session) {
      showAccountAuthError({ message: translations[currentLanguage].account_service_error });
      return;
    }
    renderAccountSession(data.session);
  } catch (error) {
    showAccountAuthError(error);
  } finally {
    submitButton.disabled = false;
  }
});

accountChangeEmail.addEventListener("click", () => {
  resetAccountFlow();
  if (!supabaseClient) {
    setAccountStatus(accountInitMessageKey, "error");
  } else {
    accountEmail.focus();
  }
});

function setAuthGateStatus(key, state, values = {}) {
  authGateStatus.hidden = false;
  authGateStatus.dataset.state = state;
  const email = typeof values.email === "string" ? values.email : "";
  authGateStatus.textContent = translations[currentLanguage][key]?.replace("{email}", email) || key;
}

function resetAuthGateFlow() {
  authGatePendingEmail = "";
  authGateEmail.disabled = false;
  authGateCode.value = "";
  authGateRequestForm.hidden = false;
  authGateVerifyForm.hidden = true;
  authGateStatus.hidden = true;
  authGateStatus.textContent = "";
  setAccountMode(accountMode);
  authGateEmail.focus();
}

authGateModeButtons.forEach((button) => {
  button.addEventListener("click", () => setAccountMode(button.dataset.accountMode));
});

authGateRequestForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  authGateEmail.value = authGateEmail.value.trim();
  if (!authGateRequestForm.reportValidity()) return;
  if (!supabaseClient) {
    setAuthGateStatus(accountInitMessageKey || "account_config_missing", "error");
    return;
  }

  const submitButton = authGateRequestForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  authGateStatus.hidden = true;
  try {
    const { error } = await supabaseClient.auth.signInWithOtp({
      email: authGateEmail.value,
      options: { shouldCreateUser: accountMode === "register" }
    });
    if (error) throw error;
    authGatePendingEmail = authGateEmail.value;
    authGateRequestForm.hidden = true;
    authGateEmail.disabled = true;
    authGateVerifyForm.hidden = false;
    authGateCode.value = "";
    setAuthGateStatus("account_code_sent", "success", { email: authGatePendingEmail });
    authGateCode.focus();
  } catch (error) {
    setAuthGateStatus(error?.message || translations[currentLanguage].account_service_error, "error");
  } finally {
    submitButton.disabled = false;
  }
});

authGateVerifyForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!supabaseClient || !authGatePendingEmail || !authGateVerifyForm.reportValidity()) return;
  const submitButton = authGateVerifyForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    const { data, error } = await supabaseClient.auth.verifyOtp({
      email: authGatePendingEmail,
      token: authGateCode.value.trim(),
      type: "email"
    });
    if (error) throw error;
    if (!data.session) throw new Error(translations[currentLanguage].account_service_error);
    renderAccountSession(data.session);
  } catch (error) {
    setAuthGateStatus(error?.message || translations[currentLanguage].account_service_error, "error");
  } finally {
    submitButton.disabled = false;
  }
});

authGateChangeEmail.addEventListener("click", resetAuthGateFlow);

accountSignOut.addEventListener("click", async () => {
  if (!supabaseClient) return;
  accountSignOut.disabled = true;
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) {
      showAccountAuthError(error);
      return;
    }
    resetAccountFlow();
  } catch (error) {
    showAccountAuthError(error);
  } finally {
    accountSignOut.disabled = false;
  }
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
  } else if (!accountPreview.hidden) {
    setCollapsibleOpen(accountPreview, false);
    accountToggle.setAttribute("aria-expanded", "false");
    accountToggle.focus();
  } else if (!feedbackPanel.hidden) {
    setCollapsibleOpen(feedbackPanel, false);
    feedbackToggle.setAttribute("aria-expanded", "false");
    feedbackToggle.focus();
  } else if (adventureToggle.getAttribute("aria-expanded") === "true") {
    setAdventureSubmenuOpen(false);
    adventureToggle.focus();
  } else if (logoMenuToggle.getAttribute("aria-expanded") === "true") {
    setLogoMenuOpen(false, true);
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
setAuthGateOpen(true);
initializeAccountAuth();
