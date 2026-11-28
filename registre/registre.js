const cases = [{
  last: 'Martin', first: 'Camille', birth: '1986-04-12', date: '2026-11-20',
  act: 'Cholécystectomie', indication: 'Lithiase vésiculaire symptomatique',
  role: 'Première aide', approach: 'Cœlioscopique', context: 'Programmée',
  steps: ['Dissection du lit vésiculaire'],
  outcomes: [{ day: 3, type: 'Réintervention', detail: 'Hématome' },
    { day: 5, type: 'Retour à domicile', detail: '' }],
}];
const interventionGroups = [
  ['Hépato-biliaire, pancréatique et splénique', ['Cholécystectomie', 'Exploration de la voie biliaire principale', 'Hépatectomie', 'Duodénopancréatectomie céphalique', 'Pancréatectomie distale', 'Splénectomie']],
  ['Colorectal', ['Appendicectomie', 'Colectomie droite', 'Colectomie gauche', 'Sigmoïdectomie', 'Proctectomie avec conservation sphinctérienne', 'Amputation abdominopérinéale (AAP)', 'Création de stomie', 'Fermeture de stomie']],
  ['Proctologie', ['Hémorroïdectomie', 'Drainage d’abcès anal', 'Fistulotomie', 'Mise en place d’un séton', 'Fissurectomie anale', 'Chirurgie du sinus pilonidal']],
  ['Œso-gastrique et bariatrique', ['Fundoplicature', 'Cure de hernie hiatale', 'Suture d’un ulcère perforé', 'Gastrostomie chirurgicale', 'Gastrectomie', 'Œsophagectomie', 'Sleeve gastrectomie', 'Bypass gastrique']],
  ['Paroi abdominale', ['Cure de hernie inguinale par voie ouverte', 'Cure de hernie inguinale par TAPP', 'Cure de hernie inguinale par TEP', 'Cure de hernie ombilicale', 'Cure d’éventration']],
  ['Intestin grêle et exploration', ['Cœlioscopie exploratrice', 'Laparotomie exploratrice', 'Résection du grêle', 'Adhésiolyse', 'Résection d’un diverticule de Meckel', 'Jéjunostomie chirurgicale']],
  ['Accès veineux', ['Pose de DVI']],
];
const stepsByIntervention = new Map([
  ['Cholécystectomie', ['Abord', 'Dissection du pédicule', 'Cholangiographie', 'Dissection du lit vésiculaire']],
  ['Pose de DVI', ['Repérage', 'Abord veineux', 'Mise en place du dispositif', 'Contrôle final']],
  ['Colectomie droite', ['Abord et exploration', 'Dissection et contrôle des pédicules', 'Mobilisation du côlon droit', 'Section digestive et extraction', 'Anastomose iléocolique']],
  ['Sigmoïdectomie', ['Abord et exploration', 'Dissection et contrôle des pédicules', 'Mobilisation du côlon gauche et du sigmoïde', 'Section digestive et extraction', 'Anastomose colorectale']],
  ['Cure de hernie inguinale par voie ouverte', ['Abord inguinal', 'Dissection et traitement du sac', 'Réparation pariétale', 'Contrôle et fermeture']],
  ['Cure de hernie inguinale par TAPP', ['Abord transpéritonéal', 'Dissection prépéritonéale et réduction du sac', 'Mise en place de la prothèse', 'Fermeture péritonéale']],
  ['Cure de hernie inguinale par TEP', ['Accès à l’espace extrapéritonéal', 'Dissection prépéritonéale et réduction du sac', 'Mise en place de la prothèse', 'Contrôle et fermeture des accès']],
  ['Proctectomie avec conservation sphinctérienne', ['Abord et temps vasculaire', 'Mobilisation colique', 'Dissection pelvienne', 'Section rectale et extraction', 'Anastomose colorectale ou coloanale']],
  ['Amputation abdominopérinéale (AAP)', ['Abord et temps vasculaire', 'Dissection pelvienne abdominale', 'Temps périnéal et extraction', 'Confection de la colostomie définitive', 'Fermeture ou reconstruction périnéale']],
  ['Exploration de la voie biliaire principale', ['Abord et repérage', 'Accès à la voie biliaire', 'Exploration ou extraction', 'Contrôle biliaire final']],
  ['Hépatectomie', ['Exploration et repérage', 'Mobilisation hépatique', 'Contrôle vasculaire', 'Transection parenchymateuse et extraction', 'Contrôle final']],
  ['Duodénopancréatectomie céphalique', ['Exploration et évaluation de la résécabilité', 'Dissection et contrôle vasculaire', 'Résection et extraction', 'Reconstruction pancréatique', 'Reconstruction biliaire et digestive']],
  ['Pancréatectomie distale', ['Exploration et repérage', 'Mobilisation et dissection', 'Contrôle vasculaire', 'Section pancréatique et extraction', 'Contrôle final']],
  ['Splénectomie', ['Abord et exposition', 'Mobilisation splénique', 'Contrôle du pédicule', 'Extraction et contrôle final']],
  ['Appendicectomie', ['Abord et exploration', 'Repérage et exposition de l’appendice', 'Contrôle du méso et de la base', 'Extraction et contrôle final']],
  ['Colectomie gauche', ['Abord et exploration', 'Dissection et contrôle des pédicules', 'Mobilisation colique', 'Section et extraction', 'Anastomose ou stomie']],
  ['Création de stomie', ['Préparation de l’orifice', 'Mobilisation et extériorisation du segment', 'Confection de la stomie']],
  ['Fermeture de stomie', ['Libération de la stomie', 'Rétablissement de continuité', 'Fermeture pariétale']],
  ['Hémorroïdectomie', ['Exposition et repérage', 'Exérèse', 'Hémostase et contrôle final']],
  ['Drainage d’abcès anal', ['Examen et localisation', 'Drainage', 'Contrôle de la cavité']],
  ['Fistulotomie', ['Repérage du trajet', 'Mise à plat', 'Contrôle final']],
  ['Mise en place d’un séton', ['Repérage des orifices', 'Identification du trajet', 'Pose et contrôle du séton']],
  ['Fissurectomie anale', ['Exposition', 'Exérèse de la fissure', 'Hémostase et contrôle final']],
  ['Chirurgie du sinus pilonidal', ['Repérage des orifices et trajets', 'Traitement du sinus', 'Prise en charge de la plaie']],
  ['Fundoplicature', ['Exposition et dissection hiatale', 'Mobilisation du fundus', 'Fermeture hiatale si réalisée', 'Confection de la valve']],
  ['Cure de hernie hiatale', ['Exposition et réduction', 'Dissection du sac et mobilisation œsophagienne', 'Fermeture hiatale', 'Geste antireflux si réalisé']],
  ['Suture d’un ulcère perforé', ['Exploration et localisation', 'Réparation de la perforation', 'Contrôle final']],
  ['Gastrostomie chirurgicale', ['Exposition gastrique', 'Mise en place de la sonde', 'Fixation et contrôle']],
  ['Gastrectomie', ['Exploration', 'Mobilisation et dissection vasculaire ou ganglionnaire', 'Résection et extraction', 'Reconstruction digestive']],
  ['Œsophagectomie', ['Temps abdominal', 'Mobilisation et résection œsophagienne', 'Préparation et ascension du conduit', 'Anastomose']],
  ['Sleeve gastrectomie', ['Exposition', 'Mobilisation de la grande courbure', 'Section gastrique', 'Extraction et contrôle final']],
  ['Bypass gastrique', ['Confection de la poche gastrique', 'Préparation des anses', 'Anastomose gastro-jéjunale', 'Anastomose jéjuno-jéjunale si réalisée', 'Fermeture des défects mésentériques si réalisée']],
  ['Cure de hernie ombilicale', ['Abord et dissection du sac', 'Réduction du contenu', 'Réparation pariétale', 'Fermeture']],
  ['Cure d’éventration', ['Abord et exposition', 'Libération du contenu herniaire', 'Préparation pariétale', 'Reconstruction pariétale', 'Fermeture']],
  ['Cœlioscopie exploratrice', ['Abord cœlioscopique', 'Exploration abdominale', 'Identification et documentation des constatations', 'Fermeture']],
  ['Laparotomie exploratrice', ['Ouverture', 'Exploration abdominale', 'Identification et documentation des constatations', 'Fermeture pariétale']],
  ['Résection du grêle', ['Exploration et repérage du segment', 'Contrôle du mésentère', 'Résection', 'Anastomose ou stomie']],
  ['Adhésiolyse', ['Abord et exploration', 'Libération des adhérences', 'Contrôle de l’intégrité digestive']],
  ['Résection d’un diverticule de Meckel', ['Exploration et repérage', 'Résection', 'Reconstruction si réalisée', 'Contrôle final']],
  ['Jéjunostomie chirurgicale', ['Repérage de l’anse', 'Mise en place de la sonde', 'Fixation et contrôle']],
]);
const pilotGridSources = new Map([
  ['Colectomie droite', 'EMC, Colectomie droite pour cancer (2021).'],
  ['Sigmoïdectomie', 'EMC, Traitement chirurgical des cancers du côlon gauche (2022), section sur la colectomie sigmoïdienne.'],
  ['Cure de hernie inguinale par voie ouverte', 'Découpage pédagogique proposé.'],
  ['Cure de hernie inguinale par TAPP', 'Découpage pédagogique proposé.'],
  ['Cure de hernie inguinale par TEP', 'Découpage pédagogique proposé.'],
  ['Proctectomie avec conservation sphinctérienne', 'Découpage pédagogique proposé.'],
  ['Amputation abdominopérinéale (AAP)', 'Découpage pédagogique proposé.'],
]);
let vaultSettings = null;
const clinicalStorage = {
  getItem(key) { return vaultSettings ? (vaultSettings[key] ?? null) : localStorage.getItem(key); },
  setItem(key, value) {
    if (vaultSettings) vaultSettings[key] = value;
    else localStorage.setItem(key, value);
  },
};

