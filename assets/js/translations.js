/**
 * ============================================================
 * TRADUCTIONS — Vagabond'Air  (FR <-> EN)
 * ============================================================
 * - Le français est la langue par défaut.
 * - La langue choisie est gardée dans le localStorage du navigateur
 *   (elle reste même si on ferme la page) : clé "vagabond-air-langue".
 * - Le bouton #btn-langue n'existe que sur la page d'accueil.
 * - Les pages HTML ne changent pas : ce fichier remplace les textes
 *   français par leur version anglaise (clé = texte français exact).
 * - Les réponses aux énigmes (A/B/C/D, dates, "Perche"...) ne changent jamais.
 *
 * Pour ajouter / corriger une traduction : trouver la section de la page
 * puis ajouter une ligne   "texte français": "English text",
 * - {gps} remplace les coordonnées GPS (elles sont recopiées automatiquement)
 * - Console du navigateur : traductionsManquantes() liste les textes
 *   non traduits de la page (en mode anglais).
 */

const CLE_LANGUE = 'vagabond-air-langue';

/* ============================================================
 * 1) TEXTES COMMUNS À PLUSIEURS PAGES
 * ============================================================ */
const COMMUN = {
    "Accueil": "Home",
    "Thème": "Theme",
    "🎄 Joyeuses fêtes avec Vagabond'air !": "🎄 Happy holidays with Vagabond'air!",
    "Retour": "Back",
    "Suivant": "Next",
    "Envoyer": "Send",
    "Pseudo :": "Username:",
    "Commentaire :": "Comment:",
    "E-mail (facultatif) :": "Email (optional):",
    "Autre": "Other",
    "Ce jeu vous est proposé et réalisé par William 12ans.": "This game is offered and created by William, 12 years old.",
    "🕵️ Voir l'Équipe d'exploration": "🕵️ View the Exploration Team",
    "🗺️ Voir la carte": "🗺️ View map",
    "× Fermer la carte": "× Close map",
    "Fermer la carte": "Close map",
    "Logo Vivonne": "Vivonne logo",
    "Logo Vagabond-Air": "Vagabond-Air logo",
    "Badge de victoire": "Victory badge",
    "Télécharger le parcours GPX": "Download the GPX route",
    "Retour à l'accueil": "Back to home page",
    
};

const THEMES = {
    "Thème actif : 🎄 Joyeuses fêtes avec Vagabond'air !": "Active theme: 🎄 Happy holidays with Vagabond'air!",
    "Si vous souhaitez voir le texte correspondant à la période activez le thème sur l'accueil.": "To view the text for this period, activate the theme on the home page.",
    "🎄 Joyeuses fêtes avec Vagabond'air – Édition de Noël": "🎄 Happy holidays with Vagabond'air – Christmas Edition",
    "En cette période magique de fin d'année, cette édition spéciale de Vagabond'air se met aux couleurs de Noël. Parce que l'exploration et le jeu sont aussi l'occasion de partager de bons moments, de se détendre et de souffler un peu en famille ou entre amis.": "During this magical time at the end of the year, this special edition of Vagabond'air takes on the colours of Christmas. Exploring and playing are also opportunities to share good times, relax and unwind with family or friends.",
    "En cette période magique de fin d'année, cette édition spéciale de": "During this magical time at the end of the year, this special edition of",
    "se met aux couleurs de Noël. Parce que l'exploration et le jeu sont aussi l'occasion de partager de bons moments, de se détendre et de souffler un peu en famille ou entre amis.": "takes on the colours of Christmas. Exploring and playing are also opportunities to share good times, relax and unwind with family or friends.",
    "Profitez bien de la magie de Noël, de la chaleur de vos proches et de cette fin d'année pour recharger vos batteries. Toute l'équipe d'exploration vous souhaite d'excellentes fêtes de fin d'année et de belles aventures sur le site !": "Make the most of Christmas magic, the warmth of your loved ones and the end of the year to recharge your batteries. The whole Exploration Team wishes you wonderful holiday celebrations and great adventures on the site!",
    "✨ Petits rituels et traditions de saison :": "✨ Little rituals and seasonal traditions:",
    "Le calendrier de l'Avent :": "The Advent calendar:",
    "Pour compter les jours sagement jusqu'au grand jour.": "To count down the days until the big day.",
    "Les illuminations :": "The lights:",
    "Pour faire briller les yeux des petits et des grands dans les rues.": "To make the eyes of children and adults light up in the streets.",
    "La gourmandise :": "The sweet treats:",
    "Chocolats chauds, papillotes et bons repas bien mérités !": "Hot chocolate, festive wrapped sweets and well-earned hearty meals!",
};

/* ============================================================
 * 2) PAGE D'ACCUEIL  (index.html principal)
 * ============================================================ */
const ACCUEIL = {
    "Vagabond'air - accueil": "Vagabond'air - home",
    "Découvrez nos parcours de jeux de piste et chasses au trésor interactives. Explorez le patrimoine et l'histoire locale en vous amusant !": "Discover our interactive treasure hunts and trail games. Explore heritage and local history while having fun!",
    "Découvrez l'aventure de Vivonne": "Discover the Vivonne adventure",
    "Découvrez l'aventure de Celle-Lévescault": "Discover the Celle-Lévescault adventure",
    "Bêta": "Beta",
    "À propos de Vagabond'air": "About Vagabond'air",
    "À propos de Vagabond'Air": "About Vagabond'Air",
    "🕵️ Voir l'Équipe d'exploration complète !": "🕵️ View the complete Exploration Team!",
    "🕵️ Équipe d'exploration complète !": "🕵️ Complete Exploration Team!",
    "💬 Laissez-moi un commentaire sur votre experience globale !": "💬 Leave me a comment about your overall experience!",
    "Experience :": "Experience:",
    "Parcours de Vivonne": "Vivonne adventure",
    "Parcours de Celle-Lévescault": "Celle-Lévescault adventure",
    "Traducteur": "Translator",
    "Proposition / idée": "Suggestion / idea",
    "🚩 Signaler un bug": "🚩 Report a bug",
    "Où est le bug ? :": "Where is the bug?",
    "Pseudo / Nom :": "Username / Name:",
    "Description du bug :": "Bug description:",
    "Objet (facultatif) :": "Subject (optional):",
    "E-mail (recommandé)": "Email (recommended)",
    "Saisissez votre e-mail si vous souhaitez recevoir une réponse. Si vous préférer ne pas le fournir, merci de donner un maximum de détails sur le problème pour m'aider à le corriger.": "Enter your email if you would like to receive a reply. If you prefer not to give it, please give as many details as possible about the problem to help me fix it.",
};

const PAGE_404 = {
    "Vagabond'air - Page introuvable": "Vagabond'air - Page not found",
    "Oups ! Cette page n'existe pas ou plus sur Vagabond'Air.": "Oops! This page no longer exists on Vagabond'Air.",
    "Oups ! Cette aventure n'existe pas...": "Oops! This adventure doesn't exist...",
    "La page que tu cherches a dû être déplacée, supprimée ou l'URL comporte une petite erreur.": "The page you're looking for may have been moved or deleted, or the URL may contain a small typo.",
};

/* ============================================================
 * 3) PAGE D'INFORMATIONS DE VIVONNE  (/vivonne/index.html)
 * ============================================================ */
const INFO_VIVONNE = {
    "Toutes les informations pratiques pour votre parcours à Vivonne : départ, accès, conseils de visite et détails du jeu de piste au cœur de la ville.": "All the practical information for your adventure in Vivonne: starting point, access, visiting tips and details of the trail game in the heart of the town.",
    "Partez à l'aventure à Vivonne à travers un jeu de piste interactif. Explorez le patrimoine, résolvez 25 énigmes et découvrez l'histoire locale en vous amusant !": "Set off on an interactive treasure hunt in Vivonne. Explore local heritage, solve 25 riddles and discover the town's history as you have fun!",
    "Aventure à Vivonne": "Adventure in Vivonne",
    "Descriptif :": "Description:",
    "Bienvenue à Vivonne ! Cette quête va vous emmener au cœur de cette charmante ville, où vous découvrirez son histoire, ses secrets et ses trésors cachés. Préparez-vous à une aventure passionnante à travers les rues pavées, les monuments historiques et les lieux emblématiques de Vivonne. Que vous soyez un amateur d'histoire, un passionné de culture ou simplement curieux de découvrir une nouvelle destination, cette quête est faite pour vous !": "Welcome to Vivonne! This quest will take you to the heart of this charming town, where you will discover its history, its secrets and its hidden treasures. Get ready for an exciting adventure through cobbled streets, historic monuments and emblematic places of Vivonne. Whether you are a history lover, a culture enthusiast or simply curious to discover a new destination, this quest is made for you!",
    "⚠️ À lire avant de commencer": "⚠️ Read before you start",
    "Départ :": "Starting point:",
    "Place du Champ de Foire (GPS : {gps})": "Place du Champ de Foire (GPS: {gps})",
    "🗺️ Voir le départ": "🗺️ View starting point",
    "Durée :": "Duration:",
    "Environ 2h": "About 2 hours",
    "Environ 1h45": "About 1 hour 45 minutes",
    "Difficulté :": "Difficulty:",
    "6/10 : 25 énigmes sont présentes à l'intérieur de l'aventure de Vivonne.": "6/10: the Vivonne adventure includes 25 riddles.",
    "6.5/10 : 21 énigmes sont présentes à l'intérieur de l'aventure de Vivonne.": "6.5/10: there are 21 riddles inside the Vivonne adventure.",
    "Distance :": "Distance:",
    "🗺️ Voir le parcours entier": "🗺️ View the whole route",
    "Accessibilité :": "Accessibility:",
    "Ce parcours n'est pas accessible aux personnes à mobilité réduite pour le moment.": "This route is currently not accessible to people with reduced mobility.",
    "Poussette :": "Stroller:",
    "Le parcours est accessible aux personnes en poussette, Attention Un escalier incontournable mais facilement montable est présent sur le parcours Et un 2e contournable suivez le chemin indiqué par cette emoji : \"👶\"": "The route is suitable for people with strollers. There is one unavoidable but manageable staircase along the route, and a second staircase that can be avoided; follow the route marked with this emoji: \"👶\".",
    "Le parcours est accessible aux poussettes, Attention Un escalier facilement montable est présent sur le parcours.": "The route is stroller-friendly. There is one easy-to-climb staircase along the way.",
    "Panneau d'information :": "Information boards:",
    "Cherchez les panneaux d'informations, ils vous seront très utiles pour les énigmes.": "Look for the information boards, they will be very useful for the riddles.",
    "Informations importantes :": "Important information:",
    "Vous pouvez, si vous le souhaitez, copier les coordonnées GPS dans votre presse-papiers avec le bouton 📋, puis les entrer dans Google Maps sans oublier d'enclencher L'itinéraire en marche à pied.": "If you wish, you can copy the GPS coordinates to your clipboard with the 📋 button, then enter them in Google Maps, without forgetting to switch on the walking route.",
    "Pour valider votre réponse :": "To validate your answer:",
    "Vous n'avez rien à faire la réponse se valide automatiquement à l'instant où vous arrêtez d'écrire. Bien sûr les réponses restent modifiables après la validation.": "You don't have to do anything: your answer is validated automatically as soon as you stop typing. Of course, answers can still be edited after validation.",
    "ℹ️ Tes réponses s’enregistrent automatiquement.": "ℹ️ Your answers are saved automatically.",
    "Lisez bien tout :": "Read everything carefully:",
    "Attention à bien tout lire pour ne pas rater les informations importantes et les informations à propos de l'itinéraire.": "Be sure to read everything carefully so you don't miss the important information and the information about the route.",
    "COMMENCER L'AVENTURE": "START THE ADVENTURE",
    "Voir les commentaires": "View comments",
    "× Fermer": "× Close",
    "Fermer les commentaires": "Close comments",
    "🕵️ Équipe d'exploration – Vivonne": "🕵️ Exploration Team – Vivonne",
};

/* ============================================================
 * 4) AVENTURE DE VIVONNE  (/vivonne/aventure.html)
 *    + messages de victoire / d'échec (vivonne.js, adventure.js)
 * ============================================================ */
