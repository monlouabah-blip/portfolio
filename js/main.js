// Remplit la page à partir de projets.js
const $ = s => document.querySelector(s);
const pastilles = l => `<div class="pastilles">${l.map(o => `<span>${o}</span>`).join("")}</div>`;
const chiffres = l => `<dl class="chiffres">${l.map(([n, t]) => `<div><dt>${n}</dt><dd>${t}</dd></div>`).join("")}</dl>`;

// Accueil : 7 cartes posées en coche, comme les 7 carrés du logo (même couleur de bord)
const COCHE = [[1, 3, "c3"], [2, 4, "c2"], [3, 5, "c1"], [4, 4, "c2"], [5, 3, "c3"], [6, 2, "c4"], [7, 1, "c5"]];
const tuiles = [...LOCALISATION.slice(0, 4).map(p => [p, "#localisation"]), ...THEMATIQUES.slice(0, 3).map(p => [p, "#cartes"])];
$("#coche").innerHTML = COCHE.map(([c, r, coul], i) => {
  const [p, lien] = tuiles[i];
  return `<a class="${coul}" style="grid-area:${r}/${c}" href="${lien}" title="${p.titre}"><img src="vignettes/${p.fichier}.jpg" alt="${p.titre}"></a>`;
}).join("") + `<img class="portrait" src="images/photo.jpg" alt="BAH Oulai Hénoc Monloua" onerror="this.remove()">`;

// Cartes de localisation : une grande carte, des vignettes pour changer
function montrer(i) {
  const p = LOCALISATION[i];
  $("#loc-img").alt = `Carte : ${p.titre}`;
  $("#loc-img").src = `cartes/${p.fichier}.jpg`;
  $("#loc-texte").innerHTML = `<h3>Carte ${i + 1} · ${p.titre}</h3><p>${p.mission}</p>${chiffres(p.chiffres)}${pastilles(p.outils)}`;
  document.querySelectorAll("#vignettes img").forEach((v, j) => v.classList.toggle("actif", j === i));
}
$("#vignettes").innerHTML = LOCALISATION.map((p, i) => `<button data-i="${i}" title="${p.onglet}"><img src="vignettes/${p.fichier}.jpg" alt="${p.onglet}"></button>`).join("");
$("#vignettes").onclick = e => { const b = e.target.closest("button"); if (b) montrer(+b.dataset.i); };
montrer(0);

// Applis et sites
$("#apps").innerHTML = APPS.map(a => `
  <article>
    <${a.lien ? `a href="${a.lien}" target="_blank" rel="noopener"` : "div"} class="capture"><img src="images/apps/${a.image}.jpg" alt="Capture : ${a.titre}" loading="lazy" onerror="this.src='images/geotik-web.svg';this.className='logo-seul';this.onerror=null"></${a.lien ? "a" : "div"}>
    <div><em>${a.etat}</em><h3>${a.titre}</h3><p>${a.texte}</p>${pastilles(a.outils)}${a.lien ? `<a class="ouvrir" href="${a.lien}" target="_blank" rel="noopener">Ouvrir l'appli</a>` : ""}${a.ecrire ? `<a class="ouvrir" href="#contact" data-quoi="${a.ecrire}">M'écrire pour en savoir plus</a>` : ""}</div>
  </article>`).join("");
// Projet sans lien public : le bouton mène au formulaire, déjà rempli
$("#apps").onclick = e => { const l = e.target.closest("[data-quoi]"); if (l) $("#commande").elements.quoi.value = l.dataset.quoi; };

// Cartes thématiques + visionneuse
$("#thema").innerHTML = THEMATIQUES.map((p, i) => `
  <button data-i="${i}"><img src="vignettes/${p.fichier}.jpg" alt="" loading="lazy">
    <em>${p.theme}</em><b>${p.titre}</b><span>${p.chiffres[0][0]} ${p.chiffres[0][1]}</span></button>`).join("");
const v = $("#visionneuse");
$("#thema").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  const p = THEMATIQUES[+b.dataset.i];
  $("#v-img").alt = `Carte : ${p.titre}`;
  $("#v-img").src = `cartes/${p.fichier}.jpg`;
  $("#v-texte").innerHTML = `<em>${p.theme}</em><h3>${p.titre}</h3><p>${p.mission}</p>${chiffres(p.chiffres)}${pastilles(p.outils)}`;
  v.showModal();
};
v.querySelector(".fermer").onclick = () => v.close();
v.onclick = e => { if (e.target === v) v.close(); };

// Compétences
$("#competences").innerHTML = COMPETENCES.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join("");