const editor = document.querySelector('#editor');
const customGridKey = 'digestive-register.custom-grids.v1';
const customGrids = new Map();
try {
  for (const [act, labels] of JSON.parse(clinicalStorage.getItem(customGridKey) ?? '[]')) {
    if (Array.isArray(labels) && labels.every((label) => typeof label === 'string')) customGrids.set(act, labels);
  }
} catch {
  customGrids.clear();
}
cases[0].grid = stepsByIntervention.get(cases[0].act);
const records = document.querySelector('#records');
const search = document.querySelector('#search');
const filterAct = document.querySelector('#filter-act');
const filterActSearch = document.querySelector('#filter-act-search');
const filterPeriod = document.querySelector('#filter-period');
const frenchDate = (value) => value.split('-').reverse().join('/');
const normalize = (value) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Paris' }).format(new Date());

function element(tag, value) {
  const node = document.createElement(tag);
  node.textContent = value;
  return node;
}

function button(label, action) {
  const node = element('button', label);
  node.type = 'button';
  node.className = 'secondary';
  node.addEventListener('click', action);
  return node;
}

function startOfPeriod(period) {
  const days = Number(period);
  return days ? new Date(Date.parse(today) - (days - 1) * 86400000).toISOString().slice(0, 10) : '';
}

function matchingCases(entries, query, act, period, actQuery = '') {
  const start = startOfPeriod(period);
  return entries.filter((entry) => {
    const identity = `${entry.last} ${entry.first} ${entry.first} ${entry.last} ${frenchDate(entry.birth)} ${entry.birth}`;
    const inPeriod = !start || (entry.date >= start && entry.date <= today);
    return inPeriod && (!act || entry.act === act) && matchesAct(entry.act, actQuery) && normalize(identity).includes(query);
  }).sort((a, b) => b.date.localeCompare(a.date));
}

function render() {
  records.replaceChildren();
  const knownActs = new Set(Array.from(filterAct.options, (option) => option.value));
  for (const act of new Set(cases.map((entry) => entry.act))) {
    if (!knownActs.has(act)) filterAct.append(element('option', act));
  }
  const query = normalize(search.value.trim());
  for (const entry of matchingCases(cases, query, filterAct.value, filterPeriod.value, filterActSearch.value)) {
    const identity = `${entry.last} ${entry.first}`;
    const card = document.createElement('section');
    card.append(element('h2', identity), element('p', `Né(e) le ${frenchDate(entry.birth)}`),
      element('h2', entry.act), element('p', [frenchDate(entry.date), entry.role, entry.approach, entry.context].filter(Boolean).join(' · ')),
      element('p', entry.indication));
    if (entry.blockSenior) card.append(element('p', `Senior au bloc · ${entry.blockSenior}`));
    const actions = document.createElement('footer');
    actions.append(button('Modifier l’intervention', () => editIntervention(entry)));
    if (entry.role === 'Opérateur') actions.append(button('CRO', () => editReport(entry)));
    if (entry.steps.length) actions.append(button(entry.evaluation ? 'Voir le retour senior' : 'Évaluer les étapes réalisées', () => evaluate(entry)));
    if (entry.grid?.length) {
      card.append(element('h3', 'Étapes réalisées'));
      if (entry.steps.length) {
        const list = document.createElement('ul');
        for (const step of entry.steps) list.append(element('li', step));
        card.append(list);
      }
      actions.prepend(button(entry.steps.length ? 'Modifier les étapes' : 'Indiquer les étapes réalisées', () => editSteps(entry)));
    }
    card.append(selfRating(entry), actions, element('h3', 'Notes de l’interne'));
    if (entry.notes) {
      const notes = element('p', entry.notes);
      notes.className = 'internal-notes';
      card.append(notes);
    }
    card.append(button(entry.notes ? 'Modifier les notes' : '+ Ajouter une note', () => editNotes(entry)),
      element('h3', 'Suites postopératoires'));
    if (entry.outcomes.length) {
      const list = document.createElement('ul');
      for (const outcome of [...entry.outcomes].sort((a, b) => a.day - b.day)) {
        const row = document.createElement('li');
        const day = element('strong', `J${outcome.day}`);
        day.className = 'day';
        row.append(day, outcome.type, outcome.detail ? ` · ${outcome.detail}` : '');
        list.append(row);
      }
      card.append(list);
    } else card.append(element('p', 'Aucun événement renseigné.'));
    card.append(button('+ Ajouter une suite', () => addOutcome(entry)));
    records.append(card);
  }
  if (!records.children.length) records.append(element('p', 'Aucune intervention ne correspond aux filtres.'));
}

function selfRating(entry, onChange = persistVault) {
  const rating = document.createElement('fieldset');
  rating.className = 'self-rating';
  const stars = document.createElement('div');
  stars.className = 'rating-stars';
  const status = element('p', '');
  status.setAttribute('aria-live', 'polite');

  function update() {
    const score = entry.selfRating ?? 0;
    status.textContent = score ? `Note personnelle · ${score}/5` : 'Note personnelle facultative';
    for (const [index, star] of [...stars.children].entries()) {
      const value = index + 1;
      star.textContent = value <= score ? '★' : '☆';
      star.setAttribute('aria-pressed', String(value === score));
    }
  }

  for (let value = 1; value <= 5; value++) {
    const star = button('', () => {
      entry.selfRating = entry.selfRating === value ? undefined : value;
      update();
      onChange();
    });
    star.setAttribute('aria-label', `${value} sur 5 étoiles`);
    stars.append(star);
  }
  rating.append(element('legend', 'Auto-évaluation'), stars, status);
  update();
  return rating;
}

function showForm(title, fields, save) {
  editor.innerHTML = `<form><h2></h2>${fields}<footer><button>Enregistrer</button>
    <button class="secondary" type="button" data-close-editor>Fermer</button></footer></form>`;
  editor.querySelector('h2').textContent = title;
  editor.querySelector('[data-close-editor]').onclick = () => editor.close();
  editor.querySelector('form').onsubmit = (event) => {
    event.preventDefault();
    if (save(new FormData(event.currentTarget)) === false) return;
    editor.close();
    persistVault();
    showTab();
  };
  editor.showModal();
}

function editNotes(entry) {
  showForm('Notes de l’interne', '<label>Notes personnelles<textarea name="notes" rows="3" placeholder="Ex. Revoir les repères anatomiques avant la prochaine cholécystectomie."></textarea></label>', (data) => {
    entry.notes = data.get('notes').trim();
  });
  editor.querySelector('[name=notes]').value = entry.notes ?? '';
}

const reportSections = ['Installation', 'Incision', 'Exploration', 'Intervention', 'Fermeture'];
const reportPrompts = new Map([
  ['Cholécystectomie', 'Dissection du pédicule, identification anatomique, cholangiographie si réalisée, dissection du lit vésiculaire et extraction'],
  ['Exploration de la voie biliaire principale', 'Mode d’exploration, constatations, extraction si réalisée et contrôle biliaire'],
  ['Hépatectomie', 'Segments réséqués, contrôle vasculaire, résection et pièce opératoire'],
  ['Duodénopancréatectomie céphalique', 'Étendue de la résection, pièces opératoires et modalités de reconstruction'],
  ['Pancréatectomie distale', 'Étendue de la résection, statut de la rate, traitement de la tranche et pièce opératoire'],
  ['Splénectomie', 'Motif du geste, contrôle du pédicule, extraction et pièce opératoire'],
  ['Appendicectomie', 'Aspect de l’appendice, traitement du méso et de la base, extraction et gestes associés'],
  ['Colectomie droite', 'Contrôle pédiculaire, mobilisation, segment réséqué et modalités de l’anastomose iléocolique si réalisée'],
  ['Colectomie gauche', 'Contrôle pédiculaire, mobilisation, segment réséqué et reconstruction si réalisée'],
  ['Sigmoïdectomie', 'Contrôle pédiculaire, mobilisation, résection et modalités de l’anastomose colorectale si réalisée'],
  ['Proctectomie avec conservation sphinctérienne', 'Étendue de la dissection pelvienne, résection, type d’anastomose et stomie de protection si réalisée'],
  ['Amputation abdominopérinéale (AAP)', 'Temps abdominal et périnéal, pièce opératoire et confection de la colostomie'],
  ['Création de stomie', 'Segment utilisé, type et localisation de la stomie, aspect final'],
  ['Fermeture de stomie', 'Libération de la stomie, segment réséqué si applicable et rétablissement de continuité'],
  ['Hémorroïdectomie', 'Paquets traités, geste réalisé et contrôle local'],
  ['Drainage d’abcès anal', 'Localisation, drainage, prélèvements et dispositif laissé en place si applicable'],
  ['Fistulotomie', 'Trajet retrouvé, rapport au sphincter, geste réalisé et contrôle local'],
  ['Mise en place d’un séton', 'Orifices et trajet identifiés, type de séton et position finale'],
  ['Fissurectomie anale', 'Localisation de la fissure, exérèse et gestes associés'],
  ['Chirurgie du sinus pilonidal', 'Étendue des trajets, traitement réalisé et prise en charge de la plaie'],
  ['Fundoplicature', 'Geste hiatal éventuel, type de valve et contrôle final'],
  ['Cure de hernie hiatale', 'Contenu réduit, traitement du sac, réparation hiatale et geste antireflux éventuel'],
  ['Suture d’un ulcère perforé', 'Siège de la perforation, réparation réalisée et gestes associés'],
  ['Gastrostomie chirurgicale', 'Site, type et calibre de sonde, fixation et contrôle'],
  ['Gastrectomie', 'Étendue de la résection, curage si réalisé, pièce et reconstruction'],
  ['Œsophagectomie', 'Temps opératoires, étendue de la résection, conduit et siège de l’anastomose'],
  ['Sleeve gastrectomie', 'Mobilisation, résection gastrique, pièce opératoire et contrôle de la ligne d’agrafage'],
  ['Bypass gastrique', 'Montage réalisé, poche gastrique, anastomoses et traitement des défects'],
  ['Cure de hernie inguinale par voie ouverte', 'Côté et type de hernie, traitement du sac, réparation et référence de la prothèse si utilisée'],
  ['Cure de hernie inguinale par TAPP', 'Côté et type de hernie, traitement du sac, prothèse et fermeture péritonéale'],
  ['Cure de hernie inguinale par TEP', 'Côté et type de hernie, traitement du sac, prothèse et contrôles de fin de geste'],
  ['Cure de hernie ombilicale', 'Taille du défect, contenu du sac, réparation et prothèse si utilisée'],
  ['Cure d’éventration', 'Localisation et dimensions du défect, reconstruction et prothèse si utilisée'],
  ['Cœlioscopie exploratrice', 'Régions examinées, constatations, prélèvements et gestes associés si réalisés'],
  ['Laparotomie exploratrice', 'Régions examinées, constatations, prélèvements et gestes associés si réalisés'],
  ['Résection du grêle', 'Segment et longueur réséqués, pièce et modalités de l’anastomose ou de la stomie'],
  ['Adhésiolyse', 'Localisation des adhérences, étendue de la libération et contrôle de l’intégrité digestive'],
  ['Résection d’un diverticule de Meckel', 'Localisation, type de résection, pièces et anastomose si réalisée'],
  ['Jéjunostomie chirurgicale', 'Site, type et calibre de sonde, fixation et contrôle'],
  ['Pose de DVI', 'Veine et côté retenus, dispositif, position et contrôles effectivement réalisés'],
]);

