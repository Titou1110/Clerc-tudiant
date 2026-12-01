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
    id: "le-notaire-role-et-frais",
    date: "2026-12-01",
    categorie: "Notariat",
    titre: "Le notaire : à quoi sert-il, et que paie-t-on vraiment quand on va le voir ?",
    resume: "Officier public, il conseille, rédige, authentifie et conserve les actes. Et non, les « frais de notaire » ne vont pas (tous) au notaire : on détaille où va l'argent.",
    contenu:
      "<p>On pousse la porte d'un notaire pour acheter un logement, se pacser, préparer une succession… et on découvre une facture souvent bien plus lourde que prévu. Qui est-il exactement ? Que fait-il ? Et surtout, à quoi correspondent les fameux « frais de notaire » ?</p>" +

      "<h2>Un officier public, pas un simple conseiller</h2>" +
      "<p>Le notaire est un <strong>officier public et ministériel</strong> : l'État lui confie une mission de service public, celle de donner aux actes un caractère authentique. Il est nommé par le ministre de la Justice. Il exerce pourtant dans un cadre libéral : son étude est une entreprise dont il porte la responsabilité.</p>" +
      "<p>Il doit agir avec <strong>loyauté, neutralité et impartialité</strong>, et il est tenu au secret professionnel. Concrètement, quand deux parties passent chez lui (un vendeur et un acquéreur, par exemple), il n'est pas « le notaire de l'un » contre l'autre : il conseille chacune d'elles.</p>" +

      "<h2>Ses quatre missions</h2>" +
      "<ul>" +
      "<li><strong>Conseiller</strong> ses clients, et les informer des risques et des conséquences de ce qu'ils signent ;</li>" +
      "<li><strong>rédiger</strong> leurs actes ;</li>" +
      "<li><strong>authentifier</strong> ces actes : un acte authentique a une date certaine et une force exécutoire ;</li>" +
      "<li><strong>conserver</strong> les actes qu'il a reçus.</li>" +
      "</ul>" +

      "<h2>Quand faut-il obligatoirement passer par lui ?</h2>" +
      "<p>Dans certains cas, la loi l'impose. Selon service-public.fr, c'est le cas notamment pour :</p>" +
      "<ul>" +
      "<li>la vente d'un bien immobilier ;</li>" +
      "<li>le contrat de mariage ;</li>" +
      "<li>le partage d'une succession comportant un testament ou des biens immobiliers ;</li>" +
      "<li>certaines donations (celle d'un bien immobilier, ou entre époux) ;</li>" +
      "<li>les actes de notoriété successoral et héréditaire.</li>" +
      "</ul>" +
      "<p>À l'inverse, le PACS peut aussi être enregistré en mairie, auprès d'un officier d'état civil, sans passer par un notaire.</p>" +

      "<h2>« Frais de notaire » : une expression trompeuse</h2>" +
      "<p>Ce que l'on paie en fin de dossier ne revient pas, pour l'essentiel, au notaire. Il perçoit ces sommes, mais en reverse la plus grande partie. Les frais se répartissent en trois grandes familles :</p>" +
      "<ul>" +
      "<li><strong>Les droits et taxes</strong> (environ 8/10<sup>e</sup> du total pour une vente) : le notaire les collecte pour le compte de l'administration fiscale, de l'État et des collectivités locales. Leur montant dépend de la nature de l'acte et du bien.</li>" +
      "<li><strong>Les débours</strong> (environ 1/10<sup>e</sup>) : des sommes que le notaire avance pour vous, par exemple pour un document d'arpentage, un certificat d'urbanisme ou un état hypothécaire. Elles vous sont refacturées.</li>" +
      "<li><strong>La rémunération du notaire</strong> (environ 1/10<sup>e</sup>) : elle sert aussi à couvrir les charges de l'étude, dont les salaires. Elle se compose d'<strong>émoluments</strong> et, parfois, d'<strong>honoraires</strong>.</li>" +
      "</ul>" +
      "<p>Ces proportions sont des ordres de grandeur, donnés pour une vente. Elles varient d'un dossier à l'autre.</p>" +

      "<h2>Émoluments et honoraires : quelle différence ?</h2>" +
      "<ul>" +
      "<li><strong>Les émoluments</strong> sont fixés par un tarif réglementé, pour les actes dits « tarifés » (ventes, donations, contrats de mariage, successions). Ils sont <strong>identiques quel que soit le notaire</strong> et le lieu. Certains sont fixes (les formalités), d'autres proportionnels à la valeur du bien (la rédaction de l'acte).</li>" +
      "<li><strong>Les honoraires</strong> sont librement convenus pour les actes qui n'ont pas de tarif : consultations, actes de société, baux commerciaux, vente d'un fonds de commerce. Ils font l'objet d'une <strong>convention écrite</strong> signée avec le client.</li>" +
      "</ul>" +
      "<p>Le tarif en vigueur résulte de l'arrêté du 25 février 2026 (publié au Journal officiel du 28 février 2026), applicable du 1<sup>er</sup> mars 2026 au 29 février 2028. Les Notaires de France indiquent qu'il reconduit le tarif précédent à l'identique.</p>" +

      "<h2>Un exemple : les émoluments pour une vente à 200 000 €</h2>" +
      "<p>Pour une vente immobilière en métropole, les émoluments proportionnels se calculent <strong>par tranches</strong> (chaque taux ne s'applique qu'à sa tranche) :</p>" +
      "<ul>" +
      "<li>de 0 à 6 500 € : 3,870 % ;</li>" +
      "<li>de 6 500 à 17 000 € : 1,596 % ;</li>" +
      "<li>de 17 000 à 60 000 € : 1,064 % ;</li>" +
      "<li>au-delà de 60 000 € : 0,799 %.</li>" +
      "</ul>" +
      "<p>Pour un appartement à 200 000 €, cela donne <strong>1 995,25 € hors taxes</strong>. S'ajoute la TVA de 20 % (399,05 €), soit environ <strong>2 394,30 € TTC</strong>. C'est la seule part de la facture qui rémunère réellement la rédaction de l'acte : à peine plus de 1 % du prix.</p>" +
      "<p>Le reste est principalement constitué des <strong>droits de mutation</strong> (reversés au département et à la commune), de la <strong>contribution de sécurité immobilière</strong> (0,10 % du prix, reversée à l'État) et des débours. Dans l'ancien, les droits de mutation représentent en général environ 5,8 % du prix, davantage dans certains départements (6,32 % en Haute-Garonne, par exemple). Au total, on est souvent autour de <strong>7 à 8 % du prix</strong> dans l'ancien : c'est un ordre de grandeur, à vérifier pour chaque projet.</p>" +

      "<h2>Peut-on négocier ?</h2>" +
      "<p>Pas librement. Le tarif réglementé s'impose au notaire comme au client, et les taxes ne se négocient pas. Une <strong>remise</strong> sur certains émoluments proportionnels est possible pour les opérations importantes, mais elle est encadrée par le tarif et doit bénéficier de la même manière à tous les clients : elle n'est pas négociée au cas par cas. Seuils et taux dépendent du tarif en vigueur : le plus simple est de demander à l'office. Seuls les honoraires, pour les actes non tarifés, sont véritablement libres.</p>" +

      "<h2>Nos conseils pratiques</h2>" +
      "<ul>" +
      "<li><strong>Demandez un devis écrit et détaillé</strong> avant de signer : service-public.fr le recommande.</li>" +
      "<li>En fin de dossier, le notaire doit remettre à la personne qui a payé un <strong>relevé de compte et un état détaillé des frais</strong>, même si elle ne le demande pas. Lisez-les ligne par ligne.</li>" +
      "<li>Pour estimer le coût d'un achat, utilisez un <strong>simulateur</strong> (celui de l'ANIL est indiqué par service-public.fr).</li>" +
      "<li>Pour une consultation ou un acte non tarifé, demandez le montant des honoraires <strong>avant</strong> de vous engager.</li>" +
      "</ul>" +

      "<h2>À retenir</h2>" +
      "<ul>" +
      "<li>Le notaire est un officier public : il conseille, rédige, authentifie et conserve les actes.</li>" +
      "<li>Les « frais de notaire » sont surtout des taxes reversées à l'État et aux collectivités.</li>" +
      "<li>Les émoluments sont réglementés et identiques partout ; seuls les honoraires sont libres.</li>" +
      "<li>Exigez toujours un devis détaillé.</li>" +
      "</ul>" +
      "<p><em>Cet article est une information juridique générale, à jour au 1<sup>er</sup> décembre 2026. Il ne remplace pas le conseil d'un notaire sur votre situation.</em></p>" +

      "<p><em>Sources : " +
      "<a href=\"https://www.service-public.gouv.fr/particuliers/vosdroits/F2164\" target=\"_blank\" rel=\"noopener\">service-public.fr, fiche « Notaire »</a> ; " +
      "<a href=\"https://www.service-public.gouv.fr/particuliers/vosdroits/F17701\" target=\"_blank\" rel=\"noopener\">service-public.fr, fiche « Frais de notaire »</a> ; " +
      "<a href=\"https://www.service-public.gouv.fr/particuliers/actualites/A18834\" target=\"_blank\" rel=\"noopener\">service-public.fr, actualité sur la révision des tarifs au 1er mars 2026</a> ; " +
      "<a href=\"https://www.notaires.fr/fr/profession-notaire/le-tarif-du-notaire-emoluments-et-honoraires\" target=\"_blank\" rel=\"noopener\">Notaires de France, « Le tarif du notaire »</a> ; " +
      "<a href=\"https://www.notaires.fr/fr/le-role-du-notaire\" target=\"_blank\" rel=\"noopener\">Notaires de France, « Le rôle du notaire »</a> ; " +
      "<a href=\"https://www.justice.gouv.fr/justice-france/acteurs-justice/professionnels-du-droit/notaire\" target=\"_blank\" rel=\"noopener\">ministère de la Justice, « Le notaire »</a> ; " +
      "arrêté du 25 février 2026 fixant l'objectif de taux de résultat moyen et les tarifs réglementés des notaires (JORF du 28 février 2026).</em></p>"
  },
  {
    id: "jours-de-la-famille-2026",
    date: "2026-12-01",
    categorie: "Notariat",
    titre: "2 Jours de la Famille : des consultations gratuites avec des notaires les 9 et 10 décembre",
    resume: "Les Notaires de France répondent gratuitement, en ligne, aux questions sur l'union, la filiation, la succession ou la séparation.",
    contenu:
      "<p>Les <strong>mercredi 9 et jeudi 10 décembre 2026</strong>, de 9 h à 19 h, les Notaires de France organisent deux jours de consultations en ligne consacrées aux questions de famille. Elles sont <strong>gratuites</strong>.</p>" +
      "<h2>Comment participer ?</h2>" +
      "<ul>" +
      "<li><strong>Où :</strong> par tchat, sur le salon virtuel des Notaires de France (salonvirtuel.notaires.fr).</li>" +
      "<li><strong>Quand :</strong> les 9 et 10 décembre 2026, de 9 h à 19 h.</li>" +
      "<li><strong>Comment :</strong> avec ou sans rendez-vous, après inscription sur le site du salon.</li>" +
      "</ul>" +
      "<h2>Six thèmes au programme</h2>" +
      "<ul>" +
      "<li>l'union (PACS, mariage, contrat de mariage) ;</li>" +
      "<li>la filiation ;</li>" +
      "<li>la donation et la succession ;</li>" +
      "<li>la séparation ;</li>" +
      "<li>la protection de la famille ;</li>" +
      "<li>les aidants et le handicap (droit, protection et accompagnement).</li>" +
      "</ul>" +
      "<h2>Quelles questions peut-on poser ?</h2>" +
      "<p>Les organisateurs citent par exemple : faut-il choisir le PACS ou le mariage ? Faut-il prévoir un contrat de mariage ? Un partenaire de PACS hérite-t-il ? Peut-on adopter l'enfant de son conjoint ? Comment les biens sont-ils partagés en cas de séparation ? Quelles précautions prendre quand on dirige une entreprise ?</p>" +
      "<h2>Pourquoi c'est intéressant</h2>" +
      "<p>Ces sujets engagent durablement le patrimoine d'une famille. Pouvoir en parler gratuitement avec un notaire, depuis chez soi, est un bon moyen de savoir quelles questions se poser avant de prendre une décision.</p>" +
      "<p><em>Sources : <a href=\"https://www.csn.notaires.fr/fr/les-communiques-de-presse\" target=\"_blank\" rel=\"noopener\">communiqué du Conseil supérieur du notariat du 10 novembre 2026</a> ; <a href=\"https://www.notaires.fr/fr/2_jours_de_la_famille\" target=\"_blank\" rel=\"noopener\">page « 2 Jours de la Famille » des Notaires de France</a>.</em></p>"
  },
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