const AVENTURE_VIVONNE = {
    /* --- Éléments communs de l'aventure --- */
    "Réponses (2 Réponses attendues) :": "Answers (2 answers expected):",
    "15 - Réponses (2 Réponses attendues) :": "15 - Answers (2 answers expected):",
    "Vérifier mes réponses": "Check my answers",
    "Revenir à la 1ère question.": "Back to question 1.",
    "La minute est passée.": "The minute is over.",
    "C'est parti pour la pause !": "Let's take the break!",
    "Non, pas de pause !": "No, no break!",
    "Changer d'avis": "Change my mind",
    "La pause est terminée !": "The break is over!",
    "Rester ferme sur sa décision !": "Stick to my decision!",
    "Point GPS :": "GPS point:",

    /* --- Étape 1 --- */
    "– Oyé oyé, bonjour à tous ! Aujourd'hui, pour notre première mission, nous allons nous rendre à Vivonne, sur la place du marché. Nous allons explorer cette commune pleine de ressources et de découvertes impressionnantes. Si vous êtes préparés et que vous avez une bouteille d'eau remplie à bloc, alors partez pour l'exploration de Vivonne et la découverte de ses ressources ! Boussolo, à toi de nous dire où nous rendre pour notre première découverte !": "– Hear ye, hear ye, hello everyone! Today, for our first mission, we are going to Vivonne, to the market square. We will explore this town full of resources and impressive discoveries. If you are prepared and have a water bottle filled to the brim, then set off to explore Vivonne and discover its resources! Boussolo, it's up to you to tell us where to go for our first discovery!",
    "– Merci pour la parole, Explorax ! Nous allons commencer par nous rendre en haut de la rue de la Brique, avant le tournant. Vous trouverez cette rue sur votre gauche en montant « la Grand Rue » au niveau du sens interdit. (Point GPS : {gps})": "– Thanks for giving me the floor, Explorax! We will start by going to the top of Rue de la Brique, before the bend. You will find this street on your left as you walk up « la Grand Rue », at the no-entry sign. (GPS point: {gps})",

    /* --- Étape 2 (Q1) --- */
    "– Et pour cette première question, c'est moi qui vais intervenir : il est écrit sur le panneau (Au numéro 5 de la rue) qu'une déclaration faite par une certaine personne en 1597 précise l'emplacement de cette maison des Trois Soleils. Qui a fait cette déclaration ?": "– And for this first question, I'm the one stepping in: the sign (at number 5 of the street) says that a statement made by a certain person in 1597 gives the location of this house of the Three Suns. Who made this statement?",
    "– C'est une bonne question, Vestigio ! Et pour y répondre, normalement sur votre gauche vous verrez un petit chemin et juste à côté un petit panneau où il y a marqué la réponse. Cherchez la réponse pour Vestigio, il vous donnera un indice si vous avez juste.": "– That's a good question, Vestigio! To answer it, you should see a small path on your left and, right next to it, a small sign with the answer written on it. Find the answer for Vestigio, he will give you a clue if you are right.",
    "– J'espère que vous avez juste, sinon je ne vais pas vous donner d'indice sur le trésor caché de Vivonne.": "– I hope you got it right, otherwise I won't give you a clue about Vivonne's hidden treasure.",
    "– Merci explorateur pour avoir donné la réponse. Vestigio, maintenant Boussolo, peux-tu nous dire où nous rendre pour la prochaine étape de notre aventure ?": "– Thank you, explorer, for giving the answer. Vestigio, and now Boussolo, can you tell us where to go for the next stage of our adventure?",
    "– Merci pour la parole, Explorax ! Nous allons maintenant nous rendre à la médiathèque de Vivonne en continuant le chemin, en remontant la rue, en tournant à droite et juste après le parking à droite vous verrez un petit chemin au niveau d'un poteau électrique. Empruntez-le et normalement vous arriverez sur le parking de la médiathèque. (Point GPS : {gps})": "– Thanks for giving me the floor, Explorax! We are now going to the Vivonne media library by continuing along the path, walking back up the street and turning right; just after the car park on your right you will see a small path next to an electricity pole. Take it and you should arrive at the media library car park. (GPS point: {gps})",

    /* --- Étape 3 (Q2) --- */
    "– Quelle belle médiathèque, dis donc ! Je me demande bien en quelle année elle a été restaurée ?": "– What a beautiful media library! I wonder in what year it was restored?",
    "– C'est une bonne question, Z'édifice ! Pour répondre à cette question, il suffit de lire le panneau à votre droite quand vous regardez la façade. S'il vous plaît, aidez Z'édifice à trouver la date, sinon il va bouder et ne pas vous donner un indice sur le trésor caché de Vivonne !": "– That's a good question, Z'édifice! To answer it, just read the sign on your right when you face the front of the building. Please help Z'édifice find the date, otherwise he will sulk and won't give you a clue about Vivonne's hidden treasure!",
    "- Un skatepark": "- A skatepark",
    "Écrivez la date avec des chiffres (ex : 6850)": "Write the year in digits (e.g. 6850)",
    "– Merci pour la réponse ! J'espère que vous ne vous êtes pas trompés, sinon je vais bouder… et adieu l'indice !": "– Thanks for the answer! I hope you didn't make a mistake, otherwise I'll sulk… and goodbye clue!",
    "– Nous allons continuer notre aventure. S'il te plaît, Boussolo, peux-tu nous dire où nous diriger pour ne pas être en retard à notre bus ?": "– Let's continue our adventure. Please, Boussolo, can you tell us where to head so we aren't late for our bus?",
    "– Pour notre prochaine destination, rendez-vous à la gare, à l'arrêt de bus. (Point GPS : {gps})": "– For our next destination, go to the station, at the bus stop. (GPS point: {gps})",

    /* --- Étape 4 (Q3) --- */
    "– Zut, on a raté le bus. On voulait aller à Couhé pour faire un repérage pour notre prochaine mission. Tant pis, on le fera une prochaine fois.": "– Darn, we missed the bus. We wanted to go to Couhé to scout for our next mission. Never mind, we'll do it another time.",
    "– Attends avant de partir, Explorax. Pour la prochaine fois, j'aimerais savoir : combien de stations de bus y a-t-il d'ici à Couhé ? (Aidez-vous du plan de ligne)": "– Wait before you leave, Explorax. For next time, I'd like to know: how many bus stations are there from here to Couhé? (Use the bus route map to help you.)",
    "– C'est une bonne question ! Aidez-nous à trouver la réponse s'il vous plaît en regardant le panneau d'information à côté de la station de bus.": "– That's a good question! Please help us find the answer by looking at the information board next to the bus station.",
    "Écrivez le nombre de stations (ex : 28)": "Write the number of stops (e.g. 28)",
    "– Merci d'avoir trouvé la réponse à ma question. J'espère que c'est vrai…": "– Thank you for finding the answer to my question. I hope it's true…",
    "– Comment ça, « j'espère que c'est vrai ? » Tu sais bien qu'on a embauché des enquêteurs et des explorateurs de génie ! Bref, Boussolo, peux-tu nous dire où nous rendre pour la prochaine étape ?": "– What do you mean, « I hope it's true »? You know we hired brilliant investigators and explorers! Anyway, Boussolo, can you tell us where to go for the next stage?",
    "– Bien sûr, Explorax ! Pour la prochaine destination, nous allons nous rendre au camping municipal en empruntant l'avenue de la Plage. (Point GPS : {gps})": "– Of course, Explorax! For the next destination, we are going to the municipal campsite along Avenue de la Plage. (GPS point: {gps})",

    /* --- Étape 5 (Q4) --- */
    "– Me voilà ! Et j'ai enfin réussi à vous retrouver. J'ai fait le chemin qu'on avait prévu à vitesse X10. J'ai entendu qu'ici, sur un panneau, on pouvait lire la triste histoire de Fernand Giraud, qui est mort dans un crash d'avion à cause d'un orage. Mais je n'arrive plus à me souvenir à quelle date il est mort. Pour lui rendre hommage, j'aurais besoin de cette information.": "– Here I am! I finally managed to find you. I did the route we planned at X10 speed. I heard that here, on a sign, you can read the sad story of Fernand Giraud, who died in a plane crash because of a storm. But I can't remember on what date he died. To pay tribute to him, I would need this information.",
    "– Je trouve l'idée de Bivouac noble. S'il vous plaît, aidez-nous à trouver sa date de mort pour pouvoir raconter son histoire et lui rendre hommage partout où l'on ira. Vous pourrez normalement trouver cette information sur le panneau à côté de l'entrée du camping.": "– I find Bivouac's idea noble. Please help us find his date of death so we can tell his story and pay tribute to him wherever we go. You should be able to find this information on the sign next to the campsite entrance.",
    "- 28 juillet 1932": "- 28 July 1932",
    "- 28 juin 1932": "- 28 June 1932",
    "- 12 juillet 1932": "- 12 July 1932",
    "- 18 juin 1932": "- 18 June 1932",
    "– Un grand merci de m'avoir aidé à trouver cette information. On va pouvoir maintenant lui rendre hommage. Faites s'il vous plaît une minute de silence…": "– A big thank you for helping me find this information. We can now pay tribute to him. Please observe a minute of silence…",

    /* --- Étape 6 (Q5) --- */
    "– Cette minute de silence lui rendra hommage. Maintenant, nous allons nous rendre au prochain…": "– This minute of silence will honour his memory. Now, let's head to the next…",
    "– Attends, on n'a même pas eu le temps de s'amuser ! Pour mettre un peu d'ambiance dans cette équipe, on va faire une énigme. Est-ce que vous voyez le panneau aux poissons sur votre côté rivière ? Si oui, parmi les poissons pêchables, un seul partage son nom avec une discipline olympique où les athlètes doivent franchir une barre en s'aidant d'un long bâton flexible. Quel est ce poisson ?": "– Wait, we haven't even had time to have fun! To liven up the team, let's do a riddle. Can you see the sign with the fish on your river side? If so, among the fish that can be caught, only one shares its name with an Olympic discipline in which athletes must clear a bar with the help of a long flexible pole. Which fish is it? ⚠️ Careful: this riddle works in French! The Olympic discipline is called « saut à la perche » in French (pole vault in English), and the French name of the fish looks very much like the English word “perch”. Read the sign in front of you and write your answer in French!",
    "– J'espère que vous avez trouvé, car sinon vous n'aurez pas l'indice. On vous le révélera à la fin.": "– I hope you found it, because otherwise you won't get the clue. We'll reveal it at the end.",
    "– Si tu pouvais éviter de me couper la parole, ce serait mieux… Je disais donc : s'il te plaît, Boussolo, dis-nous où nous rendre pour la prochaine étape.": "– If you could avoid cutting me off, that would be better… As I was saying: please, Boussolo, tell us where to go for the next stage.",
    "– Avec grand plaisir, Explorax. Même pas besoin de coordonnées GPS cette fois : il suffit tout simplement de traverser le petit pont en bois et de repérer la 2ᵉ pierre à votre droite avec un nombre inscrit. Si vous n'avez pas réussi à le lire, il y a écrit « 179 ».": "– With great pleasure, Explorax. No need for GPS coordinates this time: just cross the little wooden bridge and spot the 2nd stone on your right with a number carved on it. If you couldn't read it, it says « 179 ».",

    /* --- Étape 7 (Q6) --- */
    "– Merci, Boussolo. Mais j'ai une question : pourquoi aurions-nous besoin de lire ce nombre ?": "– Thank you, Boussolo. But I have a question: why would we need to read this number?",
    "– Parce que moi aussi j'ai envie de poser des questions ! Alors maintenant, je pose cette question : si on soustrait le chiffre des dizaines au chiffre des unités puis qu'on ajoute le chiffre des centaines, combien obtient-on ?": "– Because I also feel like asking questions! So now, here is my question: if you subtract the tens digit from the units digit and then add the hundreds digit, what do you get?",
    "– C'est une question bizarre, mais d'accord, on accepte le défi. En tout cas, j'espère que vous acceptez le défi, sinon vous n'aurez pas d'indice, car je pense que Boussolo ne vous donnera pas d'indice si vous avez faux.": "– It's a strange question, but fine, we accept the challenge. Anyway, I hope you accept the challenge, otherwise you won't get a clue, because I don't think Boussolo will give you a clue if you are wrong.",
    "– Peut-être que vous avez juste, je ne vous le dis pas, cela fera plus de suspense. En tout cas, ce que je peux vous dire, c'est que j'ai observé cet endroit et que plein de monde s'est cassé les dents sur cette énigme pourtant si simple.": "– Maybe you are right, I won't tell you, it will make it more suspenseful. Anyway, what I can tell you is that I have watched this spot and lots of people have struggled with this riddle, which is actually so simple.",
    "– En tout cas, moi, j'ai trouvé la réponse. Maintenant, Boussolo, peux-tu nous dire où nous rendre pour la prochaine étape ?": "– Anyway, I found the answer. Now, Boussolo, can you tell us where to go for the next stage?",
    "– Bien sûr, maintenant que je me suis un peu amusé, on peut continuer. Pour la prochaine étape, traversez tout le terrain, puis montez l'escalier et empruntez la passerelle qui enjambe la rivière. Une fois la passerelle traversée, tournez immédiatement à gauche et traversez le petit pont en pierre pour rejoindre la source Marot (point GPS : {gps}).": "– Of course, now that I've had a bit of fun, we can continue. For the next stage, cross the entire field, then climb the stairs and cross the footbridge over the river. Once across, turn immediately left and cross the small stone bridge to reach the Marot spring (GPS point: {gps}).",
    "Normalement, en traversant une sorte de petit pont en pierre d'environ 1 m, vous pourrez rejoindre la source.": "Normally, by crossing a sort of small stone bridge about 1 m long, you will be able to reach the spring.",

    /* --- Étape 8 (Q7) --- */
    "– Cette source me donne soif… mais d'habitude, j'ai plutôt faim. D'ailleurs, je me demande : il paraît que cette source avait une eau potable. Enfin, en tout cas avant, car apparemment maintenant, elle ne l'est plus. Et donc je me pose la question : est-ce que cette eau était traitée ou bien était-elle naturellement potable ? Pour le découvrir, à la fin de ce petit pont d'1 mètre, normalement à droite, vous verrez un panneau qui parle de la source Marot.": "– This spring makes me thirsty… but usually I'm more hungry. By the way, I wonder: apparently this spring had drinking water. Well, at least before, because apparently it no longer does. So I ask myself: was this water treated, or was it naturally drinkable? To find out, at the end of this little 1-metre bridge, normally on the right, you will see a sign about the Marot spring.",
    "– Cette question est intéressante… Dommage qu'elle ne soit plus potable, ça aurait plu à mes petits poissons chéris.": "– That question is interesting… Too bad it's no longer drinkable, my dear little fish would have loved it.",
    "– Je suis d'accord. Attends, quand est-ce que t'es arrivé, Miam ?": "– I agree. Wait, when did you arrive, Miam?",
    "– Là, il y a un instant. Bref, ce n'est pas le sujet. Lisez le panneau et trouvez la réponse à ma question s'il vous plaît.": "– Just a moment ago. Anyway, that's not the point. Read the sign and find the answer to my question please.",
    "- C'est de la lave en fusion à plus de 10 000°": "- It's molten lava at over 10,000°",
    "- C'est une eau traitée": "- It's treated water",
    "- C'est une eau minérale traitée": "- It's treated mineral water",
    "- C'est une eau minérale naturelle": "- It's natural mineral water",
    "– Eh ben enfin, c'est pas trop tôt ! J'espère que vous avez trouvé la bonne réponse… sinon, vous n'aurez pas d'indice !": "– Well, finally, about time! I hope you found the right answer… otherwise, you won't get a clue!",
    "– Miam, tu pourrais être un peu plus patient. Mais de toute façon, comme je le disais tout à l'heure, nous avons embauché des experts dans leur domaine. Comme d'habitude, s'il te plaît Boussolo, peux-tu nous dire où nous irons pour de nouvelles découvertes ?": "– Miam, you could be a bit more patient. Anyway, as I said earlier, we hired experts in their field. As usual, please Boussolo, can you tell us where we will go for new discoveries?",
    "– Maintenant que vous avez répondu à la question de Miam, vous pouvez retourner sur le chemin de la passerelle et continuer en tournant à gauche. (Prenez le petit passage (pont) d'1 m qui passe au-dessus du petit ruisseau.) Suivez le chemin, vous arriverez sur un parking. (Point GPS : {gps})": "– Now that you have answered Miam's question, you can go back to the footbridge path and continue by turning left. (Take the small 1 m passage (bridge) over the little stream.) Follow the path and you will arrive at a car park. (GPS point: {gps})",

    /* --- Étape 9 (Q8) --- */
    "– Pourquoi on s'est arrêté ici ? On dirait un désert plat, même pas un parking… ça n'a rien de joli. Quitte à voir une étendue plate, autant aller dans le Sahara la prochaine fois. Au moins, il y aura des cactus et ce sera plus rigolo.": "– Why did we stop here? It looks like a flat desert, not even a car park… there's nothing pretty about it. If we want to see a flat expanse, we might as well go to the Sahara next time. At least there will be cacti and it will be more fun.",
    "– Et comment on fait pour mes poissons, hein !": "– And what about my fish, huh!",
    "– Il n'y a pas de cactus dans le Sahara, tu racontes n'importe quoi, du calme. J'ai vu qu'à droite, il y avait un panneau avec des poissons. J'ai cru que ça t'intéresserait. Au moins, tu pourras encore nous faire une énigme à deux balles.": "– There are no cacti in the Sahara, you're talking nonsense, calm down. I saw a sign with fish on the right. I thought it would interest you. At least you'll be able to give us another cheap riddle.",
    "– Comment ça, énigme à deux balles ? Je ne te permets pas ! Mais c'est vrai… je vais vous en faire une.": "– What do you mean, cheap riddle? I won't allow it! But it's true… I'll give you one.",
    "– Je ne suis ni un poisson ni une plante, mais j'ai coûté quarante-huit mille euros pour voir le jour à la fin de l'année 2021. Que suis-je ?": "– I am neither a fish nor a plant, but I cost forty-eight thousand euros to come into being at the end of 2021. What am I?",
    "- Une rivière artificielle": "- An artificial river",
    "- Une frayère à brochets": "- A pike spawning ground",
    "- Une frayère à perches": "- A perch spawning ground",
    "– Alors là, aucune idée. Je ne sais même pas d'où tu sors tes 48 000 €. J'espère que vous avez trouvé la réponse, car Oceano est très joueur et ne vous donnera pas d'indice si vous avez faux. Les autres, vous avez trouvé la réponse ?": "– No idea there. I don't even know where you got your €48,000 from. I hope you found the answer, because Oceano is very playful and won't give you a clue if you are wrong. What about the rest of you, did you find the answer?",
    "– De quoi parles-tu ? J'écoutais pas…": "– What are you talking about? I wasn't listening…",
    "– Non, il doit encore parler d'un truc bizarre. Moi non plus, j'écoutais pas.": "– No, he must be talking about something weird again. I wasn't listening either.",
    "– Qui me parle ?": "– Who's talking to me?",
    "– Ah bah je vois que ça écoute par ici… Laisse tomber ! Boussolo, peux-tu nous donner les coordonnées GPS de notre prochaine destination ?": "– Oh well, I see people are listening around here… Forget it! Boussolo, can you give us the GPS coordinates of our next destination?",
    "– Oui, bien sûr ! Je vais même faire mieux que ça : je vais vous indiquer le chemin. Continuez sur le parking pour rejoindre la route et prenez à droite en passant sous le pont. Au rond-point, prenez la première sortie (tout droit) et ne traversez pas le pont, car Archiva voulait vous parler de quelque chose. (Voici quand même les coordonnées GPS, car je suis gentil : {gps})": "– Yes, of course! I'll even do better than that: I'll show you the way. Continue across the car park to reach the road and turn right, passing under the bridge. At the roundabout, take the first exit (straight ahead) and do not cross the bridge, because Archiva wanted to talk to you about something. (Here are the GPS coordinates anyway, because I'm nice: {gps})",

    /* --- Étape 10 (Q9) --- */
    "– Ça y est, nous sommes arrivés. De quoi veux-tu nous parler, Archiva ? D'ailleurs, depuis le début tu es là et tu ne nous as encore rien dit, donc je suis impatient de savoir de quoi tu veux parler.": "– That's it, we've arrived. What do you want to tell us about, Archiva? By the way, you've been here since the start and haven't said anything yet, so I'm eager to know what you want to talk about.",
    "– Je voudrais vous parler de la légende du gouffre. On raconte que, durant les nuits de tempête, du temps des grandes crues, on entend sortir du fond de la rivière un hurlement venant du « gouffre ». Et cette légende est tirée d'une triste mort… Pouvez-vous, s'il vous plaît, pour honorer également leurs mémoires, retrouver qui est mort dans ce triste accident ?": "– I would like to tell you about the legend of the chasm. They say that, during stormy nights, in the time of the great floods, a howl can be heard rising from the bottom of the river, coming from the « chasm ». And this legend comes from a sad death… Could you please, to honour their memory too, find out who died in this sad accident?",
    "- Le conducteur et 4 religieuses": "- The driver and 4 nuns",
    "- 2 religieuses": "- 2 nuns",
    "- Le conducteur et 2 religieuses": "- The driver and 2 nuns",
    "- Personne": "- Nobody",
    "– C'est une très triste histoire que tu nous racontes. J'espère que ces personnes reposent en paix. Nous allons donc continuer notre route tout en faisant une petite minute de silence par respect envers ces personnes.": "– That is a very sad story you are telling us. I hope these people rest in peace. So let's continue on our way while observing a short minute of silence out of respect for them.",

    /* --- Étape 11 (Q10) --- */
    "– Merci. Maintenant, Boussolo, peux-tu nous dire où nous diriger pour la prochaine étape de notre aventure ?": "– Thank you. Now, Boussolo, can you tell us where to head for the next stage of our adventure?",
    "– Oui, bien sûr, tout de suite ! Nous allons nous rendre devant le club de canoë-kayak de Vivonne, à Vounant. (Voici les coordonnées GPS : {gps})": "– Yes, of course, right away! We are going to the front of the Vivonne canoe-kayak club, in Vounant. (Here are the GPS coordinates: {gps})",
    "Au bout du pont, traversez la route au passage piéton. Vous arriverez sur le parking du club de canoë-kayak.": "At the end of the bridge, cross the road at the pedestrian crossing. You will arrive at the canoe-kayak club car park.",
    "– Ah, il est sympa ce club de canoë-kayak ! À ce qu'il paraît, on peut faire 3 km, 7 km et 14 km… Mais moi, perso, je ne partirais pas sur les 14 km, ça doit être vraiment très long. D'ailleurs les amis, on pourrait aller en faire un de ces quatre !": "– Oh, this canoe-kayak club looks nice! Apparently you can paddle 3 km, 7 km and 14 km… But personally, I wouldn't go for the 14 km, it must be really long. By the way, friends, we could go and do one of these days!",
    "– Je suis d'accord, il a l'air très sympa ce club. On pourra effectivement y aller un de ces jours. Faudrait aller regarder sur leur site internet les prix et autres informations. Comment il s'appelle ce club ? Ce serait plus pratique pour rechercher.": "– I agree, this club looks very nice. We could indeed go one of these days. We should look on their website for prices and other information. What is this club called? It would be easier to search.",
    "– Effectivement, ce serait bien d'avoir leur nom. Tiens, nous allons demander à nos explorateurs : comment s'appelle le club de canoë-kayak ? S'il vous plaît, répondez vite, ou alors Écume se fâchera !": "– Indeed, it would be good to have their name. Let's ask our explorers: what is the canoe-kayak club called? Please answer quickly, or Écume will get angry!",
    "Le nom sans mot devant. Exemple :": "The name with no word in front of it. Example:",
    "– Merci. On ira un de ces quatre, ce sera sympa. En tout cas, si c'est le bon nom… parce que si ce n'est pas le bon nom, on va galérer à chercher !": "– Thank you. We'll go one of these days, it will be fun. Anyway, if it's the right name… because if it's not the right name, we'll have a hard time searching!",
    "– Sinon, il ne suffit pas de chercher « canoë-kayak Vivonne » sur Internet ?": "– Otherwise, isn't it enough to search « canoë-kayak Vivonne » on the Internet?",
    "– Ah, c'est pas faux, j'y avais pas pensé. Bon, on va pouvoir convertir cette question en un énième indice.": "– Ah, that's not wrong, I hadn't thought of that. Well, we can turn this question into yet another clue.",

    /* --- Étape 12 (pause) --- */
    "– Bon, l'avantage maintenant c'est qu'on est à côté d'un parc. Et dans un parc, il y a des bancs. Si vous le souhaitez, on pourrait faire une petite pause, s'asseoir et boire quelque chose.": "– Well, the advantage now is that we are next to a park. And in a park, there are benches. If you like, we could take a short break, sit down and drink something.",
    "– OK, cool, ça me va. Pause validée.": "– OK, cool, fine by me. Break approved.",
    "– Bonne idée, je commence à fatiguer à force de marcher…": "– Good idea, I'm starting to get tired from all the walking…",
    "– Parfait, tant qu'il y a quelque chose à boire et à manger, moi je signe direct.": "– Perfect, as long as there's something to drink and eat, I'm in right away.",
    "– Pause ?! Oui, mais seulement si on parle encore de poissons après.": "– A break?! Yes, but only if we talk about fish again afterwards.",
    "– Une pause est aussi une forme de mémoire du voyage… intéressante décision.": "– A break is also a form of memory of the journey… interesting decision.",
    "– Validé. Un point de repos améliore toujours l'efficacité du trajet urbain.": "– Approved. A resting point always improves the efficiency of an urban trip.",
    "– Enfin une décision intelligente. Pause obligatoire !": "– Finally, a smart decision. Break is mandatory!",
    "– OK, mais pas trop longue la pause, sinon on perd le rythme. Et en plus, moi je veux voir des édifices !": "– OK, but not too long a break, otherwise we lose our rhythm. And besides, I want to see buildings!",
    "– Ah ! Bon choix, cette pause sera bien revigorante ! En plus, ce parc est magnifique. Une fois la pause terminée, Boussolo, peux-tu nous dire où se trouve la prochaine étape de notre aventure ?": "– Ah! Good choice, this break will be quite invigorating! Besides, this park is beautiful. Once the break is over, Boussolo, can you tell us where the next stage of our adventure is?",
    "– Quoi ? Je sais bien que vous êtes des explorateurs et que vous avez le dernier mot, mais quand même… ne pas prendre de pause dans un parc aussi joli, c'est vraiment dommage... Êtes-vous sûrs ? On pourrait encore changer d'avis et faire une petite pause.": "– What? I know you are the explorers and you have the final say, but still… not taking a break in such a pretty park is a real shame... Are you sure? We could still change our minds and take a short break.",

    /* --- Étape 14-15 (Q11) --- */
    "– Bon, tout le monde est prêt. Boussolo, on va où maintenant ?": "– Right, everyone is ready. Boussolo, where do we go now?",
    "– Bien sûr, tout de suite. Nous allons nous rendre à l'autre bout du parc. Au niveau du parking qui se trouve devant la maison noble de Vivonne (« le château »). Au bout du parking, vous verrez normalement un panneau d'affichage, Z'édifice veut vous poser une question. (Voici les coordonnées GPS : {gps})": "– Of course, right away. We are going to the other end of the park, to the car park in front of Vivonne's noble house (« the château »). At the end of the car park, you should see a notice board; Z'édifice wants to ask you a question. (Here are the GPS coordinates: {gps})",
    "– Alors, Z'édifice, quelle question veux-tu nous poser ?": "– So, Z'édifice, what question do you want to ask us?",
    "– Vous voyez le panneau d'informations là-bas ? J'aimerais bien savoir quand est-ce que la maison noble de Vivonne, (qui a été reconvertie en salle des fêtes), a été acquise par la commune ? On pourrait aussi en profiter pour la regarder, en se tournant.": "– Do you see the information board over there? I'd like to know when Vivonne's noble house (which was converted into a community hall) was acquired by the town? We could also take the opportunity to look at it by turning around.",
    "Écrivez la date avec des chiffres (ex : 3292)": "Write the year in digits (e.g. 3292)",
    "– Pourquoi tu veux savoir ça, Z'édifice ?": "– Why do you want to know that, Z'édifice?",
    "– Tu sais très bien pourquoi ! Je suis passionné par les bâtiments et les immeubles, alors j'aime bien faire mon petit carnet où je note un peu tout ce qu'on croise. En tout cas, merci d'avoir cherché la réponse pour moi et de participer activement à mon superbe carnet. Peut-être qu'un de ces jours, je vous le montrerai dans une prochaine aventure. Je vérifierai plus tard que c'est vrai et, si c'est le cas, vous aurez un indice… peut-être même un gros indice !": "– You know very well why! I'm passionate about buildings, so I like keeping my little notebook where I write down just about everything we come across. Anyway, thank you for looking for the answer for me and for actively contributing to my superb notebook. Maybe one of these days, I'll show it to you in a future adventure. I'll check later that it's true and, if so, you'll get a clue… maybe even a big clue!",
    "– C'est très bien comme initiative, Z'édifice. Alors Boussolo, peux-tu nous di…": "– That's a great initiative, Z'édifice. So Boussolo, can you tell us…",
    "– Et pourquoi c'est toujours toi qui demandes à Boussolo ? Nous aussi, on est ses amis ! Alors Boussolo, peux-tu nous dire où aller pour la prochaine étape ?": "– And why is it always you who asks Boussolo? We're his friends too! So Boussolo, can you tell us where to go for the next stage?",
    "– Heu… ok ? Pour la prochaine étape, nous allons nous rendre juste à côté. Remontez un petit peu la pente qui rejoint la route et normalement vous verrez un panneau sur votre droite. Si vous ne le voyez pas, voici au cas où les coordonnées GPS : ({gps}).": "– Um… ok? For the next stage, we are going right next door. Walk up the slope that joins the road a little and you should see a sign on your right. If you can't see it, here are the GPS coordinates just in case: ({gps}).",
    "Mais je suis sûr que vous n'en avez pas besoin, car vous êtes des explorateurs de génie, n'est-ce pas, Explorax ?": "But I'm sure you don't need them, because you are brilliant explorers, aren't you, Explorax?",
    "– Mais oui, je te dis, on a embauché la crème de la crème.": "– Yes, I'm telling you, we hired the cream of the crop.",

    /* --- Étape 16 (Q12 + Q13) --- */
    "– Je crois que je vais beaucoup me répéter, mais pourquoi s'arrêter à ce panneau ? Parce que là, ça devient un running gag.": "– I think I'm going to repeat myself a lot, but why stop at this sign? Because now it's becoming a running gag.",
    "– Ah, parce que j'ai vu Bâtibloc sur le pont… et je suppose qu'il voudra lui aussi nous faire une énigme sur le vieux pont.": "– Ah, because I saw Bâtibloc on the bridge… and I suppose he too will want to give us a riddle about the old bridge.",
    "– Ah, coucou ! Je me suis mis à observer les pierres du pont et j'en avais même oublié notre rendez-vous. D'ailleurs, j'ai lu le panneau à côté duquel vous êtes. Et vous savez que j'aime bien vous tester, et que j'adore les ponts : je vais vous faire une énigme. Et si vous avez juste, je vous donnerai un indice.": "– Ah, hello! I started observing the stones of the bridge and even forgot about our meeting. By the way, I read the sign you are standing next to. And you know I like testing you, and that I love bridges: I'm going to give you a riddle. And if you get it right, I'll give you a clue.",
    "– Sur ce panneau, il est écrit qu'il paraît très vraisemblable qu'un pont existait déjà antérieurement à une certaine date. Quelle est cette date ?": "– This sign says it seems very likely that a bridge already existed before a certain date. What is this date?",
    "Écrivez la date avec des chiffres romains et ne mettez pas « ème » (ex : XVII)": "Write the date in Roman numerals and do not add a suffix like “th” (e.g. XVII)",
    "– Le rapport avec les pierres du pont, s'il te plaît ?": "– What's the connection with the stones of the bridge, please?",
    "– Aucun. Je te disais juste que je les avais observées, et que c'était pour ça que je n'étais pas venu…": "– None. I was just telling you that I had been observing them, and that's why I hadn't come…",
    "– Ah génial, donc je vois que tu préfères les pierres du pont à nous. Bon bah alors on va te laisser ici si ça te fait plaisir.": "– Oh great, so I see you prefer the stones of the bridge to us. Well then, we'll leave you here if that makes you happy.",
    "– Oui, mais t'inquiète pas, c'est bien ce que je comptais faire. Bonne fin de journée les copains, je vous enverrai un SMS si vous avez juste pour l'indice.": "– Yes, but don't worry, that's exactly what I was planning to do. Have a good rest of the day, friends, I'll text you if you got it right for the clue.",
    "– … Boussolo, où pourrions-nous aller pour la suite ?": "– … Boussolo, where could we go next?",
    "– Nous allons nous rendre à la fin du pont, à la mairie. Vous y verrez un panneau très intéressant là-bas. Vous pourrez voir ce panneau à votre gauche. Les barrières du pont feront office de repose-bras, ce sera plus pratique pour lire. Normalement, vu que vous êtes des experts, vous n'aurez pas besoin des coordonnées GPS. Mais comme je suis gentil, je vais vous les donner au cas où : ({gps})": "– We are going to the end of the bridge, to the town hall. You will see a very interesting sign there. You will see this sign on your left. The bridge railings will act as armrests, which will be more convenient for reading. Normally, since you are experts, you won't need the GPS coordinates. But as I'm nice, I'll give them to you just in case: ({gps})",
    "– Euh, attendez, je voudrais vous poser une question les copains. Avant d'aller aux panneaux là-bas, est-ce que vous pouvez vous arrêter au milieu du pont et regarder la meunerie au loin ? Est-ce que vous voyez les petits symboles noirs ? Eh bien, est-ce que vous pourriez les compter pour moi ?": "– Uh, wait, I'd like to ask you a question, friends. Before going to the signs over there, can you stop in the middle of the bridge and look at the mill in the distance? Do you see the little black symbols? Well, could you count them for me?",
    "Écrivez le nombre avec un chiffre (ex : 0)": "Write the number as a digit (e.g. 0)",
    "– Merci pour la réponse à ma question. Maintenant on va pouvoir aller devant la mairie pour lire le panneau.": "– Thanks for the answer to my question. Now we can go to the front of the town hall to read the sign.",

    /* --- Étape 17 (Q14 + Q15) --- */
    "– Oui, et c'est moi qui vais vous en parler. Le couvent est un bâtiment religieux et celui-ci semble avoir été construit en 1397. Il est admis au chapitre de la province de Touraine en 1400. Le fonctionnement et le nombre des frères demeurent inconnus… Maintenant, c'est l'heure de la question : je voudrais savoir en quelle année la totalité du couvent couvrait une superficie d'environ 8 000 m² ?": "– Yes, and I'm the one who will tell you about it. The convent is a religious building and this one seems to have been built in 1397. It was admitted to the chapter of the province of Touraine in 1400. How it operated and the number of friars remain unknown… Now it's question time: I'd like to know in what year the whole convent covered an area of about 8,000 m²?",
    "Écrivez la date avec des chiffres (ex : 1272)": "Write the year in digits (e.g. 1272)",
    "– Et bah, il était précis ton récit… mais bonne question ! Je me demande bien quelle est la réponse, chers explorateurs. J'espère que vous avez trouvé la bonne réponse. Bon, ce n'est pas tout ça, mais on arrive presque à la fin et ça fait quelques temps qu'on est dessus, donc on va peut-être essayer d'accélérer le pas ! Alors, pas de blabla… Boussolo, où va-t-on cette fois ?": "– Well, your story was detailed… but good question! I wonder what the answer is, dear explorers. I hope you found the right answer. Anyway, we're almost at the end and we've been at it for a while, so maybe we should try to pick up the pace! So, no chit-chat… Boussolo, where do we go this time?",
    "– C'est part...": "– Here we g…",
    "– Ah ! Boussolo, attends ! Je viens de voir qu'à côté de la grande porte bleue de la mairie, située à l'angle de la rue, se trouve le blason de Vivonne. Saurais-tu retrouver les deux couleurs de ce blason parmi la liste suivante ? (Cochez les bonnes réponses)": "– Ah! Boussolo, wait! I just saw that next to the big blue door of the town hall, at the corner of the street, there is Vivonne's coat of arms. Could you find the two colours of this coat of arms in the following list? (Tick the right answers)",
    "🔵 Bleu": "🔵 Blue",
    "🔴 Rouge": "🔴 Red",
    "🟢 Vert": "🟢 Green",
    "⚫ Gris": "⚫ Grey",
    "🟡 Jaune": "🟡 Yellow",
    "🟣 Violet": "🟣 Purple",
    "– Bon maintenant vous avez répondu à ma question boussolo tu peux nous dire où aller !": "– Right, now you have answered my question, Boussolo, you can tell us where to go!",

    /* --- Étape 18 (Q16) --- */
    "– Merci, Boussolo. Avant de passer à la question, écoutez bien ce que je vais vous dire : cette venelle reliait par le passé la Basse Rue à l'église et à la chapelle du château, qui n'existe plus aujourd'hui. Jadis, on utilisait ce chemin pour conduire les prisonniers vers les prisons du château. Maintenant, c'est l'heure de la question : quel est le deuxième nom de la Venelle de Saint-Michel ?": "– Thank you, Boussolo. Before moving on to the question, listen carefully to what I'm about to say: in the past, this alley linked the Basse Rue to the church and the château chapel, which no longer exists today. In the old days, this path was used to take prisoners to the château prisons. Now it's question time: what is the second name of the Venelle de Saint-Michel?",
    "- Le passage des condamnés.": "- The passage of the condemned.",
    "- Le passage des prisonniers.": "- The passage of the prisoners.",
    "- Le passage des animaux.": "- The passage of the animals.",
    "- Le passage des morts.": "- The passage of the dead.",
    "Écrivez la lettre en majuscule ex : W": "Write the letter in capitals, e.g. W",
    "– Et bah, ça fait un sacré descriptif, dis donc ! Si tu ne nous avais pas posé la question, on aurait presque pu ne pas lire le panneau… En tout cas, je vais laisser nos explorateurs et chercheurs trouver la réponse à ma place, car moi je n'ai pas trouvé, personnellement… Boussolo, peux-tu nous dire où aller pour la prochaine étape ?": "– Well, that's quite a description! If you hadn't asked us the question, we could almost have skipped reading the sign… Anyway, I'll let our explorers and researchers find the answer in my place, because personally I didn't find it… Boussolo, can you tell us where to go for the next stage?",
    "– Oui bien sûr, avec grand plaisir. Maintenant nous allons monter l'impasse et attendre là-haut, en prenant le temps pour ne pas tomber. Cette montée peut être un peu plus raide par endroits, prenez donc votre temps.": "– Yes of course, with great pleasure. Now we are going to climb the dead-end street and wait at the top, taking our time so as not to fall. This climb can be a bit steeper in places, so take your time.",
    "– Pour les personnes en poussette ou qui peuvent difficilement monter les escaliers : passez par le centre. Au niveau de l'église, remontez dans la rue du Château sur votre gauche. En haut, vous devriez voir l'impasse Saint-Michel à votre gauche. (GPS : {gps})": "– For people with a stroller or who have difficulty climbing stairs: go through the town centre. At the church, walk up Rue du Château on your left. At the top, you should see Impasse Saint-Michel on your left. (GPS: {gps})",

    /* --- Étape 19 (Q17) --- */
    "– Elle est intéressante, cette demeure. Je sais que ce n'est pas mon domaine dans cette équipe, mais j'aimerais quand même poser une question à propos de cette maison : je voudrais savoir jusqu'à quelle période cette maison était la demeure du sénéchal de Vivonne ?": "– This residence is interesting. I know it's not my field in this team, but I'd still like to ask a question about this house: I'd like to know until what period this house was the residence of the seneschal of Vivonne?",
    "- Jusqu'à la mort du roi Henri IV.": "- Until the death of King Henry IV.",
    "- Jusqu'à la Révolution française.": "- Until the French Revolution.",
    "- Quand le Sénéchal est mort.": "- Until the Seneschal died.",
    "- Jusqu'en 1560.": "- Until 1560.",
    "– Effectivement, ce n'est pas ton domaine. Mais c'est une bonne question. Ça aurait été plutôt le domaine de Manooris… mais il n'est pas là pour cette aventure.": "– Indeed, it's not your field. But it's a good question. It would have been more Manooris's field… but he isn't here for this adventure.",
    "– HA ! Quand est-ce que t'es arrivé, toi ?!": "– HA! When did you arrive?!",
    "– Là, à l'instant, j'ai assez observé le pont et ses reliefs, ça me suffit.": "– Just now, I've observed the bridge and its details enough, that's enough for me.",
    "– Tu aurais pu prévenir ! Ça ne va pas de faire peur à des gens !": "– You could have warned us! You can't just scare people like that!",
    "– Non, en fait c'est plutôt marrant.": "– No, actually it's rather funny.",
    "– Boussolo, peux-tu nous dire où nous diriger pour l'étape suivante ?": "– Boussolo, can you tell us where to head for the next stage?",
    "– Avec grand plaisir. Vous allez descendre maintenant toute la rue du Château pour arriver devant l'église, puis tourner à droite pour aller devant l'Hôtel Saint-Georges. (GPS : {gps})": "– With great pleasure. You will now walk all the way down Rue du Château to reach the front of the church, then turn right to go to the front of the Hôtel Saint-Georges. (GPS: {gps})",

    /* --- Étape 20 (Q18) --- */
    "– L'emplacement de cette auberge, autrefois appelée la…": "– The location of this inn, formerly called the…",
    "– Ah non, désolé Archiva, mais si on veut avoir les informations, on lit le panneau, tout est écrit dessus ! Viens-en à ta question directement. Je commence à m'impatienter…": "– Oh no, sorry Archiva, but if we want the information, we read the sign; it's all written on it! Get straight to your question. I'm starting to get impatient…",
    "– Bon, OK. Alors je voudrais savoir quelle est la personne qui, en ces lieux, a subtilisé un couteau de cuisine et aiguisé la lame pour assassiner Henri IV.": "– Fine, OK. So I'd like to know who the person is who, in this place, stole a kitchen knife and sharpened the blade to assassinate Henry IV.",
    "– Encore une fois, c'est une drôle de question… On pourrait parler de sujets plus joyeux, je sais pas : la vie peut-être, pour commencer.": "– Once again, that's a strange question… We could talk about happier subjects, I don't know: life maybe, to begin with.",
    "– Ah, je croyais qu'on ne traînait pas, qu'on ne faisait pas de commentaires et qu'on devait se dépêcher ? Bon ben alors, on y va ! Hop, Boussolo, où est-ce qu'on va ?": "– Oh, I thought we weren't dawdling, not making comments and that we had to hurry? Well then, let's go! Come on, Boussolo, where are we going?",
    "– Calmez-vous, on a encore le temps. Mais d'accord, on va avancer. Pour la prochaine étape, il faut aller juste à côté, devant l'église Saint-Georges. À droite de la porte, vous verrez un panneau.": "– Calm down, we still have time. But OK, let's move on. For the next stage, go right next door, to the front of the Saint-Georges church. To the right of the door, you will see a sign.",

    /* --- Étape 21 (Q19) --- */
    "– Pour faire plaisir à Explorax, je vais faire bref sur cette église : à quand remontent les éléments les plus anciens de l'église actuelle ?": "– To please Explorax, I'll keep it short on this church: when do the oldest parts of the current church date from?",
    "– Merci d'avoir été brève sur celle-là, on va pouvoir prendre un peu plus de temps sur la prochaine. Peux-tu nous dire, s'il te plaît, Boussolo, où aller ?": "– Thank you for being brief on that one, we'll be able to take a bit more time on the next one. Can you tell us, please, Boussolo, where to go?",
    "– Bien sûr, reprenons le chemin vers la place du marché. Nous allons nous rendre devant le restaurant Ravaillac et à droite de l'entrée vous verrez normalement un panneau d'information (GPS : {gps}).": "– Of course, let's head back towards the market square. We are going to the front of the Ravaillac restaurant and, to the right of the entrance, you should see an information board (GPS: {gps}).",
    "Ah ! J'oubliais sur votre chemin, sur votre droite vous trouverez également le monument aux morts de Vivonne.": "Ah! I almost forgot: on your way, on your right, you will also find Vivonne's war memorial.",

    /* --- Étape 22 (Q20) --- */
    "– Merci pour la parole, Boussolo. Et je suis contente de poser cette avant-dernière question. La voici : de quel style est la façade de cette maison ?": "– Thanks for giving me the floor, Boussolo. And I'm happy to ask this second-to-last question. Here it is: what style is the façade of this house?",
    "- Le Néogothique": "- Neo-Gothic",
    "- Le style Renaissance": "- Renaissance style",
    "- Le Gothique Rayonnant.": "- Rayonnant Gothic.",
    "- Le gothique flamboyant.": "- Flamboyant Gothic.",
    "– J'espère pour vous que c'est la bonne réponse, car si c'est le cas vous aurez un indice. Puisque c'est quasiment toujours Explorax qui le fait, Boussolo, peux-tu nous dire où aller pour la prochaine étape ?": "– I hope for your sake it's the right answer, because if so you'll get a clue. Since it's almost always Explorax who does it, Boussolo, can you tell us where to go for the next stage?",
    "– Bien sûr, reprenons le chemin vers la place du marché. Nous allons nous rendre à côté de la rivière (le Palais) et lire le panneau d'information, car Écume a une question à vous poser. Elle est déjà venue ici et a lu ce panneau. (Coordonnées GPS : {gps})": "– Of course, let's head back towards the market square. We are going next to the river (le Palais) to read the information board, because Écume has a question for you. She has already been here and read this sign. (GPS coordinates: {gps})",

    /* --- Étape 23 (Q21) --- */
    "– Merci pour la parole, Boussolo. Et je suis ravie de conclure avec cette dernière question notre découverte de Vivonne. Alors voici la question : à quelle altitude le Palais prend-il sa source ?": "– Thanks for giving me the floor, Boussolo. And I'm delighted to conclude our discovery of Vivonne with this last question. So here is the question: at what altitude does the Palais rise?",
    "Écrivez l'altitude en chiffres et sans \"m\" (ex : 122": "Write the altitude in digits, without the \"m\" (e.g. 122",

    /* --- Étape 24 (fin) --- */
    "– Bon et bien, grand merci à vous, cher(s) explorateur(s), de nous avoir accompagnés dans cette aventure. Au plaisir de vous recontacter pour une prochaine expédition ! Il est temps maintenant de nous concerter pour vous donner un indice chacun.": "– Well then, a big thank you, dear explorer(s), for joining us on this adventure. We look forward to contacting you again for a next expedition! It is now time for us to confer and give you one clue each.",
    "– Après concertation, nous avons décidé que si vous avez eu juste à l'intégralité des questions, nous pourrions vous donner directement le trésor caché de Vivonne ».": "– After consultation, we have decided that if you got all the questions right, we could give you Vivonne's hidden treasure directly.",

    /* --- Messages de fin (vivonne.js / adventure.js) --- */
    "– Bravo, vous avez tout juste ! Et donc, pour la réponse à la question : quelle est votre récompense ? Eh bien, la récompense est d'avoir découvert les mystères et les secrets que regorge Vivonne, bien évidemment.": "– Congratulations, you got everything right! And so, to answer the question: what is your reward? Well, the reward is having discovered the mysteries and secrets that Vivonne holds, of course.",
    "Pas besoin de récompense pour se motiver : découvrir Vivonne et ses secrets est déjà une belle récompense ! Mais puisque je suis gentil, voici un badge virtuel à prendre en capture d'écran !": "No need for a reward to stay motivated: discovering Vivonne and its secrets is already a great reward! But since I'm kind, here is a virtual badge to take a screenshot of!",
    "Nous vous souhaitons une magnifique journée, et au plaisir de vous revoir pour d'autres aventures ! D'ailleurs n'hésitez pas à nous laisser un commentaire !": "We wish you a wonderful day, and we hope to see you again for other adventures! By the way, don't hesitate to leave us a comment!",
    "– Ça, c'est dommage… vous n'avez pas tout juste. Voici les questions où vous vous êtes trompés :": "– Oh, that's a pity… you didn't get everything right. Here are the questions you got wrong:",
    "Si vous souhaitez connaître la réponse, je vous laisse le temps de nous donner d'autres réponses…": "If you want to know the answer, I'll give you time to give us other answers…",
    "💬 Laissez-moi un commentaire sur votre aventure !": "💬 Leave me a comment about your adventure!",


    /* ============================================================
     * NOUVEAU PARCOURS (25 questions) — textes ajoutés / mis à jour
     * Les phrases coupées par une balise (<u>...</u>) sont traduites
     * morceau par morceau : chaque morceau a sa propre ligne.
     * ============================================================ */

    /* --- Étape 1 --- */
    "– Oyez, oyez, bonjour à tous ! Aujourd'hui, pour la mission d'aujourd'hui, nous allons nous rendre à Vivonne, sur la place du Champ de Foire. Nous allons explorer cette commune pleine de ressources et de découvertes impressionnantes. Boussolo, à toi de nous dire où nous rendre pour notre première découverte !": "– Hear ye, hear ye, hello everyone! Today, for today's mission, we are heading to Vivonne, to the Place du Champ de Foire. We are going to explore this town full of resources and impressive discoveries. Boussolo, it's up to you to tell us where to go for our first discovery!",

    /* --- Étape 2 (Q1) --- */
    "– C'est une bonne question, Vestigio ! Et pour y répondre, vous trouverez sur la gauche de la façade, à l'angle du chemin, un petit panneau où il y a marqué la réponse.": "– That's a good question, Vestigio! To answer it, you will find on the left of the façade, at the corner of the path, a small sign with the answer written on it.",
    "– Maintenant Boussolo, peux-tu nous dire où nous rendre pour la prochaine étape de notre aventure ?": "– Now Boussolo, can you tell us where to go for the next stage of our adventure?",
    "– Nous allons maintenant": "– We are now heading to",
    "nous rendre à la médiathèque de Vivonne": "the Vivonne media library",
    ": en remontant la rue, en tournant à droite et juste après le parking à droite vous verrez un petit chemin au niveau d'un poteau électrique. Empruntez-le. Vous arriverez sur le parking de la médiathèque, avancez jusqu'à la bâtisse. (Point GPS : {gps})": "– go back up the street, turn right and just after the car park on your right you will see a small path next to an electricity pole. Take it. You will arrive in the media library's car park; walk up to the building. (GPS point: {gps})",

    /* --- Étape 3 (Q2) --- */
    "– C'est une bonne question, Z'édifice ! La réponse se trouve sur le panneau à votre droite quand vous regardez la façade. S'il vous plaît, aidez Z'édifice à trouver la date, sinon il va bouder et ne pas vous donner un indice sur le trésor caché de Vivonne !": "– That's a good question, Z'édifice! The answer is on the sign to your right when you look at the façade. Please help Z'édifice find the date, otherwise he will sulk and won't give you a clue about Vivonne's hidden treasure!",
    "Pour notre prochaine destination": "For our next destination",
    ", rendez-vous à la gare, à l'arrêt de bus. (Point GPS : {gps})": ", go to the station, to the bus stop. (GPS point: {gps})",

    /* --- Étape 4 (Q3) --- */
    "– Attends avant de partir Explorax. Pour la prochaine fois, j'aimerais savoir : combien de stations de bus y a-t-il d'ici à Couhé ? (Aidez-vous du plan de ligne)": "– Wait before you leave, Explorax. For next time, I'd like to know: how many bus stops are there from here to Couhé? (Use the line map to help you.)",
    "– Aidez-nous à trouver la réponse s'il vous plaît en regardant le panneau d'information à côté de la station de bus.": "– Please help us find the answer by looking at the information board next to the bus stop.",
    "– Bien sûr, Explorax !": "– Of course, Explorax!",
    "Pour la prochaine destination": "For the next destination",
    ", nous allons nous rendre au camping municipal en empruntant l'avenue de la Plage. (Point GPS : {gps})": ", we are going to the municipal campsite along Avenue de la Plage. (GPS point: {gps})",

    /* --- Étape 5 (Q4) --- */
    "– Je trouve l'idée de Bivouac noble. S'il vous plaît, aidez-nous à trouver sa date de mort pour pouvoir raconter son histoire et lui rendre hommage. Vous trouverez cette information sur le panneau à côté de l'entrée du camping.": "– I find Bivouac's idea noble. Please help us find his date of death so that we can tell his story and pay tribute to him. You will find this information on the sign next to the campsite entrance.",

    /* --- Étape 6 (Q5) --- */
    "– Attends, on n'a même pas eu le temps de s'amuser ! Pour mettre un peu d'ambiance dans cette équipe, on va faire une énigme. Est-ce que vous voyez le panneau d'information sur les poissons, côté rivière ? Parmi les poissons pêchables, un seul partage son nom avec une discipline olympique où les athlètes doivent franchir une barre en s'aidant d'un long bâton flexible. Quel est ce poisson ?": "– Wait, we haven't even had time to have fun! To liven up this team a little, we're going to do a riddle. Do you see the information board about the fish, on the river side? Among the fish that can be caught, only one shares its name with an Olympic discipline in which athletes must clear a bar with the help of a long flexible pole. In French, this discipline is called « saut à la … »: the missing word is the fish's French name. Which fish is it? (Type its French name, as written on the board.)",
    "– J'espère que vous avez trouvé.": "– I hope you found it.",
    "– S'il te plaît, Boussolo, dis-nous où nous rendre pour": "– Please, Boussolo, tell us where to go for",
    "la prochaine étape": "the next stage",
    "– Même pas besoin de coordonnées GPS cette fois : il suffit tout simplement de traverser le petit pont en bois et de repérer la 2ᵉ pierre à votre droite avec un nombre inscrit. Si vous n'avez pas réussi à le lire, il y a écrit « 179 ».": "– No need for GPS coordinates this time: just cross the little wooden bridge and spot the 2nd stone on your right with a number engraved on it. If you couldn't read it, it says « 179 ».",

    /* --- Étape 7 (Q6) --- */
    "– Parce que moi aussi j'ai envie de poser des questions ! Si on soustrait le chiffre des dizaines au chiffre des unités puis qu'on ajoute le chiffre des centaines, combien obtient-on ?": "– Because I want to ask questions too! If you subtract the tens digit from the units digit and then add the hundreds digit, what do you get?",
    "– C'est une question bizarre, mais d'accord, on accepte le défi.": "– That's a strange question, but all right, we accept the challenge.",
    "– En tout cas, moi, j'ai trouvé la réponse. Boussolo, peux-tu nous dire où nous rendre": "– Anyway, I found the answer. Boussolo, can you tell us where to go",
    "à la prochaine étape ?": "for the next stage?",
    "– Traversez tout le parc, en suivant le chemin, puis montez l'escalier et empruntez la passerelle qui enjambe la rivière. Une fois la passerelle traversée, tournez immédiatement à gauche et traversez le petit pont en pierre pour rejoindre la source Marot (point GPS : {gps}).": "– Cross the whole park, following the path, then go up the stairs and take the footbridge that spans the river. Once you have crossed the footbridge, turn left immediately and cross the small stone bridge to reach the Marot spring (GPS point: {gps}).",

    /* --- Étape 8 (Q7) --- */
    "– Cette source me donne soif… mais d'habitude, j'ai plutôt faim. D'ailleurs, je me demande : il paraît que cette source avait une eau potable. Enfin, en tout cas avant, car apparemment maintenant, elle ne l'est plus. Et donc je me pose la question : est-ce que cette eau était traitée ou bien était-elle naturellement potable ? Pour le découvrir, au bout du pont d'un mètre, à droite, vous verrez un panneau qui parle de la source Marot.": "– This spring makes me thirsty… but usually I'm more hungry. By the way, I wonder: apparently this spring used to have drinking water. Well, at least before, because apparently it no longer does. So I ask myself the question: was this water treated, or was it naturally drinkable? To find out, at the end of the one-metre bridge, on the right, you will see a sign about the Marot spring.",
    "– Maintenant que vous avez répondu à la question de Miam,": "– Now that you have answered Miam's question,",
    "vous pouvez retourner sur le chemin de la passerelle et continuer en tournant à gauche": "you can go back to the footbridge path and continue by turning left",
    ". (Prenez le petit passage (pont) d'1 m qui passe au-dessus du petit ruisseau.) Suivez le chemin, vous arriverez sur un parking de \"tout venant gris\". (Point GPS : {gps})": ". (Take the small passage (bridge), 1 m long, that crosses the little stream.) Follow the path, you will arrive at a car park covered in grey gravel (\"tout venant gris\"). (GPS point: {gps})",

    /* --- Étape 9 (Q8) --- */
    "– Alors là, aucune idée. Les autres, vous avez trouvé la réponse ?": "– Well, no idea at all. Did the rest of you find the answer?",
    "– Ah bah je vois que ça écoute par ici… Laisse tomber ! Boussolo, peux-tu nous indiquer le chemin ?": "– Oh well, I see people are listening around here… Forget it! Boussolo, can you show us the way?",
    "Continuez sur le parking": "Continue across the car park",
    "pour rejoindre la route et prenez à droite en passant sous le pont. Au rond-point, prenez la première sortie (tout droit) et ne traversez pas le pont, car Archiva voulait vous parler de quelque chose. (coordonnées GPS : {gps})": "to reach the road and turn right, going under the bridge. At the roundabout, take the first exit (straight ahead) and do not cross the bridge, because Archiva wanted to talk to you about something. (GPS coordinates: {gps})",

    /* --- Étape 10 (Q9) --- */
    "– Ça y est, nous sommes arrivés. De quoi veux-tu nous parler, Archiva ?": "– Here we are, we've arrived. What do you want to tell us about, Archiva?",
    "– De la légende du gouffre. On raconte que, durant les nuits de tempête, du temps des grandes crues, on entend sortir du fond de la rivière un hurlement venant du « gouffre ». Et cette légende est tirée d'une triste mort… Pouvez-vous retrouver qui est mort dans ce triste accident ?": "– About the legend of the chasm. It is said that, during stormy nights, in the days of the great floods, a howl can be heard coming from the bottom of the river, from the « chasm ». And this legend comes from a sad death… Can you find out who died in this sad accident?",

    /* --- Étape 11 (Q10) --- */
    "– Merci. Maintenant, Boussolo, peux-tu nous dire où nous diriger pour": "– Thank you. Now, Boussolo, can you tell us where to head for",
    "la prochaine étape de notre aventure ?": "the next stage of our adventure?",
    "– Ah, il est sympa ce club de canoë-kayak ! À ce qu'il paraît, on peut faire 3 km, 7 km et 13 km… D'ailleurs les amis, on pourrait aller en faire un de ces quatre !": "– Oh, this canoe-kayak club looks nice! Apparently you can paddle 3 km, 7 km and 13 km… By the way, guys, we could go and try one of these days!",
    "– Je suis d'accord, il a l'air très sympa ce club. Faudrait aller regarder sur leur site internet les prix et autres informations. Comment il s'appelle ce club ?": "– I agree, this club looks really nice. We should check their website for prices and other information. What's the club called?",
    "– Merci. On ira un de ces quatre, ce sera sympa.": "– Thanks. We'll go one of these days, it'll be fun.",

    /* --- Étape 13-2 --- */
    "Poursuivre le parcours !": "Continue the route!",

    /* --- Étape 15 (Q11) --- */
    "– Tu sais très bien pourquoi ! Je suis passionné par les bâtiments et les immeubles, alors j'aime bien faire mon petit carnet où je note un peu tout ce qu'on croise.": "– You know very well why! I'm passionate about buildings and apartment blocks, so I like keeping my little notebook where I write down just about everything we come across.",
    "Pour la prochaine étape": "For the next stage",
    ", nous allons nous rendre juste à côté. Remontez un petit peu la pente qui rejoint la route et vous verrez un panneau sur votre droite. Si vous ne le voyez pas, voici au cas où les coordonnées GPS : ({gps}).": ", we are going just next door. Walk up the slope that joins the road a little way and you will see a sign on your right. If you can't see it, here are the GPS coordinates just in case: ({gps}).",

    /* --- Étape 16 (Q12–Q13) --- */
    "– Ah, coucou ! Je me suis mis à observer les pierres du pont et j'en avais même oublié notre rendez-vous. D'ailleurs, j'ai lu le panneau à côté duquel vous êtes. Et vous savez que j'aime bien vous tester, et que j'adore les ponts : je vais vous faire une énigme.": "– Ah, hello there! I started observing the stones of the bridge and had even forgotten our meeting. By the way, I read the sign you are standing next to. And you know I like testing you, and that I love bridges: I'm going to give you a riddle.",
    "Nous allons nous rendre à la fin du pont, à la mairie": "We are going to the end of the bridge, to the town hall",
    ". Vous y verrez un panneau très intéressant là-bas. Vous pourrez voir ce panneau à votre gauche. Les barrières du pont feront office de repose-bras, ce sera plus pratique pour lire. Normalement, vu que vous êtes des experts, vous n'aurez pas besoin des coordonnées GPS. Mais comme je suis gentil, je vais vous les donner au cas où : ({gps})": ". You will see a very interesting sign there. You will be able to see this sign on your left. The bridge railings will serve as armrests, which will be more convenient for reading. Normally, since you are experts, you won't need the GPS coordinates. But since I'm kind, I'll give them to you just in case: ({gps})",
    "Euh, attendez": "Uh, wait",
    ", je voudrais vous poser une question les copains. Avant d'aller aux panneaux là-bas, est-ce que vous pouvez vous arrêter au milieu du pont et regarder la meunerie au loin ? Est-ce que vous voyez les petits symboles noirs ? Eh bien, est-ce que vous pourriez les compter pour moi ?": ", I'd like to ask you a question, guys. Before going to the signs over there, could you stop in the middle of the bridge and look at the mill in the distance? Do you see the little black symbols? Well, could you count them for me?",

    /* --- Étape 17 (Q14-Q15) --- */
    "– Et bah, il était précis ton récit… mais bonne question ! Je me demande bien quelle est la réponse, chers explorateurs. J'espère que vous avez trouvé la bonne réponse. Bon, ce n'est pas tout ça, mais on arrive presque à la fin et ça fait quelque temps qu'on est dessus, donc on va peut-être essayer d'accélérer le pas ! Alors, pas de blabla… Boussolo, où va-t-on cette fois ?": "– Well, that was a precise account you gave… but good question! I wonder what the answer is, dear explorers. I hope you found the right answer. Right, that's enough of that, but we're almost at the end and we've been at it for a while, so maybe we should try to pick up the pace! So, no waffling… Boussolo, where do we go this time?",
    "– Bon maintenant que vous avez répondu à ma question, Boussolo, tu peux nous dire où aller !": "– Right, now that you have answered my question, Boussolo, can you tell us where to go!",
    "– Okidoki, nous allons maintenant": "– Okey-dokey, we are now heading to",
    "nous rendre à l'impasse Saint-Michel": "the Impasse Saint-Michel",
    " (emprunter la rue de la Mairie) et regarder à gauche sur le mur à l'entrée de l'impasse. Vous y trouverez un panneau. Archiva veut encore vous poser une question. (GPS : {gps})": " (take Rue de la Mairie) and look to the left on the wall at the entrance to the alley. You will find a sign there. Archiva has another question for you. (GPS: {gps})",

    /* --- Étape 18 (Q16) --- */
    "– Maintenant, nous allons": "– Now, we are going to",
    "continuer sur la rue de la Mairie": "continue along Rue de la Mairie",
    "(Ne montez pas l'impasse).": "(Don't go up the alley.)",
    "Au niveau du carrefour, tournez à droite": "At the crossroads, turn right",
    "et vous trouverez un": "and you will find a",
    "panneau": "sign",
    ". Miam a une question pour vous !": ". Miam has a question for you!",

    /* --- Étape 19 (Q17) --- */
    "- Selon l'anecdote d'André Castelot racontée sur le panneau, quel plat local à base d'épinards et d'œufs a-t-on servi à Napoléon à l'Auberge de La Treille ?": "- According to the anecdote by André Castelot told on the sign, which local dish made with spinach and eggs was served to Napoleon at the Auberge de La Treille?",
    "- Une omelette royale.": "- A royal omelette.",
    "- Le farci poitevin.": "- The Poitevin farci.",
    "- Une tourte aux herbes.": "- A herb pie.",
    "- Un gratin du Poitou.": "- A Poitou gratin.",
    "- Oh, de ce que je vois, il a bon goût ce Napoléon !": "- Oh, from what I can see, Napoleon had good taste!",
    "- Tu as mangé Napoléon ?!": "- You ate Napoleon?!",
    ", nous allons": ", we are going to",
    "nous rendre à l'Hôtel Saint-Georges": "the Hôtel Saint-Georges",
    ". Pour ce faire, regardez sur votre droite : vous apercevrez l'église. Allez dans cette direction, et avant l'église, vous trouverez sur votre droite l'Hôtel Saint-Georges que vous repérerez facilement.": ". To get there, look to your right: you will see the church. Go in that direction, and before the church, you will find the Hôtel Saint-Georges on your right, which you will easily spot.",

    /* --- Étape 20 (Q18) --- */
    "– Calmez-vous, on a encore le temps. Mais d'accord, on va avancer.": "– Calm down, we still have time. But all right, let's move on.",
    ", il faut revenir sur vos pas, jusqu'au précédent carrefour et tournez à gauche, avancez jusqu'à tomber sur un grand portail et juste après vous verrez un panneau.": ", you need to retrace your steps to the previous crossroads, turn left, and keep going until you reach a large gate. You will see a sign just beyond it.",

    /* --- Étape 21 (Q19) --- */
    "– Hé oui ! j'ai une question pour vous : cette belle demeure présente de nombreuses ouvertures et un ensemble homogène qui daterait du XVe siècle. Sur combien d'étages s'élève-t-elle ?": "– Yes indeed! I have a question for you: this beautiful residence has numerous openings and a homogeneous ensemble said to date from the 15th century. How many floors does it have?",
    "– Ça va on est encore loin d'un building ! Boussolo, où va-t-on ?": "– Come on, we're still far from a skyscraper! Boussolo, where are we going?",
    "– Merci de me demander Explorax !": "– Thanks for asking, Explorax!",
    "Poursuivez votre chemin": "Keep going",
    "vous arrivez juste à côté d'un parking. Dans les buissons, à votre gauche, se trouve un panneau. Archiva a une question pour vous.": "and you will come to a car park. There is a sign in the bushes on your left. Archiva has a question for you.",

    /* --- Étape 22 (Q20) --- */
    "Voici ma question : Au XVe siècle, cet ancien prieuré a été en grande partie reconstruit dans quel style architectural sur des fondations du XIIe siècle ?": "Here is my question: in the 15th century, this former priory was largely rebuilt in which architectural style, on foundations from the 12th century?",
    "Écrivez le style sans majuscule (1 mot attendu, ex. : renaissance)": "Write the style without a capital letter (1 word expected, e.g.: renaissance). Type the French word; you can copy and paste it here: angevin",
    "– Mais dis donc qu'il faudrait pas des architectes Archiva ? Boussolo, la suite c'est par où ?": "– Hold on, wouldn't we need architects, Archiva? Boussolo, which way next?",
    "Poursuivez votre chemin jusqu'au croisement de la rue des Halles": "Keep going until you reach the crossroads at Rue des Halles",
    "(qui se trouvera sur votre gauche).": "(which will be on your left).",
    "Traversez le passage piéton": "Cross the pedestrian crossing",
    "et, à votre gauche, sur l'un des piliers qui maintient le portail, vous apercevrez un panneau. Archiva a encore une question à vous poser.": "and, on your left, on one of the pillars supporting the gate, you will see a sign. Archiva has another question for you.",

    /* --- Étape 23 (Q21) --- */
    "– Eh oui, c'est encore moi ! Voici ma question : de quelle année à quelle année cette personnalité née à Vivonne a-t-elle fait sa carrière dans l'administration des Finances, en militant notamment aux côtés de Léon Blum ?": "– Yes, it's me again! Here is my question: from which year to which year did this personality born in Vivonne pursue a career in the Finance administration, campaigning notably alongside Léon Blum?",
    "– Une grande carrière dis donc ! Boussolo, quelle est la suite de notre parcours ?": "– What a great career! Boussolo, what's next on our route?",
    "– Eh bien, Explorax, pour répondre à ta question nous allons continuer notre chemin": "– Well, Explorax, to answer your question, we'll continue on our way",
    "en empruntant la rue des Halles": "along Rue des Halles",
    "pour passer devant l'école privée continuez dans cette rue": "past the private school, then keep going along this street",
    "jusqu'au monument aux morts": "until you reach the war memorial",
    "qui se trouvera sur votre droite au bout de la rue.": "which will be on your right at the end of the street.",
    "Un panneau vous y attend": "A sign is waiting for you there",
    "- De 1895 à 1936": "- From 1895 to 1936",
    "- De 1897 à 1938": "- From 1897 to 1938",
    "- De 1896 à 1937": "- From 1896 to 1937",
    "- De 1894 à 1939": "- From 1894 to 1939",

    /* --- Étape 24 (Q22) --- */
    "– Ici même, sur la Place du Marché, s'élevaient jadis les vieilles halles de Vivonne, détruites en 1952. À quelle époque leur construction originelle pouvait-elle être datée ?": "– Right here, on the Place du Marché, once stood the old market halls of Vivonne, demolished in 1952. From what period could their original construction be dated?",
    "– Quel dommage qu'elles aient disparu !": "– What a shame they have disappeared!",
    "Comme on est devant le monument aux morts, profitons-en pour faire une minute de silence en leur hommage.": "Since we're standing in front of the war memorial, let's take a minute of silence in their memory.",
    "Boussolo, on se dirige vers quoi ?": "Boussolo, where are we heading?",
    "Dirigez-vous vers l'église Saint-Georges": "Head toward Saint-Georges Church",
    ", Pour vous y rendre,": ", to get there,",
    "tournez à gauche": "turn left",
    ". Vous y trouverez un panneau avec une nouvelle question.": ". You will find a sign there with a new question.",

    /* --- Étape 25 (Q23) --- */
    "– Alors voici ma question : à quand remontent les éléments les plus anciens de l'église actuelle ?": "– So here is my question: how far back do the oldest elements of the current church date?",
    "– Merci pour cette question Archiva. Boussolo, où va-t-on ?": "– Thanks for this question, Archiva. Boussolo, where are we going?",
    "– Reprenons : nous allons": "– Let's retrace our steps",
    "revenir sur nos pas": "retrace our steps",
    " (en direction du monument aux morts). Continuez jusqu'à apercevoir sur votre": " (toward the war memorial). Keep going until you see on your",
    "gauche le restaurant Ravaillac": "left the Ravaillac restaurant",

    /* --- Étape 26 (Q24) --- */
    "– J'espère pour vous que c'est la bonne réponse. Puisque c'est quasiment toujours Explorax qui le fait, Boussolo, peux-tu nous dire où aller pour": "– I hope for your sake that this is the right answer. Since it's almost always Explorax who does it, Boussolo, can you tell us where to go for",
    "la prochaine étape ?": "the next stage?",
    "– Reprenons le chemin": "– Let's head back",
    "vers la place du marché": "toward the market square",
    ". Nous allons nous rendre": ". We are going",
    "à côté de la rivière": "next to the river",
    " (le Palais) et lire le panneau d'information, car Écume a une question à vous poser. Elle est déjà venue ici et a lu ce panneau. (Coordonnées GPS : {gps})": " (the Palais) and read the information board, because Écume has a question for you. She has been here before and has read this sign. (GPS coordinates: {gps})",

    /* --- Étape 28 --- */
    "– Bon, eh bien, grand merci à vous, cher(s) explorateur(s), de nous avoir accompagnés dans cette aventure. Au plaisir de vous recontacter pour une prochaine expédition ! Il est temps maintenant de nous concerter pour vous donner un indice chacun.": "– Well then, a big thank you, dear explorer(s), for joining us on this adventure. We look forward to contacting you again for another expedition! It is now time for us to confer so that we can each give you a clue.",

    /* --- Textes séparés par la mise en forme HTML du parcours --- */
    "– J'espère que vous avez juste, vous aurez une récompense à la fin de l'aventure.": "– I hope you got it right; you'll receive a reward at the end of the adventure.",
    "– Nous allons maintenant ": "– We will now go",
    "nous rendre à la médiathèque de Vivonne": "to the Vivonne media library",
    ": en remontant la rue, en tournant à droite et juste après le parking à droite": "by going back up the street, turning right, and just after the car park on your right,",
    "vous verrez un petit chemin au niveau d'un ": "you will see a small path next to an",
    "poteau électrique": "electricity pole",
    ". Empruntez-le. Vous arriverez sur le parking de la médiathèque, avancez jusqu'à la bâtisse. (Point GPS : {gps})": ". Take it. You'll reach the media library car park; continue up to the building. (GPS point: {gps})",
    ", nous allons nous rendre juste à côté. ": ", we'll head nearby.",
    "Remontez un petit peu la pente": "Walk a little way up the slope",
    "qui rejoint la route et vous verrez un ": "that leads to the road, where you will see a",
    "panneau sur votre droite": "sign on your right",
    ". Si vous ne le voyez pas, voici au cas où les coordonnées GPS : ({gps}).": ". If you can't find it, here are the GPS coordinates just in case: ({gps}).",
    "– Même pas besoin de coordonnées GPS cette fois : il suffit tout simplement de": "– No GPS coordinates are needed this time: simply",
    "traverser le petit pont en bois et de repérer la 2ᵉ pierre à votre droite": "cross the small wooden bridge and look for the second stone on your right",
    "avec un nombre inscrit.": "with a number written on it.",
    "Si vous n'avez pas réussi à le lire, il y a écrit « 179 ».": "If you couldn't read it, it says \"179\".",
    "Traversez tout le parc": "Cross the whole park",
    ", en suivant le chemin, puis ": ", follow the path, then",
    "montez l'escalier": "go up the stairs",
    " et empruntez la passerelle qui enjambe la rivière. Une fois la passerelle traversée, ": "and take the footbridge over the river. Once across,",
    "tournez immédiatement à gauche": "turn immediately left",
    " et traversez le petit pont en pierre pour rejoindre la source Marot (point GPS : {gps}).": "and cross the small stone bridge to reach the Marot spring (GPS point: {gps}).",
    "Continuez sur le parking": "Continue across the car park",
    " pour rejoindre la route et ": "to reach the road and",
    "prenez à droite en passant sous le pont": "turn right and go under the bridge",
    "Au rond-point": "At the roundabout",
    ", prenez la première sortie (tout droit) et ": ", take the first exit (straight ahead) and",
    "ne traversez pas le pont": "do not cross the bridge",
    ", car Archiva voulait vous parler de quelque chose. (coordonnées GPS : {gps})": ", because Archiva wanted to talk to you. (GPS coordinates: {gps})",
    "– Bien sûr, tout de suite. ": "– Of course, right away.",
    "Nous allons nous rendre à l'autre bout du parc": "We will head to the other end of the park",
    ". Au niveau du parking qui se trouve devant la maison noble de Vivonne (« le château »). ": ", at the car park in front of Vivonne's noble house (\"the château\").",
    "Au bout du parking": "At the far end of the car park",
    ", vous verrez normalement un ": ", you should see a",
    "panneau d'affichage": "notice board",
    ", Z'édifice veut vous poser une question. (Voici les coordonnées GPS : {gps})": ", Z'édifice has a question for you. (GPS coordinates: {gps})",
    "– Merci pour la réponse à ma question. Maintenant on va pouvoir aller ": "– Thanks for answering my question. Now we can go",
    "devant la mairie": "to the town hall",
    " pour lire le panneau.": "to read the sign.",
    "Voici ma question : Au XVe siècle, dans quel style architectural, cet ancien prieuré a été reconstruit ?": "Here is my question: in the 15th century, in which architectural style was this former priory rebuilt?",
    "Écrivez le style (1 mot attendu, ex. : renaissance)": "Enter the style in French (one word, lowercase; e.g. angevin).",
    "– Ici même, sur la Place du Marché, s'élevaient jadis les vieilles halles de Vivonne, détruites en 1952. À quel siècle leur construction originelle pouvait-elle être datée ?": "– The old market halls of Vivonne once stood right here on Place du Marché. They were demolished in 1952. Which century might they originally have been built in?",
    "– Alors voici ma question : à quel siècle, remontent les éléments les plus anciens de l'église actuelle ?": "– Now, here's my question: which century do the oldest parts of the current church date back to?",
};

