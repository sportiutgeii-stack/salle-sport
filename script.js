// Liste des postes de la salle : modifie ou ajoute des exercices ici.
const EX = [
 {id:"squat",n:1,name:"Squat",zone:"Jambes",muscles:["Quadriceps","Fessiers","Gainage"],dur:"1:45",lvl:"Débutant",sets:[3,12,"60 s"],
  steps:["Pieds largeur d'épaules, pointes légèrement ouvertes.","Descendre les fesses en arrière, dos droit, regard devant.","Genoux dans l'axe des pieds jusqu'à la parallèle.","Remonter en poussant dans les talons, expirer."],
  err:["Genoux qui rentrent vers l'intérieur","Talons qui décollent","Dos arrondi en bas du mouvement"]},
 {id:"pompes",n:2,name:"Pompes",zone:"Haut du corps",muscles:["Pectoraux","Triceps","Épaules"],dur:"1:30",lvl:"Débutant",sets:[3,10,"60 s"],
  steps:["Mains un peu plus larges que les épaules.","Corps gainé en planche, de la tête aux talons.","Descendre la poitrine près du sol, coudes à 45°.","Pousser pour remonter sans creuser le dos."],
  err:["Bassin qui s'affaisse","Coudes écartés à 90°","Amplitude trop courte"]},
 {id:"rameur",n:3,name:"Rameur",zone:"Cardio",muscles:["Dos","Jambes","Bras"],dur:"2:10",lvl:"Tous niveaux",sets:[1,"10 min","aucun"],
  steps:["Sangler les pieds, saisir la poignée.","Pousser d'abord avec les jambes.","Basculer le buste puis tirer vers le bas des côtes.","Revenir dans l'ordre inverse : bras, buste, jambes."],
  err:["Tirer avec les bras en premier","Dos rond","Cadence trop rapide sans puissance"]},
 {id:"developpe",n:4,name:"Développé couché",zone:"Haut du corps",muscles:["Pectoraux","Triceps"],dur:"2:00",lvl:"Intermédiaire",sets:[4,8,"90 s"],
  steps:["Allongé, yeux sous la barre, pieds au sol.","Omoplates serrées, prise un peu plus large que les épaules.","Descendre la barre au milieu de la poitrine.","Pousser en expirant, sans verrouiller brutalement."],
  err:["Fesses qui décollent du banc","Rebond sur la poitrine","Pas de pareur sur charge lourde"]},
 {id:"fentes",n:5,name:"Fentes",zone:"Jambes",muscles:["Quadriceps","Fessiers","Ischios"],dur:"1:35",lvl:"Débutant",sets:[3,"10 / jambe","45 s"],
  steps:["Debout, faire un grand pas en avant.","Descendre jusqu'à ce que les deux genoux forment 90°.","Genou arrière proche du sol sans le toucher.","Repousser sur la jambe avant pour revenir."],
  err:["Genou avant qui dépasse trop la pointe","Buste penché en avant","Pas trop court"]},
 {id:"gainage",n:6,name:"Gainage",zone:"Abdos",muscles:["Abdominaux","Lombaires"],dur:"1:15",lvl:"Tous niveaux",sets:[3,"30 s","30 s"],
  steps:["Appui sur les avant-bras, coudes sous les épaules.","Corps aligné, fessiers et abdos contractés.","Respirer calmement sans bloquer.","Tenir la position le temps indiqué."],
  err:["Fesses trop hautes","Dos creusé","Respiration bloquée"]},
 {id:"curl",n:10,name:"Curl haltères",zone:"Haut du corps",muscles:["Biceps","Avant-bras"],dur:"1:20",lvl:"Débutant",sets:[3,12,"60 s"],
  steps:["Debout, un haltère dans chaque main, paumes vers l'avant.","Coudes collés au corps.","Monter les haltères en pliant les coudes, expirer.","Redescendre lentement jusqu'en bas."],
  err:["Balancer le buste","Coudes qui avancent","Descente trop rapide"]},
 {id:"elastique",n:11,name:"Tirage élastique",zone:"Haut du corps",muscles:["Dos","Épaules","Biceps"],dur:"1:25",lvl:"Débutant",sets:[3,15,"45 s"],
  steps:["Accrocher l'élastique à hauteur de poitrine.","Reculer jusqu'à ce qu'il soit tendu, bras tendus.","Tirer les poignées vers le ventre en serrant les omoplates.","Revenir lentement sans lâcher la tension."],
  err:["Élastique abîmé ou mal accroché","Épaules qui montent","Retour trop rapide"]},
 {id:"ondulatoire",n:12,name:"Corde ondulatoire",zone:"Cardio",muscles:["Épaules","Bras","Gainage"],dur:"1:30",lvl:"Tous niveaux",sets:[4,"30 s","45 s"],
  steps:["Une extrémité de corde dans chaque main, genoux fléchis.","Dos droit, abdos serrés.","Faire des vagues en alternant les bras rapidement.","Garder les vagues jusqu'au point d'ancrage."],
  err:["Dos rond","Jambes tendues","Mouvement venant seulement des mains"]}
];