const reportSources = new Map([
  ['Cholécystectomie', 'Découpage proposé par l’interne.'],
  ['Pose de DVI', 'Extraits du protocole DVI-V1 transmis.'],
  ['Colectomie droite', pilotGridSources.get('Colectomie droite')],
  ['Sigmoïdectomie', pilotGridSources.get('Sigmoïdectomie')],
]);

const reportBankKey = 'digestive-register.report-models.v1';
const savedReportsKey = 'digestive-register.saved-reports.v1';
const personalModelsKey = 'digestive-register.personal-cro-models.v1';
const reportBank = new Map();
try {
  for (const [act, sections] of JSON.parse(clinicalStorage.getItem(reportBankKey) ?? '[]')) {
    if (typeof act === 'string' && Array.isArray(sections) && sections.length === reportSections.length &&
        sections.every((value) => typeof value === 'string')) reportBank.set(act, sections);
  }
} catch {
  reportBank.clear();
}

function reportFields(dictation = false) {
  return reportSections.map((label, index) =>
    `<label>${label}<textarea name="section${index}" rows="2"></textarea></label>
    ${dictation ? `<button class="secondary" type="button" data-dictate="${index}" aria-label="Dicter la rubrique ${label}">Dicter</button>` : ''}`).join('');
}

function enableReportDictation(form, placeholders) {
  const Recognition = window.SpeechRecognition ?? window.webkitSpeechRecognition;
  const status = form.querySelector('#report-dictation-status');
  const buttons = [...form.querySelectorAll('[data-dictate]')];
  const keyboardHint = 'Touche le champ, puis le micro du clavier si ton appareil propose la dictée.';

  if (!Recognition || !('processLocally' in Recognition.prototype)) {
    for (const control of buttons) control.hidden = true;
    status.textContent = keyboardHint;
    return;
  }

  let session;
  for (const control of buttons) {
    control.onclick = () => {
      if (session) {
        session.stop();
        return;
      }
      const field = form.elements.namedItem(`section${control.dataset.dictate}`);
      const recognition = new Recognition();
      recognition.lang = 'fr-FR';
      recognition.processLocally = true;
      recognition.continuous = true;
      let failure = '';
      control.textContent = 'Arrêter la dictée';
      control.setAttribute('aria-label', 'Arrêter la dictée');
      for (const other of buttons) other.disabled = other !== control;
      session = recognition;

      function finish() {
        session = undefined;
        control.textContent = 'Dicter';
        control.setAttribute('aria-label', `Dicter la rubrique ${reportSections[Number(control.dataset.dictate)]}`);
        for (const other of buttons) other.disabled = false;
        status.textContent = failure || 'Dictée arrêtée. Tu peux corriger le texte dans la rubrique.';
      }

      recognition.onstart = () => { status.textContent = 'Dictée en cours…'; };
      recognition.onresult = (event) => {
        if (!editor.open || !form.isConnected) return;
        for (let index = event.resultIndex; index < event.results.length; index++) {
          const result = event.results[index];
          if (!result.isFinal) continue;
          const transcript = result[0].transcript.trim();
          if (!transcript) continue;
          if (field.value === placeholders[Number(control.dataset.dictate)]) field.value = '';
          const separator = field.value && !/\s$/.test(field.value) ? ' ' : '';
          field.value += separator + transcript;
          field.dispatchEvent(new Event('input', { bubbles: true }));
        }
      };
      recognition.onerror = (event) => {
        failure = event.error === 'language-not-supported' ? `Français hors ligne indisponible. ${keyboardHint}` :
          `La dictée locale a été interrompue. ${keyboardHint}`;
        status.textContent = failure;
      };
      recognition.onend = finish;
      status.textContent = 'Activation du micro…';
      try {
        recognition.start();
      } catch {
        failure = `La dictée locale est indisponible. ${keyboardHint}`;
        finish();
      }
    };
  }
  editor.addEventListener('close', () => { session?.abort(); }, { once: true });
}

function defaultReport(act) {
  return [
    'Position et particularités d’installation',
    'Site et type d’incision ou disposition des accès, selon le cas',
    'Constatations peropératoires',
    reportPrompts.get(act) ?? 'Gestes réalisés',
    'Modalités de fermeture, drainage éventuel et contrôles de fin de geste',
  ].map((prompt) => `[À renseigner : ${prompt}]`);
}

function fillReport(form, sections) {
  sections.forEach((value, index) => {
    form.elements.namedItem(`section${index}`).value = value;
  });
}

function readReport(data) {
  return reportSections.map((_, index) => data.get(`section${index}`).trim());
}

function savedReports() {
  const records = JSON.parse(clinicalStorage.getItem(savedReportsKey) ?? '[]');
  if (!Array.isArray(records)) throw new Error('Invalid report archive');
  return records;
}

function reportHistory() {
  try {
    return savedReports().reverse();
  } catch {
    return [];
  }
}

function reportsForAct(act) {
  return reportHistory().filter((record) => record.act === act);
}

function loadPersonalModels() {
  const models = JSON.parse(clinicalStorage.getItem(personalModelsKey) ?? '[]');
  if (!Array.isArray(models)) throw new Error('Invalid CRO models');
  return models;
}

function mountReportBank(form, entry, preview) {
  const past = form.querySelector('#bank-history');
  const models = form.querySelector('#bank-models');
  const historyButton = form.querySelector('#bank-history-button');
  const modelsButton = form.querySelector('#bank-models-button');
  const editorPanel = form.querySelector('#bank-model-editor');
  const modelTitle = form.querySelector('#bank-model-title');
  const status = form.querySelector('#bank-status');
  const modelFields = reportSections.map((heading) => {
    const label = element('label', heading);
    const field = document.createElement('textarea');
    field.rows = 2;
    label.append(field);
    editorPanel.querySelector('#bank-model-fields').append(label);
    return field;
  });
  let currentModel;

  function selectView(showModels) {
    past.hidden = showModels;
    models.hidden = !showModels;
    historyButton.setAttribute('aria-pressed', String(!showModels));
    modelsButton.setAttribute('aria-pressed', String(showModels));
  }

  function useSections(sections) {
    fillReport(form, sections);
    preview.hidden = true;
    form.querySelector('#cro-bank').open = false;
    form.elements.namedItem('section0').focus();
  }

  function prepareModel(sections, model) {
    selectView(true);
    status.textContent = '';
    currentModel = model;
    modelTitle.value = model?.title ?? '';
    modelFields.forEach((field, index) => { field.value = sections[index] ?? ''; });
    editorPanel.hidden = false;
    modelTitle.focus();
  }

  function listItem(title, sections) {
    const details = document.createElement('details');
    details.append(element('summary', title));
    reportSections.forEach((heading, index) => {
      const text = element('p', sections[index] || 'À compléter');
      text.className = 'internal-notes';
      details.append(element('h4', heading), text);
    });
    return details;
  }

  function refreshModels() {
    const list = form.querySelector('#bank-model-list');
    list.replaceChildren();
    let personal = [];
    try {
      personal = loadPersonalModels().filter((model) => model.act === entry.act);
    } catch {
      status.textContent = 'Les modèles personnels sont indisponibles dans ce navigateur.';
    }
    const legacy = reportBank.get(entry.act);
    if (legacy) personal.unshift({ title: 'Modèle personnel existant', sections: legacy });
    if (!personal.length) list.append(element('p', 'Aucun modèle personnel pour cet acte.'));
    for (const model of personal) {
      const details = listItem(model.title, model.sections);
      details.append(button('Utiliser ce modèle', () => useSections(model.sections)),
        button(model.id ? 'Modifier le modèle' : 'Créer une variante', () => prepareModel(model.sections, model.id ? model : undefined)));
      list.append(details);
    }
  }

  historyButton.onclick = () => selectView(false);
  modelsButton.onclick = () => selectView(true);
  const previous = reportsForAct(entry.act).filter((record) => record.id !== entry.reportId);
  if (!previous.length) past.append(element('p', 'Aucun CRO précédent pour cet acte.'));
  for (const [index, record] of previous.entries()) {
    const title = [frenchDate(record.date), record.approach, `CRO ${previous.length - index}`].filter(Boolean).join(' · ');
    const details = listItem(title, record.sections);
    details.append(button('Reprendre dans le brouillon', () => useSections(record.sections)),
      button('Créer un modèle à partir de ce CRO', () => prepareModel(record.sections)));
    past.append(details);
  }
  form.querySelector('#bank-new-model').onclick = () => prepareModel(defaultReport(entry.act));
  form.querySelector('#bank-cancel-model').onclick = () => { editorPanel.hidden = true; status.textContent = ''; };
  form.querySelector('#bank-save-model').onclick = () => {
    const title = modelTitle.value.trim();
    const sections = modelFields.map((field) => field.value.trim());
    if (!title || !sections.some(Boolean)) {
      status.textContent = 'Renseigne un titre et au moins une rubrique.';
      return;
    }
    try {
      const existing = loadPersonalModels();
      const id = currentModel?.id ?? crypto.randomUUID();
      const updated = existing.filter((model) => model.id !== id);
      updated.push({ id, act: entry.act, title, sections });
      clinicalStorage.setItem(personalModelsKey, JSON.stringify(updated));
    } catch {
      status.textContent = 'Impossible d’enregistrer le modèle dans ce navigateur.';
      return;
    }
    editorPanel.hidden = true;
    refreshModels();
    persistVault();
    status.textContent = 'Modèle enregistré.';
  };
  refreshModels();
}