/* ============================================================
 * 3b) PAGE D'INFORMATIONS DE CELLE-LÉVESCAULT  (/celle-levescault/index.html)
 *     (les textes déjà présents dans la section 3 sont réutilisés)
 * ============================================================ */
const INFO_CELLE = {
    "Jeu de piste gratuit à Celle-Lévescault (Vienne) : 15 énigmes sur 1,5 km, des lavoirs au pont médiéval jusqu'à la tour de guet. Environ 1 h, à faire en famille.": "Free treasure hunt in Celle-Lévescault (Vienne, France): 15 riddles along 1.5 km, from the wash houses to the medieval bridge and the watchtower. About 1 hour, fun for the whole family.",
    "Aventure à Celle-Lévescault": "Adventure in Celle-Lévescault",
    "Bienvenue à Celle-Lévescault ! Préparez-vous à une superbe promenade à travers tout le village, de la mairie jusqu'à la tour de guet. En chemin, vous traverserez le grand parc, longerez la Vonne, apercevrez le Château de Cellevezais et déchiffrerez des indices cachés. Que vous soyez là pour relever les défis de nos compagnons de route ou pour explorer la commune, cette quête est faite pour vous ! Ouvrez bien les yeux et que l'aventure commence !": "Welcome to Celle-Lévescault! Get ready for a superb walk through the whole village, from the town hall to the watchtower. Along the way, you will cross the big park, walk along the Vonne, catch a glimpse of the Château de Cellevezais and decipher hidden clues. Whether you are here to take on the challenges of our travelling companions or to explore the town, this quest is made for you! Keep your eyes open and let the adventure begin!",
    "Parking de la mairie (GPS : {gps})": "Town hall car park (GPS: {gps})",
    "1h": "1 hour",
    "5.5/10 : 15 énigmes sont présentes à l'intérieur de l'aventure de Celle-Lévescault.": "5.5/10: there are 15 riddles inside the Celle-Lévescault adventure.",
    "🗺 Voir le parcours": "🗺️ View the route",
    "Accessible en fauteuil roulant (Accompagnateur fortement recommandé)": "Wheelchair accessible (companion strongly recommended)",
    "Chercher les panneaux d'informations, ils vous seront très utiles pour les énigmes.": "Look for the information boards, they will be very useful for the riddles.",
    "🕵 Équipe d'exploration – Celle-Lévescault": "🕵️ Exploration Team – Celle-Lévescault",
};

