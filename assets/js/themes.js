// /assets/js/themes.js

const listeThemes = [ 
    {
        nom: "theme-noel",
        actif: "flag",      // Activé automatiquement par période
        dateDebut: "12-15", // 15 décembre
        dateFin: "12-26",   // 26 décembre
        texteBandeau: "🎄 Joyeuses fêtes avec Vagabond'air !",
        classeBandeau: "bandeau-theme-noel"
    }
];

// Lecture / écriture protégées : sur iPhone (cookies bloqués, navigation privée),
// le localStorage peut être interdit et ferait planter le thème.
function lireStatutTheme() {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
}
function ecrireStatutTheme(valeur) {
    try { localStorage.setItem("theme", valeur); } catch (e) { /* stockage indisponible */ }
}

document.addEventListener("DOMContentLoaded", () => {
    const maintenant = new Date();
    const anneeActuelle = maintenant.getFullYear();

    let themeActifTrouve = null;
    let enPeriodeDeTheme = false;

    for (const theme of listeThemes) {
        let dansLaPeriode = false;

        if (theme.actif === true) {
            dansLaPeriode = true;
        } 
        else if (theme.actif === "flag") {
            const [moisDebut, jourDebut] = theme.dateDebut.split('-').map(Number);
            const [moisFin, jourFin] = theme.dateFin.split('-').map(Number);

            const debut = new Date(anneeActuelle, moisDebut - 1, jourDebut);
            const fin = new Date(anneeActuelle, moisFin - 1, jourFin, 23, 59, 59);

            dansLaPeriode = (maintenant >= debut && maintenant <= fin);
        }

        if (dansLaPeriode) {
            enPeriodeDeTheme = true;
            themeActifTrouve = theme;
            break;
        }
    }

    // 2. Gestion du localStorage (0 = désactivé, 1 = activé)
    let statutTheme = lireStatutTheme();

    if (!enPeriodeDeTheme) {
        ecrireStatutTheme("1");
        statutTheme = "1";
    } else {
        if (statutTheme === null) {
            statutTheme = "1";
            ecrireStatutTheme("1");
        }
    }

    // Cibles uniques dans le HTML
    const elementTheme = document.getElementById("theme");
    const boutonToggle = document.getElementById("btn-toggle-theme");

    // 3. Application du thème si on est en période et que le statut est "1"
    if (enPeriodeDeTheme && statutTheme === "1") {
        document.body.classList.add(themeActifTrouve.nom);
        
        // Insertion globale du bandeau sous le logo / header (sur toutes les pages)
        insererBandeauSousLogo(themeActifTrouve.texteBandeau, themeActifTrouve.classeBandeau);

        // Décale les boutons (langue + thème) sous le bandeau s'ils le chevauchent
        activerPlacementBoutons();

        // Si c'est le thème de Noël, on lance les grosses boules de neige
        if (themeActifTrouve.nom === "theme-noel") {
            lancerNeige();
        }

        // Chargement du fichier externe "themes.html" et extraction ciblée
        if (elementTheme) {
            fetch('themes.html')
                .then(response => {
                    if (!response.ok) throw new Error("Fichier themes.html introuvable");
                    return response.text();
                })
                .then(htmlText => {
                    const parser = new DOMParser();
                    const docHtml = parser.parseFromString(htmlText, 'text/html');
                    
                    const blocRecherche = docHtml.getElementById(themeActifTrouve.nom);

                    if (blocRecherche) {
                        elementTheme.innerHTML = blocRecherche.outerHTML;
                    } else {
                        elementTheme.innerHTML = "";
                    }
                })
                .catch(error => {
                    console.error("Erreur de chargement des thèmes:", error);
                    elementTheme.innerHTML = "";
                });
        }

        if (boutonToggle) {
            boutonToggle.textContent = "Thème";
            boutonToggle.style.backgroundColor = "#00645f";
            boutonToggle.style.color = "#ffffff";
            boutonToggle.style.border = "1px solid #009688";
            boutonToggle.style.textDecoration = "none";
        }
    } else {
        if (elementTheme) {
            if (!enPeriodeDeTheme) {
                elementTheme.style.display = "none";
            } else {
                elementTheme.textContent = "Si vous souhaitez voir le texte correspondant à la période activez le thème sur l'accueil.";
                elementTheme.style.color = "#e57373";
            }
        }

        if (boutonToggle) {
            if (!enPeriodeDeTheme) {
                boutonToggle.style.display = "none";
            } else {
                boutonToggle.textContent = "Thème";
                boutonToggle.style.backgroundColor = "#d41936";
                boutonToggle.style.color = "#ffffff";
                boutonToggle.style.border = "1px solid #793c3c";
                boutonToggle.style.textDecoration = "line-through";
            }
        }
    }

    // 4. Gestion du clic sur le bouton interrupteur
    if (boutonToggle && enPeriodeDeTheme) {
        boutonToggle.addEventListener("click", () => {
            const valeurActuelle = lireStatutTheme();
            if (valeurActuelle === "1") {
                ecrireStatutTheme("0");
            } else {
                ecrireStatutTheme("1");
            }
            window.location.reload();
        });
    }
});

