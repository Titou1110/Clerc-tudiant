/* ==========================================================
   LES ARTICLES DU SITE
   Pour publier un article : copie un bloc { ... } ci-dessous,
   colle-le en haut de la liste (sans oublier la virgule entre
   deux blocs), puis change le contenu.

   - id        : un mot unique sans espaces ni accents (sert dans l'adresse)
   - date      : au format AAAA-MM-JJ
   - categorie : Immobilier, Patrimoine, Notariat ou Vie étudiante
   - resume    : 1 à 2 phrases, affichées sur l'accueil
   - contenu   : le texte, en HTML simple (<p>, <h2>, <ul><li>, <strong>)

   L'article le plus récent passe automatiquement « à la une ».

   ⚠ Les trois articles ci-dessous sont des EXEMPLES à relire,
   valider ou remplacer avant la mise en ligne.
   ========================================================== */
const ARTICLES = [
  {
    id: "bienvenue",
    date: "2026-11-29",
    categorie: "Vie étudiante",
    titre: "Bienvenue sur ClercÉtudiant : le droit expliqué par des étudiants",
    resume: "Pourquoi ce site existe, ce que vous y trouverez et ce qu'il ne remplace pas.",
    contenu:
      "<p>Acheter ou louer un logement, transmettre un bien, comprendre le rôle du notaire : le droit touche notre quotidien bien plus tôt qu'on ne l'imagine, mais il reste souvent obscur.</p>" +
      "<h2>Notre idée</h2>" +
      "<p>Rédiger des explications claires, sourcées et sans jargon, par des étudiants en droit, pour permettre à chacun de comprendre ses droits et de savoir vers qui se tourner.</p>" +
      "<h2>Ce que ce site n'est pas</h2>" +
      "<p>Nous publions de l'information juridique générale. Nous ne remplaçons ni un notaire, ni un avocat, ni un conseil personnalisé. Quand votre situation l'exige, nous vous orientons vers les professionnels compétents.</p>"
  },
  {
    id: "depot-de-garantie",
    date: "2026-11-27",
    categorie: "Immobilier",
    titre: "Dépôt de garantie : sous quel délai le propriétaire doit-il le rendre ?",
    resume: "Un mois ou deux selon l'état des lieux de sortie, et une majoration en cas de retard.",
    contenu:
      "<p>À la fin d'une location, le propriétaire doit restituer le dépôt de garantie. Le délai dépend de l'état des lieux de sortie.</p>" +
      "<h2>Les délais</h2>" +
      "<ul>" +
      "<li><strong>1 mois</strong> à compter de la remise des clés si l'état des lieux de sortie est conforme à celui d'entrée.</li>" +
      "<li><strong>2 mois</strong> si l'état des lieux de sortie révèle des différences (dégradations, par exemple).</li>" +
      "</ul>" +
      "<h2>Que peut retenir le propriétaire ?</h2>" +
      "<p>Uniquement les sommes justifiées : loyers ou charges impayés, réparations liées à des dégradations (et non à l'usure normale). Il doit pouvoir justifier ces retenues.</p>" +
      "<h2>En cas de retard</h2>" +
      "<p>Toute somme non restituée dans les délais produit une majoration de 10 % du loyer mensuel (hors charges) pour chaque mois de retard commencé. Un courrier recommandé de mise en demeure est souvent la première étape.</p>" +
      "<p><em>Source à vérifier avant publication : article 22 de la loi n° 89-462 du 6 juillet 1989.</em></p>"
  },
  {
    id: "compromis-de-vente-retractation",
    date: "2026-11-25",
    categorie: "Immobilier",
    titre: "Compromis de vente : 10 jours pour se rétracter",
    resume: "L'acquéreur d'un bien immobilier à usage d'habitation dispose d'un délai de rétractation. Comment il fonctionne.",
    contenu:
      "<p>Après la signature d'un compromis (ou promesse) de vente portant sur un logement, l'acquéreur non professionnel dispose d'un délai de <strong>10 jours</strong> pour changer d'avis, sans avoir à se justifier et sans pénalité.</p>" +
      "<h2>Quand le délai commence-t-il ?</h2>" +
      "<p>Le lendemain de la première présentation de la lettre recommandée notifiant l'acte, ou de sa remise en main propre. Si le dernier jour tombe un samedi, un dimanche ou un jour férié, il est reporté au premier jour ouvrable suivant.</p>" +
      "<h2>Comment se rétracter ?</h2>" +
      "<p>Par lettre recommandée avec accusé de réception, ou par tout autre moyen présentant des garanties équivalentes. Si un dépôt a été versé, il doit être restitué dans les 21 jours qui suivent la rétractation.</p>" +
      "<h2>Et ensuite ?</h2>" +
      "<p>Passé ce délai, l'acquéreur reste libre de renoncer, mais seulement en respectant les conditions suspensives prévues dans l'acte (obtention du prêt, par exemple), sous peine de perdre le dépôt de garantie.</p>" +
      "<p><em>Source à vérifier avant publication : article L271-1 du Code de la construction et de l'habitation.</em></p>"
  }
];