/* ============================================================
 * 4b) AVENTURE DE CELLE-LÉVESCAULT  (/celle-levescault/aventure.html)
 *     Les noms des personnages et les réponses restent en français.
 * ============================================================ */
const AVENTURE_CELLE = {
    "– Oyé oyé, bonjour à tous ! Aujourd'hui, pour cette mission, nous allons nous rendre à Celle-Lévescault, sur le parking de la mairie (GPS : {gps}).": "– Hear ye, hear ye, hello everyone! Today, for this mission, we are going to Celle-Lévescault, to the town hall car park (GPS: {gps}).",
    "Nous allons explorer cette commune pleine de mystères et de découvertes.": "We are going to explore this town full of mysteries and discoveries.",
    "– J'ai comme une impression de déjà-vu…": "– I have a feeling of déjà vu…",
    "– C'est normal, c'est la deuxième mission qu'on fait entre copains. Boussolo, peux-tu regarder sur la carte que je t'avais donnée où aller pour la première étape de notre superbe aventure ?": "– That's normal, it's the second mission we're doing together as friends. Boussolo, can you look at the map I gave you to see where to go for the first stage of our superb adventure?",
    "– Alors attends, je regarde tout de suite…": "– Wait, let me check right away…",
    "Euh... Explorax... ?": "Um... Explorax... ?",
    "– Quoi ?! Tu as perdu la carte ?! J'espère que c'est une blague... ou que ça n'a rien à voir !": "– What?! You lost the map?! I hope this is a joke... or that it doesn't matter!",
    "– À vrai dire, si… je l'ai perdue.": "– Actually, yes… I lost it.",
    "– Mais enfin, Boussolo ! C'était la carte de toute l'aventure !": "– But really, Boussolo! It was the map of the whole adventure!",
    "– Oui, mais j'avais prévu le coup. J'ai tout sauvegardé sur mon téléphone.": "– Yes, but I had planned for that. I saved everything on my phone.",
    "– Ah, je vois que tu es prévoyant !": "– Ah, I see you think ahead!",
    "– Hé hé ! Je suis toujours prévoyant. Bon, maintenant qu'on a retrouvé la carte du parcours, on va pouvoir commencer. Nous pourrions aller rue de la Renaudette que vous trouverez enface du grand paking de l'école. Monter jusqu'à la moitié de la rue. Sur la maison de gauche, vous verrez un panneau (GPS : {gps}).": "– Hehe! I always think ahead. Well, now that we've found the route map again, we can get started. We could go to Rue de la Renaudette, which you will find opposite the big school car park. Go up to the middle of the street. On the house on the left, you will see a sign (GPS: {gps}).",
    "– Très bien ! Espérons simplement que ton téléphone aura assez de batterie... En route pour notre première découverte !": "– Very well! Let's just hope your phone has enough battery... On to our first discovery!",
    "– Mais oui, forcément qu'il a de la batterie, j'ai prévu le coup ! Manooris, tu peux poser ta question !": "– Of course it has battery, I planned ahead! Manooris, you can ask your question!",
    "– Merci beaucoup ! Je pense que le panneau à gauche sera parfait. J'aimerais savoir en quelle année cette maison est tombée en ruine ?": "– Thank you very much! I think the sign on the left will be perfect. I would like to know in what year this house fell into ruin?",
    "– Une enquête digne de Sherlock Holmes ! J'espère que nos aventuriers auront trouvé la réponse à cette question, car depuis la dernière aventure, nous avons décidé que si vous avez tout juste, vous obtiendrez un magnifique badge ! Boussolo, peux-tu... Hop hop !": "– An investigation worthy of Sherlock Holmes! I hope our adventurers found the answer to this question, because since the last adventure we have decided that if you get everything right, you will get a magnificent badge! Boussolo, can you... Hop hop!",
    "– Attends ! Je voudrais, en tant que spécialiste des textes anciens, que vous regardiez la boîte aux lettres à gauche de la porte. Dessus, il y a des chiffres romains. Si vous me dites à quel nombre correspondent ces chiffres romains, peut-être obtiendrez-vous le badge. Si vous ne connaissez pas les chiffres romains, voici une aide :": "– Wait! As a specialist in ancient texts, I would like you to look at the mailbox to the left of the door. On it there are Roman numerals. If you tell me which number these Roman numerals correspond to, maybe you will get the badge. If you don't know Roman numerals, here is some help:",
    "– Laisse-moi t'aider à déchiffrer ces écritures anciennes ! Voici mon précieux grimoire pour maîtriser les secrets des chiffres romains :": "– Let me help you decipher these ancient writings! Here is my precious grimoire to master the secrets of Roman numerals:",
    "AIDE-MÉMOIRE : LES CHIFFRES ROMAINS (JUSQU'À 49)": "CHEAT SHEET: ROMAN NUMERALS (UP TO 49)",
    "1. Les 3 valeurs de base :": "1. The 3 basic values:",
    "2. Les 3 Règles d'Or :": "2. The 3 Golden Rules:",
    "L'Addition :": "Addition:",
    "Une petite valeur placée APRÈS une grande s'ajoute.": "A small value placed AFTER a large one is added.",
    "-> Exemple : VI = 5 + 1 = 6 | XII = 10 + 2 = 12": "-> Example: VI = 5 + 1 = 6 | XII = 10 + 2 = 12",
    "La Soustraction :": "Subtraction:",
    "Une petite valeur placée AVANT une grande se soustrait.": "A small value placed BEFORE a large one is subtracted.",
    "-> Exemple : IV = 5 - 1 = 4 | IX = 10 - 1 = 9": "-> Example: IV = 5 - 1 = 4 | IX = 10 - 1 = 9",
    "La Répétition :": "Repetition:",
    "On ne répète JAMAIS une lettre plus de 3 fois de suite.": "A letter is NEVER repeated more than 3 times in a row.",
    "-> Exemple : 4 s'écrit IV (et non IIII). La lettre V ne se répète jamais.": "-> Example: 4 is written IV (not IIII). The letter V is never repeated.",
    "Mon astuce :": "My tip:",
    "Pour lire un nombre, décompose-le simplement de gauche à droite !": "To read a number, simply break it down from left to right!",
    "-> Exemple : XXXIV = XXX (30) + IV (4) = 34.": "-> Example: XXXIV = XXX (30) + IV (4) = 34.",
    "Écrivez le nombre en chiffres (ex : 6)": "Write the number in digits (e.g. 6)",
    "– Une question digne de tes talents, Étymo ! Bon, maintenant nous allons là où Boussolo nous porte. Boussolo, dis-nous où nous diriger ?": "– A question worthy of your talents, Étymo! Well, now we're going where Boussolo leads us. Boussolo, tell us where to head?",
    "– Merci pour la parole ! Maintenant, vous pouvez continuer de monter la rue et arriver au lavoir. Voici, dans le doute, les coordonnées GPS même si, normalement, vous n'en avez pas besoin : {gps}": "– Thanks for the floor! Now you can keep walking up the street and reach the wash-house. Just in case, here are the GPS coordinates, even though normally you won't need them: {gps}",
    "– Tiens, salut les copains !": "– Hey, hi friends!",
    "– Z'édifice ? Qu'est-ce que tu fais ici ? Tu n'étais pas censé être occupé à observer les différents éléments des petites villes et villages ?": "– Z'édifice? What are you doing here? Weren't you supposed to be busy observing the different features of small towns and villages?",
    "– Effectivement c'est le cas, mais vous, vous n'étiez pas censés être à Lusignan ?": "– Indeed, that's the case, but weren't you supposed to be in Lusignan?",
    "– Non, ça ce n'est pas prévu pour le moment ! Aujourd'hui on est ici pour une ou deux heures, on compte passer devant plein de bâtiments et d'éléments de Celle-Lévescault. Tu veux nous rejoindre ?": "– No, that's not planned for now! Today we're here for an hour or two, and we plan to pass by lots of buildings and features of Celle-Lévescault. Do you want to join us?",
    "– Oui, avec plaisir ! Tiens, maintenant que je fais partie de l'équipe de Celle-Lévescault, je vais vous poser une question : en tout, combien y a-t-il de lavoirs dans le bourg de Celle-Lévescault (ce lavoir compris) ? Pour répondre à cette question, vous pouvez lire le panneau à gauche du lavoir.": "– Yes, with pleasure! Well, now that I'm part of the Celle-Lévescault team, I'll ask you a question: in total, how many wash-houses are there in the village of Celle-Lévescault (including this one)? To answer this question, you can read the sign to the left of the wash-house.",
    "– Personnellement, moi, je n'ai pas envie de lire le panneau, je vous laisse faire ! Mais maintenant que vous avez répondu à la question de Z'édifice, on va pouvoir avancer. Boussolo, peux-tu nous dire où nous diriger pour la prochaine étape de cette aventure ?": "– Personally, I don't feel like reading the sign, I'll leave that to you! But now that you've answered Z'édifice's question, we can move on. Boussolo, can you tell us where to head for the next stage of this adventure?",
    "– Et c'est parti pour la suite de l'aventure ! Nous allons maintenant continuer tout droit dans la rue et, normalement, à droite de la porte en bois sur votre gauche, vous apercevrez un panneau qui intéressera probablement Archiva...": "– And off we go for the next part of the adventure! We will now keep going straight along the street and, normally, to the right of the wooden door on your left, you will see a sign that will probably interest Archiva...",
    "– Effectivement, ça m'intéresse ! Donc je vais tout de suite vous poser une question : en quelle année Sœur Anne ouvrit-elle une école libre à Celle-Lévescault ?": "– Indeed, it interests me! So I'll ask you a question right away: in what year did Sister Anne open a private school in Celle-Lévescault?",
    "– Ah, je vois qu'il faut que tu complètes tes archives !": "– Ah, I see you need to complete your archives!",
    "– Non, pas besoin ! Je connais déjà la réponse, mais il faut donner un peu de challenge à nos aventuriers. Mais pour eux, ça doit être de la tarte !": "– No, no need! I already know the answer, but we have to give our adventurers a bit of a challenge. But for them, it should be a piece of cake!",
    "– Tu sais que tu me donnes faim... Bref, je m'égare. Nous allons maintenant demander à Boussolo de nous indiquer le chemin pour aller à notre prochaine étape...": "– You know you're making me hungry... Anyway, I'm digressing. Now let's ask Boussolo to show us the way to our next stage...",
    "– Alors...": "– So...",
    "– Oui ? Qu'est-ce que tu as, un problème ?": "– Yes? What's wrong, is there a problem?",
    "– À vrai dire, je n'ai plus de batterie... mais je suis prévoyant ! J'ai une batterie de secours, donc tout va bien.": "– Actually, I have no battery left... but I plan ahead! I have a backup battery, so everything is fine.",
    "– Déjà ?!": "– Already?!",
    "– Oui... j'avais oublié de charger mon téléphone. Mais la batterie de secours, elle, est chargée ! Bon, maintenant nous pouvons continuer tout droit et tourner à droite au niveau de la maison au numéro 1 (dans la rue au sens interdit). Suivez le chemin et, au bout, vous arriverez à la boulangerie. À gauche de celle-ci, vous pourrez voir un autre lavoir (vous savez donc qu'il y en a au moins deux !). Juste à côté se trouve un panneau, et je crois qu'il intéresse particulièrement Z'édifice. Voici les coordonnées GPS : {gps}.": "– Yes... I had forgotten to charge my phone. But the backup battery is charged! Well, now we can continue straight on and turn right at the house at number 1 (in the street with the no-entry sign). Follow the path and at the end you will reach the bakery. To the left of it, you will see another wash-house (so you know there are at least two!). Right next to it is a sign, and I think it particularly interests Z'édifice. Here are the GPS coordinates: {gps}.",
    "– Ah, le lavoir de la boulangerie ! Quel magnifique travail. Lisez attentivement le panneau pour répondre à ma question : pour quelle raison le lavoir a-t-il été créé ?": "– Ah, the bakery's wash-house! What magnificent work. Read the sign carefully to answer my question: for what reason was the wash-house built?",
    "– Pour proliférer les moustiques.": "– To breed mosquitoes.",
    "– Lutter contre la saleté.": "– To fight dirt.",
    "– Lutter contre le manque d'hygiène dans le milieu du 19ème siècle.": "– To fight the lack of hygiene in the mid-19th century.",
    "– Lutter contre les mauvaises odeurs qui régnaient.": "– To fight the bad smells that prevailed.",
    "Écrivez la lettre correspondante (ex : P)": "Write the matching letter (e.g. P)",
    "– C'est une bonne quest...": "– That's a good ques...",
    "– Attends ! Avant de partir, je voudrais poser une deuxième question car juste à droite du lavoir, j'ai repéré une meule et un panneau, et je voudrais vous poser une deuxième question : combien d'huileries Celle-Lévescault possédait-elle jusqu'aux années 1940 ?": "– Wait! Before we leave, I'd like to ask a second question, because just to the right of the wash-house I spotted a millstone and a sign: how many oil mills did Celle-Lévescault have until the 1940s?",
    "– Merci de m'avoir coupé la parole, ça fait toujours plaisir... Bref, merci pour cette question pertinente Z'édifice. Nous allons pouvoir continuer. Boussolo, peux-tu nous dire où aller ?": "– Thanks for cutting me off, it's always a pleasure... Anyway, thank you for that relevant question, Z'édifice. We can carry on. Boussolo, can you tell us where to go?",
    "– Oui bien sûr ! Nous allons maintenant monter le petit chemin à notre gauche avec les escaliers, puis tourner à gauche. Vous arriverez en bas de la rue, au niveau de l'église. GPS : {gps}.": "– Yes, of course! We will now go up the small path on our left with the steps, then turn left. You will arrive at the bottom of the street, by the church. GPS: {gps}.",
    "– Si l'un de nos aventuriers est une personne à mobilité réduite, vous pouvez tout simplement descendre la grand rue (la rue principale) et vous arriverez également à l'église.": "– If one of our adventurers has reduced mobility, you can simply go down the high street (the main street) and you will also arrive at the church.",
    "– Pourquoi quelqu'un a une énigme ici ? Personnellement, j'en ai aucune !": "– Why does someone have a riddle here? Personally, I don't have any!",
    "– Bah moi j'en ai une ! Je fais quand même partie intégrante de l'équipe, moi aussi j'ai droit à ma part !": "– Well, I do! I'm an integral part of the team too, I'm entitled to my share!",
    "– Bien évidemment ! Alors vas-y, pose ta question, nous sommes tout ouïe !": "– Of course! So go ahead, ask your question, we're all ears!",
    "– Comme vous le savez, j'adore tout ce qui est orientation. Donc je vais vous poser cette question : regardez bien tout en haut de l'église, vous apercevrez une girouette. Quel animal représente cette girouette ?": "– As you know, I love everything to do with orientation. So I'll ask you this question: look carefully at the very top of the church, you will see a weathervane. What animal does this weathervane represent?",
    "– un lapin.": "– a rabbit.",
    "– un chat.": "– a cat.",
    "– un cheval.": "– a horse.",
    "– un coq.": "– a rooster.",
    "– un cochon.": "– a pig.",
    "– Bah c'est évident, c'est un cochon ! Tout le monde sait que les cochons adorent voler face au vent pour indiquer le nord !": "– Well, it's obvious, it's a pig! Everybody knows pigs love to fly facing the wind to point north!",
    "– Mais qu'est-ce que tu racontes ? Tu trouves que la girouette a une tête de cochon ?": "– What are you talking about? Do you think the weathervane has a pig's head?",
    "– Oh bah ça va, on n'a même plus le droit de rigoler !": "– Oh come on, we're not even allowed to joke anymore!",
    "– T'appelles ça une blague ? Personnellement, je n'ai pas trouvé ça drôle.": "– You call that a joke? Personally, I didn't find it funny.",
    "– Oui, c'était nul. Ça ne vaut même pas une tente.": "– Yes, it was lame. It's not even worth a tent.",
    "– Même en remontant les archives, je ne trouverais pas de blague plus nulle.": "– Even digging through the archives, I wouldn't find a lamer joke.",
    "– Même en étudiant 27 683 langues, je n'avais jamais vu une blague aussi nulle.": "– Even after studying 27,683 languages, I had never seen such a lame joke.",
    "– Même les manoirs sont effrayés par une telle blague, et les fantômes se noient dans l'ennui.": "– Even manors are frightened by such a joke, and ghosts are drowning in boredom.",
    "– Même mon compost recycle de meilleures vannes.": "– Even my compost recycles better jokes.",
    "– Oui oui, c'est bon, j'ai compris, j'arrête ma carrière d'humoriste ! On va plutôt rester sur l'exploration... Donc Boussolo, peux-tu nous dire où nous diriger pour la prochaine étape s'il te plaît ?": "– Yes yes, okay, I get it, I'm ending my career as a comedian! Let's stick to exploring instead... So Boussolo, can you tell us where to head for the next stage, please?",
    "– Je sais même pas comment t'as fait pour la commencer, ta carrière d'humo...": "– I don't even know how you managed to start it, your comedian career...",
    "– Pardon ?! Je crois que j'ai mal entendu ! Bref, bref, oublions... Donc vas-y, finis ta phrase.": "– Excuse me?! I think I misheard! Anyway, anyway, let's forget it... So go ahead, finish your sentence.",
    "– Je disais donc que maintenant, nous allons nous rendre au monument aux morts juste en bas de la rue. Donc pour s'y rendre, nous allons descendre la rue et vous le trouverez sur votre gauche. Voici le GPS : {gps}.": "– I was saying that we will now go to the war memorial just down the street. To get there, we go down the street and you will find it on your left. Here is the GPS: {gps}.",
    "– Bon, j'aimerais poser une question, ensuite nous ferons une petite minute de silence pour tous ces gens partis rejoindre le ciel. Donc je vais commencer : est-ce que vous voyez la branche qui est sculptée ici ? Si c'est le cas, pouvez-vous me dire de quelle espèce est cette branche ?": "– Well, I'd like to ask a question, then we'll hold a short minute of silence for all those who have gone to join the sky. So I'll begin: do you see the branch that is carved here? If so, can you tell me which species this branch is?",
    "– Le houx": "– Holly",
    "– Le laurier": "– Laurel",
    "– Le sapin": "– Fir",
    "– Le chêne": "– Oak",
    "– Petite information : cette branche représente le symbole de l'immortalité. Une fois la minute de silence terminée, Boussolo, où allons-nous ?": "– A little piece of information: this branch is the symbol of immortality. Once the minute of silence is over, Boussolo, where are we going?",
    "– Bien sûr, nous irons juste après derrière la mairie. Pour s'y rendre, traversez la route et prenez le petit chemin à droite. Une fois dans ce petit chemin, à votre droite, vous apercevrez un panneau et je crois que Écolo, qui n'a jamais posé de question jusqu'à présent, a une idée. Voici le GPS : {gps}.": "– Of course, right after this we'll go behind the town hall. To get there, cross the road and take the small path on the right. Once on that small path, on your right, you will see a sign and I think Écolo, who has never asked a question so far, has an idea. Here is the GPS: {gps}.",
    "La minute est passée. (suivant)": "The minute is over. (next)",
    "– Et oui, effectivement j'ai une idée ! La commune a réalisé un vaste projet pour améliorer notre cadre de vie et mieux accueillir les visiteurs, tout en respectant l'environnement. Parmi tout ça, il y a eu 3 différents volets du projet : citez-m'en un !": "– And yes, indeed I have an idea! The town carried out a large project to improve our living environment and welcome visitors better, while respecting the environment. Among all this, the project had 3 different parts: name one of them!",
    "– La pose d'une passerelle enjambant la Vonne.": "– The installation of a footbridge spanning the Vonne.",
    "– La création D'un espace végétal à côté du parc.": "– The creation of a green space next to the park.",
    "– Parfumer les rues.": "– Perfuming the streets.",
    "– Mettre des poubelles à tri partout.": "– Putting sorting bins everywhere.",
    "– Personnellement je trouve ça très simple, c'est écrit en énorme sur le panneau.": "– Personally I find it very simple, it's written in huge letters on the sign.",
    "– Oui oui, mais en attendant, les cochons, ça n'aime pas voler.": "– Yes yes, but in the meantime, pigs don't like flying.",
    "– Est-ce que c'était vraiment la peine de remettre ça sur la table... Bon, laissons tomber cette histoire. J'avais dit que j'arrêtais ma carrière d'humoriste. Donc maintenant, nous allons pouvoir nous diriger vers l'étape suivante, si je ne me trompe pas, c'est le parc. N'est-ce pas Boussolo ?": "– Was it really necessary to bring that up again... Well, let's drop this story. I said I was ending my career as a comedian. So now we can head to the next stage, if I'm not mistaken, it's the park. Isn't it, Boussolo?",
    "– Exact ! Nous allons maintenant pouvoir nous diriger vers le parc. Continuez sur le chemin et tournez à droite une fois arrivé(s) au niveau de l'école. Faites attention où vous marchez, car vous tomberez probablement sur des cerises tombées de l'arbre si elles sont trop mûres. Une fois cela fait, continuez tout droit, suivez le chemin et empruntez la passerelle en bois. Il y aura un croisement avec des escaliers d'un côté et une rampe de l'autre. Empruntez les escaliers (si l'un de nos aventuriers est une personne à mobilité réduite, vous pouvez tout simplement passer par la gauche, cela reviendra au même). Ensuite, traversez l'herbe pour arriver au niveau de 2 statues sur votre droite. Vous les apercevrez normalement juste à côté d'une pente qui mène dans l'eau. Voici les coordonées : {gps}": "– Exactly! We can now head to the park. Continue along the path and turn right when you reach the school. Watch where you walk, because you will probably come across cherries fallen from the tree if they are too ripe. Once that's done, continue straight on, follow the path and take the wooden footbridge. There will be a crossing with stairs on one side and a ramp on the other. Take the stairs (if one of our adventurers has reduced mobility, you can simply go left, it comes to the same thing). Then cross the grass to reach 2 statues on your right. You will normally see them right next to a slope that leads into the water. Here are the coordinates: {gps}",
    "– Hé, salut les gars ! Qu'est-ce que vous faites ici ? Vous n'étiez pas censés arriver un peu plus tard ? Je peux me joindre à vous, même si ce n'était pas prévu ?": "– Hey, hi guys! What are you doing here? Weren't you supposed to arrive a little later? Can I join you, even though it wasn't planned?",
    "– Non, c'était l'heure prévue ! Mais il n'y a pas de problème, vas-y, tu peux venir. Boussolo nous a conseillé de venir ici. C'est que tu avais une idée en tête, ou tu voulais juste nous montrer les sculptures ?": "– No, it was the planned time! But no problem, go ahead, you can come. Boussolo advised us to come here. Did you have something in mind, or did you just want to show us the sculptures?",
    "– Non, c'était juste pour les montrer. Mais Coupole, tu as peut-être une idée, toi qui adores l'art et la sculpture ?": "– No, it was just to show them. But Coupole, maybe you have an idea, you who love art and sculpture?",
    "– Effectivement, j'ai une idée ! Mais d'abord, je dois vous raconter quelque chose : il paraît que des élèves de CE2, CM1 et CM2 ont sculpté et peint ces sculptures ! Donc, je voudrais savoir en quelle année, et surtout à quelle date ils l'ont fait. Pour le découvrir, fouillez un petit peu autour des statues, c'est écrit... Si vous avez besoin d'un peu d'aide, cliquez sur le 🔎 pour un indice !": "– Indeed, I have an idea! But first, I have to tell you something: it seems that pupils in CE2, CM1 and CM2 (ages 8 to 11) sculpted and painted these sculptures! So I would like to know in what year, and above all on what date, they did it. To find out, search around the statues a little, it's written there... If you need a little help, click on the 🔎 for a hint!",
    "– Cherchez bien sur le socle des statues, la date y est gravée !": "– Look carefully on the base of the statues, the date is engraved there!",
    "– novembre 1998": "– November 1998 = Novembre 1998 in French",
    "– Juillet 1990": "– July 1990 juillet 1990 in French",
    "– Janvier 1990": "– January 1990 janvier 1990 in French",
    "– Juin 1990": "– June 1990 juin 1990 in French",
    "– Moi, j'ai déniché la date personnellement ! Elle est bien cachée... Bon, maintenant, nous allons continuer notre péripétie. Boussolo, peux-tu nous dire où notre quête d'aventuriers nous emmènera ?": "– I found the date myself! It's really well hidden... Well, now we're going to continue our adventure. Boussolo, can you tell us where our adventurers' quest will take us?",
    "– Eh bien, braves aventuriers, continuez de traverser l'herbe en direction de l'aire de jeux et tournez à droite avant d'y entrer, pour passer à côté de la barrière qui empêche les voitures de passer. Petite information : si vous vous mettez de l'autre côté de la route et que vous regardez au loin, vous apercevrez un château. Il s'agit du Château de Cellevezais ! Ensuite, vous pouvez continuer votre chemin en tournant à droite. Empruntez le pont et arrêtez-vous au bout. Je crois apercevoir Bâtibloc ! Voici les coordonnées GPS : {gps}.": "– Well, brave adventurers, keep crossing the grass towards the playground and turn right before entering it, to pass by the barrier that stops cars. A little piece of information: if you stand on the other side of the road and look into the distance, you will see a château. It is the Château de Cellevezais! Then you can continue on your way by turning right. Take the bridge and stop at the end. I think I can see Bâtibloc! Here are the GPS coordinates: {gps}.",
    "– Salut Bâtibloc, ça va ?": "– Hi Bâtibloc, how are you?",
    "– Oui, oui, parfaitement ! Je sais pertinemment que vous, vous avez marché et sué, mais moi, pendant ce temps, j'étais bien sur mon pont à regarder la Vonne.": "– Yes, yes, perfectly! I know full well that you walked and sweated, but meanwhile I was comfortably on my bridge watching the Vonne.",
    "– J'espère que t'en as au moins profité pour être un petit peu plus productif, et t'entraîner à être moins désagréable, ça aussi ce serait bien.": "– I hope you at least took the opportunity to be a little more productive, and to practise being less disagreeable, that would be nice too.",
    "– Bien sûr que je suis productif ! Mais être moins désagréable, c'est pas possible, je ne le suis jamais. Et pour vous le prouver, je vais vous mettre au défi. Lisez le panneau planqué dans le buisson à gauche et répondez à cette question : je voudrais savoir quelle taille fait exactement ce pont en tout ? J'espère que le buisson n'a pas trop poussé... S'il a trop poussé, c'est pas mon problème, vous vous débrouillez !": "– Of course I'm productive! But being less disagreeable isn't possible, I never am. And to prove it to you, I'm going to challenge you. Read the sign hidden in the bush on the left and answer this question: I'd like to know exactly how big this bridge is in total? I hope the bush hasn't grown too much... If it has, that's not my problem, you figure it out!",
    "– Pas désagréable du tout... Bon, vu que Bâtibloc fait quand même partie intégrante de l'équipe, il faut quand même que vous répondiez à sa question si vous voulez avoir le magnifique badge de fin ! J'y pense, si ce buisson a trop poussé et que vous n'avez pas trop envie de fouiller, je vais vous faire une petite énigme pour deviner la taille du pont :": "– Not disagreeable at all... Well, since Bâtibloc is still an integral part of the team, you still have to answer his question if you want to get the magnificent final badge! Come to think of it, if the bush has grown too much and you don't really feel like searching, I'll give you a little riddle to guess the size of the bridge:",
    "« Prenez le chiffre 5, multipliez-le par lui-même, puis multipliez-le par 4. Enfin, ajoutez 2 fois le premier chiffre donné. »": "“Take the number 5, multiply it by itself, then multiply it by 4. Finally, add 2 times the first number given.”",
    "Répondez en chiffres (ex : 42)": "Answer in digits (e.g. 42)",
    "– Rien que d'entendre ton énigme, ça me fatigue déjà... Avant que vous partiez pour la prochaine étape, je voudrais vous poser une deuxième question. Pour pouvoir y répondre, commencez par retourner sur le pont et prenez le micro-passage à gauche. N'allez pas trop loin, il suffit juste que vous voyiez le côté du pont. Et puis, si l'herbe est mouillée et que vous vous salissez, c'est pas mon problème !": "– Just hearing your riddle already tires me out... Before you leave for the next stage, I'd like to ask you a second question. To answer it, start by going back onto the bridge and take the tiny passage on the left. Don't go too far, you just need to be able to see the side of the bridge. And if the grass is wet and you get dirty, that's not my problem!",
    "– Sinon, penchez juste la tête sur le côté, par-dessus la barrière ! Mais faites attention à ne pas tomber, ce serait bête d'avoir un accident...": "– Otherwise, just lean your head to the side, over the barrier! But be careful not to fall, it would be silly to have an accident...",
    "– Donc, voici ma question : combien de becs triangulaires pouvez-vous observer ?": "– So, here is my question: how many triangular beaks can you see?",
    "– C'est trop simple, moi j'ai trouvé personnellement ! Bon, je suppose qu'on reste ici. Tu ne vas pas venir, tu n'en feras qu'à ta tête... Tu m'envoies un texto ?": "– It's too easy, I found it myself! Well, I suppose we're staying here. You're not going to come, you'll do whatever you want... Will you text me?",
    "– Oui oui, je t'enverrai un texto pour la bonne réponse. D'ailleurs, cette fois-ci, je ne compte pas vous rejoindre.": "– Yes yes, I'll text you the right answer. Besides, this time I don't plan to join you.",
    "– Bon, je sais que c'est à moi, alors je vais tout de suite vous dire où vous diriger : revenez sur vos pas et empruntez la rue du moulin à gauche. N'allez pas trop loin : juste derrière le panneau de vitesse 30 km/h, vous verrez un panneau d'affichage. Je crois qu'Archiva avait une question pour vous à ce propos... (Coordonnées GPS : {gps})": "– Well, I know it's my turn, so I'll tell you right away where to head: go back the way you came and take Rue du Moulin on the left. Don't go too far: just behind the 30 km/h speed sign, you will see a notice board. I think Archiva had a question for you about it... (GPS coordinates: {gps})",
    "– Hop, pas de chichi, pas de blabla ! Je voudrais savoir, d'après ce panneau, en quelle année Grégoire a été nommé évêque de Tours ?": "– Hop, no fuss, no chit-chat! I'd like to know, according to this sign, in what year Gregory was appointed bishop of Tours?",
    "– Et bah, d'une rapidité fulgurante ! Boussolo, tu connais la chanson !": "– Well, lightning fast! Boussolo, you know the drill!",
    "– Bien sûr que oui je la connais : Baby shark, doo doo doo...": "– Of course I know it: Baby shark, doo doo doo...",
    "– Non et non, pas celle-là, surtout pas celle-là ! Tu sais très bien ce que je veux dire, je te demandais de me donner la suite du parcours ! Et après on se moque de moi parce que je vous parle d'un cochon volant...": "– No no, not that one, definitely not that one! You know very well what I mean, I was asking you to give me the rest of the route! And then people make fun of me because I talk about a flying pig...",
    "– Oh ça va, je plaisante ! Bon, pour la prochaine étape, nous allons un petit peu remonter le chemin (revenez sur vos pas, mais ne réempruntez pas le pont). Continuez tout droit. À votre droite, vous apercevrez une maison avec une croix religieuse. Je crois qu'Archiva avait une énième question à vous poser. S'il vous plaît, chers explorateurs, ne faites pas trop de bruit car c'est une propriété privée. Trouvez tout simplement ce qu'Archiva vous demande, dans le calme et la bienveillance.": "– Oh come on, I'm joking! Well, for the next stage, we'll go back up the path a little (go back the way you came, but don't take the bridge again). Continue straight on. On your right, you will see a house with a religious cross. I think Archiva had yet another question to ask you. Please, dear explorers, don't make too much noise because it's private property. Just find what Archiva asks, calmly and kindly.",
    "– Effectivement, nous allons être calmes et bienveillants, en tout cas pour notre équipe. Espérons que les explorateurs le soient aussi ! Mais là, il y a une erreur : c'est seulement ma troisième question, n'exagère pas non plus ! Sur celle-là aussi je vais faire bref, car Boussolo n'a pas l'air ravi que je pose trois questions alors que lui n'en a posé qu'une... Au pied de la croix, il y a une année. Quelle est cette année ? Si vous souhaitez avoir une information supplémentaire prenez mon parchemin ! (Cliquez dessus.)": "– Indeed, we will be calm and kind, at least our team. Let's hope the explorers are too! But there's a mistake here: this is only my third question, don't exaggerate either! On this one too I'll be brief, because Boussolo doesn't seem pleased that I ask three questions when he only asked one... At the foot of the cross, there is a year. What is this year? If you would like some extra information, take my parchment! (Click on it.)",
    "– Hop ! Figurez-vous que tomber sur la croix pour notre 14e étape, c'est plutôt approprié ! Dans la tradition catholique — même si cela n'est pas écrit directement dans la Bible —, le Chemin de Croix comporte 14 stations retraçant la Passion du Christ. Le hasard fait décidément bien les choses !": "– Hop! Would you believe it, coming across the cross for our 14th stage is rather fitting! In the Catholic tradition — even though it is not written directly in the Bible —, the Way of the Cross has 14 stations tracing the Passion of Christ. Chance really does things well!",
    "– Ça n'a rien à voir avec le fait que j'aie posé une seule question.": "– That has nothing to do with the fact that I asked only one question.",
    "– Et Pinocchio, ton nez il grandit !": "– And Pinocchio, your nose is growing!",
    "– Oui bon, bah ça va ! On va passer à la prochaine étape, et surtout la dernière ! Pour se rendre à cette étape finale, nous allons continuer à remonter la rue. Après le garage automobile, regardez sur votre gauche et, juste avant le premier tournant, arrêtez-vous car il y a un panneau et Manooris avait une question ! Voici les coordonnées GPS : {gps}.": "– Yes well, that's enough! Let's move on to the next stage, and above all the last one! To get to this final stage, we will keep going up the street. After the car garage, look on your left and, just before the first bend, stop because there is a sign and Manooris had a question! Here are the GPS coordinates: {gps}.",
    "– Et je suis ravie de pouvoir conclure cette aventure avec cette dernière question ! Je voudrais que vous complétiez ma phrase : la tour de guet située face à vous est...": "– And I'm delighted to be able to conclude this adventure with this last question! I'd like you to complete my sentence: the watchtower in front of you is...",
    "- ...Affreusement moche.": "- ...Awfully ugly.",
    "- ...le seul vestige de cet ancien château.": "- ...the only remnant of this former château.",
    "- ...une simple tour que les enfants utilisaient comme une telle.": "- ...just a tower that children used as such.",
    "- ...l'un des derniers vestiges d'un château.": "- ...one of the last remnants of a château.",
    "– Merci pour cette dernière question Manooris ! Je vais maintenant prévenir Bâtibloc que nous avons terminé pour qu'il me donne la réponse à ses deux questions.": "– Thank you for this last question, Manooris! I will now let Bâtibloc know that we have finished so that he gives me the answer to his two questions.",
    "– Ça y est, j'ai la réponse de Bâtibloc. Je ne m'attendais pas à une telle réponse sur sa deuxième question !": "– That's it, I have Bâtibloc's answer. I didn't expect such an answer to his second question!",
    "– Bravo, vous êtes trop forts, vous avez gagné ! Ce sera avec un grand plaisir de vous revoir pour la prochaine aventure. Vous êtes bien des experts ! Voici comme récompense un badge virtuel fait de mes mains, à prendre en capture d'écran. N'hésitez pas à nous recontacter. Nous vous souhaitons une bonne journée, au revoir !": "– Well done, you're so good, you won! It will be a great pleasure to see you again for the next adventure. You really are experts! As a reward, here is a virtual badge made by my own hands, to take as a screenshot. Don't hesitate to contact us again. We wish you a good day, goodbye!",
};