function editReport(entry) {
  showForm('Compte rendu opératoire', `<p id="report-source"></p>
    <details id="cro-bank" class="cro-bank">
      <summary>Ouvrir la banque de CRO</summary>
      <div class="knowledge-views" role="group" aria-label="Banque de CRO">
        <button type="button" id="bank-history-button" aria-controls="bank-history" aria-pressed="true">CRO précédents</button>
        <button type="button" id="bank-models-button" aria-controls="bank-models" aria-pressed="false">Mes modèles</button>
      </div>
      <div id="bank-history"></div>
      <div id="bank-models" hidden>
        <div id="bank-model-list"></div>
        <button class="secondary" type="button" id="bank-new-model">+ Nouveau modèle</button>
        <fieldset id="bank-model-editor" hidden>
          <legend>Modèle personnel</legend>
          <p>Remplace les détails du cas par des champs à compléter.</p>
          <label>Titre du modèle<input id="bank-model-title" maxlength="120"></label>
          <div id="bank-model-fields"></div>
          <footer>
            <button type="button" id="bank-save-model">Enregistrer le modèle</button>
            <button type="button" class="secondary" id="bank-cancel-model">Annuler</button>
          </footer>
        </fieldset>
      </div>
      <p id="bank-status" role="status"></p>
    </details>
    <p id="report-dictation-status" role="status">La dictée ajoute le texte à la rubrique choisie.</p>
    ${reportFields(true)}
    <p role="status" id="report-save-status"></p>
    <button class="secondary" type="button" id="generate-report">Générer le CRO</button>
    <div id="report-preview" hidden>
      <label>CRO à copier<textarea id="report-text" rows="10" readonly></textarea></label>
      <button class="secondary" type="button" id="copy-report">Copier le CRO</button>
      <p role="status" id="report-status"></p>
    </div>`, (data) => {
    const sections = readReport(data);
    const saveStatus = editor.querySelector('#report-save-status');
    const defaults = defaultReport(entry.act);
    if (!sections.some((value, index) => value && value !== defaults[index])) {
      saveStatus.textContent = 'Complète au moins une rubrique pour enregistrer le CRO.';
      return false;
    }
    try {
      const id = entry.reportId ?? crypto.randomUUID();
      const records = savedReports().filter((record) => record.id !== id);
      records.push({ id, act: entry.act, date: entry.date, approach: entry.approach, sections });
      clinicalStorage.setItem(savedReportsKey, JSON.stringify(records));
      entry.reportId = id;
    } catch {
      saveStatus.textContent = 'Impossible d’enregistrer le CRO dans ce navigateur.';
      return false;
    }
    entry.report = sections;
    entry.personalReport = entry.personalReport ?? reportBank.has(entry.act);
  });
  const form = editor.querySelector('form');
  enableReportDictation(form, defaultReport(entry.act));
  const preview = editor.querySelector('#report-preview');
  const output = editor.querySelector('#report-text');
  const status = editor.querySelector('#report-status');
  const personalReport = entry.personalReport ?? reportBank.has(entry.act);
  editor.querySelector('#report-source').textContent = personalReport ? 'Modèle de ta banque de CRO.' :
    (reportSources.get(entry.act) ?? 'Trame de rédaction proposée pour cet acte, à valider avec le service.');
  fillReport(form, entry.report ?? reportBank.get(entry.act) ?? defaultReport(entry.act));
  mountReportBank(form, entry, preview);
  editor.querySelector('#generate-report').onclick = () => {
    const sections = reportSections.map((label, index) => {
      const value = form.elements.namedItem(`section${index}`).value.trim();
      return `${label} :\n${value || '[À compléter]'}`;
    });
    output.value = [
      'Compte rendu opératoire',
      `Patient : ${entry.first} ${entry.last} · Né(e) le ${frenchDate(entry.birth)}`,
      `Date : ${frenchDate(entry.date)}`,
      `Acte : ${entry.act}`,
      `Indication : ${entry.indication}`,
      `Voie d’abord : ${entry.approach}`,
      entry.blockSenior ? `Senior au bloc : ${entry.blockSenior}` : '',
    ].filter(Boolean).join('\n') + '\n\n' + sections.join('\n\n');
    status.textContent = '';
    preview.hidden = false;
    output.focus();
  };
  form.addEventListener('input', () => { preview.hidden = true; });
  editor.querySelector('#copy-report').onclick = async () => {
    try {
      await navigator.clipboard.writeText(output.value);
      status.textContent = 'CRO copié.';
    } catch {
      output.select();
      status.textContent = 'Texte sélectionné. Utilise la commande Copier de ton appareil.';
    }
  };
}

document.querySelector('#report-bank').onclick = () => {
  showForm('Banque de CRO', `
    <label>Intervention<select name="act"></select></label>
    <h3>CRO enregistrés</h3>
    <div id="saved-reports"></div>
    <h3>Modèle de départ</h3>
    <p id="report-model-type"></p>
    ${reportFields()}
    <button id="restore-report" class="secondary" type="button">Rétablir le modèle d’origine</button>
    <p id="report-bank-status" role="status"></p>`, (data) => {
    const sections = readReport(data);
    if (!sections.some(Boolean)) {
      status.textContent = 'Renseigne au moins une rubrique.';
      return false;
    }
    if (!storeModel(sections)) return false;
  });
  const form = editor.querySelector('form');
  const act = form.elements.namedItem('act');
  const label = editor.querySelector('#report-model-type');
  const status = editor.querySelector('#report-bank-status');
  const restore = editor.querySelector('#restore-report');

  function storeModel(sections) {
    const updated = new Map(reportBank);
    if (sections) updated.set(act.value, sections);
    else updated.delete(act.value);
    try {
      clinicalStorage.setItem(reportBankKey, JSON.stringify([...updated]));
    } catch {
      status.textContent = 'Le navigateur ne permet pas d’enregistrer ce modèle.';
      return false;
    }
    if (sections) reportBank.set(act.value, sections);
    else reportBank.delete(act.value);
    return true;
  }

  function loadModel() {
    const personal = reportBank.has(act.value);
    fillReport(form, reportBank.get(act.value) ?? defaultReport(act.value));
    label.textContent = personal ? 'Modèle personnalisé' : 'Modèle d’origine';
    restore.hidden = !personal;
    status.textContent = '';
    const history = editor.querySelector('#saved-reports');
    history.replaceChildren();
    const records = reportsForAct(act.value);
    records.forEach((record, index) => {
      const details = document.createElement('details');
      details.append(element('summary', `${frenchDate(record.date)} · CRO ${records.length - index}`));
      reportSections.forEach((heading, sectionIndex) => {
        const content = element('p', record.sections[sectionIndex] || 'À compléter');
        content.className = 'internal-notes';
        details.append(element('h4', heading), content);
      });
      history.append(details);
    });
    if (!records.length) history.append(element('p', 'Aucun CRO enregistré pour cet acte.'));
  }

  populateInterventions(act);
  const knownActs = new Set(Array.from(act.options, (option) => option.value));
  const additionalActs = new Set(reportHistory().map((record) => record.act));
  for (const name of additionalActs) {
    if (!knownActs.has(name)) act.append(element('option', name));
  }
  const latest = reportHistory()[0];
  if (latest) act.value = latest.act;
  act.onchange = loadModel;
  restore.onclick = () => {
    if (storeModel(null)) {
      loadModel();
      status.textContent = 'Modèle d’origine rétabli.';
    }
  };
  loadModel();
};

function addOutcome(entry) {
  showForm('Ajouter une suite postopératoire', `
    <label>Date de l’événement<input name="date" type="date" required></label>
    <label>Type<select name="type"><option>Retour à domicile</option><option>Réintervention</option>
    <option>Complication</option><option>Consultation</option><option>Autre</option></select></label>
    <label>Détail facultatif<input name="detail" maxlength="160" placeholder="Ex. Hématome"></label>`, (data) => {
    const day = (Date.parse(data.get('date')) - Date.parse(entry.date)) / 86400000;
    entry.outcomes.push({ day, type: data.get('type'), detail: data.get('detail').trim() });
  });
  const date = editor.querySelector('[name=date]');
  date.min = entry.date;
  date.value = today < entry.date ? entry.date : today;
}

function stepFields(container, labels, selected = []) {
  container.replaceChildren();
  for (const label of labels) {
    const field = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = 'step';
    input.value = label;
    input.checked = selected.includes(label);
    field.append(input, label);
    container.append(field);
  }
}