// Vidéos (dossier media/videos) : [fichier, titre]. La première est la vidéo principale du poste.
const VID = "media/videos/";
const VIDS = {
  squat: [["Goblet_squats.mp4","Goblet squat"],["Back_squats_barre.mp4","Back squat à la barre"],["Squats_avec_kettlebell.mp4","Squat avec kettlebell"],["Squats_sautes.mp4","Squat sauté"]],
  pompes: [["pompe-classique.mp4","Pompes classiques"],["pompe-contre-le-mur.mp4","Pompes contre le mur"],["Pompe-sur-les-genoux.mp4","Pompes sur les genoux"],["pompe-inclinee.mp4","Pompes inclinées"],["pompe-sureleve.mp4","Pompes pieds surélevés"],["pompe-ecarte.mp4","Pompes écartées"],["pompe-diamand.mp4","Pompes diamant"]],
  rameur: [["Rameur.mp4","Rameur"]],
  developpe: [["devellope-couche.mp4","Développé couché"],["Developper_coucher_v2_11_secondes.mp4","Développé couché (variante)"]],
  fentes: [["Fente_statique_kettlebell.mp4","Fente statique kettlebell"],["Fente_bulgare_kettlebell.mp4","Fente bulgare kettlebell"],["Fente_statique_sauter.mp4","Fente sautée"]],
  gainage: [["Planche.mp4","Planche"],["Planche_lateral.mp4","Planche latérale"]],
  curl: [["curl-marteau.mp4","Curl marteau"],["curl-a-la-barre.mp4","Curl à la barre"],["curl-elastique.mp4","Curl élastique"]],
  elastique: [["dorceaux-elastique.mp4","Tirage dorsaux élastique"]],
  ondulatoire: [["Corde-Ondulatoire.mp4","Corde ondulatoire"]]
};

// Autres exercices en vidéo (sans poste numéroté).
const LIB = [
  ["Abdos", [["Bateau_4_secondes.mp4","Bateau"],["Bicycle_crunch.mp4","Bicycle crunch"],["L-sit.mp4","L-sit"],["V-sit.jpeg","V-sit"],["Mountain_climber.mp4","Mountain climber"],["Tuck_up.mp4","Tuck-up"],["Superman.mp4","Superman"],["pall-of-press.mp4","Pallof press"]]],
  ["Haut du corps", [["developpe-millitaire.mp4","Développé militaire"],["Elevation-lateral.mp4","Élévations latérales"],["dips.mp4","Dips"],["epaule-jette-alter.mp4","Épaulé-jeté alterné"],["extension-epaule-au-bench.mp4","Extension d'épaule au banc"],["extension-triceps.mp4","Extension triceps"],["extension-triceps-elatique.mp4","Extension triceps élastique"],["curl-triceps.mp4","Curl triceps"],["flexion-du-poignet.mp4","Flexion du poignet"]]],
  ["Jambes", [["Relever_de_bassin.mp4","Relevé de bassin"],["Monter_de_talons.mp4","Montée de talons"],["Monter_de_talons_2.mp4","Montée de talons (variante)"],["Monter_de_talons_kettlebell.mp4","Montée de talons kettlebell"],["monte-de-talon-mur.mp4","Montée de talons au mur"]]],
  ["Cardio", [["farm-walk.mp4","Farmer walk"]]]
];

// Miniature légère (image) générée pour chaque vidéo.
const poster = f => VID + "posters/" + f.replace(/\.\w+$/, ".jpg");
const media = (f, attrs = "") => f.endsWith(".mp4")
  ? `<video src="${VID + f}" poster="${poster(f)}" controls playsinline preload="metadata" ${attrs}></video>`
  : `<img src="${VID + f}" alt="">`;

const zones = ["Tous", ...new Set(EX.map(e => e.zone))];
let filter = "Tous";
const app = document.getElementById("app");

