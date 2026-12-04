/* ============================================================================
   FOO'D ALFA — Affichage du contenu (rien à modifier ici)
   Le contenu se trouve dans js/menu.js.
   Astuce test : ajouter ?jour=vendredi à l'adresse pour simuler un autre jour.
   ============================================================================ */
(function () {
    'use strict';

    var D = window.FOODALFA;
    if (!D) { console.error('js/menu.js introuvable ou invalide.'); return; }

    /* --- Utilitaires -------------------------------------------------------- */

    // Crée un élément : h('p', { class: 'x' }, 'texte', autreElement)
    function h(tag, attrs) {
        var el = document.createElement(tag);
        if (attrs) {
            for (var k in attrs) {
                if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) continue;
                el.setAttribute(k, attrs[k]);
            }
        }
        for (var i = 2; i < arguments.length; i++) {
            var c = arguments[i];
            if (c === null || c === undefined || c === false) continue;
            if (Array.isArray(c)) { c.forEach(function (x) { if (x) el.appendChild(x); }); continue; }
            el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
        }
        return el;
    }

    // 12 -> "12 €", 12.5 -> "12,50 €" (espace insécable avant €)
    function prix(p) {
        if (p === null || p === undefined || p === '') return '';
        var n = Number(p);
        var txt = Number.isInteger(n)
            ? String(n)
            : n.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
        return txt + ' €';
    }

    function fill(id, nodes) {
        var root = document.getElementById(id);
        if (!root) return;
        root.textContent = '';
        (Array.isArray(nodes) ? nodes : [nodes]).forEach(function (n) { if (n) root.appendChild(n); });
    }

    function todo(texte) { return h('span', { class: 'todo' }, texte); }

    // Image qui n'apparaît que si le fichier existe (sinon rien ne s'affiche)
    function optionalImg(src, alt, cls, onShow) {
        if (!src) return null;
        var box = h('div', { class: cls, hidden: 'hidden' });
        var img = h('img', { src: src, alt: alt, decoding: 'async' });
        img.addEventListener('load', function () { box.hidden = false; if (onShow) onShow(box); });
        img.addEventListener('error', function () { box.remove(); });
        box.appendChild(img);
        return box;
    }

    /* --- Le jour --------------------------------------------------------------- */
    var JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
    function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

    var today = new Date().getDay();
    var forced = new URLSearchParams(location.search).get('jour');
    if (forced && JOURS.indexOf(norm(forced)) !== -1) today = JOURS.indexOf(norm(forced));

    function isDay(texte, idx) { return norm(texte).indexOf(JOURS[idx]) !== -1; }
    function servesOn(plat, idx) {
        return (plat.jours || []).some(function (j) { return norm(j) === JOURS[idx]; });
    }

    var E = D.emplacements || [];
    var spotToday = E.filter(function (e) { return isDay(e.jour, today); })[0];
    var nextSpot = null;
    if (!spotToday) {
        for (var k = 1; k <= 7 && !nextSpot; k++) {
            var idx = (today + k) % 7;
            nextSpot = E.filter(function (e) { return isDay(e.jour, idx); })[0] || null;
        }
    }
    var dishToday = (D.platsDuJour || []).filter(function (p) { return servesOn(p, today); })[0];

    /* --- Légende de l'affiche : aujourd'hui ---------------------------------- */
    (function () {
        var nodes = [];
        if (spotToday) {
            nodes.push(h('p', { class: 'today-when' }, 'Aujourd’hui : ' + spotToday.lieu));
            if (spotToday.horaires) nodes.push(h('p', { class: 'today-where' }, spotToday.horaires));
        } else if (nextSpot) {
            nodes.push(h('p', { class: 'today-when' }, 'Pas de camion aujourd’hui'));
            nodes.push(h('p', { class: 'today-where' },
                'On vous retrouve ' + norm(nextSpot.jour) + ' : ' +
                [nextSpot.lieu, nextSpot.horaires].filter(Boolean).join(', ')));
        } else {
            nodes.push(h('p', { class: 'today-when' }, 'Cuisine réunionnaise faite maison'));
            nodes.push(h('p', { class: 'today-where' }, todo('Jours, lieux et horaires à renseigner dans js/menu.js')));
        }
        if (dishToday) {
            nodes.push(h('p', { class: 'today-dish' }, 'Plat du jour : ', h('strong', null, dishToday.nom)));
        }
        fill('today-text', nodes);
    })();

    /* --- L'histoire ---------------------------------------------------------- */
    var S = D.histoire || {};
    fill('story-title', document.createTextNode(S.titre || ''));
    fill('story-text', document.createTextNode(S.texte || ''));
    var storyPhoto = optionalImg(S.photo, 'Le stand Foo’d Alfa au marché', 'story-photo', function () {
        document.getElementById('story').classList.add('has-photo');
    });
    if (storyPhoto) document.getElementById('story').insertBefore(storyPhoto, document.getElementById('story').firstChild);

    // Clic sur la remorque de l'affiche → la page descend sur l'histoire, qui s'anime à l'arrivée
    var remorque = document.querySelector('.remorque-link');
    if (remorque) {
        remorque.addEventListener('click', function () {
            var story = document.getElementById('story');
            story.classList.remove('is-arrived');
            void story.offsetWidth; // relance l'animation à chaque clic
            story.classList.add('is-arrived');
        });
    }

    /* --- L'ardoise : plats du jour ------------------------------------------- */
    var prixPlat = (D.carte || []).filter(function (c) { return /plat du jour/i.test(c.nom); })[0];
    if (prixPlat) {
        document.getElementById('plats-title').appendChild(h('span', { class: 'h3-price' }, prix(prixPlat.prix)));
    }

    // ['Poulet', 'Tomates', 'Riz basmati'] -> "Poulet, tomates, riz basmati"
    function ingredientsTexte(list) {
        return list.map(function (s, i) {
            s = String(s).trim();
            return i === 0 ? s.charAt(0).toUpperCase() + s.slice(1) : s.charAt(0).toLowerCase() + s.slice(1);
        }).join(', ');
    }

    function dish(p, opts) {
        var isToday = opts && opts.today;
        return h('li', { class: 'dish' + (isToday ? ' is-today' : '') },
            optionalImg(p.image, p.nom, 'dish-thumb'),
            h('div', { class: 'dish-body' },
                h('div', { class: 'dish-line' },
                    h('span', { class: 'dish-name' }, p.nom),
                    isToday ? h('span', { class: 'dish-tag' }, 'Aujourd’hui') : null,
                    p.badge ? h('span', { class: 'dish-tag dish-tag--soft' }, p.badge.toLowerCase()) : null,
                    p.prix ? h('span', { class: 'dish-price' }, prix(p.prix)) : null),
                (p.ingredients && p.ingredients.length)
                    ? h('p', { class: 'dish-ing' }, ingredientsTexte(p.ingredients))
                    : null));
    }

    fill('plats-list', (D.platsDuJour || []).map(function (p) {
        return dish(p, { today: servesOn(p, today) });
    }));

    /* --- L'ardoise : formules ------------------------------------------------- */
    fill('formules-list', (D.formules || []).map(function (f) {
        return h('li', { class: 'formule' },
            h('div', { class: 'formule-body' },
                h('p', { class: 'formule-name' }, f.nom),
                h('p', { class: 'formule-compo' }, f.compo)),
            h('span', { class: 'formule-price' }, prix(f.prix)));
    }));

    /* --- L'ardoise : spécialités --------------------------------------------- */
    fill('specialites-list', (D.specialites || []).map(function (s) { return dish(s); }));

    /* --- L'ardoise : à la carte ---------------------------------------------- */
    fill('carte-list', (D.carte || []).map(function (c) {
        return h('li', null,
            h('span', { class: 'nom' }, c.nom),
            h('span', { class: 'dots', 'aria-hidden': 'true' }),
            h('span', { class: 'val' }, prix(c.prix)));
    }));

    /* --- Où trouver le camion ------------------------------------------------ */
    fill('emplacements', E.length
        ? h('ul', { class: 'spots' }, E.map(function (e) {
            var now = isDay(e.jour, today);
            return h('li', { class: now ? 'is-today' : null },
                h('strong', null, e.jour, now ? h('span', { class: 'spot-today' }, 'aujourd’hui') : null),
                h('span', null, e.lieu),
                h('span', { class: 'spot-time' }, e.horaires));
        }))
        : todo('Jours, lieux et horaires du camion à renseigner dans js/menu.js'));

    /* --- Commander ----------------------------------------------------------- */
    var C = D.contact || {};
    var tel = (C.telephone || '').trim();
    var mail = (C.email || '').trim();
    var telHref = tel ? 'tel:' + tel.replace(/[^\d+]/g, '').replace(/^0/, '+33') : null;
    function mailto(sujet) { return 'mailto:' + mail + '?subject=' + encodeURIComponent(sujet); }

    fill('order-actions', [
        tel ? h('a', { class: 'btn btn--sun', href: telHref }, 'Appeler le ' + tel)
            : todo('Téléphone à renseigner dans js/menu.js'),
        mail ? h('a', { class: 'btn btn--line', href: mailto('Commande Foo’d Alfa') }, 'Commander par e-mail')
             : todo('E-mail à renseigner dans js/menu.js'),
    ]);

    var reseaux = [];
    if (C.instagram) reseaux.push(h('a', { href: C.instagram, rel: 'noopener', target: '_blank' }, 'Instagram'));
    if (C.facebook)  reseaux.push(h('a', { href: C.facebook,  rel: 'noopener', target: '_blank' }, 'Facebook'));
    fill('social', reseaux.length
        ? [document.createTextNode('Suivez le camion sur ')].concat(
            reseaux.reduce(function (acc, a, i) { if (i) acc.push(document.createTextNode(' et ')); acc.push(a); return acc; }, []))
        : []);

    /* --- Données structurées (référencement Google) ------------------------- */
    var ld = {
        '@context': 'https://schema.org',
        '@type': 'FoodEstablishment',
        name: 'Foo’d Alfa',
        description: 'Food truck de cuisine réunionnaise faite maison : caris, rougails, bouchons, samoussas.',
        servesCuisine: ['Réunionnaise', 'Créole'],
        priceRange: '€',
    };
    var villes = [];
    E.forEach(function (e) {
        var v = String(e.lieu || '').replace(/^marché (de |d’|d')/i, '').trim();
        if (v && villes.indexOf(v) === -1) villes.push(v);
    });
    if (villes.length) ld.areaServed = villes;
    if (location.protocol.indexOf('http') === 0) ld.url = location.origin + location.pathname;
    if (tel) ld.telephone = tel;
    if (mail) ld.email = mail;
    var same = [C.instagram, C.facebook].filter(Boolean);
    if (same.length) ld.sameAs = same;
    document.head.appendChild(h('script', { type: 'application/ld+json' }, JSON.stringify(ld)));

    /* --- Année du pied de page --------------------------------------------- */
    var y = document.getElementById('annee');
    if (y) y.textContent = new Date().getFullYear();
})();
