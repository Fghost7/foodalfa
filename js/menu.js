/* ============================================================================
   FOO'D ALFA — TOUT LE CONTENU MODIFIABLE EST ICI
   ----------------------------------------------------------------------------
   C'est le seul fichier à modifier pour changer les plats, les prix,
   les contacts ou les emplacements du camion.

   Règles simples :
   - Garder les guillemets '...' autour des textes.
   - Pour une apostrophe dans un texte, utiliser ’ (apostrophe typographique)
     ou écrire \' (ex. 'Pâte d\'arachide').
   - Un prix : un nombre, sans le symbole € (ex. 12 ou 12.5).
   - Pas de prix : null.
   - Photos : déposez le fichier au chemin indiqué (ex. images/plats/mines.jpg).
     Tant que le fichier est absent, un encart « Photo à venir » s'affiche.
   ============================================================================ */

window.FOODALFA = {

    /* --- Contact & commandes ------------------------------------------------
       Laisser '' (vide) tant que l'info n'est pas connue : un encart
       « à compléter » s'affiche à la place pour ne rien oublier.          */
    contact: {
        telephone: '06 45 96 23 03',
        email: 'foodalfa974@gmail.com',
        instagram: 'https://www.instagram.com/food_alfa974/',
        facebook: '',         // lien de la page Facebook « Foo’d Alfa », ex. 'https://www.facebook.com/...'
    },

    /* --- L'histoire (section sous l'affiche) --------------------------------
       Astuce : racontez qui cuisine, d'où viennent les recettes, pourquoi
       « Alfa »… C'est ce qui rend le site unique.
       photo : ex. 'images/stand.jpg' (le stand, la cuisine, vous).
       Sans photo, le texte s'affiche seul, centré.                         */
    histoire: {
        titre: 'La Réunion dans votre assiette',
        texte: 'Une cuisine réunionnaise de caractère, préparée avec des produits bruts et le respect des traditions. Découvrez nos caris et rougails mijotés comme là-bas.',
        photo: 'images/stand.jpg',
    },

    /* --- Où trouver le camion ----------------------------------------------
       Une ligne par jour de présence. Supprimer les lignes inutiles.
       Le jour d'aujourd'hui est mis en avant automatiquement, et affiché
       en haut de la page.                                                  */
    emplacements: [
        // horaires : à compléter, ex. '11h30 – 14h' (laisser '' si inconnu)
        { jour: 'Lundi',    lieu: 'Centron',                          horaires: '' },
        { jour: 'Mardi',    lieu: 'Marché de Moûtiers',               horaires: '' },
        { jour: 'Mercredi', lieu: 'Pomblière',                        horaires: '' },
        { jour: 'Jeudi',    lieu: 'Marché d’Aime',                    horaires: '' },
        { jour: 'Vendredi', lieu: 'Marché de Moûtiers',               horaires: '' },
        { jour: 'Samedi',   lieu: 'Marché de Bourg-Saint-Maurice',    horaires: '' },
    ],

    /* --- Les formules (menus) ---------------------------------------------- */
    formules: [
        { nom: 'La Complète',       compo: 'Plat du jour + dessert du jour + boisson*',              prix: 16 },
        { nom: 'Achard & Dessert',  compo: 'Achard + 6 bouchées** + dessert du jour + boisson*',     prix: 15 },
        { nom: 'Le Gratiné',        compo: 'Sandwich bouchons gratiné + dessert du jour + boisson*', prix: 13 },
        { nom: 'Achard & Bouchées', compo: 'Achard + 6 bouchées** + boisson*',                       prix: 10 },
    ],

    /* --- Les plats du jour (rotation) --------------------------------------
       Facultatif : ajoutez  jours: ['mardi', 'vendredi']  à un plat pour
       qu'il soit marqué « Aujourd'hui » ces jours-là (et annoncé en haut
       de la page).                                                         */
    platsDuJour: [
        {
            nom: 'Rougail Saucisse',
            image: 'images/plats/rougail-saucisse.jpg',
            ingredients: ['Saucisses de porc maison', 'Tomates', 'Oignons', 'Épices', 'Zambrocal (riz au curcuma et haricots rouges)'],
        },
        {
            nom: 'Poulet Dakatine',
            image: 'images/plats/poulet-dakatine.jpg',
            ingredients: ['Poulet', 'Tomates', 'Pâte d’arachide', 'Oignons', 'Gingembre', 'Ail', 'Riz basmati'],
        },
        {
            nom: 'Cari zœufs massalé',
            image: 'images/plats/cari-zoeufs-massale.jpg',
            ingredients: ['Œuf', 'Tomate', 'Oignon, ail', 'Curcuma, massalé, thym', 'Feuille de caloupilé', 'Riz basmati'],
        },
        {
            nom: 'Cari boucané bringelle',
            image: 'images/plats/cari-boucane-bringelle.jpg',
            ingredients: ['Porc', 'Bringelle (aubergine)', 'Oignon, ail', 'Tomate', 'Thym', 'Riz basmati'],
        },
        {
            nom: 'Mines',
            image: 'images/plats/mines.jpg',
            ingredients: ['Nouilles', 'Crevette, œuf ou jambon', 'Carotte', 'Chou chinois', 'Oignon, ail', 'Huile de sésame, sauce soja'],
        },
        {
            nom: 'Poulet coco',
            image: 'images/plats/poulet-coco.jpg',
            ingredients: ['Poulet', 'Tomate', 'Oignon, ail', 'Poivron', 'Lait de coco', 'Riz basmati'],
        },
    ],

    /* --- Les spécialités faites maison -------------------------------------
       badge : petite mention à côté du nom (ex. 'Fait maison'), ou null.   */
    specialites: [
        {
            nom: 'Achard', prix: 4, image: 'images/specialites/achard.jpg', badge: null,
            ingredients: ['Chou', 'Carottes', 'Haricots', 'Piment', 'Ail', 'Gingembre', 'Curcuma', 'Cumin', 'Huile, vinaigre, sel, poivre'],
        },
        {
            nom: 'Sandwich bouchons gratiné', prix: 8, image: 'images/specialites/sandwich-gratine.jpg', badge: null,
            ingredients: ['Bouchons porc combawa', 'Pain', 'Emmental râpé'],
        },
        {
            nom: 'Bouchons porc combawa', prix: null, image: 'images/specialites/bouchons.jpg', badge: 'Fait maison',
            ingredients: ['Porc', 'Oignons cebettes', 'Poudre de manioc', 'Combawa', 'Sel, poivre'],
        },
        {
            nom: 'Bonbons piment', prix: null, image: 'images/specialites/bonbons-piment.jpg', badge: 'Fait maison',
            ingredients: ['Pois du cap', 'Oignons cebettes', 'Cumin, curcuma', 'Gingembre', 'Coriandre', 'Piment', 'Sel, poivre, huile'],
        },
        {
            nom: 'Samoussas', prix: null, image: 'images/specialites/samoussas.jpg', badge: null,
            ingredients: ['Au choix : légumes, bœuf, thon, poulet ou fromage'],
        },
        {
            nom: 'Macatia', prix: null, image: 'images/specialites/macatia.jpg', badge: 'Fait maison',
            ingredients: ['Petit pain sucré réunionnais'],
        },
    ],

    /* --- À la carte (produits seuls) --------------------------------------- */
    carte: [
        { nom: 'Plat du jour', prix: 10 },
        { nom: 'Sandwich bouchons gratiné', prix: 8 },
        { nom: 'Sandwich froid', prix: 6 },
        { nom: '6 bouchées (bouchons, samoussas ou bonbons piment)', prix: 5 },
        { nom: 'Achard', prix: 4 },
        { nom: 'Dessert du jour', prix: 5 },
        { nom: 'Jus de fruits frais 33 cl', prix: 6 },
        { nom: 'Boisson (canette, bouteille d’eau ou café)', prix: 2 },
    ],
};