function showGridSource(container, intervention) {
  if (!stepsByIntervention.has(intervention)) return;
  const source = pilotGridSources.get(intervention);
  container.append(element('p', source ? `Grille pilote à valider par le service · ${source}` :
    'Grille pédagogique à valider par le service.'));
}

function updateRecordedSteps(entry, selected) {
  if (entry.evaluation) {
    const { senior, comment } = entry.evaluation;
    const ratings = new Map(entry.steps.map((step, index) => [step, entry.evaluation[`step${index}`]]));
    entry.evaluation = selected.length ? { senior, comment } : undefined;
    selected.forEach((step, index) => {
      entry.evaluation[`step${index}`] = ratings.get(step) ?? 'Non évalué';
    });
  }
  entry.steps = selected;
}

function editSteps(entry) {
  showForm('Étapes réalisées', '<div id="edit-steps"></div>', (data) => {
    updateRecordedSteps(entry, data.getAll('step'));
  });
  stepFields(editor.querySelector('#edit-steps'), entry.grid, entry.steps);
  const source = document.createElement('div');
  if (!entry.customGrid) showGridSource(source, entry.act);
  if (source.children.length) editor.querySelector('footer').before(source);
}

function evaluate(entry) {
  const levels = ['Non évalué', 'Guidage continu', 'Aide ponctuelle', 'Réalisé sans aide'];
  const fields = entry.steps.map((step, index) => `<label><span></span><select name="step${index}">
    ${levels.map((level) => `<option>${level}</option>`).join('')}</select></label>`).join('');
  showForm('Retour du senior', `<label>Senior<input name="senior" required placeholder="Nom fictif"></label>
    ${fields}<label>Commentaire facultatif<textarea name="comment" maxlength="250"></textarea></label>`, (data) => {
    entry.evaluation = Object.fromEntries(data);
  });
  entry.steps.forEach((step, index) => {
    editor.querySelector(`[name=step${index}]`).previousElementSibling.textContent = step;
  });
  editor.querySelector('[name=senior]').value = entry.blockSenior ?? '';
  if (entry.evaluation) {
    for (const [name, value] of Object.entries(entry.evaluation)) editor.querySelector('[name="' + name + '"]').value = value;
  }
}

const catalogueKey = 'digestive-register.catalogue-acts.v1';
const actAliases = new Map([
  ['Duodénopancréatectomie céphalique', 'DPC'],
  ['Cœlioscopie exploratrice', 'Cœlio explo'],
  ['Laparotomie exploratrice', 'Laparo explo'],
]);
const actSearchKey = (value) => normalize(value.trim()).replaceAll('œ', 'oe');

function matchesAct(act, query) {
  const terms = actSearchKey(query).split(/\s+/).filter(Boolean);
  const candidate = actSearchKey(`${act} ${actAliases.get(act) ?? ''}`);
  return terms.every((term) => candidate.includes(term));
}

function readCatalogueActs() {
  const savedActs = JSON.parse(clinicalStorage.getItem(catalogueKey) ?? '[]');
  if (!Array.isArray(savedActs) || !savedActs.every((act) => typeof act === 'string')) {
    throw new Error('Invalid intervention catalogue');
  }
  return savedActs;
}

let catalogueActs = [];
try {
  catalogueActs = readCatalogueActs();
} catch {
  // The default catalogue is still available when browser storage is unavailable.
}

function quickChoices(title, name, choices) {
  return `<fieldset><legend>${title}</legend><div class="quick-options">
    ${choices.map((choice) => `<label><input type="radio" name="${name}" value="${choice}" required>${choice}</label>`).join('')}
    </div></fieldset>`;
}

document.querySelector('#add').onclick = () => editIntervention();

function editIntervention(entry) {
  const draftRating = {};
  showForm(entry ? 'Modifier l’intervention' : 'Nouvelle intervention', `
    <div class="patient-fields">
    <label>Nom<input name="last" required></label><label>Prénom<input name="first" required></label>
    <label>Date de naissance<input name="birth" type="date" required></label>
    <label>Date d’intervention<input name="date" type="date" required></label>
    </div>
    <label>Rechercher une intervention<input id="find-act" type="search" placeholder="Ex. DPC, cœlio explo"></label>
    <label>Intervention<select name="act" required></select></label>
    <p id="act-search-status" role="status" hidden></p>
    <details id="add-catalogue-act" class="intervention-details">
      <summary>+ Ajouter un acte au menu</summary>
      <label>Nom du nouvel acte<input id="catalogue-act-name" maxlength="120"></label>
      <button id="save-catalogue-act" class="secondary" type="button">Ajouter au catalogue</button>
      <p id="catalogue-status" role="status"></p>
    </details>
    <label>Responsable senior<input name="blockSenior" placeholder="Nom du senior"></label>
    ${quickChoices('Contexte', 'context', ['Programmée', 'Urgence'])}
    <label>Indication<input name="indication" required></label>
    ${quickChoices('Rôle', 'role', ['Opérateur', 'Première aide', 'Deuxième aide', 'Observateur'])}
    ${quickChoices('Voie d’abord', 'approach', ['Ouverte', 'Cœlioscopique', 'Robotique'])}
    <fieldset id="steps-fieldset" hidden><legend>Étapes réalisées</legend><div id="steps"></div></fieldset>
    ${entry ? '' : '<div id="new-case-rating"></div>'}
    <details class="intervention-details"><summary>Notes facultatives</summary>
      <label>Notes de l’interne<textarea name="notes" rows="3" placeholder="Ex. Revoir les repères anatomiques avant la prochaine cholécystectomie."></textarea></label>
    </details>
    <p id="intervention-save-status" role="status"></p>`, (data) => {
    const fields = Object.fromEntries(data);
    delete fields.step;
    const sameAct = entry?.act === fields.act;
    const grid = sameAct ? entry.grid : (customGrids.get(fields.act) ?? stepsByIntervention.get(fields.act) ?? []);
    const updated = { ...fields, notes: fields.notes.trim(), blockSenior: fields.blockSenior.trim(), grid: [...grid],
      customGrid: sameAct ? entry.customGrid : customGrids.has(fields.act) };
    const steps = data.getAll('step');
    if (!entry) {
      cases.unshift({ ...updated, ...draftRating, steps, outcomes: [] });
      search.value = '';
      return;
    }
    const status = editor.querySelector('#intervention-save-status');
    if (!sameAct && (entry.evaluation || entry.reportId)) {
      status.textContent = 'Un retour senior ou un CRO est associé à cet acte. Pour conserver ce lien, garde le type d’intervention d’origine.';
      return false;
    }
    const shift = (Date.parse(entry.date) - Date.parse(fields.date)) / 86400000;
    const outcomes = entry.outcomes.map((outcome) => ({ ...outcome, day: outcome.day + shift }));
    if (outcomes.some((outcome) => outcome.day < 0)) {
      status.textContent = 'La date du bloc doit précéder les suites postopératoires déjà saisies.';
      return false;
    }
    if (entry.reportId && (entry.date !== updated.date || entry.approach !== updated.approach)) {
      try {
        const reports = savedReports().map((report) => report.id === entry.reportId ?
          { ...report, date: updated.date, approach: updated.approach } : report);
        clinicalStorage.setItem(savedReportsKey, JSON.stringify(reports));
      } catch {
        status.textContent = 'Impossible de mettre à jour la date ou la voie d’abord du CRO enregistré.';
        return false;
      }
    }
    updateRecordedSteps(entry, steps);
    Object.assign(entry, updated, { outcomes });
  });
  const act = editor.querySelector('[name=act]');
  const approach = editor.querySelector('form').elements.namedItem('approach');
  const actSearch = editor.querySelector('#find-act');
  const actStatus = editor.querySelector('#act-search-status');
  const placeholder = element('option', 'Choisir un acte');
  placeholder.value = '';
  const form = editor.querySelector('form');
  if (!entry) form.querySelector('#new-case-rating').append(selfRating(draftRating, () => {}));
  form.elements.namedItem('date').value = entry?.date ?? today;
  editor.querySelector('[name=birth]').max = today;
  if (entry) {
    for (const name of ['last', 'first', 'birth', 'blockSenior', 'context', 'indication', 'role', 'approach', 'notes']) {
      form.elements.namedItem(name).value = entry[name] ?? '';
    }
  }
  function updateSteps() {
    const intervention = act.value;
    const sameAct = entry?.act === intervention;
    const labels = sameAct ? entry.grid : (customGrids.get(intervention) ?? stepsByIntervention.get(intervention) ?? []);
    editor.querySelector('#steps-fieldset').hidden = labels.length === 0;
    const fields = editor.querySelector('#steps');
    stepFields(fields, labels, sameAct ? entry.steps : []);
    if (!(sameAct ? entry.customGrid : customGrids.has(intervention))) showGridSource(fields, intervention);
  }
  act.onchange = () => {
    if (act.value === 'Cœlioscopie exploratrice') approach.value = 'Cœlioscopique';
    if (act.value === 'Laparotomie exploratrice') approach.value = 'Ouverte';
    updateSteps();
  };
  function updateActOptions() {
    const selected = act.value;
    const query = actSearch.value.trim();
    act.replaceChildren(placeholder);
    let count = populateInterventions(act, query);
    if (entry && matchesAct(entry.act, query) && !Array.from(act.options).some((option) => option.value === entry.act)) {
      act.append(element('option', entry.act));
      count++;
    }
    const onlyMatch = count === 1 ? act.options[1] : null;
    if (Array.from(act.options).some((option) => option.value === selected) && selected) {
      act.value = selected;
    } else {
      act.value = query && onlyMatch ? onlyMatch.value : '';
    }
    actStatus.hidden = !query;
    actStatus.textContent = !count ? 'Aucun acte trouvé. Tu peux l’ajouter au menu.' :
      count === 1 ? `Acte trouvé : ${onlyMatch.textContent}` : `${count} actes trouvés. Choisis dans le menu.`;
    if (act.value !== selected) act.onchange();
  }
  actSearch.addEventListener('input', updateActOptions);
  const addAct = editor.querySelector('#add-catalogue-act');
  const newAct = editor.querySelector('#catalogue-act-name');
  const addStatus = editor.querySelector('#catalogue-status');
  function addToCatalogue() {
    const result = saveCatalogueAct(newAct.value);
    if (result.error) {
      addStatus.textContent = result.error;
      return;
    }
    persistVault();
    actSearch.value = '';
    updateActOptions();
    act.value = result.name;
    act.onchange();
    newAct.value = '';
    addStatus.textContent = '';
    addAct.open = false;
    act.focus();
  }
  editor.querySelector('#save-catalogue-act').onclick = addToCatalogue;
  newAct.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing) return;
    event.preventDefault();
    addToCatalogue();
  });
  updateActOptions();
  if (entry) act.value = entry.act;
  updateSteps();
}