/* ============================================================
 * 5) PAGE « À PROPOS »  (propos.html)
 * ============================================================ */
const A_PROPOS = {
    "Découvrez l'histoire de Vagabond'air, le projet de jeux de piste et chasses au trésor interactives créé par William, 12 ans, pour explorer le patrimoine dans la Vienne.": "Discover the story of Vagabond'air, an interactive trail-game and treasure-hunt project created by 12-year-old William to explore the heritage of the Vienne region.",
    "Ce jeu vous est proposé et réalisé par William, 12 ans.": "This game is offered and created by William, 12 years old.",
    "Vagabond'air est un projet qui vous invite à explorer les villages, avec pour le moment le parcours de": "Vagabond'air is a project that invites you to explore villages, for now with the adventure in",
    "Vivonne": "Vivonne",
    "et celui de": "and",
    "Celle-Lévescault": "Celle-Lévescault",
    "Remerciements :": "Acknowledgements:",
    "Je remercie": "I thank",
    "la commune de Vivonne": "the municipality of Vivonne",
    "et Madame la maire pour avoir assuré la communication du projet.": "and Madam Mayor for taking care of the communication of the project.",
    "On en parle localement :": "In the local news:",
    "Un grand merci également à": "A big thank you also to",
    "pour avoir consacré un article à la création du parcours gratuit de Vivonne.": "for devoting an article to the creation of the free Vivonne trail.",
    "Lire l'article sur le site du journal →": "Read the article on the newspaper's website →",
    "La suite de Vagabond'air ?": "What's next for Vagabond'air?",
    "Vagabond'air est un projet en cours de développement. De nouveaux parcours à explorer dans Vivonne et aux alentours verront le jour dans le futur !": "Vagabond'air is a project under development. New routes to explore in Vivonne and the surrounding area will be created in the future!",
    "Accueil": "Home",
    "Mentions légales": "Legal notice"
};

