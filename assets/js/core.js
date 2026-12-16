export function suivant(n) {
    document.querySelectorAll('.etape').forEach(e => e.classList.remove('active'));
    const cible = document.getElementById('etape' + n);
    if (cible) {
        cible.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

export function retour(n) { suivant(n); }

export function quitterVersAccueil() {
    if (confirm("Revenir au menu principal ?")) {
        window.location.href = "index.html";
    }
}

export function copierGPS(coordonnees) {
    navigator.clipboard.writeText(coordonnees).then(() => {
        const notification = document.createElement('div');
        notification.textContent = "Copié dans le presse-papier !";
        notification.className = 'notification-copie';
        document.body.appendChild(notification);
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => document.body.removeChild(notification), 500);
        }, 1000);
    }).catch(err => console.error("Erreur lors de la copie :", err));
}



export function basculerBulle(elementNuage) {
    const bulle = elementNuage.nextElementSibling;
    if (bulle) bulle.classList.toggle('active');
}

// Signalement de bug. Les "name" des champs sont les catégories du mail reçu,
// dans l'ordre du formulaire : Pseudo, Parcours, Objet, Message, email.
// Ici on ne prépare que le sujet du mail : « 🚩 Bug – Vivonne – objet ».
export function preparerEnvoiBug(form) {
    const parcours = form.Parcours.value;
    const objet = form.Objet.value.trim() || "Signalement de bug";
    form.querySelector('[name="subject"]').value = `🚩 Bug – ${parcours} – ${objet}`;
    setTimeout(() => form.reset(), 100);
    return true;
}

// ---------------------------------------------------------------------
//  COMPTEURS DE CARACTÈRES des formulaires
//  Dans le HTML : <input ... data-max="15">  ou  <textarea ... data-max="1000">
//  - un compteur « 12/15 » s'affiche en bas à gauche du champ ;
//  - au-delà de la limite on peut continuer à écrire, mais le compteur
//    passe en rouge et le bouton Envoyer du formulaire est grisé.
//  Styles : .compteur-caracteres / .champ-trop-long / .envoi-bloque (style.css)
// ---------------------------------------------------------------------

// Compte les caractères tels qu'on les voit : un emoji = 1 caractère
const decoupeur = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter('fr', { granularity: 'grapheme' }) : null;
function longueurVisible(texte) {
    if (decoupeur) {
        let n = 0;
        for (const _ of decoupeur.segment(texte)) n++;
        return n;
    }
    return Array.from(texte).length;
}

function mettreAJourCompteur(champ) {
    const max = parseInt(champ.dataset.max, 10);
    const compteur = champ.compteurCaracteres;
    if (!compteur || !max) return;
    const longueur = longueurVisible(champ.value);
    const tropLong = longueur > max;
    compteur.textContent = `${longueur}/${max}`;
    compteur.classList.toggle('trop-long', tropLong);
    champ.classList.toggle('champ-trop-long', tropLong);
    mettreAJourBoutonEnvoi(champ.form);
}

// Grise le bouton Envoyer tant qu'un champ du formulaire dépasse sa limite
function mettreAJourBoutonEnvoi(form) {
    if (!form) return;
    const bloque = Array.from(form.querySelectorAll('[data-max]')).some(c => c.classList.contains('champ-trop-long'));
    form.querySelectorAll('button[type="submit"], input[type="submit"]').forEach(bouton => {
        bouton.disabled = bloque;
        bouton.classList.toggle('envoi-bloque', bloque);
        bouton.title = bloque ? 'Un champ est trop long' : '';
    });
}

/** Ajoute les compteurs aux champs [data-max] de la page (ou d'une partie ajoutée après coup). */
export function activerCompteurs(racine = document) {
    racine.querySelectorAll('[data-max]').forEach(champ => {
        if (champ.compteurCaracteres) return; // déjà fait
        const compteur = document.createElement('span');
        compteur.className = 'compteur-caracteres';
        champ.insertAdjacentElement('afterend', compteur);
        champ.compteurCaracteres = compteur;
        mettreAJourCompteur(champ);
    });
}

// Saisie, collage, effacement…
document.addEventListener('input', e => {
    if (e.target.matches && e.target.matches('[data-max]')) mettreAJourCompteur(e.target);
});
// Après l'envoi, les formulaires sont vidés (form.reset) : on remet les compteurs à zéro
document.addEventListener('reset', e => {
    setTimeout(() => e.target.querySelectorAll('[data-max]').forEach(mettreAJourCompteur), 0);
}, true);
// Sécurité : même si le bouton était contourné, un formulaire trop long n'est pas envoyé
document.addEventListener('submit', e => {
    const form = e.target;
    form.querySelectorAll('[data-max]').forEach(mettreAJourCompteur);
    if (form.querySelector('.champ-trop-long')) {
        e.preventDefault();
        e.stopPropagation(); // n'exécute pas onsubmit (qui viderait le formulaire)
    }
}, true);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => activerCompteurs());
} else {
    activerCompteurs();
}

// Exposition sur window pour compatibilité avec les attributs onclick dans le HTML
window.suivant = suivant;
window.retour = retour;
window.quitterVersAccueil = quitterVersAccueil;
window.copierGPS = copierGPS;
window.basculerBulle = basculerBulle;
window.preparerEnvoiBug = preparerEnvoiBug;
window.activerCompteurs = activerCompteurs;
