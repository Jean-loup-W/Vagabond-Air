// /assets/js/themes.js

const listeThemes = [ 
    {
        nom: "theme-harcelement",
        actif: "flag", // true pour tester tout de suite, ou "flag" pour utiliser les dates
        dateDebut: "12-10", // 10 décembre (début)
        dateFin: "12-10",   // 10 décembre (fin)
        texteBandeau: "NON AU HARCÈLEMENT",
        classeBandeau: "bandeau-theme-harcelement"
    },
    {
        nom: "theme-noel",
        actif: false,
        dateDebut: "12-15",
        dateFin: "12-26",
        texteBandeau: "🎄 Joyeuses fêtes avec Vagabond'air !",
        classeBandeau: "bandeau-theme-noel"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    const maintenant = new Date();
    const anneeActuelle = maintenant.getFullYear();

    let themeActifTrouve = null;
    let enPeriodeDeTheme = false;

    // 1. Vérification des dates et des thèmes actifs
    for (const theme of listeThemes) {
        if (theme.actif === false) continue;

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
        // Hors période : on remet par défaut la variable à 1 pour la prochaine fois
        localStorage.setItem("theme", "1");
        statutTheme = "1";
    } else {
        // En période : si la variable n'existe pas encore, on l'initialise à "1"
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
        
        if (window.location.pathname.includes("propos.html")) {
            insererBandeau(themeActifTrouve.texteBandeau, themeActifTrouve.classeBandeau);
        }

        // Chargement de "themes.html" et extraction ciblée du bon bloc de texte
        if (elementTheme) {
            fetch('themes.html') // Adapte le chemin si ton fichier est dans un sous-dossier (ex: '../themes.html')
                .then(response => {
                    if (!response.ok) throw new Error("Fichier themes.html introuvable");
                    return response.text();
                })
                .then(htmlText => {
                    const parser = new DOMParser();
                    const docHtml = parser.parseFromString(htmlText, 'text/html');
                    
                    // Recherche le bloc correspondant au nom du thème actif (ex: #theme-harcelement)
                    const blocRecherche = docHtml.getElementById(themeActifTrouve.nom);

                    if (blocRecherche) {
                        elementTheme.innerHTML = blocRecherche.outerHTML;
                    } else {
                        elementTheme.textContent = "Thème actif : " + themeActifTrouve.texteBandeau;
                    }
                })
                .catch(error => {
                    console.error("Erreur de chargement des thèmes:", error);
                    elementTheme.textContent = "Thème actif : " + themeActifTrouve.texteBandeau;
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
                elementTheme.textContent = " Si vous souhaitez voir le texte correspondant à la période activer le thème sur l'accueil.";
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
            // Recharge la page pour appliquer instantanément le changement
            window.location.reload();
        });
    }
});

function insererBandeau(texte, classeSpecifique) {
    if (document.getElementById('bandeau-dynamique-theme')) return;

    const bandeau = document.createElement('div');
    bandeau.id = 'bandeau-dynamique-theme';
    bandeau.className = `bandeau-theme ${classeSpecifique}`;
    bandeau.innerHTML = `<span>${texte}</span>`;

    document.body.prepend(bandeau);
}