// Fonction pour insérer le bandeau globalement juste sous l'en-tête / logo
function insererBandeauSousLogo(texte, classeSpecifique) {
    if (document.getElementById('bandeau-dynamique-theme')) return;

    const bandeau = document.createElement('div');
    bandeau.id = 'bandeau-dynamique-theme';
    bandeau.className = `bandeau-theme ${classeSpecifique}`;
    bandeau.innerHTML = `<span>${texte}</span>`;

    const header = document.querySelector('header');
    if (header) {
        header.insertAdjacentElement('afterend', bandeau);
    } else {
        document.body.prepend(bandeau);
    }
}

// ===================================================================
// Placement des boutons langue + thème PENDANT UNE PÉRIODE DE THÈME
// -------------------------------------------------------------------
// Seul le bandeau compte : on ne regarde ni le logo, ni les autres
// boutons de la page.
// - S'il reste assez de place à droite du bandeau (écran large),
//   les boutons restent à leur position normale (celle du CSS).
// - Sinon, ils descendent juste sous le bandeau, toujours à droite.
// Hors période de thème, cette fonction ne fait strictement rien.
// ===================================================================
let placementBoutonsActif = false; // passe à true uniquement en période de thème
const positionsOrigine = new Map(); // top d'origine (CSS) de chaque bouton, lu une seule fois

function placerBoutonsSousBandeau() {
    if (!placementBoutonsActif) return;

    const bandeau = document.getElementById('bandeau-dynamique-theme');
    if (!bandeau) return;

    const estVisible = b => b && getComputedStyle(b).display !== 'none';
    const langue = document.getElementById('btn-langue');
    const theme = document.getElementById('btn-toggle-theme');
    const boutons = [langue, theme].filter(estVisible);
    if (boutons.length === 0) return;

    // On mémorise une seule fois la position d'origine du CSS (avant tout déplacement)
    boutons.forEach(b => {
        if (!positionsOrigine.has(b)) positionsOrigine.set(b, parseFloat(getComputedStyle(b).top) || 0);
    });

    const marge = 10; // espace entre le bandeau et les boutons
    const zoneBandeau = bandeau.getBoundingClientRect();

    // Y a-t-il la place à droite du bandeau ?
    // (largeur du plus large bouton + sa distance au bord droit + marge)
    const largeurEcran = document.documentElement.clientWidth;
    const placeNecessaire = Math.max(...boutons.map(b =>
        b.offsetWidth + (parseFloat(getComputedStyle(b).right) || 0)
    )) + marge;

    if (largeurEcran - zoneBandeau.right >= placeNecessaire) {
        // Il y a la place : position normale du CSS
        boutons.forEach(b => { if (b.style.top) b.style.top = ''; });
        return;
    }

    // Pas la place : on descend sous le bas du bandeau, en gardant l'écart d'origine entre les boutons
    const premier = boutons[0];
    const repere = (premier.offsetParent || document.body).getBoundingClientRect().top;
    const nouveauTop = Math.round(zoneBandeau.bottom - repere + marge);
    const hautOrigine = positionsOrigine.get(premier);

    boutons.forEach(b => {
        const voulu = `${nouveauTop + positionsOrigine.get(b) - hautOrigine}px`;
        if (b.style.top !== voulu) b.style.top = voulu; // on ne touche que si ça change
    });
}

function activerPlacementBoutons() {
    placementBoutonsActif = true;

    let attente = null;
    const replacer = () => {
        cancelAnimationFrame(attente);
        attente = requestAnimationFrame(placerBoutonsSousBandeau);
    };

    replacer();
    window.addEventListener('resize', replacer);
    window.addEventListener('load', replacer); // polices / images chargées

    // Recalcule seulement si le BANDEAU change de taille (ex : passage en anglais)
    if ('ResizeObserver' in window) {
        new ResizeObserver(replacer).observe(document.getElementById('bandeau-dynamique-theme'));
    }
}