function populateInterventions(select, query = '') {
  let count = 0;
  const groups = [...interventionGroups, ['Actes ajoutés', catalogueActs]];
  for (const [label, interventions] of groups) {
    const group = document.createElement('optgroup');
    group.label = label;
    for (const intervention of interventions) {
      const alias = actAliases.get(intervention);
      if (!matchesAct(intervention, query)) continue;
      const option = element('option', alias ? `${alias} · ${intervention}` : intervention);
      option.value = intervention;
      group.append(option);
      count++;
    }
    if (group.children.length) select.append(group);
  }
  return count;
}

function saveCatalogueAct(rawName) {
  const name = rawName.trim().replace(/\s+/g, ' ');
  if (!name || actSearchKey(name) === 'autre intervention') {
    return { error: 'Saisis le nom du nouvel acte.' };
  }
  try {
    const savedActs = readCatalogueActs();
    const names = interventionGroups.flatMap(([, acts]) => acts).concat(savedActs, [...actAliases.values()]);
    if (names.some((act) => actSearchKey(act) === actSearchKey(name))) {
      return { error: 'Cet acte figure déjà dans le catalogue.' };
    }
    const updated = [...savedActs, name];
    clinicalStorage.setItem(catalogueKey, JSON.stringify(updated));
    catalogueActs = updated;
  } catch {
    return { error: 'Impossible d’enregistrer cet acte dans ce navigateur.' };
  }
  const current = filterAct.value;
  const all = filterAct.options[0];
  filterAct.replaceChildren(all);
  populateInterventions(filterAct);
  filterAct.value = Array.from(filterAct.options).some((option) => option.value === current) ? current : '';
  render();
  return { name };
}

document.querySelector('#customize').onclick = () => {
  showForm('Personnaliser les étapes', `
    <label>Intervention<select name="act" required></select></label>
    <label>De 3 à 5 étapes, une par ligne<textarea name="labels" rows="5" required></textarea></label>
    <p role="status" id="grid-status"></p>
    <button class="secondary" id="reset-grid" type="button">Rétablir la grille d’origine</button>`, (data) => {
    const labels = data.get('labels').split('\n').map((label) => label.trim()).filter(Boolean);
    if (labels.length < 3 || labels.length > 5 || new Set(labels.map(normalize)).size !== labels.length) {
      status.textContent = 'Saisis 3 à 5 étapes distinctes.';
      return false;
    }
    customGrids.set(select.value, labels);
    if (!storeGrids()) return false;
  });
  const select = editor.querySelector('[name=act]');
  const labels = editor.querySelector('[name=labels]');
  const reset = editor.querySelector('#reset-grid');
  const status = editor.querySelector('#grid-status');
  function storeGrids() {
    try {
      clinicalStorage.setItem(customGridKey, JSON.stringify([...customGrids]));
      persistVault();
      return true;
    } catch {
      status.textContent = 'Grille appliquée pour cette session. Le stockage local est indisponible.';
      return false;
    }
  }
  function loadGrid() {
    labels.value = (customGrids.get(select.value) ?? stepsByIntervention.get(select.value) ?? []).join('\n');
    reset.disabled = !customGrids.has(select.value);
    status.textContent = '';
  }
  populateInterventions(select);
  select.value = 'Cholécystectomie';
  select.onchange = loadGrid;
  reset.onclick = () => {
    customGrids.delete(select.value);
    loadGrid();
    if (storeGrids()) status.textContent = 'Grille d’origine rétablie.';
  };
  loadGrid();
};

const activityTypes = [
  ['Réalisées', ['Opérateur'], 'performed'],
  ['Aidées', ['Première aide', 'Deuxième aide'], 'assisted'],
];

function monthlyActivity(entries, start) {
  const chart = document.createElement('section');
  chart.append(element('h2', 'Activité par mois'));
  const legend = document.createElement('ul');
  legend.className = 'chart-legend';
  for (const [label, , style] of activityTypes) {
    const item = element('li', label);
    item.className = style;
    legend.append(item);
  }
  chart.append(legend);

  const currentMonth = new Date(today + 'T00:00:00Z');
  const monthLabel = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: '2-digit', timeZone: 'UTC' });
  const firstMonth = start ? new Date(start + 'T00:00:00Z') : null;
  const monthCount = firstMonth ?
    (currentMonth.getUTCFullYear() - firstMonth.getUTCFullYear()) * 12 + currentMonth.getUTCMonth() - firstMonth.getUTCMonth() + 1 : 12;
  const months = Array.from({ length: monthCount }, (_, index) => {
    const date = new Date(Date.UTC(currentMonth.getUTCFullYear(), currentMonth.getUTCMonth() - monthCount + 1 + index, 1));
    const key = date.toISOString().slice(0, 7);
    const monthlyEntries = entries.filter((entry) => entry.date.startsWith(key) && entry.date <= today);
    const counts = activityTypes.map(([, roles]) => monthlyEntries.filter((entry) => roles.includes(entry.role)).length);
    return { label: monthLabel.format(date), counts };
  });
  const max = Math.max(1, ...months.flatMap(({ counts }) => counts));
  const columns = document.createElement('ul');
  columns.className = 'chart-months';
  columns.tabIndex = 0;
  columns.setAttribute('aria-label', start ? 'Activité mensuelle sur la période choisie' : 'Activité des douze derniers mois, mois en cours inclus');
  for (const { label, counts } of months) {
    const month = document.createElement('li');
    const pair = document.createElement('div');
    pair.className = 'chart-pair';
    counts.forEach((count, index) => {
      const [type, , style] = activityTypes[index];
      const column = document.createElement('div');
      column.className = `chart-column ${style}`;
      const value = element('span', count);
      value.setAttribute('aria-label', `${type} : ${count}`);
      const bar = document.createElement('span');
      bar.className = 'chart-bar';
      bar.style.height = `${count / max * 5}rem`;
      column.append(value, bar);
      pair.append(column);
    });
    month.append(pair, element('span', label));
    columns.append(month);
  }
  chart.append(columns);
  return chart;
}

function matchingStatistics(entries, { act, role, context, start }) {
  return entries.filter((entry) =>
    (!act || entry.act === act) &&
    (!role || entry.role === role) &&
    (!context || entry.context === context) &&
    (!start || (entry.date >= start && entry.date <= today)));
}

function statsTable(title, headers, records) {
  const section = document.createElement('section');
  section.append(element('h2', title));
  const table = document.createElement('table');
  const header = table.createTHead().insertRow();
  for (const label of headers) {
    const cell = element('th', label);
    cell.scope = 'col';
    header.append(cell);
  }
  const body = table.createTBody();
  for (const [label, ...counts] of records) {
    const cell = element('th', label);
    cell.scope = 'row';
    body.insertRow().append(cell, ...counts.map((count) => element('td', count)));
  }
  section.append(table);
  return section;
}

function summarizeSteps(entries) {
  const rows = new Map();
  for (const entry of entries) {
    for (const [index, step] of entry.steps.entries()) {
      const totals = rows.get(step) ?? [0, 0, 0];
      const rating = entry.evaluation?.[`step${index}`];
      totals[0]++;
      if (rating && rating !== 'Non évalué') totals[1]++;
      if (rating === 'Réalisé sans aide') totals[2]++;
      rows.set(step, totals);
    }
  }
  return [...rows].map(([step, counts]) => [step, ...counts]);
}

const statsAct = document.querySelector('#stats-act');
const statsRole = document.querySelector('#stats-role');
const statsContext = document.querySelector('#stats-context');
const statsPeriod = document.querySelector('#stats-period');

