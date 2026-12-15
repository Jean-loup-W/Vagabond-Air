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
    let statutTheme = localStorage.getItem("theme");

    if (!enPeriodeDeTheme) {
        localStorage.setItem("theme", "1");
        statutTheme = "1";
    } else {
        if (statutTheme === null) {
            statutTheme = "1";
            localStorage.setItem("theme", "1");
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
            const valeurActuelle = localStorage.getItem("theme");
            if (valeurActuelle === "1") {
                localStorage.setItem("theme", "0");
            } else {
                localStorage.setItem("theme", "1");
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
            top: -20px;
            background-color: #ffffff;
            border-radius: 50%;
            pointer-events: none;
            z-index: 998;
            box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);
            opacity: 0.85;
        }
    `;
    document.head.appendChild(styleNeige);

    const nombreBoules = 45;
    const boules = [];

    for (let i = 0; i < nombreBoules; i++) {
        const boule = document.createElement("div");
        boule.classList.add("boule-neige");
        
        // Taille aléatoire entre 12px et 25px (gros flocons/boules)
        const taille = Math.random() * 13 + 12;
        boule.style.width = `${taille}px`;
        boule.style.height = `${taille}px`;
        
        let x = Math.random() * window.innerWidth;
        let y = Math.random() * window.innerHeight;
        let vitesseY = Math.random() * 1.2 + 1; 
        
        // Angle aléatoire entre -15° et +15°
        let angleDeg = (Math.random() * 30) - 15; 
        let angleRad = angleDeg * (Math.PI / 180);
        let vitesseX = vitesseY * Math.tan(angleRad);

        boule.style.left = `${x}px`;
        boule.style.top = `${y}px`;

        document.body.appendChild(boule);
        boules.push({ element: boule, x, y, vitesseY, vitesseX });
    }

    function faireTomber() {
        boules.forEach(b => {
            b.y += b.vitesseY;
            b.x += b.vitesseX;

            if (b.y > window.innerHeight) {
                b.y = -20;
                b.x = Math.random() * window.innerWidth;
            }

            if (b.x > window.innerWidth) b.x = 0;
            if (b.x < 0) b.x = window.innerWidth;

            b.element.style.top = `${b.y}px`;
            b.element.style.left = `${b.x}px`;
        });

        requestAnimationFrame(faireTomber);
    }

    requestAnimationFrame(faireTomber);
}