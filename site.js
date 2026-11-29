/* ==========================================================
   RÉGLAGES DU SITE : c'est ici (et seulement ici) qu'on change
   le nom, le slogan, l'adresse mail et le logo.
   ========================================================== */
const SITE = {
  nom: "ClercÉtudiant",
  slogan: "L'actualité juridique, immobilière et notariale expliquée par des étudiants",
  emails: ["titouanleroy.1110@gmail.com", "lucasblaszak59300@gmail.com"],   // adresses affichées et utilisées pour « nous écrire »
  logo: "logo.png"               // l'image du logo, à envoyer sur GitHub sous ce nom ; tant qu'elle est absente, une lettre en carré s'affiche
};

SITE.emailsLien = SITE.emails.join(",");     // pour les liens « mailto: » (les deux destinataires)
SITE.emailsTexte = SITE.emails.join(" · ");  // pour l'affichage

const CATEGORIES =["Immobilier", "Patrimoine", "Notariat", "Vie étudiante"];

function monogramme() {
  return '<span class="monogramme" aria-hidden="true">' + SITE.nom.trim().charAt(0).toUpperCase() + "</span>";
}

/* Si le fichier du logo est introuvable, on affiche la lettre en carré */
function texteLogo() {
  return '<span class="logo-texte"><span class="logo-nom">' + SITE.nom + '</span>' +
    '<span class="logo-slogan">' + SITE.slogan + "</span></span>";
}

function logoIntrouvable(img) {
  img.outerHTML = monogramme() + texteLogo();
}

/* ---------- Menu : pages du site ---------- */
const PAGES = [
  { id: "accueil", label: "Accueil", href: "index.html" },
  { id: "conseil", label: "Conseil juridique", href: "conseil-juridique.html" },
  { id: "apropos", label: "À propos", href: "a-propos.html" }
];

function formaterDate(iso) {
  return new Date(iso + "T12:00:00").toLocaleDateString("fr-FR", {
    day: "numeric", month: "long", year: "numeric"
  });
}

/* ---------- En-tête et pied de page ---------- */
function construireEntete() {
  const page = document.body.dataset.page;
  // Si une image de logo est fournie, elle contient déjà le nom : on n'affiche que l'image.
  const logo = SITE.logo
    ? '<img src="' + SITE.logo + '" alt="' + SITE.nom + '" onerror="logoIntrouvable(this)">'
    : monogramme() + texteLogo();

  const liens = PAGES.map(function (p) {
    return '<a href="' + p.href + '"' + (p.id === page ? ' class="actif" aria-current="page"' : "") + ">" + p.label + "</a>";
  }).join("");

  document.getElementById("entete").innerHTML =
    '<div class="conteneur">' +
      '<a class="logo" href="index.html" aria-label="' + SITE.nom + ' - Accueil">' + logo + "</a>" +
      '<button class="burger" aria-label="Ouvrir le menu" aria-expanded="false">☰</button>' +
      '<nav class="menu" aria-label="Menu principal">' + liens + "</nav>" +
    "</div>";

  const bouton = document.querySelector(".burger");
  const menu = document.querySelector(".menu");
  bouton.addEventListener("click", function () {
    const ouvert = menu.classList.toggle("ouvert");
    bouton.setAttribute("aria-expanded", ouvert ? "true" : "false");
  });
}

function construirePied() {
  document.getElementById("pied").innerHTML =
    '<div class="conteneur">' +
      "<p><strong>" + SITE.nom + "</strong> · © " + new Date().getFullYear() + "</p>" +
      "<p>Les contenus de ce site sont de l'information juridique générale, pas une consultation individuelle.</p>" +
      '<p><a href="mentions-legales.html">Mentions légales</a> · <a href="mailto:' + SITE.emailsLien + '">Nous écrire</a></p>' +
    "</div>";
}

