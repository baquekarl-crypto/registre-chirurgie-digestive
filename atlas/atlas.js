const sections = [
  ['Organisation générale', [
    ['Organisation générale de l’abdomen', 414, 415],
    ['Péritoine', 416, 417],
  ]],
  ['Paroi abdominale', [
    ['Paroi abdominale', 420, 423],
    ['Région inguino-fémorale', 424, 425],
    ['Ombilic et points faibles de la paroi', 426, 427],
  ]],
  ['Rétropéritoine', [
    ['Aorte abdominale', 430, 431],
    ['Veine cave inférieure (VCI)', 432, 433],
    ['Reins et surrénales', 434, 435],
    ['Vascularisation des reins et des surrénales', 436, 437],
    ['Embryologie de la veine cave inférieure', 438, 439],
    ['Embryologie de l’appareil urinaire', 440, 441],
  ]],
  ['Étage supra-mésocolique', [
    ['Estomac', 444, 447],
    ['Jonction œso-gastrique', 448, 449],
    ['Duodéno-pancréas', 450, 455],
    ['Rate', 456, 457],
    ['Pédicule hépatique', 458, 459],
    ['Foie', 460, 463],
    ['Embryologie du foie', 464, 465],
  ]],
  ['Étage infra-mésocolique', [
    ['Intestin grêle', 468, 469],
    ['Jonction iléo-cæcale', 470, 471],
    ['Côlon droit', 472, 473],
    ['Côlon gauche', 474, 475],
  ]],
  ['Pelvis — Organisation générale', [
    ['Organisation générale de la cavité pelvienne', 478, 479],
    ['Diaphragme pelvien', 480, 481],
    ['Diaphragme uro-génital', 482, 483],
  ]],
  ['Pelvis — Viscères pelviens', [
    ['Vessie', 486, 487],
    ['Rectum', 488, 491],
  ]],
  ['Pelvis — Appareil génital féminin', [
    ['Vulve', 494, 495],
    ['Vagin', 496, 497],
    ['Utérus', 498, 501],
    ['Annexes de l’utérus', 502, 503],
    ['Embryologie de l’appareil génital féminin', 504, 505],
  ]],
  ['Pelvis — Appareil génital masculin', [
    ['Pénis', 508, 509],
    ['Urètre', 510, 511],
    ['Prostate', 512, 513],
    ['Voies spermatiques', 514, 515],
    ['Testicules', 516, 517],
  ]],
  ['Pelvis — Innervation, vascularisation et anatomie fonctionnelle', [
    ['Innervation et vascularisation du périnée', 520, 525],
    ['Embryologie génitale', 526, 527],
    ['Miction', 528, 529],
    ['Défécation', 530, 531],
    ['Érection et éjaculation', 532, 533],
    ['Statique pelvienne', 534, 535],
  ]],
  ['Thorax — Organisation générale, paroi et poumons', [
    ['Organisation générale de la cavité thoracique', 358, 359],
    ['Cage thoracique', 362, 363],
    ['Espaces intercostaux', 364, 365],
    ['Glande mammaire', 366, 367],
    ['Diaphragme', 368, 369],
    ['Innervation et vascularisation du diaphragme', 370, 371],
    ['Poumons et plèvre', 372, 373],
    ['Muscles du dos', 374, 375],
  ]],
  ['Thorax — Cœur, gros vaisseaux et thymus', [
    ['Cœur', 378, 379],
    ['Cavités cardiaques', 380, 381],
    ['Innervation cardiaque', 382, 383],
    ['Vascularisation du cœur et artères coronaires', 384, 385],
    ['Péricarde', 386, 387],
    ['Aorte thoracique', 388, 389],
    ['Veine cave supérieure', 390, 391],
    ['Thymus', 392, 393],
    ['Embryologie du cœur', 394, 395],
  ]],
  ['Thorax — Trachée et pédicules pulmonaires', [
    ['Trachée', 398, 399],
    ['Pédicules pulmonaires', 400, 403],
  ]],
  ['Thorax — Médiastin postérieur', [
    ['Canal thoracique', 406, 407],
    ['Œsophage thoracique', 408, 409],
    ['Système azygos', 410, 411],
  ]],
  ['Racine du membre inférieur', [
    ['Ostéologie de la racine du membre inférieur', 540, 541],
    ['Arthrologie de la racine du membre inférieur', 542, 543],
    ['Muscles de la racine du membre inférieur', 544, 549],
    ['Région de la fesse', 550, 551],
    ['Trigone fémoral', 552, 553],
    ['Région obturatrice et canal subsartorial', 554, 555],
    ['Anatomie fonctionnelle de la hanche', 556, 557],
  ]],
];

const catalogue = document.querySelector('#catalogue');
const search = document.querySelector('#search');
const empty = document.querySelector('#empty');
const normalize = (value) => value.toLocaleLowerCase('fr')
  .normalize('NFD').replace(/\p{M}/gu, '')
  .replaceAll('œ', 'oe').replaceAll('æ', 'ae').replace(/[^a-z0-9]+/g, ' ').trim();

for (const [region, topics] of sections) {
  const section = document.createElement('section');
  const heading = document.createElement('h2');
  heading.textContent = region;
  section.append(heading);

  for (const [topic, first, last] of topics) {
    const link = document.createElement('a');
    link.href = `topics/${first}-${last}.pdf`;
    link.textContent = topic;

    const numbers = [];
    for (let page = first; page <= last; page++) {
      numbers.push(page);
    }

    link.dataset.search = normalize([region, topic, 'page', ...numbers].join(' '));
    section.append(link);
  }
  catalogue.append(section);
}

search.addEventListener('input', () => {
  const words = normalize(search.value).split(' ').filter(Boolean);
  let found = false;
  for (const section of catalogue.children) {
    let visible = false;
    for (const topic of section.querySelectorAll('a')) {
      topic.hidden = !words.every((word) => topic.dataset.search.includes(word));
      visible ||= !topic.hidden;
    }
    section.hidden = !visible;
    found ||= visible;
  }
  empty.hidden = found;
});
