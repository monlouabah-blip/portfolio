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

// E-books : la page en montre 2, les 10 sont dans la fenêtre ; un clic ouvre les premières pages
const tous = $("#tous-ebooks");
$("#voir-ebooks").onclick = () => tous.showModal();
tous.querySelector(".fermer").onclick = () => tous.close();
tous.onclick = e => { if (e.target === tous) tous.close(); };
EBOOKS.forEach(([titre, niveau, prix], i) => {
  const n = String(i + 1).padStart(2, "0"), nom = `E-book ${n} : ${titre}`;
  $("#choix-ebooks").insertAdjacentHTML("beforeend", `<option>${nom}</option>`);
  const a = document.createElement("a");
  a.href = "#formation";
  a.innerHTML = `<img src="images/ebooks/ebook_${n}.jpg" alt="Couverture : ${titre}" loading="lazy"><b>${titre}</b><small>${niveau}</small><span>${prix} FCFA</span><u>Lire un aperçu</u>`;
  a.onclick = e => { e.preventDefault(); lire(i, nom); };
  $("#ebooks").append(a);
});

// Notebooks : un clic choisit le notebook dans le formulaire
NOTEBOOKS.forEach(([titre, niveau, prix], i) => {
  const nom = `Notebook ${i + 1} : ${titre}`;
  $("#choix-notebooks").insertAdjacentHTML("beforeend", `<option>${nom}</option>`);
  const a = document.createElement("a");
  a.href = "#contact";
  a.innerHTML = `<img src="images/notebooks/${i + 1}.webp" alt="Carte faite dans le notebook ${i + 1}" width="480" height="480" loading="lazy"><b>${titre}</b><small>${niveau}</small><span>${prix} FCFA</span><u>Commander</u>`;
  a.onclick = () => { tous.close(); $("#commande").elements.quoi.value = nom; };
  $("#notebooks").append(a);
});

// Lecteur : sommaire, introduction et chapitre 1, puis la page suivante floutée et le bouton d'achat
const lecteur = $("#lecteur");
let choisi = "";
function lire(i, nom) {
  const [titre, , prix] = EBOOKS[i], [lues, total] = APERCUS[i], n = String(i + 1).padStart(2, "0");
  choisi = nom;
  $("#lecteur-titre").textContent = titre;
  $("#lecteur-prix").innerHTML = `<b>${prix} FCFA</b> ${total} pages`;
  $("#lecteur-pages").innerHTML = Array.from({ length: lues }, (_, k) =>
    `<img src="images/apercus/${n}/${k + 1}.webp" alt="${titre}, page ${k + 1} de l'aperçu" width="904" height="1276" loading="lazy">`).join("") +
    `<div class="suite"><img src="images/apercus/${n}/${lues + 1}.webp" alt="" width="904" height="1276" loading="lazy">
      <div><h3>La suite est dans le livre</h3><p>Tu as lu l'introduction et le chapitre 1. Le livre complet fait ${total} pages.</p><a href="#contact" class="acheter">Acheter, ${prix} FCFA</a></div></div>`;
  tous.close(); lecteur.showModal(); $("#lecteur-pages").scrollTop = 0;
}
$("#lecteur-fermer").onclick = () => lecteur.close();
$("#lecteur-retour").onclick = () => { lecteur.close(); tous.showModal(); };
lecteur.onclick = e => {
  if (e.target === lecteur) lecteur.close();
  if (e.target.closest(".acheter")) { lecteur.close(); $("#commande").elements.quoi.value = choisi; }
};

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
