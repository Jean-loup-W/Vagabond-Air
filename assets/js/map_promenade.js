// =====================================================================
//  CARTE + DIALOGUES — commun à TOUTES les pages promenade
//
//  Ce fichier ne contient AUCUNE donnée de promenade : il lit les points
//  et les dialogues écrits dans la page HTML qui le charge.
//  Les noms et icônes des personnages viennent de equipe.js.
//
//  ---------------------------------------------------------------------
//  UTILISATION DANS UNE PAGE PROMENADE
//  ---------------------------------------------------------------------
//  Dans le <head> :
//      <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"/>
//      (styles : classes .dialogue-promenade dans /assets/css/style.css)
//
//  Dans le <body> : les points, dans l'ordre (= numéro sur la carte)
//      <div class="promenade-points" hidden>
//          <div class="point" data-nom="Nom du lieu" data-gps="46.4268, 0.2620">
//              <p data-perso="explorax">Réplique courte.</p>
//              <p data-perso="boussolo">Indication vers l'étape suivante.</p>
//          </div>
//      </div>
//
//    - data-perso = slug du personnage dans equipe.js (ex : boussolo)
//    - un élément SANS data-perso est affiché tel quel (image, texte libre…)
//    - option : data-texte-retour="..." sur .promenade-points pour changer
//      le texte du bouton en bas du dialogue
//
//  Boutons :
//      onclick="afficherCarte()"            → carte avec tous les points
//      onclick="afficherCarte(lat, lng)"    → carte centrée sur un point
//
//  En fin de <body> :
//      <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
//      <script type="module" src="/assets/js/map_promenade.js"></script>
// =====================================================================

import { equipe } from '/assets/js/equipe.js';

var TEXTE_RETOUR_DEFAUT = '🗺️ Retour à la carte';

var map = null;
var markers = [];
var userPosition = null;
var positionLayer = null;

// ---------------------------------------------------------------------
//  Lecture des points écrits dans le HTML
// ---------------------------------------------------------------------
function lirePointsDeLaPage() {
    var points = [];
    document.querySelectorAll('.promenade-points .point').forEach(function (el) {
        var gps = (el.dataset.gps || '').split(',');
        var lat = parseFloat(gps[0]);
        var lng = parseFloat(gps[1]);
        if (isNaN(lat) || isNaN(lng)) {
            console.warn('Promenade : data-gps invalide pour le point', el.dataset.nom || el);
            return;
        }
        points.push({ lat: lat, lng: lng, nom: el.dataset.nom || '', element: el });
    });
    return points;
}

// "boussolo" → "🧭 Boussolo" (depuis equipe.js)
function nomPersonnage(slug) {
    var perso = equipe[slug];
    if (!perso) {
        console.warn('Promenade : personnage inconnu dans equipe.js :', slug);
        return slug;
    }
    return perso.icone + ' ' + perso.nom;
}

// ---------------------------------------------------------------------
//  Création des fenêtres (carte + dialogue) si la page ne les a pas
// ---------------------------------------------------------------------
function creerFenetres() {
    var carteModal = document.getElementById('carte-modal');
    if (!carteModal) {
        carteModal = document.createElement('div');
        carteModal.id = 'carte-modal';
        carteModal.className = 'carte-modal';
        carteModal.innerHTML =
            '<button type="button" class="carte-fermer" aria-label="Fermer la carte">&times; Fermer la carte</button>' +
            '<div id="carte-plein-ecran"></div>';
        carteModal.querySelector('button').addEventListener('click', fermerCarte);
        document.body.appendChild(carteModal);
    }

    var conteneurPoints = document.querySelector('.promenade-points');
    var texteRetour = (conteneurPoints && conteneurPoints.dataset.texteRetour) || TEXTE_RETOUR_DEFAUT;

    // Le cadre .etape (style.css) = même fond derrière le texte que dans les aventures
    var dialogue = document.createElement('div');
    dialogue.id = 'dialogue-promenade';
    dialogue.className = 'dialogue-promenade';
    dialogue.setAttribute('role', 'dialog');
    dialogue.setAttribute('aria-modal', 'true');
    dialogue.innerHTML =
        '<div class="etape active">' +
            '<h2 class="dialogue-promenade-titre"></h2>' +
            '<div class="dialogue-promenade-repliques"></div>' +
            '<button type="button" class="dialogue-promenade-fermer btn-accueil"></button>' +
        '</div>';
    dialogue.querySelector('button').textContent = texteRetour;
    dialogue.querySelector('button').addEventListener('click', fermerDialogue);
    document.body.appendChild(dialogue);

    return {
        carteModal: carteModal,
        conteneurCarte: document.getElementById('carte-plein-ecran'),
        dialogue: dialogue,
        titre: dialogue.querySelector('.dialogue-promenade-titre'),
        repliques: dialogue.querySelector('.dialogue-promenade-repliques')
    };
}