/* ============================================================
 * 6) ÉQUIPE D'EXPLORATION  (equipe.js — descriptions)
 *    (G) devient (M) automatiquement, voir REGLES plus bas
 * ============================================================ */
const EQUIPE = {
    "Toujours un carnet à la main et les yeux rivés sur l'horizon. C'est lui qui débusque les sentiers oubliés et déchiffre les vieilles cartes pour ouvrir la voie. Curieux insatiable, il ne peut s'empêcher de vouloir voir ce qui se cache derrière la prochaine colline ou au détour d'un chemin dérobé. Il est le garant de l'esprit d'aventure et s'assure que chaque expédition commence sous les meilleurs auspices.": "Always a notebook in hand and eyes fixed on the horizon. He is the one who uncovers forgotten paths and deciphers old maps to lead the way. An insatiable curious mind, he can't help wanting to see what lies behind the next hill or around a hidden bend. He is the guardian of the adventurous spirit and makes sure every expedition starts under the best auspices.",
    "Il étudie le mouvement des planètes et les phénomènes atmosphériques. Il se concentre sur la mécanique orbitale et l'influence des astres sur les cycles terrestres et la lumière du ciel.": "He studies the movement of planets and atmospheric phenomena. He focuses on orbital mechanics and the influence of celestial bodies on Earth's cycles and the light of the sky.",
    "Experte en météorologie et en observation spatiale. Elle analyse la formation des nuages, les systèmes orageux et utilise les données des observatoires pour comprendre l'univers.": "Expert in meteorology and space observation. She analyses cloud formation and storm systems, and uses observatory data to understand the universe.",
    "Spécialiste de la dynamique de l'air. Elle mesure la force des vents, les courants thermiques et l'impact de la pression atmosphérique sur les paysages, des plaines aux sommets.": "Specialist in air dynamics. She measures the strength of winds, thermal currents and the impact of atmospheric pressure on landscapes, from plains to summits.",
    "Elle analyse la composition du sol et des minéraux. Elle explore les cavités souterraines et les carrières pour répertorier la structure des roches et la formation des cristaux naturels.": "She analyses the composition of soil and minerals. She explores underground cavities and quarries to record the structure of rocks and the formation of natural crystals.",
    "Passionné par la géomorphologie et l'érosion. Il étudie la verticalité des falaises, la résistance des matériaux bruts et les mouvements de terrain qui sculptent les parois rocheuses.": "Passionate about geomorphology and erosion. He studies the verticality of cliffs, the strength of raw materials and the ground movements that sculpt rock faces.",
    "Spécialiste du développement durable et de l'écologie. Il s'intéresse aux projets qui respectent l'environnement, du compostage à la végétalisation des espaces publics, en passant par la protection de la biodiversité.": "Specialist in sustainable development and ecology. He is interested in projects that respect the environment, from composting to greening public spaces, including the protection of biodiversity.",
    "Expert en extraction et en roches massives. Il s'intéresse à la dureté des matériaux de construction, au travail en carrière et à l'utilisation de la pierre de taille dans les infrastructures.": "Expert in extraction and massive rocks. He is interested in the hardness of building materials, quarry work and the use of cut stone in infrastructure.",
    "Spécialiste de la biologie végétale. Il étudie les mécanismes de la photosynthèse, la respiration des arbres et l'action des micro-organismes qui décomposent la matière organique.": "Specialist in plant biology. He studies the mechanisms of photosynthesis, the respiration of trees and the action of micro-organisms that break down organic matter.",
    "Elle se concentre sur l'anatomie des arbres et les protections naturelles des végétaux. Elle identifie les essences par leur tronc et analyse la structure des racines qui stabilisent les sols.": "She focuses on the anatomy of trees and the natural protections of plants. She identifies tree species by their trunks and analyses the structure of the roots that stabilise soils.",
    "Observatrice des écosystèmes miniatures. Elle répertorie les organismes qui colonisent les écorces et les rochers, servant d'indicateurs précis sur la qualité de l'air et de l'environnement.": "Observer of miniature ecosystems. She records the organisms that colonise bark and rocks, which serve as precise indicators of air and environmental quality.",
    "Ambassadrice de la botanique. Elle gère la classification des fleurs et les techniques d'arboriculture, veillant à la diversité des vergers et à la préservation des espèces végétales.": "Ambassador of botany. She manages the classification of flowers and tree-growing techniques, watching over the diversity of orchards and the preservation of plant species.",
    "Technicien des sols agricoles. Il s'occupe du traçage des labours, de l'entretien des haies et étudie comment les méthodes de culture transforment l'espace rural selon les saisons.": "Agricultural soil technician. He takes care of ploughing lines and hedge maintenance, and studies how farming methods transform rural space through the seasons.",
    "Expert en entretien paysager. Il maîtrise la taille des végétaux et la conduite des plantations, assurant la structure des jardins et la santé des haies qui délimitent les propriétés.": "Expert in landscape maintenance. He masters plant pruning and the management of plantations, ensuring the structure of gardens and the health of the hedges that mark property boundaries.",
    "Spécialiste des écosystèmes insectes. Elle observe, protège et étudie les insectes, avec une fascination particulière pour les abeilles. Elle analyse leur comportement, leur organisation et leur rôle essentiel dans la nature.": "Specialist in insect ecosystems. She observes, protects and studies insects, with a particular fascination for bees. She analyses their behaviour, their organisation and their essential role in nature.",
    "Protectrice de l'avifaune. Elle suit les populations d'oiseaux et les espèces nocturnes, répertoriant leurs habitats, leurs nids et leurs comportements de survie en milieu naturel.": "Protector of birdlife. She tracks bird populations and nocturnal species, recording their habitats, their nests and their survival behaviours in the wild.",
    "Détective de terrain. Il identifie, parmi la grande famille des poissons, tous les poissons existants et cherche à cartographier leurs habitats dans le monde entier.": "Field detective. Among the great family of fish, he identifies all existing fish and seeks to map their habitats all over the world.",
    "Spécialiste du mimétisme animal. Il étudie les capacités de camouflage des insectes et des prédateurs, analysant comment la faune utilise son environnement pour rester invisible.": "Specialist in animal mimicry. He studies the camouflage abilities of insects and predators, analysing how wildlife uses its environment to stay invisible.",
    "Analyste en génie civil et architecture historique. Il examine la structure des édifices, de la maçonnerie médiévale aux complexes industriels, pour en assurer la pérennité.": "Analyst in civil engineering and historical architecture. He examines the structure of buildings, from medieval masonry to industrial complexes, to ensure their durability.",
    "Passionnée par les volumes et l'ornementation classique. Elle étudie la géométrie des dômes et autre formes, les techniques de moulage des frontons et l'intégration des décors sur les façades publiques.": "Passionate about volumes and classical ornamentation. She studies the geometry of domes and other shapes, the moulding techniques of pediments and the integration of decoration on public façades.",
    "Experte en structures bois. Elle analyse le montage des toitures complexes, le travail des charpentiers et la résistance des ossatures qui soutiennent les monuments historiques.": "Expert in timber structures. She analyses the assembly of complex roofs, the work of carpenters and the strength of the frames that support historic monuments.",
    "Spécialiste de la métallurgie et du textile industriel. Elle étudie la transformation du fer et l'histoire des anciennes filatures, se concentrant sur la production d'objets techniques et durables.": "Specialist in metallurgy and industrial textiles. She studies the transformation of iron and the history of old spinning mills, focusing on the production of technical and durable objects.",
    "Mécanicien des systèmes de transmission. Il analyse le fonctionnement des roues à aubes des vieux moulins et l'évolution des machines qui génèrent l'énergie motrice.": "Mechanic of transmission systems. He analyses how the water wheels of old mills work and the evolution of the machines that generate driving power.",
    "Technicien en réseaux électriques. Il étudie la distribution de l'énergie, le fonctionnement des centrales et la manière dont l'électricité alimente les infrastructures urbaines.": "Electrical network technician. He studies energy distribution, how power plants work and the way electricity supplies urban infrastructure.",
    "Archéologue de terrain. Il fouille les sols pour retrouver des fragments d'outils, des poteries antiques et des restes de constructions permettant de reconstituer les modes de vie passés.": "Field archaeologist. He digs the ground to find fragments of tools, ancient pottery and remains of buildings that make it possible to reconstruct past ways of life.",
    "Gardienne des archives historiques et des documents anciens. Elle raconte les histoires, les légendes et les faits marquants des lieux. Elle pose souvent des questions liées au passé, aux bâtiments et aux événements historiques.": "Keeper of historical archives and ancient documents. She tells the stories, legends and notable events of places. She often asks questions related to the past, buildings and historical events.",
    "Spécialiste de la Préhistoire. Elle étudie les premiers outils taillés, l'aménagement des grottes ornées et les structures mégalithiques qui témoignent des premières installations humaines.": "Specialist in Prehistory. She studies the first cut tools, the arrangement of decorated caves and the megalithic structures that bear witness to the first human settlements.",
    "Étymologue et passionné par l'écriture, il déchiffre les inscriptions anciennes, les alphabets oubliés et les textes gravés dans la pierre. Fasciné par l'origine des mots et des noms de lieux, il adore résoudre les mystères cachés dans les écrits du passé.": "An etymologist passionate about writing, he deciphers ancient inscriptions, forgotten alphabets and texts carved in stone. Fascinated by the origin of words and place names, he loves solving the mysteries hidden in the writings of the past.",
    "Expert en cartographie et en orientation. Il utilise les instruments de mesure pour tracer les routes et les voies ferrées, assurant la précision des relevés topographiques de terrain.": "Expert in cartography and orientation. He uses measuring instruments to plot roads and railways, ensuring the accuracy of topographic field surveys.",
    "Spécialiste des milieux aquatiques. Elle étudie le balisage des côtes, le fonctionnement des phares et la gestion des écluses sur les canaux et les fleuves.": "Specialist in aquatic environments. She studies coastal marking, how lighthouses work and the management of locks on canals and rivers.",
    "Hydrologue. Elle recherche les points d'eau souterrains, analyse la qualité des nappes phréatiques et s'occupe de la préservation des lavoirs et des captages naturels.": "Hydrologist. She looks for underground water points, analyses the quality of groundwater and takes care of preserving wash-houses and natural water catchments.",
    "Analyste des productions agricoles locales. Elle étudie la transformation des produits du terroir, les filières alimentaires et l'impact de la géographie sur les spécialités culinaires régionales.": "Analyst of local agricultural production. She studies the processing of local produce, food supply chains and the impact of geography on regional culinary specialities.",
    "Passionnée par le stylisme, les tissus et l'histoire du vêtement. Elle étudie l'évolution des costumes à travers les époques, de la fabrication des étoffes anciennes aux tenues modernes. Elle adore analyser comment les matières, les coupes et les couleurs des habits racontent la vie, le statut social et le quotidien des personnes à travers le temps.": "Passionate about fashion design, fabrics and the history of clothing. She studies the evolution of costumes through the ages, from the making of ancient cloth to modern outfits. She loves analysing how the materials, cuts and colours of clothes tell the life, social status and daily lives of people through time.",
    "Spécialiste des transports en commun et des liaisons ferroviaires ou routières. Elle planifie les trajets, calcule les correspondances et veille à ce que l'équipe voyage toujours sur les bons rails sans jamais rater un horaire.": "Specialist in public transport and rail or road links. She plans journeys, calculates connections and makes sure the team always travels on the right tracks without ever missing a timetable.",
    "Organisateur d'expéditions de terrain. Il gère la logistique des camps en extérieur et les parcours d'orientation, privilégiant l'efficacité des équipements de survie en milieu naturel.": "Organiser of field expeditions. He handles the logistics of outdoor camps and orienteering courses, favouring the efficiency of survival equipment in the wild.",
    "Expert en viticulture. Il étudie l'implantation des vignes selon l'exposition des coteaux, la nature des sols et les méthodes de vinification propres à chaque zone géographique.": "Expert in viticulture. He studies the planting of vines according to hillside exposure, soil type and the winemaking methods specific to each geographical area.",
    "Analyste de l'espace urbain dense. Elle répertorie les voies de circulation secondaires, les escaliers publics et les belvédères qui permettent d'optimiser les déplacements en ville.": "Analyst of dense urban space. She records secondary roads, public staircases and viewpoints that make it possible to optimise getting around the city.",
    "Experte en bijouterie fantaisie et assemblage minutieux. Elle étudie la fabrication des colliers, le tressage des bracelets et le choix des matériaux légers (pierres, bois, nacre). Très créative et appliquée, elle aime associer les couleurs et les textures pour fabriquer des parures uniques. Elle invite souvent les explorateurs à faire preuve de précision et d'observation pour retrouver de petits détails cachés.": "Expert in costume jewellery and meticulous assembly. She studies how necklaces are made, how bracelets are braided and the choice of light materials (stones, wood, mother-of-pearl). Very creative and diligent, she likes combining colours and textures to make unique adornments. She often invites explorers to show precision and observation to find small hidden details.",
    "Urbaniste moderne. Il se concentre sur l'aménagement récent des villages, privilégiant les plans rectilignes, le béton neuf et l'efficacité des zones résidentielles actuelles.": "Modern urban planner. He focuses on the recent development of villages, favouring straight-line plans, new concrete and the efficiency of today's residential areas.",
    "Historienne de la voirie. Elle étudie les marqueurs kilométriques, les panneaux de signalisation anciens et l'évolution des axes routiers qui relient les différentes communes.": "Historian of roads. She studies milestone markers, old road signs and the evolution of the roads that link the different towns.",
    "Spécialiste des demeures anciennes et des bâtiments nobles. Il étudie les vieilles maisons, les manoirs et les résidences historiques, en s'intéressant à leur fonction, leur évolution et aux personnes qui y vivaient autrefois. Toujours en quête de détails oubliés, il aime relier l'architecture aux histoires humaines qui s'y sont déroulées.": "Specialist in old residences and noble buildings. He studies old houses, manors and historic residences, looking at their function, their evolution and the people who once lived in them. Always searching for forgotten details, he likes linking architecture to the human stories that took place there.",
    "Experte en revêtements et couleurs urbaines. Elle étudie la composition des peintures murales, la restauration des fresques et l'utilisation de la couleur dans l'aménagement de l'espace public.": "Expert in urban coatings and colours. She studies the composition of wall paints, the restoration of frescoes and the use of colour in public space design.",
    "Gestionnaire des espaces de spectacle. Il organise l'aménagement technique des places de village pour les événements et analyse l'acoustique des lieux de rassemblement.": "Manager of performance spaces. He organises the technical set-up of village squares for events and analyses the acoustics of gathering places.",
    "Spécialiste de la mesure du temps. Il étudie les mécanismes des horloges de clocher et le fonctionnement des cadrans solaires, outils techniques de régulation de la vie sociale.": "Specialist in timekeeping. He studies the mechanisms of church-tower clocks and how sundials work, technical tools for regulating social life.",
};