function renderStatistics() {
  const statistics = document.querySelector('#statistics');
  const act = statsAct.value;
  statsAct.replaceChildren(statsAct.options[0]);
  populateInterventions(statsAct);
  const knownActs = new Set(Array.from(statsAct.options, (option) => option.value));
  for (const name of new Set(cases.map((entry) => entry.act))) {
    if (!knownActs.has(name)) statsAct.append(element('option', name));
  }
  statsAct.value = act;
  const start = startOfPeriod(statsPeriod.value);
  const filtered = matchingStatistics(cases, { act, role: statsRole.value, context: statsContext.value, start });
  const monthStart = startOfPeriod(30);
  const activity = statsTable('Interventions réalisées et aidées',
    ['Rôle', start ? 'Sur la période' : 'Total', '30 derniers jours'],
    activityTypes.map(([label, roles]) => {
      const entries = filtered.filter((entry) => roles.includes(entry.role));
      const recent = entries.filter((entry) => entry.date >= monthStart && entry.date <= today);
      return [label, entries.length, recent.length];
    }));
  const overview = document.createElement('section');
  const evaluated = filtered.filter((entry) => entry.steps.some((_, index) => {
    const rating = entry.evaluation?.[`step${index}`];
    return rating && rating !== 'Non évalué';
  })).length;
  overview.append(element('h2', 'Activité opératoire'),
    element('p', filtered.length ? `${filtered.length} intervention(s) · ${evaluated} avec une étape évaluée` :
      'Aucune intervention ne correspond aux filtres.'));
  const breakdown = document.createElement('section');
  const roles = new Map();
  for (const entry of filtered) roles.set(entry.role, (roles.get(entry.role) ?? 0) + 1);
  const list = document.createElement('ul');
  for (const [role, count] of roles) list.append(element('li', `${role} · ${count}`));
  breakdown.append(element('h2', 'Interventions par rôle'), list);
  statistics.replaceChildren(overview, activity);
  if (!filtered.length) return;
  statistics.append(monthlyActivity(filtered, start), breakdown);
  if (act) {
    const steps = summarizeSteps(filtered);
    if (steps.length) statistics.append(statsTable('Étapes réalisées', ['Étape', 'Réalisée', 'Évaluée', 'Sans aide'], steps));
  } else {
    const byAct = new Map();
    for (const entry of filtered) {
      const counts = byAct.get(entry.act) ?? [0, 0, 0];
      counts[0]++;
      if (activityTypes[0][1].includes(entry.role)) counts[1]++;
      if (activityTypes[1][1].includes(entry.role)) counts[2]++;
      byAct.set(entry.act, counts);
    }
    const rows = [...byAct].sort((a, b) => b[1][0] - a[1][0]).map(([name, counts]) => [name, ...counts]);
    statistics.append(statsTable('Par intervention', ['Acte', 'Total', 'Opérateur', 'Aide'], rows));
  }
}

for (const filter of [statsAct, statsRole, statsContext, statsPeriod]) filter.addEventListener('change', renderStatistics);

const serviceReviewsKey = 'digestive-register.service-reviews.v1';
const serviceCriteria = [
  'Organisation et priorisation',
  'Suivi clinique et postopératoire',
  'Gestion des situations aiguës',
  'Communication et transmissions',
];
const serviceLevels = ['Non observé', 'Guidage fréquent', 'Aide ponctuelle', 'Autonome dans le cadre attendu'];

function readServiceReviews() {
  const reviews = JSON.parse(clinicalStorage.getItem(serviceReviewsKey) ?? '[]');
  if (!Array.isArray(reviews)) throw new Error('Historique des bilans invalide');
  return reviews;
}

function serviceHistory() {
  try {
    return readServiceReviews().sort((a, b) => b.start.localeCompare(a.start) || b.end.localeCompare(a.end));
  } catch {
    return [];
  }
}

function weekDates(day) {
  const start = new Date(day + 'T00:00:00Z');
  start.setUTCDate(start.getUTCDate() - (start.getUTCDay() + 6) % 7);
  const end = new Date(start);
  end.setUTCDate(start.getUTCDate() + 6);
  return [start, end].map((date) => date.toISOString().slice(0, 10));
}

function weekLabel(review) {
  return `Du ${frenchDate(review.start)} au ${frenchDate(review.end)}`;
}

function editServiceReview(review) {
  const options = serviceLevels.map((level) => `<option>${level}</option>`).join('');
  const ratings = serviceCriteria.map((criterion, index) =>
    `<label>${criterion}<select name="rating${index}">${options}</select></label>`).join('');
  showForm(review ? 'Modifier le bilan de semaine' : 'Bilan de semaine en service', `
    <label>Début de la semaine<input type="date" name="start" required></label>
    <label>Fin de la semaine<input type="date" name="end" required></label>
    <label>Nom du responsable<input name="assessor" maxlength="120" required></label>
    <label>Fonction<select name="position" required><option value="">Choisir</option><option>CCA</option><option>DJ</option></select></label>
    <fieldset><legend>Critères observés</legend>${ratings}</fieldset>
    <label>Situation observée (facultatif)<textarea name="observation" rows="2" maxlength="500" placeholder="Ex. Préparation de la visite et transmissions à l’équipe"></textarea></label>
    <label>Point fort<textarea name="strength" rows="2" maxlength="500" required></textarea></label>
    <label>Objectif pour la prochaine semaine<textarea name="objective" rows="2" maxlength="500" required></textarea></label>
    <p id="service-review-status" role="status"></p>`, (data) => {
    const { start, end, position } = Object.fromEntries(data);
    const assessor = data.get('assessor').trim();
    const strength = data.get('strength').trim();
    const objective = data.get('objective').trim();
    const status = editor.querySelector('#service-review-status');
    if (end < start || !assessor || !strength || !objective) {
      status.textContent = 'Vérifie les dates et renseigne le responsable, le point fort et l’objectif.';
      return false;
    }
    try {
      const id = review?.id ?? crypto.randomUUID();
      const updated = { id, start, end, position, assessor, strength, objective,
        observation: data.get('observation').trim(),
        ratings: serviceCriteria.map((_, index) => data.get(`rating${index}`)) };
      const reviews = readServiceReviews().filter((entry) => entry.id !== id);
      clinicalStorage.setItem(serviceReviewsKey, JSON.stringify([...reviews, updated]));
    } catch {
      status.textContent = 'Impossible d’enregistrer le bilan dans ce navigateur.';
      return false;
    }
  });
  const fields = editor.querySelector('form').elements;
  const [start, end] = weekDates(today);
  fields.start.value = review?.start ?? start;
  fields.end.value = review?.end ?? end;
  fields.start.onchange = () => { fields.end.min = fields.start.value; };
  fields.start.onchange();
  for (const name of ['assessor', 'position', 'observation', 'strength', 'objective']) fields[name].value = review?.[name] ?? '';
  serviceCriteria.forEach((_, index) => { fields[`rating${index}`].value = review?.ratings[index] ?? serviceLevels[0]; });
}

function renderServiceStatistics() {
  const section = document.createElement('section');
  section.className = 'service-history';
  section.append(element('h2', 'Bilans de semaine'));
  const reviews = serviceHistory();
  if (!reviews.length) section.append(element('p', 'Aucun bilan enregistré. Ajoute un bilan depuis le registre.'));
  for (const review of reviews) {
    const details = document.createElement('details');
    details.append(element('summary', `${weekLabel(review)} · ${review.assessor} (${review.position})`));
    const list = document.createElement('dl');
    const items = serviceCriteria.map((criterion, index) => [criterion, review.ratings[index]]);
    if (review.observation) items.push(['Situation observée', review.observation]);
    items.push(['Point fort', review.strength], ['Objectif pour la prochaine semaine', review.objective]);
    for (const [term, description] of items) list.append(element('dt', term), element('dd', description));
    details.append(list, button('Modifier le bilan', () => editServiceReview(review)));
    section.append(details);
  }
  document.querySelector('#service-statistics').replaceChildren(section);
}

document.querySelector('#add-service-review').onclick = () => editServiceReview();
document.querySelector('#stats-block-button').onclick = () => { location.hash = '#stats'; };
document.querySelector('#stats-service-button').onclick = () => { location.hash = '#stats-service'; };

const vaultDialog = document.querySelector('#vault-dialog');
const vaultAccess = document.querySelector('#vault-access');
const vaultPassword = document.querySelector('#vault-password');
const vaultConfirm = document.querySelector('#vault-confirm');
const vaultFile = document.querySelector('#vault-import');
const vaultFeedback = document.querySelector('#vault-feedback');
const vaultStatus = document.querySelector('#vault-save-status');
const vaultIdleSelect = document.querySelector('#vault-idle-minutes');
const vaultIdleKey = 'idle-lock-minutes';
let vaultExists = false;
try { vaultExists = Boolean(registerVault.read()); } catch { /* storage unavailable */ }
let vaultRestore = false;
let vaultTask = Promise.resolve();
let changeNumber = 0;
let savedNumber = 0;
let idleTimer;
let lastVaultActivity = 0;
let vaultRemembered = false;

function vaultSnapshot() {
  return structuredClone({ version: 1, cases, settings: vaultSettings });
}

function persistVault() {
  if (!vaultSettings) return;
  const revision = ++changeNumber;
  const snapshot = vaultSnapshot();
  vaultStatus.hidden = false;
  vaultStatus.textContent = 'Enregistrement chiffré en cours…';
  vaultTask = vaultTask.then(async () => {
    try {
      await registerVault.save(snapshot);
      savedNumber = revision;
      if (revision === changeNumber) {
        vaultStatus.textContent = 'Coffre enregistré sur cet appareil.';
      }
    } catch {
      vaultStatus.textContent = 'Enregistrement impossible. Exporte une sauvegarde chiffrée avant de fermer.';
    }
  });
}

function resetVaultIdleTimer() {
  lastVaultActivity = Date.now();
  scheduleVaultIdleLock();
}

function vaultIdleMinutes() {
  const choice = vaultSettings?.[vaultIdleKey];
  return ['5', '15', '30'].includes(choice) ? Number(choice) : 15;
}

function remainingVaultIdleTime(now = Date.now()) {
  if (vaultRemembered) return Infinity;
  return lastVaultActivity + vaultIdleMinutes() * 60000 - now;
}

function scheduleVaultIdleLock() {
  clearTimeout(idleTimer);
  if (!vaultSettings || vaultRemembered || document.hidden) return;
  const remaining = remainingVaultIdleTime();
  if (remaining <= 0) lockVault(false);
  else idleTimer = setTimeout(scheduleVaultIdleLock, remaining);
}

function loadVaultCollection(map, key) {
  map.clear();
  try {
    for (const [name, value] of JSON.parse(clinicalStorage.getItem(key) ?? '[]')) {
      if (typeof name === 'string' && Array.isArray(value)) map.set(name, value);
    }
  } catch {
    map.clear();
  }
}