var ui = creerFenetres();

// ---------------------------------------------------------------------
//  Dialogue plein écran
// ---------------------------------------------------------------------
function ouvrirDialogue(point, numero) {
    ui.titre.textContent = 'Étape ' + numero + ' — ' + point.nom;
    ui.repliques.innerHTML = '';

    Array.prototype.forEach.call(point.element.children, function (enfant) {
        var slug = enfant.dataset.perso;
        if (!slug) {
            // Élément libre : recopié tel quel
            ui.repliques.appendChild(enfant.cloneNode(true));
            return;
        }
        // Réplique : même présentation que dans les aventures
        var p = document.createElement('p');
        var nom = document.createElement('span');
        nom.className = 'nom-perso';
        nom.textContent = nomPersonnage(slug);
        p.appendChild(nom);
        p.insertAdjacentHTML('beforeend', ' – ' + enfant.innerHTML);
        ui.repliques.appendChild(p);
    });

    ui.dialogue.scrollTop = 0;
    ui.dialogue.classList.add('active');
}

function fermerDialogue() {
    ui.dialogue.classList.remove('active');
}

// ---------------------------------------------------------------------
//  Carte (même fonctionnement que map.js)
// ---------------------------------------------------------------------
function mettreAJourPosition() {
    if (!map || !userPosition) return;
    var lat = userPosition.coords.latitude;
    var lng = userPosition.coords.longitude;
    var accuracy = userPosition.coords.accuracy;

    if (positionLayer) {
        positionLayer.marker.setLatLng([lat, lng]);
        positionLayer.circle.setLatLng([lat, lng]).setRadius(accuracy);
    } else {
        var circle = L.circle([lat, lng], {
            radius: accuracy,
            color: '#4a90d9',
            fillColor: '#4a90d9',
            fillOpacity: 0.15,
            weight: 1
        }).addTo(map);
        var pointeur = L.circleMarker([lat, lng], {
            radius: 8,
            color: '#fff',
            weight: 2,
            fillColor: '#4a90d9',
            fillOpacity: 1
        }).addTo(map);
        positionLayer = { marker: pointeur, circle: circle };
    }
}

function iconeNumero(n) {
    return L.divIcon({
        className: 'marker-numero',
        html: '<span><b>' + n + '</b></span>',
        iconSize: [28, 28],
        iconAnchor: [14, 14]
    });
}

function normaliserPoint(p) {
    if (Array.isArray(p)) return { lat: p[0], lng: p[1] };
    return p;
}

// afficherCarte()           → tous les points de la page (avec dialogues)
// afficherCarte(lat, lng)   → un seul point, comme map.js
// afficherCarte([points])   → liste de points, comme map.js
function afficherCarte(pointsOuLat, lng) {
    var points;
    if (pointsOuLat === undefined) {
        points = lirePointsDeLaPage();
    } else {
        points = (Array.isArray(pointsOuLat) ? pointsOuLat : [lng !== undefined ? [pointsOuLat, lng] : pointsOuLat])
            .map(normaliserPoint);
    }
    if (!points.length) {
        console.warn('Promenade : aucun point à afficher.');
        return;
    }

    if (!map) {
        map = L.map(ui.conteneurCarte, { zoomControl: true, attributionControl: false });
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19 }).addTo(map);
    }

    markers.forEach(function (m) { map.removeLayer(m); });
    markers = points.map(function (p, i) {
        var options = points.length > 1 ? { icon: iconeNumero(i + 1) } : {};
        var m = L.marker([p.lat, p.lng], options).addTo(map);
        if (p.element) {
            m.on('click', function () { ouvrirDialogue(p, i + 1); });
        } else if (p.label) {
            m.bindPopup(p.label);
        }
        return m;
    });

    if (points.length === 1) {
        map.setView([points[0].lat, points[0].lng], 19);
    } else {
        map.fitBounds(L.latLngBounds(points.map(function (p) { return [p.lat, p.lng]; })), { padding: [40, 40] });
    }

    ui.carteModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
        map.invalidateSize();
        mettreAJourPosition();
    }, 50);
}

function fermerCarte() {
    fermerDialogue();
    ui.carteModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Échap : ferme d'abord le dialogue, puis la carte
document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (ui.dialogue.classList.contains('active')) fermerDialogue();
    else if (ui.carteModal.classList.contains('active')) fermerCarte();
});

if (navigator.geolocation) {
    navigator.geolocation.watchPosition(function (position) {
        userPosition = position;
        mettreAJourPosition();
    }, function (err) {
        console.warn('Géolocalisation indisponible :', err.message);
    }, { enableHighAccuracy: true, maximumAge: 5000, timeout: 5000 });
}

window.afficherCarte = afficherCarte;
window.fermerCarte = fermerCarte;
window.fermerDialogue = fermerDialogue;