/* ============================================================
 * 7) MESSAGES DU CODE JS  (confirmations, alertes, notifications)
 *    utilisés via t("...") dans core.js
 * ============================================================ */
const MESSAGES_JS = {
    "Revenir au menu principal ?": "Go back to the main menu?",
    "Copié dans le presse-papier !": "Copied to the clipboard!",
    "Entrez le mot de passe pour accéder à la bêta :": "Enter the password to access the beta:",
    "Code correct ! Bienvenue dans la bêta.": "Correct code! Welcome to the beta.",
    "Mot de passe incorrect. Accès refusé.": "Incorrect password. Access denied.",
    "Note du développeur :": "Developer's note:",
    "Aucun commentaire pour le moment. Soyez le premier à en laisser un !": "No comments yet. Be the first to leave one!",
};

/* ============================================================
 * 8) POINTS DE LA CARTE (étiquettes des marqueurs, map.js)
 * ============================================================ */
const CARTE = {
    "Départ — Place du Champ de Foire": "Start — Place du Champ de Foire",
    "Médiathèque": "Media library",
    "Arrêt de bus (gare)": "Bus stop (station)",
    "Camping municipal": "Municipal campsite",
    "Parking après la passerelle": "Car park after the footbridge",
    "Après le rond-point": "After the roundabout",
    "Club de canoë-kayak": "Canoe-kayak club",
    "Maison noble (château)": "Noble house (château)",
    "Panneau près du château": "Sign near the château",
    "Mairie / vieux pont": "Town hall / old bridge",
    "Haut de l'impasse Saint-Michel": "Top of Impasse Saint-Michel",
    "Arrivée — Rivière le Palais": "Finish — River Le Palais",
    "Source Marot": "Marot Spring",
    "Hôtel Saint-Georges": "Saint-Georges Hotel",
    "Restaurant Ravaillac": "Ravaillac Restaurant",
    "Départ — Parking de la mairie": "Start — Town hall car park",
    "Lavoir": "Wash-house",
    "Boulangerie et 2e lavoir": "Bakery and 2nd wash-house",
    "Église": "Church",
    "Monument aux morts": "War memorial",
    "Chemin derrière la mairie": "Path behind the town hall",
    "Statues du parc": "Park statues",
    "Le pont": "The bridge",
    "Arrivée — Tour de guet": "Finish — Watchtower",
};