function remplacerNom() {
  document.querySelectorAll(".site-nom").forEach(function (el) { el.textContent = SITE.nom; });
  document.querySelectorAll("[data-mailto]").forEach(function (el) {
    el.href = "mailto:" + SITE.emailsLien + (el.dataset.mailto ? "?subject=" + encodeURIComponent(el.dataset.mailto) : "");
    if (el.dataset.affiche === "email") el.textContent = SITE.emailsTexte;
  });
  const titre = document.body.dataset.titre;
  document.title = titre ? titre + " – " + SITE.nom : SITE.nom;
}

/* ---------- Page d'accueil : liste d'articles ---------- */
function articlesTries() {
  return ARTICLES.slice().sort(function (a, b) { return b.date.localeCompare(a.date); });
}

function rendreAccueil() {
  const cat = new URLSearchParams(location.search).get("cat");
  const categorieValide = CATEGORIES.indexOf(cat) !== -1 ? cat : null;

  const filtres = ['<a href="index.html"' + (!categorieValide ? ' class="actif"' : "") + ">Tous</a>"]
    .concat(CATEGORIES.map(function (c) {
      return '<a href="index.html?cat=' + encodeURIComponent(c) + '"' + (c === categorieValide ? ' class="actif"' : "") + ">" + c + "</a>";
    })).join("");
  document.getElementById("filtres").innerHTML = filtres;

  const liste = articlesTries().filter(function (a) { return !categorieValide || a.categorie === categorieValide; });
  const zone = document.getElementById("articles");

  if (liste.length === 0) {
    zone.innerHTML = '<div class="vide">Aucun article dans cette rubrique pour le moment. Revenez bientôt !</div>';
    return;
  }

  const une = liste[0];
  const autres = liste.slice(1);

  let html =
    '<article class="une">' +
      '<span class="etiquette">À la une · ' + une.categorie + "</span>" +
      '<h2><a href="article.html?id=' + une.id + '">' + une.titre + "</a></h2>" +
      '<span class="date">' + formaterDate(une.date) + "</span>" +
      "<p>" + une.resume + "</p>" +
      '<a class="lire" href="article.html?id=' + une.id + '">Lire l\'article →</a>' +
    "</article>";

  if (autres.length > 0) {
    html += '<h2 class="titre-section">Dernières publications</h2><div class="grille">' +
      autres.map(function (a) {
        return '<article class="carte">' +
          '<span class="etiquette">' + a.categorie + "</span>" +
          '<h3><a href="article.html?id=' + a.id + '">' + a.titre + "</a></h3>" +
          '<span class="date">' + formaterDate(a.date) + "</span>" +
          "<p>" + a.resume + "</p>" +
          '<a class="lire" href="article.html?id=' + a.id + '">Lire →</a>' +
        "</article>";
      }).join("") + "</div>";
  }
  zone.innerHTML = html;
}

/* ---------- Page article ---------- */
function rendreArticle() {
  const id = new URLSearchParams(location.search).get("id");
  const a = ARTICLES.find(function (x) { return x.id === id; });
  const zone = document.getElementById("article");

  if (!a) {
    zone.innerHTML = '<div class="vide">Cet article est introuvable. <a href="index.html">Retour à l\'accueil</a></div>';
    return;
  }

  document.title = a.titre + " – " + SITE.nom;
  zone.innerHTML =
    '<a class="retour" href="index.html">← Retour à l\'accueil</a>' +
    '<span class="etiquette">' + a.categorie + "</span>" +
    "<h1>" + a.titre + "</h1>" +
    '<span class="date">Publié le ' + formaterDate(a.date) + "</span>" +
    '<p class="chapeau">' + a.resume + "</p>" +
    a.contenu +
    '<div class="attention"><strong>À savoir :</strong> cet article donne une information générale. ' +
    'Chaque situation est particulière : pour un cas précis, rapprochez-vous d\'un professionnel du droit ou d\'une permanence juridique gratuite.</div>';
}

/* ---------- Démarrage ---------- */
document.addEventListener("DOMContentLoaded", function () {
  construireEntete();
  construirePied();
  remplacerNom();
  const page = document.body.dataset.page;
  if (page === "accueil") rendreAccueil();
  if (page === "article") rendreArticle();
});