function home() {
  const list = EX.filter(e => filter === "Tous" || e.zone === filter);
  app.innerHTML = `
  <div class="banner"><img src="media/banniere.png" alt="IUT GEII Salon – Génie électrique et informatique industrielle"></div>
  <section class="band"><div class="wrap">
    <div class="sec-h"><h2>Les postes de la salle</h2>
      <div class="filters">${zones.map(z => `<button data-z="${z}" aria-pressed="${z === filter}">${z}</button>`).join("")}</div></div>
    <div class="grid">${list.map(e => `<a class="post" href="#exo-${e.id}"><div class="num">${e.n}</div><h3>${e.name}</h3><span>${e.zone}, ${VIDS[e.id].length} vidéo${VIDS[e.id].length > 1 ? "s" : ""}</span></a>`).join("")}</div>
  </div></section>
  <section class="band" id="videos"><div class="wrap">
    <h2>Autres exercices en vidéo</h2>
    ${LIB.map(([z, list]) => `<h3 class="lib-z">${z}</h3>
      <div class="lib">${list.map(([f, t]) => `<button class="vcard" data-f="${f}" data-t="${t}">
        <span class="vthumb${f.endsWith(".mp4") ? "" : " photo"}"><img src="${poster(f)}" alt="" loading="lazy"></span><span class="vt">${t}</span></button>`).join("")}</div>`).join("")}
  </div></section>
  <section class="band" id="comment"><div class="wrap">
    <h2>Comment ça marche</h2>
    <p>Sur chaque machine, il y a une plaque avec un numéro et un QR code. Tu le scannes avec ton téléphone et tu tombes sur la page de l'exercice : la vidéo, les étapes et le nombre de séries à faire.</p>
  </div></section>
  <section class="band" id="reglement"><div class="wrap">
    <h2>Règlement intérieur</h2>
    <ol>
      <li>L'accès à la salle est réservé aux étudiants et personnels de l'IUT autorisés, aux horaires affichés.</li>
      <li>Tenue de sport et chaussures propres réservées à la salle obligatoires.</li>
      <li>Une serviette est obligatoire sur les bancs et les appareils.</li>
      <li>Nettoyer le matériel après chaque utilisation.</li>
      <li>Ranger les haltères, poids, élastiques, cordes et steps à leur place après usage.</li>
      <li>Ne pas laisser tomber les poids au sol.</li>
      <li>Un pareur est obligatoire pour le développé couché avec charge lourde.</li>
      <li>Ne jamais s'entraîner seul dans la salle.</li>
      <li>Signaler tout matériel abîmé ou toute blessure au responsable.</li>
      <li>Respecter les autres : partager les appareils, limiter le bruit, pas de nourriture.</li>
    </ol>
  </div></section>`;
  app.querySelectorAll(".filters button").forEach(b => b.onclick = () => { filter = b.dataset.z; home(); });
  app.querySelectorAll(".vcard").forEach(b => b.onclick = () => openVideo(b.dataset.f, b.dataset.t));
}

// Fenêtre pour lire une vidéo de la vidéothèque.
function openVideo(f, t) {
  const d = document.createElement("dialog");
  d.className = "vmodal";
  d.innerHTML = `<div class="vm-h"><h2>${t}</h2><button aria-label="Fermer">✕</button></div>${media(f, "autoplay")}`;
  d.querySelector("button").onclick = () => d.close();
  d.onclick = ev => { if (ev.target === d) d.close(); };
  d.onclose = () => d.remove();
  document.body.append(d);
  d.showModal();
}

function exo(e) {
  app.innerHTML = `<section class="band"><div class="wrap">
    <a class="back" href="#">Retour aux postes</a>
    <div class="ex-h"><div class="num">${e.n}</div><div><h1>${e.name}</h1>
      <div class="tags"><span>${e.zone}</span><span>${e.lvl}</span>${e.muscles.map(m => `<span>${m}</span>`).join("")}</div></div></div>
    <div class="ex-body">
      <div class="media-col">
        <div class="player" id="pl">${media(VIDS[e.id][0][0])}</div>
        ${VIDS[e.id].length > 1 ? `<div class="variants">${VIDS[e.id].map(([f, t], i) => `<button data-f="${f}" aria-pressed="${i === 0}">${t}</button>`).join("")}</div>` : ""}
      </div>
      <div class="sheet">
        <div class="box"><h2>Exécution</h2><ol>${e.steps.map(s => `<li>${s}</li>`).join("")}</ol></div>
        <div class="box"><h2>Programme conseillé</h2><div class="prog">
          <div><b>${e.sets[0]}</b><small>séries</small></div><div><b>${e.sets[1]}</b><small>répétitions</small></div><div><b>${e.sets[2]}</b><small>repos</small></div></div></div>
        <div class="box"><h2>Erreurs à éviter</h2><ul class="warn">${e.err.map(s => `<li>${s}</li>`).join("")}</ul></div>
      </div>
    </div>
  </div></section>`;
  const pl = document.getElementById("pl");
  app.querySelectorAll(".variants button").forEach(b => b.onclick = () => {
    const v = pl.querySelector("video");
    v.poster = poster(b.dataset.f); v.src = VID + b.dataset.f; v.play();
    app.querySelectorAll(".variants button").forEach(x => x.setAttribute("aria-pressed", x === b));
  });
}

function route() {
  const h = location.hash.slice(1);
  const e = EX.find(x => "exo-" + x.id === h);
  if (e) { exo(e); scrollTo(0, 0); } else home();
  if (h === "comment" || h === "reglement" || h === "videos") document.getElementById(h)?.scrollIntoView();
}

addEventListener("hashchange", route);
route();
