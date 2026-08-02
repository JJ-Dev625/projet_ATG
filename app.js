// ==========================================
// BASE DE DONNÉES DES PROVINCES DU GABON (ATG)
// ==========================================
const provincesDatabase = {
  estuaire: {
    name: "Province de l'Estuaire",
    subtitle:
      "Cap sur la province côtière, carrefour dynamique entre plages paradisiaques et vie urbaine.",
    tourists: [
      {
        title: "Les Plages de Pointe-Denis",
        desc: "Évasion paradisiaque, sable fin et détente à quelques minutes de la capitale.",
        img: "./images/pg.jpg",
      },
      {
        title: "L'Arboretum de Sibang",
        desc: "Immersion totale dans la biodiversité luxuriante et la forêt équatoriale.",
        img: "./images/arbo.jpg",
      },
      {
        title: "Le Front de Mer de Libreville",
        desc: "Promenade animée face à l'océan Atlantique au coucher du soleil.",
        img: "./images/mer.jpg",
      },
      {
        title: "L'Arboreum / Pongara",
        desc: "Espaces sauvages et parcs nationaux aux portes de Libreville.",
        img: "./images/pon.jpg",
      },
    ],
    agencies: [
      {
        name: "Major Transport",
        acronym: "MT",
        badge: "Climatisé",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Départs quotidiens - Confort supérieur vers l'intérieur",
        price: "10 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Major Express",
        acronym: "ME",
        badge: "Express",
        badgeColor: "bg-amber-50 text-amber-700",
        desc: "Rapidité et sécurité sur l'axe principal",
        price: "12 500 FCFA",
        status: "🟡 Places limitées (Forte affluence)",
        statusColor: "bg-amber-50 text-amber-700 border border-amber-200",
      },
      {
        name: "Estuaire Voyages",
        acronym: "EV",
        badge: "VIP",
        badgeColor: "bg-purple-50 text-purple-700",
        desc: "Service haut de gamme avec Wi-Fi à bord",
        price: "15 000 FCFA",
        status: "🔴 Saturé (Complet - Report au lendemain)",
        statusColor: "bg-red-50 text-red-700 border border-red-200",
      },
    ],
  },
  "haut-ogooue": {
    name: "Province du Haut-Ogooué",
    subtitle:
      "Découvrez les hauts plateaux de l'est, entre réserves animalières et dynamisme minier.",
    tourists: [
      {
        title: "Le Lékédi Park (Bakoumba)",
        desc: "Réserve animalière exceptionnelle pour observer la faune sauvage locale.",
        img: "./images/le.jpg",
      },
      {
        title: "Pont en liagne de Poubara",
        desc: "Un incontournable au G2 .",
        img: "./images/plp.jpg",
      },
      {
        title: "Les plateau batéké",
        desc: "Un site touristique très prisé.",
        img: "./images/pb.jpg",
      },
      {
        title: "Les Chutes de Poubara",
        desc: "Magnifiques chutes d'eau.",
        img: "./images/cp.jpg",
      },
    ],
    agencies: [
      {
        name: "Ogooué Confort",
        acronym: "OC",
        badge: "Grand Confort",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Liaison directe Libreville - Franceville",
        price: "25 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Franceville Express",
        acronym: "FE",
        badge: "Rapide",
        badgeColor: "bg-amber-50 text-amber-700",
        desc: "Voyages de nuit sécurisés et ponctuels",
        price: "22 000 FCFA",
        status: "🟡 Places limitées (Forte affluence)",
        statusColor: "bg-amber-50 text-amber-700 border border-amber-200",
      },
    ],
  },
  "moyen-ogooue": {
    name: "Province du Moyen-Ogooué",
    subtitle:
      "Explorez l'île de Lambaréné et les superbes paysages lacustres du fleuve Ogooué.",
    tourists: [
      {
        title: "L'Hôpital Albert Schweitzer",
        desc: "Lieu historique mondialement connu au cœur de Lambaréné.",
        img: "./images/as.jpg",
      },
      {
        title: "Le fleuve Ogooué",
        desc: "Balades en pirogue inoubliables sur l'Ogooué.",
        img: "./images/bep.jpg",
      },
      {
        title: "Le pont d'Isaac",
        desc: "Très long pour ceux qui y ont déjà marché.",
        img: "./images/lren.jpg",
      },
      {
        title: "Statut du roi Kombé",
        desc: "Sites naturels mystérieux propices à l'écotourisme.",
        img: "./images/rk.jpg",
      },
    ],
    agencies: [
      {
        name: "Lambaréné Fluvial & Route",
        acronym: "LFR",
        badge: "Populaire",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Service régulier vers Lambaréné et Ndjolé",
        price: "12 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Ogooué Transport",
        acronym: "OT",
        badge: "Climatisé",
        badgeColor: "bg-green-50 text-green-700",
        desc: "Sièges inclinables et espace bagages optimisé",
        price: "14 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
    ],
  },
  ngounie: {
    name: "Province de la Ngounié",
    subtitle: "Terre de traditions et de nature sauvage au sud du pays.",
    tourists: [
      {
        title: "Les Grottes de Lebamba",
        desc: "Exploration souterraine fascinante chargée de mystères et d'histoire.",
        img: "./images/gl.jpg",
      },
      {
        title: "Le Mont Iboundji",
        desc: "L'un des points culminants du Gabon, idéal pour les randonneurs.",
        img: "./images/ib2.jpg",
      },
      {
        title: "Les Chutes de l'Impératrice",
        desc: "Cascade spectaculaire nichée au cœur d'une végétation luxuriante.",
        img: "./images/ci.jpg",
      },
      {
        title: "La lac bleu",
        desc: "une eau aussi limpide que mystérieuse.",
        img: "./images/lb.jpg",
      },
    ],
    agencies: [
      {
        name: "Ngounié Express",
        acronym: "NE",
        badge: "Direct",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Liaison directe vers Mouila et Ndendé",
        price: "15 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Sud Transport",
        acronym: "ST",
        badge: "Économique",
        badgeColor: "bg-amber-50 text-amber-700",
        desc: "Le meilleur rapport qualité/prix pour la Ngounié",
        price: "13 000 FCFA",
        status: "🟡 Places limitées (Forte affluence)",
        statusColor: "bg-amber-50 text-amber-700 border border-amber-200",
      },
    ],
  },
  nyanga: {
    name: "Province de la Nyanga",
    subtitle:
      "À la découverte de l'extrême sud, entre forêts denses et embouchures maritimes.",
    tourists: [
      {
        title: "Les Plages de Mayumba",
        desc: "Site mondial de ponte des tortues luths le long de l'océan.",
        img: "./images/pm.jpg",
      },
      {
        title: "Le Parc National de Mayumba",
        desc: "Rencontre unique entre la savane côtière et l'océan Atlantique.",
        img: "./images/prm.jpg",
      },
      {
        title: "La Nyanga Fluviale",
        desc: "Fleuve majestueux bordé de paysages sauvages et authentiques.",
        img: "./images/nf.jpg",
      },
      {
        title: "Basse Nyanga",
        desc: "Très beau paysage naturel.",
        img: "./images/bn.jpg",
      },
    ],
    agencies: [
      {
        name: "Nyanga Voyages",
        acronym: "NV",
        badge: "Grand Sud",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Trajets confortables vers Tchibanga et Mayumba",
        price: "20 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Tchibanga Pullman",
        acronym: "TP",
        badge: "Confort",
        badgeColor: "bg-purple-50 text-purple-700",
        desc: "Voyage longue distance tout équipé",
        price: "22 500 FCFA",
        status: "🔴 Saturé (Complet - Report au lendemain)",
        statusColor: "bg-red-50 text-red-700 border border-red-200",
      },
    ],
  },
  "ogooue-ivindo": {
    name: "Province de l'Ogooué-Ivindo",
    subtitle:
      "Au cœur de la grande réserve forestière et des majestueuses chutes de Kongou.",
    tourists: [
      {
        title: "Les Chutes de Kongou",
        desc: "L'une des cascades les plus impressionnantes d'Afrique centrale.",
        img: "./images/ck.jpg",
      },
      {
        title: "Le Parc National de l'Ivindo",
        desc: "Sanctuaire mondial de la biodiversité et de la faune équatoriale.",
        img: "./images/pni.jpg",
      },
      {
        title: "Le Mont Brazza",
        desc: "Un sommet pittoresque situé dans le parc national de Lopé, s'élevant à une altitude d'environ 500 à 900 mètres et offrant des vues panoramiques sur la forêt et la savane du bassin du Congo.",
        img: "./images/bz.jpg",
      },
      {
        title: "Les Chutes de Mingouli",
        desc: "Chutes spectaculaires au cœur de la nature préservée.",
        img: "./images/cmi.jpg",
      },
    ],
    agencies: [
      {
        name: "Ivindo Express",
        acronym: "IE",
        badge: "Tout-Terrain",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Véhicules adaptés pour l'axe Makokou / Booué",
        price: "18 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Nord-Est Transport",
        acronym: "NET",
        badge: "Sécurité",
        badgeColor: "bg-green-50 text-green-700",
        desc: "Voyages réguliers et transport de colis sécurisé",
        price: "16 500 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
    ],
  },
  "ogooue-lolo": {
    name: "Province de l'Ogooué-Lolo",
    subtitle: "Entre savanes arborées et collines verdoyantes de Koulamoutou.",
    tourists: [
      {
        title: "La Bouenguidi",
        desc: "Vue aérienne.",
        img: "./images/bwd.jpg",
      },
      {
        title: "Paul KOUYA",
        desc: "On y forme des cadres et leaders",
        img: "./images/pky.jpg",
      },
      {
        title: "Notre Dame de la Salette",
        desc: "Une paroisse catholique historique fondée en 1957 au Gabon, située sur une colline qui domine la ville",
        img: "./images/ndm.jpg",
      },
      {
        title: "Koulamoutou",
        desc: "Point de vue panoramique.",
        img: "./images/klm.jpg",
      },
    ],
    agencies: [
      {
        name: "Lolo Transport",
        acronym: "LT",
        badge: "Direct",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Liaison directe vers Koulamoutou et Lastoursville",
        price: "17 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Koulamoutou Pullman",
        acronym: "KP",
        badge: "Confort+",
        badgeColor: "bg-amber-50 text-amber-700",
        desc: "Voyage de qualité supérieure et climatisé",
        price: "19 000 FCFA",
        status: "🟡 Places limitées (Forte affluence)",
        statusColor: "bg-amber-50 text-amber-700 border border-amber-200",
      },
    ],
  },
  "ogooue-maritime": {
    name: "Province de l'Ogooué-Maritime",
    subtitle:
      "Port-Gentil et la capitale économique ouverte sur le monde pétrolier et lagunaire.",
    tourists: [
      {
        title: "Port-Gentil (POG)",
        desc: "Située sur la côte ouest du Gabon, Port-Gentil charme par ses plages sauvages, ses mangroves et ses couchers de soleil inoubliables..",
        img: "./images/pog.jpg",
      },
      {
        title: "Cap Lopez",
        desc: "Paysage paradisiaque avec de magnifiques cocotiers.",
        img: "./images/clp.jpg",
      },
      {
        title: "Le Phare de Cape Lopez",
        desc: "Monument historique emblématique marquant.",
        img: "./images/fcl.jpg",
      },
      {
        title: "La Réserve de Sette Cama",
        desc: "Paradis de la pêche sportive et des safaris côtiers.",
        img: "./images/stc.jpg",
      },
    ],
    agencies: [
      {
        name: "Maritime Express",
        acronym: "ME",
        badge: "Maritime & Route",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Connexions combinées barges et bus vers l'intérieur",
        price: "15 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Cap Lopez Transport",
        acronym: "CLT",
        badge: "VIP",
        badgeColor: "bg-purple-50 text-purple-700",
        desc: "Le confort absolu pour vos déplacements maritimes et terrestres",
        price: "18 500 FCFA",
        status: "🟡 Places limitées (Forte affluence)",
        statusColor: "bg-amber-50 text-amber-700 border border-amber-200",
      },
    ],
  },
  "woleu-ntem": {
    name: "Province du Woleu-Ntem",
    subtitle:
      "Le grand nord forestier, réputé pour son dynamisme agricole et culturel.",
    tourists: [
      {
        title: "Le Mont Koum",
        desc: "Panoramas grandioses sur les plateaux du nord du pays.",
        img: "./images/mt1.jpg",
      },
      {
        title: "La Tribune",
        desc: "principale place publique et le lieu de cérémonies officielles d'Oyem",
        img: "./images/tb.jpg",
      },
      {
        title: "Akok barrage",
        desc: "Un endroit de détente",
        img: "./images/akok.jpg",
      },
      {
        title: "Bitam a ne state",
        desc: "Ville du nord du Gabon, située sur la route nationale N2, à la frontière avec le Cameroun.",
        img: "./images/bt.jpg",
      },
    ],
    agencies: [
      {
        name: "Woleu Transport",
        acronym: "WT",
        badge: "Nord Express",
        badgeColor: "bg-blue-50 text-bleuVoyage",
        desc: "Liaison rapide et quotidienne Oyem - Bitam - Mitzic",
        price: "14 000 FCFA",
        status: "🟢 Places disponibles",
        statusColor: "bg-green-50 text-green-700 border border-green-200",
      },
      {
        name: "Bitam Pullman",
        acronym: "BP",
        badge: "Premium",
        badgeColor: "bg-amber-50 text-amber-700",
        desc: "Voyage tout confort avec divertissement à bord",
        price: "16 000 FCFA",
        status: "🔴 Saturé (Complet - Report au lendemain)",
        statusColor: "bg-red-50 text-red-700 border border-red-200",
      },
    ],
  },
};

// ==========================================
// LOGIQUE D'AFFICHAGE DYNAMIQUE
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
  // Menu Burger Mobile
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }

  // Récupérer le paramètre "province" depuis l'URL
  const urlParams = new URLSearchParams(window.location.search);
  const provinceSlug = urlParams.get("province") || "estuaire";

  // Sélectionner les données correspondantes ou fallback sur l'Estuaire
  const data = provincesDatabase[provinceSlug] || provincesDatabase["estuaire"];

  // Mettre à jour le titre et le sous-titre de la page
  const nameEl = document.getElementById("province-name");
  const subtitleEl = document.getElementById("province-subtitle");
  if (nameEl) nameEl.textContent = data.name;
  if (subtitleEl) subtitleEl.textContent = data.subtitle;

  // Générer dynamiquement les cartes de tourisme (4 images/lieux)
  const touristGrid = document.getElementById("tourist-grid");
  if (touristGrid) {
    touristGrid.innerHTML = data.tourists
      .map(
        (t) => `
            <div class="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200 group">
                <div class="h-48 overflow-hidden">
                    <img src="${t.img}" alt="${t.title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" onerror="this.src='https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=600'">
                </div>
                <div class="p-6">
                    <h3 class="font-serif font-bold text-lg text-bleuFonce mb-1">${t.title}</h3>
                    <p class="text-gray-500 text-sm">${t.desc}</p>
                </div>
            </div>
        `,
      )
      .join("");
  }

  // Générer dynamiquement la liste des agences de transport avec leur statut de places
  const agenciesList = document.getElementById("agencies-list");
  if (agenciesList) {
    agenciesList.innerHTML = data.agencies
      .map(
        (a) => `
            <div class="bg-white border border-gray-200 p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                <div class="flex items-center gap-4">
                    <div class="w-16 h-16 bg-grisClair rounded-2xl flex items-center justify-center font-serif font-bold text-bleuVoyage text-lg shadow-inner shrink-0">
                        ${a.acronym}
                    </div>
                    <div>
                        <div class="flex flex-wrap items-center gap-3 mb-1">
                            <h3 class="font-serif text-xl font-bold text-bleuFonce">${a.name}</h3>
                            <span class="${a.badgeColor} text-xs px-3 py-1 rounded-full font-semibold">${a.badge}</span>
                            <span class="${a.statusColor} text-xs px-3 py-1 rounded-full font-medium">${a.status}</span>
                        </div>
                        <p class="text-gray-500 text-sm">${a.desc}</p>
                        <p class="text-orSable font-bold mt-2">Dès ${a.price}</p>
                    </div>
                </div>
                <a href="details-agence.html?province=${provinceSlug}&agence=${encodeURIComponent(a.name)}" class="bg-orSable text-white font-bold px-6 py-3.5 rounded-xl shadow hover:opacity-90 transition-all text-center w-full md:w-auto shrink-0">
                    Voir les détails & Réserver
                </a>
            </div>
        `,
      )
      .join("");
  }
});