// Fonction pour générer les boules de neige du thème de Noël
function lancerNeige() {
    const styleNeige = document.createElement("style");
    styleNeige.textContent = `
        body.theme-noel {
            position: relative;
            overflow-x: hidden;
        }
        .boule-neige {
            position: fixed;
            top: 0;
            left: 0;
            will-change: transform;
            background-color: #ffffff;
            border-radius: 50%;
            pointer-events: none;
            z-index: 998;
            box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);
            opacity: 0.85;
        }
    `;
    document.head.appendChild(styleNeige);

    // ---------------------------------------------------------------
    // Nombre de boules DYNAMIQUE en fonction des FPS
    // - On mesure les FPS toutes les secondes.
    // - Si ça rame (< 30FPS) on retire des boules, si c'est fluide
    //   (>= 45 FPS) on en ajoute, toujours entre MIN et MAX.
    // - Les boules sont ajoutées au-dessus de l'écran et retirées
    //   quand elles sortent en bas : aucun "pop" visible.
    // ---------------------------------------------------------------
    const MIN_BOULES = 15;
    const MAX_BOULES = 75;
    const FPS_BAS = 30;   // en dessous : on allège
    const FPS_HAUT = 45;  // au-dessus : on peut en rajouter
    const PAS = 5;        // nombre de boules ajoutées / retirées à chaque ajustement

    let nombreCible = 45; // valeur de départ, ajustée ensuite automatiquement
    const boules = [];

    function creerBoule(depuisLeHaut) {
        const boule = document.createElement("div");
        boule.classList.add("boule-neige");

        // Taille aléatoire entre 12px et 25px (gros flocons/boules)
        const taille = Math.random() * 13 + 12;
        boule.style.width = `${taille}px`;
        boule.style.height = `${taille}px`;

        const x = Math.random() * window.innerWidth;
        // Au démarrage : réparties sur tout l'écran ; ensuite : apparaissent au-dessus
        const y = depuisLeHaut
            ? -taille - Math.random() * 150
            : Math.random() * window.innerHeight;
        const vitesseY = Math.random() * 1.2 + 1;

        // Angle aléatoire entre -15° et +15°
        const angleRad = ((Math.random() * 30) - 15) * (Math.PI / 180);
        const vitesseX = vitesseY * Math.tan(angleRad);

        boule.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        document.body.appendChild(boule);
        boules.push({ element: boule, x, y, vitesseY, vitesseX, taille });
    }

    for (let i = 0; i < nombreCible; i++) creerBoule(false);

    // Mesure des FPS
    let dernierInstant = performance.now();
    let debutMesure = dernierInstant;
    let imagesMesurees = 0;

    function ajusterNombre(fps) {
        if (fps < FPS_BAS && nombreCible > MIN_BOULES) {
            nombreCible = Math.max(MIN_BOULES, nombreCible - PAS);
        } else if (fps >= FPS_HAUT && nombreCible < MAX_BOULES) {
            nombreCible = Math.min(MAX_BOULES, nombreCible + PAS);
        }
        // Ajout immédiat (au-dessus de l'écran) si on est en dessous de la cible
        while (boules.length < nombreCible) creerBoule(true);
        // Le retrait, lui, se fait en douceur dans faireTomber()
    }

    function faireTomber(maintenant) {
        let ecart = maintenant - dernierInstant;
        dernierInstant = maintenant;

        // Onglet en arrière-plan / grosse pause : on ignore cette image pour ne pas fausser la mesure
        if (ecart > 250) {
            debutMesure = maintenant;
            imagesMesurees = 0;
            ecart = 16.67;
        } else {
            imagesMesurees++;
            if (maintenant - debutMesure >= 1000) {
                ajusterNombre(imagesMesurees * 1000 / (maintenant - debutMesure));
                debutMesure = maintenant;
                imagesMesurees = 0;
            }
        }

        // Vitesse indépendante des FPS (référence : 60 images/s)
        const facteur = ecart / 16.67;
        const largeur = window.innerWidth;
        const hauteur = window.innerHeight;

        for (let i = boules.length - 1; i >= 0; i--) {
            const b = boules[i];
            b.y += b.vitesseY * facteur;
            b.x += b.vitesseX * facteur;

            if (b.y > hauteur) {
                // Trop de boules ? On retire celle qui vient de sortir de l'écran
                if (boules.length > nombreCible) {
                    b.element.remove();
                    boules.splice(i, 1);
                    continue;
                }
                b.y = -b.taille;
                b.x = Math.random() * largeur;
            }

            if (b.x > largeur) b.x = 0;
            if (b.x < 0) b.x = largeur;

            b.element.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
        }

        requestAnimationFrame(faireTomber);
    }

    requestAnimationFrame(faireTomber);
}