/* ============================================================
 * Mentions légales
 * ============================================================ */
const Legal = {
    "Logo Vagabond-Air": "Vagabond-Air logo",
    "Vagabond'air - Mentions Légales": "Vagabond'air - Legal notice",
    "Consultez les mentions légales du jeu de piste Vagabond'air : informations sur l'éditeur, l'hébergement du site et la gestion du stockage local.": "View the legal notice for the Vagabond'air treasure hunt: information about the publisher, website hosting and local storage management.",
    "Badge de victoire": "Victory badge",
    "Télécharger le parcours GPX": "Download the GPX route",
    "Mentions légales": "Legal notice",
    "Mentions Légales": "Legal notice",
    "Dernière mise à jour : 4 décembre 2026": "Last updated: December 4, 2026",
    "1. Éditeur du site": "1. Site publisher",
    "Le site ": "The ",
    "Vagabond'air": "Vagabond'air",
    " est un projet indépendant de découverte et de mise en valeur du patrimoine local, développé et édité à titre strictement personnel.": " is an independent project dedicated to discovering and showcasing local heritage, developed and published on a strictly personal basis.",
    "Contact e-mail :": "Email contact:",
    "vagabondaircontact@gmail.com": "vagabondaircontact@gmail.com",
    "2. Hébergement": "2. Hosting",
    "Le site est hébergé par la société :": "The site is hosted by:",
    "Vercel Inc.": "Vercel Inc.",
    "340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis.": "340 S Lemon Ave #4133, Walnut, CA 91789, USA.",
    "Site web :": "Website:",
    "vercel.com": "vercel.com",
    "3. Propriété intellectuelle": "3. Intellectual property",
    "L'ensemble des contenus présents sur ce site (textes, personnages, graphismes, logos, illustrations, parcours et badges) est protégé par les lois en vigueur sur la propriété intellectuelle. Toute reproduction, distribution ou utilisation sans autorisation préalable est interdite.": "All content on this site (texts, characters, graphics, logos, illustrations, routes and badges) is protected by applicable intellectual property laws. Any reproduction, distribution or use without prior authorization is prohibited.",
    "4. Données personnelles": "4. Personal data",
    "Les formulaires de commentaire et de signalement recueillent un pseudo, un message et, optionnellement, un e-mail pour vous répondre ou vous remercier, sans aucune exploitation commerciale.": "The comment and reporting forms collect a username, a message and, optionally, an email address for replying or thanking you, with no commercial use.",
    "Seul le pseudo est stocké sur le site ; les messages transitent via ": "Only the username is stored on the site; messages are sent via ",
    "web3forms": "web3forms",
    " vers une boîte Gmail, en conformité avec le ": " to a Gmail account, in compliance with the ",
    "Règlement Général sur la Protection des Données (RGPD)": "General Data Protection Regulation (GDPR)",
    "5. Données techniques et stockage local": "5. Technical data and local storage",
    "Ce site n'utilisant pas de cookies publicitaires, il s'appuie uniquement sur le stockage local de votre navigateur pour faire fonctionner vos parcours. Ces données restent strictement sur votre appareil et ne nous sont jamais envoyées.": "As this site does not use advertising cookies, it relies solely on your browser's local storage to make your routes work. This data remains strictly on your device and is never sent to us.",
    "Si vous souhaitez faire table rase et vider votre local storage, vous pouvez à tout moment ": "If you want to wipe the slate clean and clear your local storage, you can ",
    "cliquer ici pour effacer définitivement l'intégralité de vos données enregistrées": "click here to permanently delete all your saved data",
    "Pour en savoir plus sur la gestion des données de navigation, vous pouvez consulter le site officiel de la ": "To learn more about managing browsing data, you can consult the official website of the ",
    "CNIL": "CNIL",
    "La géolocalisation utilisée pour afficher votre position sur la carte est traitée uniquement en temps réel sur votre appareil et n'est jamais transmise ni conservée.": "Geolocation used to display your position on the map is processed only in real time on your device and is never transmitted or stored.",
    "© Vagabond'air 2026": "© Vagabond'air 2026",
    "&copy; Vagabond'air 2026": "&copy; Vagabond'air 2026",
    "Retour à l'accueil": "Back to home page"
};

/* ============================================================
 * RÈGLES (textes qui varient : numéros de questions, lettres...)
 * ============================================================ */
const REGLES = [
    [/^(\d+) - Réponse :$/, m => `${m[1]} - Answer:`],
    [/^Réponse ([A-D])$/, m => `Answer ${m[1]}`],
    [/^(.+) \(G\)$/, m => `${m[1]} (M)`],
];

/* ============================================================
 * MOTEUR DE TRADUCTION  (rien à modifier en dessous)
 * ============================================================ */
const RE_GPS = /-?\d+\.\d{4,}, ?-?\d+\.\d{4,}/g;
const IGNORES = new Set(['SCRIPT', 'STYLE', 'NOSCRIPT', 'TEXTAREA']);
const SELECTEUR_ATTRIBUTS = '[alt],[title],[aria-label],[placeholder]';
const ATTRIBUTS = ['alt', 'title', 'aria-label', 'placeholder'];

function normaliser(texte) {
    return texte
        .replace(/\uFE0F/g, '')
        .replace(/[\u2018\u2019]/g, "'")
        .replace(/\s+/g, ' ')
        .trim();
}

const DICTIONNAIRE = new Map();
[COMMUN, THEMES, ACCUEIL, PAGE_404, INFO_VIVONNE, AVENTURE_VIVONNE, INFO_CELLE, AVENTURE_CELLE, A_PROPOS, EQUIPE, MESSAGES_JS, CARTE, Legal].forEach(section => {
    Object.entries(section).forEach(([fr, en]) => DICTIONNAIRE.set(normaliser(fr), en));
});

let langue = lireLangue();
const originaux = new WeakMap();       // noeud de texte -> texte français d'origine
const attrOriginaux = new WeakMap();   // élément -> { attribut: valeur française }
let titreOrigine;
let descriptionOrigine;

function lireLangue() {
    try {
        return localStorage.getItem(CLE_LANGUE) === 'en' ? 'en' : 'fr';
    } catch (e) {
        return 'fr';
    }
}

export function langueActuelle() {
    return langue;
}

/** Retourne la version anglaise d'un texte français (ou null si inconnue). */
function traduireTexte(brut) {
    const gps = [];
    const cle = normaliser(brut).replace(RE_GPS, m => { gps.push(m); return '{gps}'; });
    if (!cle) return null;

    let resultat = DICTIONNAIRE.get(cle);
    if (resultat === undefined) {
        for (const [regle, fabrique] of REGLES) {
            const m = cle.match(regle);
            if (m) { resultat = fabrique(m); break; }
        }
    }
    if (resultat === undefined) return null;

    let i = 0;
    return resultat.replace(/\{gps\}/g, () => gps[i++] || '');
}

/** À utiliser dans le code JS : t("texte français") -> texte dans la langue choisie. */
export function t(texte) {
    if (langue !== 'en') return texte;
    const traduit = traduireTexte(texte);
    return traduit === null ? texte : traduit;
}

function appliquerTexte(noeud, lang) {
    let original = originaux.get(noeud);
    if (original === undefined) {
        if (lang !== 'en' || !/\S/.test(noeud.nodeValue)) return;
        original = noeud.nodeValue;
        originaux.set(noeud, original);
    }
    if (lang !== 'en') {
        noeud.nodeValue = original;
        return;
    }
    const traduit = traduireTexte(original);
    if (traduit === null) {
        noeud.nodeValue = original;
        return;
    }
    const debut = original.match(/^\s*/)[0];
    const fin = original.match(/\s*$/)[0];
    noeud.nodeValue = debut + traduit + fin;
}

function appliquerAttributs(element, lang) {
    ATTRIBUTS.forEach(attribut => {
        if (!element.hasAttribute(attribut)) return;
        let memo = attrOriginaux.get(element);
        if (!memo) { memo = {}; attrOriginaux.set(element, memo); }
        if (!(attribut in memo)) memo[attribut] = element.getAttribute(attribut);
        const traduit = lang === 'en' ? traduireTexte(memo[attribut]) : null;
        element.setAttribute(attribut, traduit === null ? memo[attribut] : traduit);
    });
}

function estIgnore(noeud) {
    return !noeud.parentNode || IGNORES.has(noeud.parentNode.nodeName);
}

function parcourir(racine, lang) {
    if (racine.nodeType === Node.TEXT_NODE) {
        if (!estIgnore(racine)) appliquerTexte(racine, lang);
        return;
    }
    if (racine.nodeType !== Node.ELEMENT_NODE || IGNORES.has(racine.nodeName)) return;

    const marcheur = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT, {
        acceptNode: n => (estIgnore(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const noeuds = [];
    while (marcheur.nextNode()) noeuds.push(marcheur.currentNode);
    noeuds.forEach(n => appliquerTexte(n, lang));

    if (racine.matches(SELECTEUR_ATTRIBUTS)) appliquerAttributs(racine, lang);
    racine.querySelectorAll(SELECTEUR_ATTRIBUTS).forEach(el => appliquerAttributs(el, lang));
}

function appliquerEntete(lang) {
    if (titreOrigine === undefined) titreOrigine = document.title;
    const traduitTitre = lang === 'en' ? traduireTexte(titreOrigine) : null;
    document.title = traduitTitre === null ? titreOrigine : traduitTitre;

    const meta = document.querySelector('meta[name="description"]');
    if (meta) {
        if (descriptionOrigine === undefined) descriptionOrigine = meta.getAttribute('content') || '';
        const traduitDesc = lang === 'en' ? traduireTexte(descriptionOrigine) : null;
        meta.setAttribute('content', traduitDesc === null ? descriptionOrigine : traduitDesc);
    }
}

function traduirePage() {
    document.documentElement.lang = langue;
    appliquerEntete(langue);
    parcourir(document.body, langue);
}

function majBouton() {
    const bouton = document.getElementById('btn-langue');
    if (!bouton) return;
    
    if (langue === 'fr') {
        bouton.innerHTML = "English";
        bouton.setAttribute('aria-label', 'Switch to English');
    } else {
        bouton.innerHTML = "Français";
        bouton.setAttribute('aria-label', 'Passer en français');
    }
}

export function changerLangue(nouvelle) {
    langue = nouvelle === 'en' ? 'en' : 'fr';
    try {
        localStorage.setItem(CLE_LANGUE, langue);
    } catch (e) { /* stockage indisponible : la langue ne sera pas gardée */ }
    traduirePage();
    majBouton();
}

/** Liste dans la console les textes qui n'ont pas de traduction (mode anglais). */
function traductionsManquantes() {
    const manquants = new Set();
    const marcheur = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (marcheur.nextNode()) {
        const n = marcheur.currentNode;
        if (estIgnore(n)) continue;
        const original = originaux.has(n) ? originaux.get(n) : n.nodeValue;
        if (/[A-Za-zÀ-ÿ]{3,}/.test(original) && traduireTexte(original) === null) manquants.add(normaliser(original));
    }
    const liste = [...manquants];
    console.log(liste.length + ' texte(s) sans traduction (noms propres inclus) :', liste);
    return liste;
}

function demarrer() {
    // Les contenus ajoutés après coup (victoire, échec, commentaires, équipe...) sont traduits aussi
    new MutationObserver(mutations => {
        if (langue !== 'en') return;
        mutations.forEach(m => m.addedNodes.forEach(n => parcourir(n, 'en')));
    }).observe(document.body, { childList: true, subtree: true });

    if (langue === 'en') traduirePage();

    const bouton = document.getElementById('btn-langue');
    if (bouton) {
        majBouton();
        bouton.addEventListener('click', () => changerLangue(langue === 'fr' ? 'en' : 'fr'));
    }
}

if (document.body) {
    demarrer();
} else {
    document.addEventListener('DOMContentLoaded', demarrer);
}

// Accessible depuis les scripts classiques (map.js) et la console
window.t = t;
window.changerLangue = changerLangue;
window.traductionsManquantes = traductionsManquantes;
