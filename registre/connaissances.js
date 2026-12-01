{
  const views = document.querySelectorAll('.knowledge-views button');
  for (const view of views) {
    view.addEventListener('click', () => {
      for (const button of views) {
        const active = button === view;
        button.setAttribute('aria-pressed', String(active));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
      }
    });
  }

  const chapters = [
    ['Œsophage et jonction œsogastrique', '01'],
    ['Estomac', '02'],
    ['Côlon non métastatique', '03'],
    ['Cancer colorectal métastatique', '04'],
    ['Rectum', '05'],
    ['Canal anal', '06'],
    ['Carcinome hépatocellulaire', '07'],
    ['Voies biliaires', '08'],
    ['Pancréas', '09'],
    ['Lymphomes gastro-intestinaux', '10'],
    ['Néoplasies neuroendocrines digestives', '11'],
    ['GIST', '12'],
    ['Adénocarcinome du grêle', '13'],
    ['Mésothéliome péritonéal', '15'],
    ['Pseudomyxome péritonéal', '16'],
    ['Nutrition et activité physique', '17'],
    ['Tumeurs desmoïdes abdominales', '18'],
    ['Tumeurs de l’ampoule de Vater', '19'],
    ['Autres thématiques', '20'],
    ['COVID-19 et cancers digestifs', '21'],
    ['Sarcomes abdomino-pelviens', '22'],
    ['Métastases hépatiques ou péritonéales de primitif inconnu', '24'],
    ['Hypersensibilité aux thérapies', '25'],
    ['Bilan et surveillance des immunothérapies', '26'],
  ];
  const groups = [
    ...[
  [
    "En garde",
    [
      [
        "Occlusion du grêle sur bride (ASBO)",
        "WSES · Recommandations de Bologne",
        "memo-asbo"
      ],
      [
        "Douleur anale continue : abcès ou infection périnéale ?",
        "SNFCP · Mini-guide des urgences en proctologie",
        "memo-abces"
      ],
      [
        "Douleur à la selle ou boule anale bleutée",
        "SNFCP · Mini-guide des urgences en proctologie",
        "memo-fissure"
      ],
      [
        "Rectorragie après chirurgie proctologique",
        "SNFCP · Mini-guide des urgences en proctologie",
        "memo-rectorragie"
      ],
      [
        "Douleur abdominale après bypass ou sleeve",
        "WSES–IFSO · OBA guidelines, 2022",
        "memo-bypass"
      ],
      [
        "Un patient opéré se dégrade",
        "HAS · Outil de transmission SAED",
        "memo-degradation"
      ],
      [
        "Sang dans le drain après chirurgie pancréatique",
        "ISGPS · Hémorragie après pancréatectomie",
        "memo-hemorragie"
      ]
    ]
  ],
  [
    "Au bloc",
    [
      [
        "Avant incision : vérifier l’antibioprophylaxie",
        "SFAR–SPILF · Antibioprophylaxie, 2024",
        "memo-antibioprophylaxie"
      ],
      [
        "Avant incision et avant sortie de salle",
        "HAS · Check-lists pour la sécurité du patient",
        "memo-checklist"
      ],
      [
        "Quelle prévention thromboembolique prévoir ?",
        "SFAR–GIHP · RFE périopératoires, 2024",
        "memo-thrombose"
      ]
    ]
  ],
  [
    "Dans le service",
    [
      [
        "Fièvre ou tachycardie après colectomie",
        "WSES · Infections intra-abdominales, 2017",
        "memo-fuite"
      ],
      [
        "Iléostomie à haut débit et baisse de diurèse",
        "BIFA/BAPEN · Managing a high output stoma",
        "memo-stomie"
      ],
      [
        "Après DPC : drain modifié, fièvre ou sang",
        "ISGPS · Fistule pancréatique, mise à jour 2016",
        "memo-dpc"
      ],
      [
        "Visite : le patient opéré mange très peu",
        "ESPEN · Nutrition en chirurgie, 2025",
        "memo-nutrition"
      ],
      [
        "Après hépatectomie : bilirubine ou INR en hausse",
        "ISGLS · Insuffisance hépatique après résection",
        "memo-hepatectomie"
      ]
    ]
  ]
],
    ['Cancérologie digestive', chapters.map(([title, number]) => [title, `TNCD · SNFGE · Chapitre ${number}`, `tncd-${number}`])],
    ['Classifications et scores', [
      ['Hinchey et variantes scanographiques', 'Diverticulite aiguë · WSES, 2020', 'hinchey'],
      ['Grades anatomiques AAST', 'Urgences de chirurgie générale · Tables AAST', 'aast'],
      ['Grades de gravité TG18', 'Angiocholite · Tokyo Guidelines, 2018', 'tokyo-angiocholite'],
      ['Atlanta révisée', 'Pancréatite aiguë et collections · Consensus international, 2012', 'atlanta'],
    ]],
    ['Urgences et arbres décisionnels', [
      ['Appendicite aiguë', 'WSES · Édition 2020 (archive, édition 2025 non incluse)', 'appendicite'],
      ['Diverticulite colique', 'HAS · Recommandations complètes, 2017', 'diverticulite'],
      ['Diverticulite colique compliquée', 'HAS · Fiche de synthèse, 2017', 'diverticulite-synthese'],
      ['Cholécystite et angiocholite', 'Tokyo Guidelines · Prise en charge, 2018', 'tokyo'],
      ['Angiocholite', 'Tokyo Guidelines · Arbre décisionnel, 2018', 'tokyo-angiocholite'],
      ['Pancréatite aiguë grave', 'WSES, 2019', 'pancreatite'],
      ['Occlusion du grêle sur brides', 'WSES · Recommandations de Bologne, mise à jour 2017', 'occlusion'],
      ['Ulcère perforé ou hémorragique', 'WSES, 2020', 'ulcere'],
      ['Ischémie mésentérique aiguë', 'WSES, 2022', 'ischemie'],
      ['Infections intra-abdominales et péritonite', 'WSES, 2017', 'peritonite'],
      ['Traumatisme hépatique', 'WSES, 2020', 'trauma-foie'],
      ['Traumatisme splénique', 'WSES, 2017', 'trauma-rate'],
    ]],
    ['Chirurgie programmée et périopératoire', [
      ['Hernie inguinale', 'HerniaSurge · Version abrégée, 2019', 'hernie'],
      ['Éventration médiane', 'European Hernia Society, 2023', 'eventration'],
      ['Chirurgie de la maladie de Crohn', 'ECCO, 2024', 'crohn'],
      ['Maladie hémorroïdaire', 'SNFCP · Recommandations avec algorithmes', 'hemorroides'],
      ['Chirurgie bariatrique', 'HAS · Prise en charge pré et postopératoire, 2024', 'bariatrique'],
      ['Préparation et réhabilitation colorectales', 'ERAS Society, 2025', 'eras'],
    ]],
  ];

  const catalogue = document.querySelector('#knowledge-sources');
  const searchInput = document.querySelector('#knowledge-search');
  const empty = document.querySelector('#knowledge-empty');
  for (const [category, sources] of groups) {
    const section = document.createElement('section');
    const heading = document.createElement('h2');
    heading.textContent = category;
    section.append(heading);
    const list = document.createElement('ul');
    for (const [title, publisher, file] of sources) {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = `pdf/${file}.pdf`;
      link.textContent = title;
      const source = document.createElement('small');
      source.textContent = file.startsWith("memo-") ? `Mémo pédagogique · Source : ${publisher} · PDF` : `${publisher} · PDF`;
      item.append(link, document.createElement('br'), source);
      list.append(item);
    }
    section.append(list);
    catalogue.append(section);
  }

  const keywords = {
    'memo-fuite':'fistule anastomotique fuite sepsis postopératoire',
    'memo-hemorragie':'drain rouge sang saignement DPC hémorragie sentinelle',
    'memo-fissure':'thrombose hémorroïdaire fissure douleur anale',
    'memo-rectorragie':'sang anus saignement hémorroïdectomie',
    'memo-abces':'abcès anal périnée Fournier douleur anale',
    'memo-stomie':'stomie qui donne beaucoup déshydratation oligurie',
    'memo-degradation':'patient qui se dégrade choc malaise hypotension',
    'memo-asbo':'occlusion sur bride arrêt des gaz vomissements',
    'memo-thrombose':'thromboprophylaxie phlébite anticoagulation'
  };
  const searchKey = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('œ', 'oe');
  searchInput.addEventListener('input', () => {
    const terms = searchKey(searchInput.value).trim().split(/\s+/).filter(Boolean);
    let hasResults = false;
    for (const group of catalogue.children) {
      const title = group.querySelector('h2').textContent;
      let groupHasResults = false;
      for (const item of group.querySelectorAll('li')) {
        const file = item.querySelector('a').getAttribute('href').split('/').pop().replace('.pdf','');
        const content = searchKey(`${title} ${item.textContent} ${keywords[file] || ''}`);
        item.hidden = !terms.every((term) => content.includes(term));
        groupHasResults ||= !item.hidden;
      }
      group.hidden = !groupHasResults;
      hasResults ||= groupHasResults;
    }
    empty.hidden = hasResults;
  });
}