// E-books et notebooks : la page en montre 2, tous sont dans la fenêtre ; un clic ouvre les premières pages
const tous = $("#tous-ebooks");
let rang = 0, hauteur = 0;   // produit ouvert dans le lecteur, endroit où l'on était dans la liste
$("#voir-ebooks").onclick = () => tous.showModal();
tous.querySelector(".fermer").onclick = () => tous.close();
tous.onclick = e => { if (e.target === tous) tous.close(); };

// Une seule liste pour les 15 : chacun a son dossier d'aperçu, sa couverture et sa fin
const PRODUITS = [
  ...EBOOKS.map(([titre, niveau, prix], i) => {
    const n = String(i + 1).padStart(2, "0"), [lues, total] = APERCUS[i];
    return { titre, niveau, prix, lues, nom: `E-book ${n} : ${titre}`, dossier: n, image: `images/ebooks/ebook_${n}.jpg`, liste: "ebooks", detail: `${total} pages`, dans: "Dans le livre" };
  }),
  ...NOTEBOOKS.map(([titre, niveau, prix, lues], i) =>
    ({ titre, niveau, prix, lues, nom: `Notebook ${i + 1} : ${titre}`, dossier: `nb${i + 1}`, image: `images/notebooks/${i + 1}.webp`, liste: "notebooks", detail: "code et images fournis", dans: "Dans le notebook" }))
];
PRODUITS.forEach((p, i) => {
  $(`#choix-${p.liste}`).insertAdjacentHTML("beforeend", `<option>${p.nom}</option>`);
  const a = document.createElement("a");
  a.href = "#formation";
  a.innerHTML = `<img src="${p.image}" alt="${p.titre}" loading="lazy"><b>${p.titre}</b><small>${p.niveau}</small><span>${p.prix} FCFA</span><u>Lire un aperçu</u>`;
  a.onclick = e => { e.preventDefault(); hauteur = tous.scrollTop; tous.close(); lire(i); };
  $(`#${p.liste}`).append(a);
});

// Lecteur : les premières pages, puis la suite floutée avec une question et le bouton d'achat
const lecteur = $("#lecteur");
function lire(i) {
  rang = (i + PRODUITS.length) % PRODUITS.length;
  const p = PRODUITS[rang], [question, accroche, points] = FINS[rang], apres = PRODUITS[(rang + 1) % PRODUITS.length];
  const page = k => `images/apercus/${p.dossier}/${k}.webp`;
  $("#lecteur-titre").textContent = p.titre;
  $("#lecteur-prix").innerHTML = `<b>${p.prix} FCFA</b> <small>${p.detail}</small>`;
  $("#lecteur-pages").innerHTML = Array.from({ length: p.lues }, (_, k) => `<img src="${page(k + 1)}" alt="${p.titre}, page ${k + 1} de l'aperçu">`).join("") +
    `<div class="suite"><img src="${page(p.lues + 1)}" alt="">
      <div><h3>${question}</h3><p>${accroche}</p><b>${p.dans} :</b><ul>${points.map(t => `<li>${t}</li>`).join("")}</ul>
      <a href="#contact" class="acheter">Lire la suite : ${p.prix.replace(" ", "\u00a0")}\u00a0FCFA</a><button class="apres">Feuilleter aussi : ${apres.titre}</button></div></div>`;
  if (!lecteur.open) lecteur.showModal();
  $("#lecteur-pages").scrollTop = 0;
}
$("#lecteur-fermer").onclick = () => lecteur.close();
$("#lecteur-retour").onclick = () => { lecteur.close(); tous.showModal(); tous.scrollTop = hauteur; };
$("#avant").onclick = () => lire(rang - 1);
$("#apres").onclick = () => lire(rang + 1);
lecteur.onclick = e => {
  if (e.target === lecteur) lecteur.close();
  if (e.target.closest(".apres")) lire(rang + 1);
  if (e.target.closest(".acheter")) { lecteur.close(); $("#commande").elements.quoi.value = PRODUITS[rang].nom; }
};
lecteur.onkeydown = e => { if (e.key === "ArrowLeft") lire(rang - 1); if (e.key === "ArrowRight") lire(rang + 1); };

$("#lien-formation").onclick = () => { $("#commande").elements.quoi.value = "Formation IA"; };

// Commande : le formulaire prépare le message et ouvre WhatsApp (aucun serveur, rien n'est enregistré)
const WHATSAPP = "2250779218882"; // ton numéro au format international, sans le +
$("#commande").onsubmit = e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const texte = `Bonjour, je suis ${f.get("nom")}.\nJe voudrais : ${f.get("quoi")}.` +
    (f.get("zone") ? `\nFilière et zone d'étude : ${f.get("zone")}` : "") +
    (f.get("message") ? `\n${f.get("message")}` : "");
  const lien = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texte)}`;
  $("#commande-lien").href = lien; $("#commande-note").hidden = false;
  window.open(lien, "_blank", "noopener");
};
