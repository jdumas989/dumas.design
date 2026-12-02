/* =========================================================================
   i18n.js, English ⇄ French
   - English lives in the HTML (source of truth).
   - FR below is keyed by each element's English text (normalized).
   - To add / fix a translation: find the English key, edit its French value.
     Use single quotes inside HTML values (e.g. <span class='hl'>…</span>).
   - Runs BEFORE motion.js so a saved FR choice is split/animated correctly.
   ========================================================================= */
(function () {
  "use strict";
  /* ---- FR dictionary : "English (visible text)" : "French (HTML allowed)" ---- */
  var FR = {
    /* nav + chapter words */
    "Why": "Pourquoi",
    "How": "Comment",
    "What": "Solution",
    "Evaluate": "Évaluer",
    "All Projects": "Tous les projets",
    "About": "À propos",
    "Case studies": "Études de <span class='accent'>cas</span>",

    /* hero */
    "Joris Dumas - Product Designer": "Joris Dumas - Product Designer",
    "Passionate about user-centered design, data-driven decision-making, and cross-functional collaboration.":
      "Passionné par le <span class='hl'>design centré sur l’utilisateur</span>, une <span class='hl'>approche fondée sur les données</span> et la <span class='hl'>collaboration avec des équipes pluridisciplinaires</span>.",
    "My mission is to elevate, connect, and empower people by solving their problems in an elegant way.":
      "Ma mission : simplifier la vie des utilisateurs en <span class='hl'>résolvant des problèmes complexes avec élégance</span>.",
    "Read the story ↓": "Ma démarche <span class='arr'>↓</span>",
    "All projects": "Tous les projets",

    /* chapter openers */
    "Chapter": "Chapitre",
    "Every project always starts with the \u2018why\u2019, and if we can\u2019t answer that question, we simply move on to the next one!":
      "<span class='hl-bg'>Tout projet commence toujours par le \u00ab pourquoi \u00bb</span>, et si l\u2019on ne peut pas r\u00e9pondre \u00e0 cette question, alors nous passons au projet suivant\u00a0!",
    "Make the right product by framing the problem through a discovery process.":
      "<span class='hl-bg'>Créer le produit idéal</span> en résolvant le problème à travers un process de discovery.",
    "Make the product right with prototypes.":
      "<span class='hl-bg'>Bien concevoir le produit</span> avec le prototypage.",
    "It is better to be wrong in the right way than to be right in the wrong way.":
      "<span class='hl-bg'>Mesurer l'impact de ce qui a été créé</span> et s'assurer que l'objectif est atteint. Puis itérer, encore et encore.",

    /* cue labels */
    "Define the business goal": "D\u00e9finir l\u2019objectif business",
    "Understand": "Explorer",
    "User testing": "Tests utilisateurs",

    /* sub-eyebrows */
    "Define a business goal": "Définir un objectif business",
    "Innovate": "Innover",
    "Data & survey": "Données & enquêtes de satisfaction",

    /* sub-leads */
    "What is the North Star?": "Quelle est la North Star ?",
    "What the problem really is?": "Quel est le problème à résoudre ?",
    "Generate solutions through collaborative ideation": "Générer des solutions par l'idéation en groupe.",
    "How can we simulate the product to ensure it meets the objectives?": "Comment réaliser une simulation du produit pour s'assurer qu'il répond aux objectifs ?",
    "How do we build scalable foundations for every project?": "Une base centralisée pour tous les projets.",
    "How can we be sure that what we have produced actually works?": "Comment s'assurer que ce que nous avons produit fonctionne réellement ?",
    "How do we measure impact, then iterate?": "Comment mesurer l’impact réel de ce qui a été designé ?",

    /* sub-notes */
    "How do we align stakeholders on a single objective that drives the project from beginning to end?":
      "Comment aligner les parties prenantes sur un objectif business qui guide le projet du d\u00e9but \u00e0 la fin\u00a0?",
    "Uncover users’ needs and frustrations through research and data.":
      "Comment identifier les besoins et frustrations des utilisateurs grâce à la recherche et aux données ?",
    "How do we bring stakeholders to the same table, diverging widely, then converging on what matters?":
      "Réunir les équipes autour d’une même table en mettant à profit les idées de chacun, s'inspirer et innover, puis converger vers une vision commune.",
    "Build tangible outcomes that solve real problems, and are ready to put in front of users.":
      "Construire des solutions tangibles qui résolvent de vrais problèmes et sont prêtes à être testées par les utilisateurs.",
    "One source of truth, tokens, components, and patterns that keep every product consistent and fast to ship.":
      "Une librairie de composants et de variables qui maintiennent chaque projet cohérent, rapide à designer et à déployer.",
    "Measuring the impact of our prototypes on real users, moderated or asynchronous.":
      "Mesurer l’impact de nos prototypes sur de vrais utilisateurs, modérés ou asynchrones.",
    "Analyze data and user feedback to evaluate a feature.":
      "Analyser les données et les retours utilisateurs pour évaluer une fonctionnalité.",

    /* movement index (kickers) */
    "Le Temps · App 2030, Kick-off": "<em>Le Temps</em> · App 2030, Lancement",
    "Le Temps · Conversion funnel": "<em>Le Temps</em> · Funnel de conversion",
    "Le Temps · Design system": "<em>Le Temps</em> · Design system",
    "Please contact me to know more about this project.": "Merci de <a class=\"flip-link\" href=\"#contact\">me contacter</a> pour en savoir plus sur ce projet.",
    "Le Temps · User research": "<em>Le Temps</em> · Recherche utilisateur",
    "Le Temps · Data tools": "<em>Le Temps</em> · Outils data",
    "Le Temps · Reader journey": "<em>Le Temps</em> · Parcours lecteur",
    "Le Temps · App 2030, User journey": "<em>Le Temps</em> · App 2030, Parcours utilisateur",
    "Le Temps · App 2030, Converging ideas": "<em>Le Temps</em> · App 2030, Convergence des idées",
    "Le Temps · Subscription funnel": "<em>Le Temps</em> · Tunnel d'abonnement",
    "Le Temps · App, Audio": "<em>Le Temps</em> · App, Expérience audio",
    "Homepage": "Page d'accueil",
    "Article page": "Page article",
    "One of the first iterations": "Une des premières itérations",
    "One of the last iterations": "Une des dernières itérations",
    "Audio prototype": "Prototype de l'expérience audio",
    "Click here to launch the Prototype": "Cliquez ici pour lancer le prototype",
    "Data analysis · Audio playback": "Analyse de données · Lecture audio",
    "Survey · New app launch": "Enquête · Lancement de la nouvelle app",

    /* movement titles */
    "We decided to meet the needs of people who now use AI-powered chatbots to get personalized information.":
      "Nous avons décidé de répondre aux besoins des personnes qui utilisent désormais des <span class='hl'>chatbots</span> pour obtenir des <span class='hl'>informations personnalisées</span>.",
    "We created a funnel to track the metrics that matter, quarter by quarter.":
      "Nous avons créé un <span class='hl'>funnel</span> pour suivre les <span class='hl'>indicateurs clés</span>, trimestre après trimestre.",
    "We imagined an app that lets users transform information to fit their mood and available time": "Nous avons imaginé une application qui permet d’<span class='hl'>adapter l’information</span> en fonction de l’<span class='hl'>humeur et du temps disponible</span>",
    "We ran interviews and observations to better understand how users get informed": "Nous avons mené des <span class='hl'>entretiens</span> et des <span class='hl'>observations</span> pour mieux comprendre comment les utilisateurs s'informent",
    "We put in place a data-driven approach": "Nous avons mis en place une <span class='hl'>approche</span> <span class='hl'>centrée sur les données</span>",
    "We defined our reader personas to better identify our target audience": "Nous avons défini nos <span class='hl'>personas</span> <span class='hl'>lecteurs</span> pour mieux identifier notre public cible",
    "We created reader personas using all the insights we collected through surveys, interviews, observations, and data. These personas reflect the users consuming our product.":
      "Nous avons créé des personas lecteurs à partir de toutes les données collectées via des enquêtes, des entretiens, des observations et des datas. Ces personas reflètent les utilisateurs qui nous lisent sur l’application du <em>«&nbsp;Temps&nbsp;»</em> et notre site web.",
    "One flow we imagined, among many others": "Voici un exemple de parcours que nous avons générés parmi tant d’autres :",
    "Every morning, I check the “Le Temps” app to stay updated on the latest news.I can customize the daily news summary I receive each morning.Later, when I return to the app, I find a summary of the latest news I missed since my last visit, in a format and duration that suit me.I can select articles I want to explore further and convert them into audio format to listen to on the train.At the end of the audio, I'm suggested other content to consume in the evening. The “Le Temps” app acts as a true companion.":
      "<li>Chaque matin, je consulte l’application <em>«&nbsp;Le Temps&nbsp;»</em> pour me tenir informé des dernières actualités.</li><li>Je peux personnaliser le résumé quotidien que je reçois chaque matin afin de lire les contenus qui m’intéressent.</li><li>Plus tard, lorsque je reviens sur l’application, je trouve un résumé des dernières actualités que j’ai manquées, dans un format et une durée qui me conviennent.</li><li>Je peux sélectionner des articles que je veux approfondir et les convertir en format audio à écouter dans le train.</li><li>À la fin de l’audio, l’application me propose d’autres contenus à consommer pour la soirée. L’application <em>«&nbsp;Le Temps&nbsp;»</em> agit comme un véritable compagnon.</li>",
    "We imagined high-level concepts for new ways to consume news.": "Nous avons imaginé des <span class='hl'>idées de haut niveau</span> pour de <span class='hl'>nouvelles façons de consommer l'actualité</span>",
    "We wanted users to access personalized information while reading, anywhere and at any time.":
      "Nous voulions que les utilisateurs accèdent à des <span class='hl'>informations personnalisées</span> pendant leur lecture, partout et à tout moment.",
    "We aligned on a shared vision of validated concepts to prototype": "Nous nous sommes alignés sur une <span class='hl'>vision commune</span> de <span class='hl'>concepts validés</span> que nous allons prototyper",
    "We built an app that supports me everyday": "Nous avons conçu une <span class='hl'>application</span> qui <span class='hl'>m'accompagne au quotidien</span>",
    "A/B tests": "Tests A/B",
    "We ran A/B tests comparing the previous and the new version of the offers page on a 50/50 split of users. After two weeks, the new version had increased the conversion rate by 26%.":
      "Nous avons mené des tests A/B comparant l’ancienne et la nouvelle version de la page de présentation des offres sur un échantillon d’utilisateurs réparti 50/50. Après deux semaines, la nouvelle version avait augmenté le taux de conversion de 26&nbsp;%.",
    "We reimagined the offers page to speed up sign-ups": "Nous avons <span class='hl'>réimaginé la page de présentation des offres</span> pour accélérer la prise d'abonnement",
    "We have created an audio playback feature for articles": "Nous avons créé la <span class='hl'>fonction de lecture audio</span> des articles",
    "We made an agile design system": "Nous avons créé un <span class='hl'>design system agile</span>",
    "We doubled audio article plays": "Nous avons <span class='hl'>doublé les lectures d’articles en audio</span>",
    "An app our readers love": "Une <span class='hl'>application</span> que nos <span class='hl'>lecteurs</span> <span class='hl'>apprécient</span>",
    "We ensured our AI-enhanced content pleased our readers": "Nous avons vérifié que la <span class='hl'>personnalisation des contenus enrichis par l’IA</span> pouvait intéresser nos lecteurs",
    "We increased the conversion rate by 20%": "Nous avons <span class='hl'>augmenté le taux de conversion</span> de <span class='hl'>20&nbsp;%</span>",
    "Select an offer": "Page de présentation des offres",
    "Digital base offer": "Offre Digitale de base",
    "Add paper option": "Ajouter des suppléments papier",

    /* movement descriptions */
    "We held a kick-off workshop to align on a shared direction:":
      "Nous avons organisé un <strong style='color:#fff'>atelier kick-off</strong> pour définir une <strong style='color:#fff'>direction commune</strong> :",
    "A conversion funnel, from reach to subscriber habits, that pinpoints exactly where and why users drop off, so we can prioritize what to focus on.":
      "Un <strong style='color:#fff'>funnel de conversion qui retrace le parcours des utilisateurs, de la première visite à la prise d’abonnement</strong>, et permet d’identifier, étape par étape, où et pourquoi ils abandonnent, afin de prioriser les tâches à forte valeur ajoutée.",
    "First, we ran a survey to better understand how our subscribers and non-subscribers consume news daily, then held interviews with those willing to share more, to understand the reasons behind their actions.":
      "Dans un premier temps, nous avons réalisé un questionnaire pour mieux comprendre comment nos abonnés et non-abonnés consomment l’actualité au quotidien, puis mené des entretiens avec celles et ceux qui le souhaitaient pour en savoir plus sur le pourquoi de leurs actions.",
    "We conducted observation sessions by asking users to use “Le Temps” app or website as they would in everyday life. This helped us understand how they interact with our product, their needs, and frustrations.":
      "Nous avons organisé des sessions d’observation en demandant aux utilisateurs d’utiliser l’application ou le site du <em>«&nbsp;Temps&nbsp;»</em> comme ils le feraient dans leur quotidien. Cela nous a permis de comprendre comment ils interagissent avec notre produit, ainsi que leurs besoins et frustrations.",
    "We explored the data to surface trends that mattered and used these insights to enrich our ideation workshop with real, actionable data.":
      "Nous avons exploré les données afin d’identifier les points de frictions et utilisé ces insights pour enrichir nos ateliers d’idéation afin de les orienter vers des solutions à plus forte valeur.",
    "We mapped the end-to-end experience together, surfacing every moment that mattered, so we could spot opportunities to make conversion easier.":
      "Nous avons cartographié ensemble l'expérience de bout en bout, en révélant chaque moment qui comptait, pour repérer les opportunités de faciliter la conversion.",
    "The goal of mapping the user journey was to identify what works and what doesn’t for a user using our app daily. It then enabled us to imagine new usage concepts to get informed more efficiently across different contexts.":
      "L’objectif de la cartographie du parcours utilisateur était d’identifier ce qui fonctionne et ce qui ne fonctionne pas pour un utilisateur qui utilise notre application au quotidien. Cela nous a permis ensuite d’imaginer de nouveaux concepts d’usage pour s’informer plus efficacement dans différents contextes.",
    "With competitors already building AI search into their apps to deliver personalized information, our goal wasn’t to imagine similar solutions to catch up, but to envision the next step: how could our app integrate AI so users get tailored information at any point while reading, not just through search? It was a bit challenging at first, as we had no idea what this new product, capable of meeting our ambition, would look like.":
      "Dans un contexte où nos concurrents intègrent déjà la recherche par IA dans leurs applications pour proposer des informations personnalisées, notre objectif n’était pas d’imaginer des solutions similaires pour rattraper notre retard, mais d’envisager la prochaine étape&nbsp;: comment notre application pourrait-elle intégrer l’IA pour permettre aux utilisateurs d’obtenir de l’information sur mesure à tout moment de leur lecture, et pas seulement via une recherche&nbsp;? Cela a été un peu difficile au début, car nous n’avions aucune idée de ce à quoi ressemblerait ce nouveau produit capable de répondre à notre ambition.",
    "The design challenge": "Le design challenge à résoudre :",
    "How might we invent new ways of consuming information in our app, relying neither on static articles nor on chatbots, that will become the way people get informed over the next ten years?":
      "Comment pourrions-nous inventer dans notre application de nouvelles expériences de l’information, sans avoir recours ni à l’article statique ni au chatbot, et qui deviennent la façon de s’informer des dix prochaines années&nbsp;?",
    "Benchmark of user needs": "Benchmark des besoins utilisateurs",
    "Benchmark of what our competitors offer": "Benchmark de ce que proposent nos concurrents",
    "Define the strengths our competitors will never have": "Définir nos atouts, que nos concurrents n’auront jamais",
    "Warm-up brainstorming": "Brainstorming éclair",
    "Individual poster creation": "Réalisation de l’idée finale",
    "We reviewed each other's ideas, voted, critiqued, and decided on the core directions for the app's new vision.":
      "Nous avons examiné les idées de chacun, voté, critiqué, puis défini les orientations clés pour la nouvelle vision de l’application.",
    "The vision we defined together was:": "La vision que nous avons retenue était :",
    "The pillars, in order of priority:": "Les piliers, par ordre de priorité&nbsp;:",
    "The six-hour summary, 3 modes": "Le résumé des 6 dernières heures, 3 modes",
    "The ready-made prompt system": "Le système de prompts prêts à l’emploi",
    "One article, 3 modes": "Un article, 3 modes",
    "Reading": "Lecture",
    "Immersive": "Immersif",
    "Listening": "Écoute",
    "Prompts on an article": "Prompts sur un article",
    "Prompt opened": "Prompt ouvert",
    "1. The prompt under an article as a common thread, between editorial line and the reader’s choice to dig deeper": "1. Le prompt sous un article comme fil conducteur, entre ligne éditoriale et choix du lecteur d’approfondir",
    "It’s the common thread of this new way of staying informed. Each article offers prompts written as questions to anticipate the next step: the question readers would ask if they kept digging, written for them and placed at the right moment. It makes them want to go further rather than close the page.": "C’est le fil conducteur de cette nouvelle façon de s’informer. Chaque article propose des prompts rédigés sous forme de questions pour anticiper l’étape d’après&nbsp;: la question que le lecteur se poserait s’il continuait à creuser, écrite pour lui et placée au bon endroit. Elle donne envie d’aller plus loin plutôt que de refermer la page.",
    "2. The last-six-hours brief as the gateway to the news": "2. Le brief des six dernières heures comme porte d’entrée dans l’information",
    "The homepage opens with an introductory sentence that puts the day’s news in perspective, then delivers what happened over the last six hours through the eyes of “Le Temps”. Not the news from every outlet, but our hierarchy, our selection, our reading of current events.": "La page d’accueil s’ouvre sur une phrase d’introduction qui met en perspective l’actualité du jour, puis livre ce qui s’est passé ces six dernières heures à travers le regard du <em>«&nbsp;Temps&nbsp;»</em>. Ce ne sont pas les informations de tous les journaux, c’est notre hiérarchie, notre sélection, notre lecture de l’actualité.",
    "3. A new app, a new brand, for new uses": "3. Une nouvelle application, une nouvelle marque, pour de nouveaux usages",
    "What we’re building is new and disruptive enough not to fit within the existing product. A standalone app, with fresh branding and a brand that breaks from our traditional one, gives us the freedom to try things without being bound by the conventions of “Le Temps”.": "Ce que nous faisons est suffisamment nouveau et disruptif pour ne pas faire partie du produit existant. Une application à part, avec un branding spécifique et une marque en rupture avec notre marque traditionnelle, nous donne la liberté de tenter des choses sans être contraints par les codes du <em>«&nbsp;Temps&nbsp;»</em>.",
    "We reviewed each other's ideas, voted, critiqued, and decided on the core directions for the app's new vision. The vision we defined together:":
      "Nous avons examiné les idées de chacun, voté, critiqué et décidé des grandes directions de la nouvelle vision de l'app. La vision que nous avons définie ensemble :",
    "As we saw during the workshop, the prototype’s key feature is ready-made prompts: they let users learn more about a topic without typing a single word. These prompts anticipate users’ choices by suggesting the right question to explore a topic further, if they wish.":
      "Comme nous l’avons vu lors de l’atelier, la fonctionnalité clé du prototype, ce sont les prompts prêts à l’emploi&nbsp;: ils permettent d’en savoir plus sur un sujet sans rien demander. Ces prompts anticipent les choix de l’utilisateur en lui proposant la bonne question pour approfondir un sujet, s’il le souhaite.",
    "Then, as our user research and personas showed, the homepage and articles can switch between three formats: reading, immersive (similar to a social media feed), and listening. Users can read on the couch, scroll in immersive mode for a few tram stops, or listen while cycling.":
      "Ensuite, comme l’ont montré la recherche utilisateur et les personas, la page d’accueil et les articles peuvent basculer entre trois formats&nbsp;: lecture, immersif (proche du format des réseaux sociaux) et écoute. L’information se lit installé dans son canapé, se parcourt en mode immersif façon réseaux sociaux le temps de quelques arrêts de tram, ou s’écoute à vélo.",
    "We reworked the wording of the offers to make them easier to understand, and redesigned the account creation page and the order confirmation page, making the entire subscription process simpler and quicker to complete.":
      "Nous avons retravaillé le wording des offres afin de les rendre plus faciles à comprendre, ainsi que le re-design de la page de création de compte et la page de confirmation de commande, rendant l'ensemble du parcours d’abonnement plus simple et rapide à réaliser.",
    "This was a response to a need that was frequently expressed during our user research: checking the news whilst doing something else.":
      "Il s'agissait d'une réponse à un besoin souvent exprimé lors de nos recherches utilisateurs : consulter l’actualité tout en faisant autre chose.",
    "We first built the design system in Figma, with a core file gathering the main components across all devices, then one file for app-specific components and another for the web.":
      "Nous avons d’abord construit le design system sur Figma, avec un fichier principal regroupant les composants communs à tous les supports, puis un fichier pour les composants spécifiques à l’application et un autre pour le web.",
    "Later, we made a mirror version in Claude Design so our prototypes follow the same rules. Both versions are updated together whenever a change is made.":
      "Nous en avons ensuite créé une version miroir dans Claude Design, pour que nos prototypes suivent les mêmes règles. Les deux versions sont mises à jour en même temps à chaque modification.",
    "The components from both design systems enable the design team to design faster and developers to implement with precision.":
      "Les composants de ces deux design systems permettent à l’équipe design de concevoir plus vite et aux développeurs d’intégrer avec précision.",
    "With the new audio player design, playing an article in audio became far more visible. Once Play is pressed, it's much easier to see the options, and you can now build playlists.":
      "Avec le nouveau design des fonctionnalités audio, la lecture d’un article en audio est devenue bien plus intuitive. Une fois le bouton Lecture appuyé, il est beaucoup plus facile de voir les options et il est désormais possible de créer des playlists.",
    "For the launch, we ran a survey: 280+ people shared what they thought of the new app. They liked the speed and fluidity, the new features like bookmarks, audio playback, dark mode, and the more modern design. The main critique: the homepage feels too busy and dense. This will be a new challenge we’ll have to solve.":
      "Pour le lancement, nous avons mené une enquête : plus de 280 personnes ont partagé leur avis sur la nouvelle application. Ils ont apprécié la rapidité et la fluidité, les nouvelles fonctionnalités comme les favoris, la lecture audio, le mode sombre, et le design plus moderne. <span class='callout-note'><strong style='color:#fff'>Principal point de critique :</strong> la page d’accueil semble trop chargée et trop dense. Ce sera un nouveau défi à relever.</span>",
    "We made sure readers were comfortable with AI-enhanced content and understood the new personalized homepage and article page, with features like article summaries or asking our chatbot a question about the article.":
      "Nous nous sommes assurés que les lecteurs étaient à l’aise avec le contenu enrichi par l’IA et comprenaient la nouvelle page d’accueil et la page d’article personnalisées avec des fonctionnalités comme les résumés d’articles ou la possibilité de poser une question à notre chatbot concernant l’article.",
    "First iterations": "Premières itérations",
    "We first aligned on a build-your-own offer: a base digital plan, with the option to add the print paper. We tested different prototypes with more than 100 users across 7 iterations and saw that a made-to-measure system wasn't understood and didn't work for users.":
      "Nous nous sommes d’abord alignés sur une offre personnalisable : une offre Digital de base, avec l’option d’ajouter le journal papier. Nous avons testé différents prototypes sur plus de 100 utilisateurs durant 7 itérations et avons constaté qu’un système sur mesure n’était pas compris et ne fonctionnait pas pour les utilisateurs.",
    "Last iterations": "Dernières itérations",
    "After many iterations, we returned to a more traditional model, three clear plans, from a digital base to digital plus print, and renamed them so they'd be easier to grasp.":
      "Nous sommes finalement revenus à un modèle plus classique avec trois offres claires, allant d’une offre digital de base à une offre digital + papier, et les avons renommées pour qu’elles soient plus faciles à comprendre.",
    "The result is a fluid path, well-understood offers, and an easy account-creation and checkout flow.":
      "Le résultat est un parcours fluide, des offres bien comprises, et un processus de création de compte et de récapitulatif avant paiement simplifié.",

    /* m-block headings */
    "Interviews": "Entretiens",
    "Observations": "Observations",
    "Results from tests with 8 people": "Résultats des tests avec 8 personnes",

    /* stat labels */
    "survey responses": "réponses au questionnaire",
    "people interviewed": "personnes interviewées",
    "people on the app": "personnes sur l'application",
    "people on the web": "personnes sur le web",
    "survey NPS": "NPS de l'enquête",
    "App Store rating, 2024 to 2026": "note App Store, de 2024 à 2026",
    "62.9": "62,9",
    "2.6 → 4.6": "2,6 → 4,6",

    /* kick-off list */
    "Evolve the “Le Temps” offer and product to engage new users and retain current subscribers who use AI chatbots to get personalized information.":
      "Faire évoluer l’offre et les produits <em>«&nbsp;Le Temps&nbsp;»</em> pour <strong style='color:#fff'>obtenir de nouveaux utilisateurs</strong> et <strong style='color:#fff'>fidéliser nos abonnés actuels</strong> qui utilisent des <strong style='color:#fff'>chatbots</strong> pour obtenir des informations personnalisées.",
    "Monetize this experience.":
      "<strong style='color:#fff'>Monétiser</strong> cette expérience.",
    "Foster an agile, user-centric company culture.":
      "Instaurer une culture d’entreprise <strong style='color:#fff'>agile</strong> et axée sur l’approche du <strong style='color:#fff'>design thinking</strong>.",

    /* test results list */
    "Switch from monthly to yearly plan": "Passer de l’offre mois à l’année",
    "Contextual personalization: a success, thanks to an adaptive AI block.":      "<strong>Personnalisation des contenus</strong><span class='finding-more'> : un succès, grâce à un bloc IA adaptatif.</span>",
    "Flexible content formats: article summaries and AI-augmented search were appreciated.":
      "<strong>Formats de contenu flexibles</strong><span class='finding-more'> : les résumés d’articles et la recherche augmentée par l’IA ont été appréciés.</span>",
    "Engaging experience: the stats page and year-in-review drew mixed interest and some tracking concerns.":
      "<strong>Expérience engageante</strong><span class='finding-more'> : la page de statistiques et le récapitulatif annuel ont suscité un intérêt mitigé et quelques préoccupations concernant le suivi.</span>",

    /* personas */
    "The main subscriber": "L'abonné principal",
    "02 · Priority target": "02 · Cible prioritaire",
    "Hard to catch": "Difficile à capter",
    "Info-driven loyalist": "Info exigeant(e)",
    "The curious reader": "Info curieux(se)",
    "Our target": "Notre cible",
    "Free & connected info consumer": "Info gratuit et connecté",
    "I'm a discerning, well-informed news consumer who prioritises reliable sources and paid content for quality and depth. I find articles via “Le Temps”'s homepage, news aggregators and newsletters, reading mostly in the morning, on my commute and in the evening. I retain more by reading than listening, and I subscribed for the title's reputation, I'd only leave if quality dropped or prices rose sharply.":
      "Je suis un lecteur exigeant et averti, qui privilégie les sources fiables et les contenus payants pour la qualité et la profondeur d'analyse. Je consulte les articles depuis la page d'accueil du <em>«&nbsp;Temps&nbsp;»</em>, des agrégateurs de news et des newsletters, et je lis surtout le matin, dans les transports et le soir. Je retiens davantage en lisant qu'en écoutant, je me suis abonné pour la réputation du titre et je ne partirais qu'en cas de baisse de qualité ou de forte hausse de prix.",
    "I'm a news consumer who likes to stay informed while being entertained. I reach articles mostly through social media and news apps, and I appreciate video and audio formats as much as text. I subscribe to a newspaper because I value quality, trustworthy information, but my commitment follows the news cycle, so I sometimes unsubscribe and resubscribe depending on the period.":
      "Je suis un lecteur qui aime se divertir tout en s'informant. J'accède aux articles surtout via les réseaux sociaux et les applications d'actualité, et j'apprécie autant les formats vidéo et podcasts que la lecture. Je m'abonne à un journal parce que je tiens à une information de qualité et fiable mais mon engagement suit le rythme de l'actualité, alors je me désabonne et me réabonne parfois selon les périodes.",
    "I prefer free articles and video to stay informed, and I'm not willing to pay for news. I open a free article only to dig deeper, and mostly watch video on social platforms. I care about my privacy, so I turn off notifications and avoid sharing data. Traditional newspaper like “Le Temps” leave me indifferent, I'd subscribe only if several articles genuinely interested me.":
      "Je privilégie les articles gratuits et les contenus vidéos pour m'informer. J'utilise principalement la recherche pour approfondir des sujets et je regarde parfois la télévision pour suivre des émissions d'actualité divertissantes. Je ne suis pas abonné(e) à un média et je n'envisage pas de le faire, car je ne souhaite pas payer pour m'informer.",

    /* pillars */
    "Contextual personalization": "Personnalisation contextuelle",
    "The app adapts to user habits and context, such as location, time, and mood.":
      "L’application s’adapte aux habitudes et au contexte de l’utilisateur comme le lieu, le moment et l’état d’esprit.",
    "Flexible formats": "Formats flexibles",
    "Modular content based on available time.Options for quick or in-depth reading.Audio as a core format.":
      "<li>Contenus modulables en fonction du temps disponible.</li><li>Options de lecture rapide ou approfondie.</li><li>Format audio central.</li>",
    "An engaging experience": "Une expérience engageante",
    "Surprising elements to build loyalty.A daily companion with interactive experiences.Gamification and play.":
      "<li>Éléments surprenants pour fidéliser.</li><li>Compagnon quotidien avec des expériences interactives.</li><li>Gamification et jeux.</li>",
    "Surprising touches that build loyalty, a daily companion with interactive moments, gamification and play.":
      "Des touches surprenantes qui fidélisent, un compagnon quotidien avec des moments interactifs, de la gamification et du jeu.",

    /* projects cards */
    "App": "Le Temps",
    "Flow": "Le Temps",
    "Audio": "Le Temps",
    "Le Temps": "Le Temps",
    "Research": "Recherche",
    "A scalable, cross-product design system.": "Un design system évolutif et transversal.",
    "A powerful data table experience.": "Une expérience de tableau de données puissante.",
    "AI-powered vehicle damage detection.": "Détection des dommages automobiles par IA.",
    "Claims tracking for policyholders.": "Suivi des sinistres pour les assurés.",
    "A streamlined first-notice-of-loss flow.": "Un parcours de déclaration de sinistre simplifié.",
    "Data": "Données",
    "Subscription funnel": "Tunnel d'abonnement",
    "Audio Experience": "Expérience audio",
    "Interviews & Observations": "Entretiens & observations",
    "Funnel Conversion": "Conversion du funnel",
    "Redesigning the app's core experience.": "Refonte de l'expérience cœur de l'app.",
    "Rethinking offers and the path to subscribe.": "Repenser les offres et le parcours d'abonnement.",
    "Reinventing audio interactions.": "Réinventer les interactions audio.",
    "A scalable component library.": "Une bibliothèque de composants évolutive.",
    "User research for the flagship app.": "Recherche utilisateur pour l'app phare.",
    "Data analysis to identify drop-offs.": "Analyse de données pour repérer les décrochages.",

    /* about */
    "About me": "À propos",
    "Designing useful things, not just beautiful ones.": "Concevoir des choses utiles, pas seulement belles.",
    "I have been working as a designer for 12 years now. I gained an interest in interfaces and technology when I first touched 3D software in high school. Over my career my interest expanded to the user-research side of product conception, and I completed the Design Crew, Advanced Product Design program, in the hope of pursuing a career as a Product Designer.":
      "Je travaille comme designer depuis <strong>12 ans</strong>. Mon intérêt pour les interfaces et la technologie est né au lycée, en touchant pour la première fois à un logiciel 3D. Au fil de ma carrière, il s'est étendu à la partie <strong>recherche utilisateur</strong> de la conception produit, et j'ai suivi le programme <strong>Design Crew, Advanced Product Design</strong>, dans l'espoir de poursuivre une carrière de <strong>Product Designer</strong>.",
    "I'm committed to a user-centered approach, finding the problem and providing the right solution. I aim to create products of utility, not just beauty.":
      "Je suis attaché à une <strong>approche centrée utilisateur</strong>, <strong>trouver le problème</strong> et <strong>apporter la bonne solution</strong>. Je cherche à créer des produits <strong>utiles, pas seulement beaux</strong>.",
    "When I'm not behind my laptop, I'm cooking, exercising, or learning something new.":
      "Quand je ne suis pas derrière mon ordinateur, je cuisine, je fais du sport ou j'apprends quelque chose de nouveau.",
    "I'm currently based in Geneva. Let's have a chat about your vision and how I can help you reach your goals.":
      "Je suis actuellement basé à <span class='place'>Genève</span>. Discutons de votre vision et de la façon dont je peux vous aider à atteindre vos objectifs.",

    /* footer */
    "Interested in learning more about my work? Let's chat.":
      "Pour en savoir plus sur ma démarche ou mes projets, n’hésitez pas à me <a href='mailto:joris.dumas@gmail.com'>contacter</a>.",
    "Let's build something worth remembering.":
      "Construisons quelque chose <a href='mailto:joris.dumas@gmail.com'>dont on se souviendra.</a>",
    "Get in touch ↗": "Me contacter <span class='arr'>↗</span>",
    "View CV": "Voir mon CV"
  };

  var SEL = [
    ".nav-links a .nl",
    ".hero-eyebrow", ".hero h1", ".hero-sub", ".hero-meta a", ".hero-stats-label",
    ".ch-tag", ".ch-word", ".ch-kicker", ".cue-label",
    ".sub-eyebrow", ".sub-lead", ".sub-note",
    ".movement-index", ".movement-title", ".movement-desc", ".movement-more", ".shot-caption",
    ".app-video-label", ".vo-label", ".proto-group-title",
    ".flip-msg",
    ".scenario-eyebrow", ".scenario-body", ".workshop-steps li", ".pillars-title",
    ".m-block h4", ".m-stat span", ".m-list li", ".finding-text",
    ".movement-collapse-inner h4",
    ".persona-body span", ".persona-body h4", ".persona-body p", ".persona-quote",
    ".pillar b", ".pillar p", ".pillar ul", ".statline .s b", ".statline .s span",
    ".card .tag", ".card h3", ".card p",
    ".about-head .eyebrow", ".about-head h2", ".about-copy p",
    ".foot .big", ".foot-actions a"
  ].join(",");

  function norm(s) { return (s || "").replace(/\s+/g, " ").trim(); }

  var items = [];
  function cache() {
    Array.prototype.forEach.call(document.querySelectorAll(SEL), function (el) {
      var en = el.innerHTML;
      var tmp = document.createElement("div"); tmp.innerHTML = en;
      items.push({ el: el, en: en, key: norm(tmp.textContent), split: el.hasAttribute("data-split") });
    });
  }

  function apply(lang, initial) {
    items.forEach(function (it) {
      var target = (lang === "fr") ? (it.el.getAttribute("data-fr") || FR[it.key] || it.en) : it.en;
      if (it.el.innerHTML === target) return;
      it.el.innerHTML = target;
      if (it.split) { it.el.classList.remove("split"); delete it.el.dataset.splitDone; }
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-href-fr]"), function (a) {
      var h = (lang === "fr") ? a.getAttribute("data-href-fr") : a.getAttribute("data-href-en");
      if (h) a.setAttribute("href", h);
    });
    document.documentElement.setAttribute("lang", lang === "fr" ? "fr" : "en");
    if (!initial && window.__resplit) {
      window.__resplit();
      items.forEach(function (it) { if (it.split) it.el.classList.add("is-in"); });
    }
  }

  function detectLang() {
    var stored = localStorage.getItem("jd-lang");
    if (stored === "fr" || stored === "en") return stored;     // explicit user choice wins
    // first visit: infer from the browser's preferred languages
    var langs = navigator.languages && navigator.languages.length
      ? navigator.languages : [navigator.language || navigator.userLanguage || "en"];
    for (var i = 0; i < langs.length; i++) {
      if (/^fr\b/i.test(langs[i])) return "fr";   // fr, fr-FR, fr-CH, fr-CA…
    }
    return "en";
  }

  var saved = detectLang();
  cache();
  if (saved === "fr") apply("fr", true);   // before motion.js splits

  window.__setLang = function (lang) {
    lang = lang === "fr" ? "fr" : "en";
    localStorage.setItem("jd-lang", lang);
    apply(lang, false);
    syncUI(lang);
  };

  function syncUI(lang) {
    var cur = document.querySelector(".lang-cur");
    if (cur) cur.textContent = lang.toUpperCase();
    document.querySelectorAll(".lang-switch [data-lang]").forEach(function (b) {
      b.setAttribute("aria-current", b.dataset.lang === lang ? "true" : "false");
    });
  }

  function wire() {
    var sw = document.querySelector(".lang-switch");
    if (!sw) return;
    var btn = sw.querySelector(".lang-btn");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      sw.classList.toggle("open");
      btn.setAttribute("aria-expanded", sw.classList.contains("open") ? "true" : "false");
    });
    document.addEventListener("click", function () {
      sw.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
    });
    sw.querySelectorAll("[data-lang]").forEach(function (b) {
      b.addEventListener("click", function () {
        window.__setLang(b.dataset.lang);
        sw.classList.remove("open"); btn.setAttribute("aria-expanded", "false");
      });
    });
    syncUI(saved);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", wire);
  else wire();
})();