function loadVaultSnapshot(snapshot) {
  vaultSettings = Object.assign(Object.create(null), snapshot.settings);
  cases.splice(0, cases.length, ...snapshot.cases);
  loadVaultCollection(customGrids, customGridKey);
  loadVaultCollection(reportBank, reportBankKey);
  try { catalogueActs = readCatalogueActs(); } catch { catalogueActs = []; }
  resetPatientViews();
  changeNumber = savedNumber = 0;
  resetVaultIdleTimer();
}

function resetPatientViews() {
  search.value = '';
  filterActSearch.value = '';
  for (const select of [filterAct, statsAct]) {
    select.replaceChildren(select.options[0]);
    populateInterventions(select);
    select.value = '';
  }
  records.replaceChildren();
  document.querySelector('#statistics').replaceChildren();
  document.querySelector('#service-statistics').replaceChildren();
}

async function lockVault(manual) {
  await vaultTask;
  if (!vaultSettings) return;
  if (!manual && remainingVaultIdleTime() > 0) return;
  if (changeNumber !== savedNumber) {
    const message = 'Des modifications restent en mémoire. Exporte une sauvegarde chiffrée avant de verrouiller.';
    vaultFeedback.textContent = message;
    vaultStatus.textContent = message;
    return;
  }
  if (vaultRemembered) {
    try {
      await registerVault.forget();
      vaultRemembered = false;
    } catch {
      vaultFeedback.textContent = 'Impossible de désactiver l’ouverture automatique sur cet appareil.';
      return;
    }
  }
  clearTimeout(idleTimer);
  if (editor.open) editor.close();
  editor.replaceChildren();
  registerVault.lock();
  vaultSettings = null;
  cases.length = 0;
  customGrids.clear();
  reportBank.clear();
  catalogueActs = [];
  resetPatientViews();
  vaultStatus.hidden = true;
  if (vaultDialog.open) vaultDialog.close();
  showTab();
}

function updateVaultDialog(restore = false) {
  vaultRestore = restore;
  vaultAccess.reset();
  vaultFeedback.textContent = '';
  const usable = registerVault.supported();
  const unlocked = Boolean(vaultSettings);
  const creating = !vaultExists && !restore;
  document.querySelector('#vault-message').textContent = !usable ?
    'Le coffre est disponible sur la version servie en HTTPS ou sur localhost pour les essais. Cette page ouverte comme fichier reste une maquette à données fictives.' :
    unlocked ? 'Conserve la sauvegarde chiffrée et sa phrase secrète dans des emplacements distincts.' :
    restore ? 'Choisis une sauvegarde chiffrée et saisis la phrase secrète utilisée à sa création.' :
    creating ? 'Crée un coffre vide avec une phrase secrète d’au moins 16 caractères. Utilise des cas fictifs tant que le CHU n’a pas validé l’usage nominatif.' :
    'Saisis la phrase secrète du coffre.';
  vaultAccess.hidden = !usable || unlocked;
  document.querySelector('#vault-import-label').hidden = !restore;
  vaultFile.required = restore;
  document.querySelector('#vault-confirm-label').hidden = !creating;
  vaultConfirm.required = creating;
  vaultPassword.autocomplete = creating ? 'new-password' : 'current-password';
  document.querySelector('#vault-access-button').textContent = restore ? 'Restaurer' : creating ? 'Créer le coffre' : 'Déverrouiller';
  document.querySelector('#vault-restore-option').hidden = !usable || vaultExists || restore;
  document.querySelector('#vault-export').hidden = !unlocked;
  document.querySelector('#vault-lock').hidden = !unlocked;
  document.querySelector('#vault-idle-label').hidden = !unlocked;
  document.querySelector('#vault-idle-hint').hidden = !unlocked;
  vaultIdleSelect.value = vaultRemembered ? 'never' : String(vaultIdleMinutes());
}

function openVaultDialog() {
  updateVaultDialog();
  if (!vaultDialog.open) vaultDialog.showModal();
}

document.querySelector('#vault-open').onclick = openVaultDialog;
document.querySelector('#vault-unlock').onclick = openVaultDialog;
document.querySelector('#vault-restore-option').onclick = () => updateVaultDialog(true);
document.querySelector('#vault-close').onclick = () => vaultDialog.close();
document.querySelector('#vault-lock').onclick = () => lockVault(true);
vaultIdleSelect.onchange = async () => {
  if (!vaultSettings) return;
  const choice = vaultIdleSelect.value;
  const lockButton = document.querySelector('#vault-lock');
  vaultIdleSelect.disabled = true;
  lockButton.disabled = true;
  try {
    if (choice === 'never') {
      await vaultTask;
      await registerVault.remember();
      vaultRemembered = true;
      vaultFeedback.textContent = 'L’ouverture automatique est activée sur cet appareil.';
    } else {
      if (vaultRemembered) await registerVault.forget();
      vaultRemembered = false;
      vaultSettings[vaultIdleKey] = choice;
      vaultFeedback.textContent = '';
      persistVault();
    }
    resetVaultIdleTimer();
  } catch {
    vaultIdleSelect.value = vaultRemembered ? 'never' : String(vaultIdleMinutes());
    vaultFeedback.textContent = 'Impossible de modifier l’ouverture automatique sur cet appareil.';
  } finally {
    vaultIdleSelect.disabled = false;
    lockButton.disabled = false;
  }
};
vaultDialog.addEventListener('close', () => vaultAccess.reset());
vaultAccess.onsubmit = async (event) => {
  event.preventDefault();
  const password = vaultPassword.value;
  if (!vaultExists && !vaultRestore && (password.trim().length < 16 || password !== vaultConfirm.value)) {
    vaultFeedback.textContent = 'Choisis une phrase secrète d’au moins 16 caractères et confirme-la.';
    return;
  }
  const submit = document.querySelector('#vault-access-button');
  submit.disabled = true;
  vaultFeedback.textContent = 'Ouverture du coffre…';
  try {
    const backup = vaultRestore ? await vaultFile.files[0].text() : undefined;
    const snapshot = await registerVault.open(password, backup);
    vaultExists = true;
    loadVaultSnapshot(snapshot);
    navigator.storage?.persist?.().catch(() => {});
    vaultDialog.close();
    showTab();
  } catch {
    vaultFeedback.textContent = 'Ouverture impossible. Vérifie la phrase secrète, le fichier et le stockage disponible.';
  } finally {
    submit.disabled = false;
  }
};

document.querySelector('#vault-export').onclick = async () => {
  try {
    const filename = `registre-${today}.crocoffre`;
    const stored = savedNumber === changeNumber ? registerVault.read() : null;
    if (stored && navigator.share && navigator.canShare) {
      const file = new File([stored], filename, { type: 'application/octet-stream' });
      const share = { files: [file] };
      if (navigator.canShare(share)) {
        try {
          await navigator.share(share);
          vaultFeedback.textContent = 'Sauvegarde chiffrée exportée.';
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
    }
    const text = await registerVault.backup(vaultSnapshot());
    const url = URL.createObjectURL(new Blob([text], { type: 'application/octet-stream' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    vaultFeedback.textContent = 'Sauvegarde générée. Place le fichier dans ton emplacement de sauvegarde.';
  } catch {
    vaultFeedback.textContent = 'Impossible de générer la sauvegarde.';
  }
};

for (const event of ['pointerdown', 'keydown', 'input']) {
  document.addEventListener(event, resetVaultIdleTimer, { passive: true });
}
document.addEventListener('visibilitychange', scheduleVaultIdleLock);
window.addEventListener('pageshow', scheduleVaultIdleLock);
window.addEventListener('beforeunload', (event) => {
  if (vaultSettings && savedNumber !== changeNumber) {
    event.preventDefault();
    event.returnValue = '';
  }
});

function showTab() {
  const panels = new Map([
    ['#registre', '#register-panel'],
    ['#stats', '#stats-panel'],
    ['#connaissances', '#knowledge-panel'],
  ]);
  const serviceStats = location.hash === '#stats-service';
  const active = serviceStats ? '#stats' : (panels.has(location.hash) ? location.hash : '#registre');
  const locked = vaultExists && !vaultSettings && active !== '#connaissances';
  document.querySelector('#vault-lock-screen').hidden = !locked;
  document.querySelector('#vault-mode').textContent = vaultSettings ? 'Coffre chiffré' :
    vaultExists ? 'Coffre verrouillé' : 'Maquette · Données fictives';
  for (const [hash, panel] of panels) document.querySelector(panel).hidden = hash !== active || locked;
  for (const tab of document.querySelectorAll('.tab-bar a')) {
    if (tab.hash === active) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  if (locked) return;
  if (active === '#stats') {
    document.querySelector('#stats-block-filters').hidden = serviceStats;
    document.querySelector('#statistics').hidden = serviceStats;
    document.querySelector('#service-statistics').hidden = !serviceStats;
    document.querySelector('#stats-block-button').setAttribute('aria-pressed', String(!serviceStats));
    document.querySelector('#stats-service-button').setAttribute('aria-pressed', String(serviceStats));
    if (serviceStats) renderServiceStatistics();
    else renderStatistics();
  }
  if (active === '#registre') render();
}

populateInterventions(filterAct);
search.addEventListener('input', render);
filterActSearch.addEventListener('input', () => {
  filterAct.value = '';
  render();
});
filterAct.addEventListener('change', () => {
  filterActSearch.value = '';
  render();
});
filterPeriod.addEventListener('change', render);
window.addEventListener('hashchange', showTab);
showTab();
if (vaultExists && registerVault.supported()) {
  registerVault.reopen().then((snapshot) => {
    if (!snapshot) return;
    vaultRemembered = true;
    loadVaultSnapshot(snapshot);
    if (vaultDialog.open) vaultDialog.close();
    showTab();
  }).catch(() => {
    // A missing or unusable device key is recovered with the original phrase.
  });
}
