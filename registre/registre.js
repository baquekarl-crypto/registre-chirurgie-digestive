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
  const openFolders = new Set(Array.from(records.querySelectorAll('.act-folder[open]'), node => node.dataset.act));
  const openCases = new Set(Array.from(records.querySelectorAll('.case-row[open]'), node => node.caseEntry));
  records.replaceChildren();
  const knownActs = new Set(Array.from(filterAct.options, (option) => option.value));
  for (const act of new Set(cases.map((entry) => entry.act))) {
    if (!knownActs.has(act)) filterAct.append(element('option', act));
  }
  const query = normalize(search.value.trim());
  const folders = new Map();
  for (const entry of matchingCases(cases, query, filterAct.value, filterPeriod.value, filterActSearch.value)) {
    if (!folders.has(entry.act)) {
      const folder = document.createElement('details');
      folder.className = 'act-folder';
      folder.dataset.act = entry.act;
      folder.open = openFolders.has(entry.act) || Boolean(query || filterAct.value || filterActSearch.value.trim());
      const heading = document.createElement('summary');
      const count = document.createElement('small');
      heading.append(element('strong', entry.act), count);
      folder.append(heading);
      folders.set(entry.act, { folder, count, total: 0 });
    }
    const group = folders.get(entry.act);
    group.total++;
    const row = document.createElement('details');
    row.className = 'case-row';
    row.caseEntry = entry;
    const heading = document.createElement('summary');
    heading.append(element('strong', `${entry.last} ${entry.first}`), element('small', frenchDate(entry.date)));
    row.append(heading);
    const reveal = () => {
      if (row.open && row.children.length === 1) row.append(caseCard(entry));
    };
    row.ontoggle = reveal;
    row.open = openCases.has(entry);
    reveal();
    group.folder.append(row);
  }
  for (const act of [...folders.keys()].sort((a, b) => a.localeCompare(b, 'fr'))) {
    const {folder, count, total} = folders.get(act);
    count.textContent = `${total} cas`;
    records.append(folder);
  }
  if (!records.children.length) records.append(element('p', 'Aucune intervention ne correspond aux filtres.'));
}

function caseCard(entry) {
    const card = document.createElement('section');
    card.append(element('p', `Né(e) le ${frenchDate(entry.birth)}`),
      element('p', [entry.role, entry.approach, entry.context].filter(Boolean).join(' · ')),
      element('p', entry.indication));
    const stage = stageFor(entry.date,entry.stageId,portfolio().stages);
    if (stage) card.append(element('p',stageLabel(stage)));
    if (entry.blockSenior) card.append(element('p', `Senior au bloc · ${entry.blockSenior}`));
    const actions = document.createElement('footer');
    actions.append(button('Modifier l’intervention', () => editIntervention(entry)));
    actions.append(button(entry.photoIds?.length ? `Photos (${entry.photoIds.length})` : '+ Ajouter des photos', () => editCasePhotos(entry)));
    if (entry.role === 'Opérateur') actions.append(button('CRO', () => editReport(entry)));
    if (entry.steps.length) actions.append(button(entry.evaluation ? 'Voir le retour senior' : 'Évaluer les étapes réalisées', () => evaluate(entry)));
    card.append(element('h3', 'Mes étapes réalisées'));
    if (entry.steps.length) {
      const list = document.createElement('ul');
      for (const step of entry.steps) list.append(element('li', step));
      card.append(list);
    } else card.append(element('p', 'Aucune étape renseignée pour cette intervention.'));
    card.append(button(entry.steps.length ? 'Modifier mes étapes' : 'Renseigner mes étapes', () => editSteps(entry)));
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
    const remove = button('Supprimer l’intervention', () => confirmInterventionDeletion(entry));
    remove.classList.add('delete-intervention');
    card.append(remove);
    return card;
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

function showForm(title, fields, save, destructive = false) {
  editor.innerHTML = `<form><h2></h2>${fields}<footer><button ${destructive ? 'data-danger' : ''}>${destructive ? 'Supprimer' : 'Enregistrer'}</button>
    <button class="secondary" type="button" data-close-editor ${destructive ? 'autofocus' : ''}>${destructive ? 'Annuler' : 'Fermer'}</button></footer></form>`;
  editor.querySelector('h2').textContent = title;
  editor.querySelector('[data-close-editor]').onclick = () => editor.close();
  editor.querySelector('form').onsubmit = (event) => {
    event.preventDefault();
    if (save(new FormData(event.currentTarget)) === false) return;
    editor.close();
    if (!destructive) persistVault();
    showTab();
  };
  editor.showModal();
}

function confirmInterventionDeletion(entry) {
  showForm('Supprimer l’intervention ?', `
    <p id="delete-intervention-summary"></p>
    <p id="delete-intervention-status" role="status"></p>`, () => {
    try {
      if (!storageReady) throw new Error('Stockage indisponible');
      const index = cases.indexOf(entry);
      if (index < 0) return;
      const remaining = cases.filter((item) => item !== entry);
      const settings = { ...vaultSettings };
      if (entry.reportId) {
        settings[savedReportsKey] = JSON.stringify(savedReports().filter((report) => report.id !== entry.reportId));
      }
      registerVault.save({ ...vaultSnapshot(), cases: remaining, settings });
      cases.splice(index, 1);
      interventionPhotos.remove(entry.photoIds ?? []).catch(() => {});
      if (entry.reportId) vaultSettings[savedReportsKey] = settings[savedReportsKey];
      storageDirty = false;
      vaultStatus.hidden = false;
      vaultStatus.textContent = 'Intervention supprimée.';
    } catch {
      editor.querySelector('#delete-intervention-status').textContent =
        'Impossible d’enregistrer la suppression. La fiche est toujours dans le registre.';
      return false;
    }
  }, true);
  editor.querySelector('#delete-intervention-summary').textContent =
    `${entry.act} du ${frenchDate(entry.date)}. La fiche, ses notes, ses évaluations, ses suites et ses photos seront supprimées.${entry.reportId ? ' Son CRO sera aussi retiré de la banque.' : ''}`;
}

function editCasePhotos(entry) {
  editor.innerHTML = `<h2>Photos de l’intervention</h2>
    <p>Ajoute des images fictives ou issues d’une simulation pour illustrer ton portfolio.</p>
    <label>Choisir des photos<input type="file" accept="image/*" multiple></label>
    <p id="photo-status" role="status"></p>
    <div class="case-photo-grid"></div>
    <button type="button" class="secondary" id="photos-close">Fermer</button>`;
  const picker = editor.querySelector('input');
  const list = editor.querySelector('.case-photo-grid');
  const status = editor.querySelector('#photo-status');
  const close = editor.querySelector('#photos-close');
  const urls = [];
  let busy = false;
  let closed = false;

  function setBusy(value) {
    busy = value;
    picker.disabled = value;
    close.disabled = value;
    list.inert = value;
  }

  function savePhotoIds(ids) {
    if (!storageReady) throw new Error('Stockage indisponible');
    const updated = cases.map((item) => item === entry ? { ...item, photoIds: ids } : item);
    registerVault.save({ ...vaultSnapshot(), cases: updated });
    entry.photoIds = ids;
    storageDirty = false;
  }

  function clearPreviews() {
    for (const url of urls.splice(0)) URL.revokeObjectURL(url);
    list.replaceChildren();
  }

  async function showPhotos() {
    clearPreviews();
    const ids = entry.photoIds ?? [];
    const pictures = await Promise.all(ids.map((id) => interventionPhotos.get(id)));
    if (closed) return;
    pictures.forEach((blob, index) => {
      const figure = document.createElement('figure');
      const title = `Photo ${index + 1}`;
      if (blob) {
        const url = URL.createObjectURL(blob);
        urls.push(url);
        const link = element('a', '');
        link.href = url;
        link.target = '_blank';
        link.rel = 'noopener';
        const picture = document.createElement('img');
        picture.src = url;
        picture.alt = title;
        link.append(picture);
        figure.append(link);
      } else {
        figure.append(element('p', `${title} indisponible`));
      }
      const remove = button('Retirer', async () => {
        if (!window.confirm(`Retirer la ${title.toLowerCase()} de cette intervention ?`)) return;
        setBusy(true);
        try {
          savePhotoIds(ids.filter((id) => id !== ids[index]));
          await interventionPhotos.remove([ids[index]]);
          await showPhotos();
          status.textContent = 'Photo retirée.';
        } catch {
          status.textContent = 'La suppression n’a pas pu être terminée.';
          await showPhotos().catch(() => {});
        } finally {
          setBusy(false);
        }
      });
      remove.setAttribute('aria-label', `Retirer la ${title.toLowerCase()}`);
      figure.append(remove);
      list.append(figure);
    });
  }

  picker.onchange = async () => {
    const files = [...picker.files];
    if (!files.length) return;
    setBusy(true);
    status.textContent = 'Préparation des photos…';
    let added = [];
    try {
      for (const file of files) added.push([crypto.randomUUID(), await interventionPhotos.normalize(file)]);
      await interventionPhotos.put(added);
      try {
        savePhotoIds([...(entry.photoIds ?? []), ...added.map(([id]) => id)]);
      } catch (error) {
        await interventionPhotos.remove(added.map(([id]) => id)).catch(() => {});
        throw error;
      }
      await showPhotos();
      status.textContent = files.length === 1 ? 'Photo enregistrée.' : `${files.length} photos enregistrées.`;
    } catch {
      status.textContent = 'Impossible d’enregistrer les photos. Vérifie le format de l’image et l’espace disponible.';
    } finally {
      picker.value = '';
      setBusy(false);
    }
  };
  const preventBusyClose = (event) => { if (busy) event.preventDefault(); };
  editor.addEventListener('cancel', preventBusyClose);
  editor.addEventListener('close', () => {
    closed = true;
    editor.removeEventListener('cancel', preventBusyClose);
    clearPreviews();
    render();
  }, { once: true });
  close.onclick = () => editor.close();
  editor.showModal();
  setBusy(true);
  showPhotos().catch(() => { status.textContent = 'Le stockage des photos est indisponible.'; })
    .finally(() => setBusy(false));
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
  const template = entry.grid?.length ? entry.grid : (customGrids.get(entry.act) ?? stepsByIntervention.get(entry.act) ?? []);
  const labels = [...new Set([...template, ...entry.steps])];
  showForm('Mes étapes réalisées', `<div id="edit-steps"></div>
    <label>Autres étapes réalisées (une par ligne)<textarea name="extraSteps" rows="2"></textarea></label>`, (data) => {
    const extras = data.get('extraSteps').split(/\r?\n/).map(label => label.trim()).filter(Boolean);
    entry.grid = [...new Set([...labels, ...extras])];
    updateRecordedSteps(entry, [...new Set([...data.getAll('step'), ...extras])]);
  });
  stepFields(editor.querySelector('#edit-steps'), labels, entry.steps);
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
    <fieldset id="steps-fieldset" hidden><legend>Mes étapes réalisées</legend>
      <p>Coche les étapes que tu as réalisées pendant ce bloc.</p><div id="steps"></div>
      <label>Autres étapes réalisées (une par ligne)<textarea id="case-extra-steps" rows="2"></textarea></label>
    </fieldset>
    <label>Stage<select name="stageId"><option value="">Selon la date</option></select></label>
    <label>Responsable senior<input name="blockSenior" placeholder="Nom du senior"></label>
    ${quickChoices('Contexte', 'context', ['Programmée', 'Urgence'])}
    <label>Indication<input name="indication" required></label>
    ${quickChoices('Rôle', 'role', ['Opérateur', 'Première aide', 'Deuxième aide', 'Observateur'])}
    ${quickChoices('Voie d’abord', 'approach', ['Ouverte', 'Cœlioscopique', 'Robotique'])}
    ${entry ? '' : '<div id="new-case-rating"></div>'}
    <details class="intervention-details"><summary>Notes facultatives</summary>
      <label>Notes de l’interne<textarea name="notes" rows="3" placeholder="Ex. Revoir les repères anatomiques avant la prochaine cholécystectomie."></textarea></label>
    </details>
    <p id="intervention-save-status" role="status"></p>`, (data) => {
    const fields = Object.fromEntries(data);
    delete fields.step;
    const sameAct = entry?.act === fields.act;
    const grid = sameAct ? (entry.grid ?? entry.steps) : (customGrids.get(fields.act) ?? stepsByIntervention.get(fields.act) ?? []);
    const extras = extraSteps.value.split(/\r?\n/).map(label => label.trim()).filter(Boolean);
    const updated = { ...fields, notes: fields.notes.trim(), blockSenior: fields.blockSenior.trim(), grid: [...new Set([...grid, ...extras])],
      customGrid: sameAct ? entry.customGrid : customGrids.has(fields.act) };
    const steps = [...new Set([...data.getAll('step'), ...extras])];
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
  configureStageField(form, entry, form.elements.date);
  editor.querySelector('[name=birth]').max = today;
  if (entry) {
    for (const name of ['last', 'first', 'birth', 'blockSenior', 'context', 'indication', 'role', 'approach', 'notes']) {
      form.elements.namedItem(name).value = entry[name] ?? '';
    }
  }
  const extraSteps = editor.querySelector('#case-extra-steps');
  const stepDrafts = new Map();
  let displayedAct;
  function updateSteps() {
    if (displayedAct) stepDrafts.set(displayedAct, {
      selected: new FormData(form).getAll('step'), extra: extraSteps.value
    });
    const intervention = act.value;
    const sameAct = entry?.act === intervention;
    const labels = sameAct ? (entry.grid ?? entry.steps) : (customGrids.get(intervention) ?? stepsByIntervention.get(intervention) ?? []);
    displayedAct = intervention;
    const draft = stepDrafts.get(intervention);
    extraSteps.value = draft?.extra ?? '';
    editor.querySelector('#steps-fieldset').hidden = !intervention;
    const fields = editor.querySelector('#steps');
    stepFields(fields, labels, draft?.selected ?? (sameAct ? entry.steps : []));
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
    <label>Stage<select name="stageId"><option value="">Selon la date</option></select></label>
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
      const updated = { id, start, end, position, assessor, strength, objective, stageId:data.get("stageId"),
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
  configureStageField(fields.start.form, review, fields.start);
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
    const stage = stageFor(review.start,review.stageId,portfolio().stages);
    if (stage) details.append(element('p',stageLabel(stage)));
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
const vaultFile = document.querySelector('#vault-import');
const vaultFeedback = document.querySelector('#vault-feedback');
const vaultStatus = document.querySelector('#vault-save-status');
const migrationMessage = document.querySelector('#vault-migration-message');
const migrationButton = document.querySelector('#vault-unlock');
let legacyPending = false;
let rememberedLegacySnapshot = null;
let storageReady = false;
let storageDirty = false;
let backupMode = '';
let backupGeneration = 0;
let preparedBackup = null;
const backupShare = document.querySelector('#vault-share');

function vaultSnapshot() {
  return { version: 1, cases, settings: vaultSettings ?? {} };
}

function snapshotPhotoIds(snapshot) {
  return [...new Set(snapshot.cases.flatMap((entry) => entry.photoIds ?? []))];
}

async function snapshotWithPhotos(snapshot) {
  const photos = [];
  for (const id of snapshotPhotoIds(snapshot)) {
    const blob = await interventionPhotos.get(id);
    if (!blob) throw new Error('Une photo du registre est introuvable');
    photos.push([id, await interventionPhotos.toDataURL(blob)]);
  }
  return { ...snapshot, photos };
}

async function restoreSnapshotWithPhotos(snapshot) {
  const ids = snapshotPhotoIds(snapshot);
  const previousIds = snapshotPhotoIds(vaultSnapshot());
  const attachments = new Map(snapshot.photos ?? []);
  const newIds = new Map(ids.map((id) => [id, crypto.randomUUID()]));
  const blobs = ids.map((id) => [newIds.get(id), interventionPhotos.fromDataURL(attachments.get(id))]);
  const restored = snapshot.cases.map((entry) => entry.photoIds ?
    { ...entry, photoIds: entry.photoIds.map((id) => newIds.get(id)) } : entry);
  await interventionPhotos.put(blobs);
  try {
    activateBeta({ version: snapshot.version, cases: restored, settings: snapshot.settings });
  } catch (error) {
    await interventionPhotos.remove([...newIds.values()]).catch(() => {});
    throw error;
  }
  await interventionPhotos.remove(previousIds).catch(() => {});
}

function persistVault() {
  if (!storageReady) {
    storageDirty = true;
    return;
  }
  vaultStatus.hidden = false;
  try {
    registerVault.save(vaultSnapshot());
    storageDirty = false;
    vaultStatus.textContent = 'Enregistré sur cet appareil.';
  } catch {
    storageDirty = true;
    vaultStatus.textContent = 'Enregistrement impossible. Exporte la sauvegarde avant de fermer.';
  }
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
  cases.length = 0;
  for (const entry of snapshot.cases) cases.push(entry);
  loadVaultCollection(customGrids, customGridKey);
  loadVaultCollection(reportBank, reportBankKey);
  try { catalogueActs = readCatalogueActs(); } catch { catalogueActs = []; }
  resetPatientViews();
  storageDirty = false;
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

function updateVaultDialog(mode = '') {
  refreshExportReminder();
  document.querySelector("#manage-portfolio").hidden = !storageReady;
  backupMode = mode;
  backupGeneration++;
  preparedBackup = null;
  backupShare.hidden = true;
  vaultAccess.reset();
  vaultFeedback.textContent = '';
  const migration = mode === 'migration';
  const counts = document.querySelector('#settings-counts');
  counts.hidden = legacyPending;
  counts.previousElementSibling.hidden = legacyPending;
  const totalPhotos = cases.reduce((total, entry) => total + (entry.photoIds?.length ?? 0), 0);
  counts.textContent = [[cases.length, 'intervention'], [serviceHistory().length, 'bilan'], [totalPhotos, 'photo']]
    .map(([count, label]) => `${count} ${label}${count > 1 ? 's' : ''}`).join(' · ');
  document.querySelector('#vault-message').textContent = migration ?
    'Saisis une dernière fois l’ancienne phrase secrète pour retrouver tes dossiers. Ils seront repris dans le registre bêta, sans verrouillage.' :
    mode === 'restore' ? 'Choisis le fichier de sauvegarde (.json) dans Fichiers. Seules les anciennes sauvegardes protégées demandent la phrase secrète choisie à l’époque.' :
    'La sauvegarde actuelle se crée sans phrase secrète. Toute personne qui obtient le fichier peut lire son contenu, photos comprises. Utilise uniquement des cas fictifs dans cette bêta.';
  vaultAccess.hidden = !mode;
  document.querySelector('#vault-import-label').hidden = migration;
  vaultFile.required = mode === 'restore';
  document.querySelector('#vault-password-label').hidden = !migration;
  vaultPassword.required = migration;
  document.querySelector('#vault-access-button').textContent = migration ? 'Reprendre les dossiers' : 'Restaurer';
  document.querySelector('#vault-export').hidden = legacyPending || mode === 'restore';
  document.querySelector('#vault-restore-option').hidden = legacyPending || mode === 'restore';
}

function openVaultDialog(mode = '') {
  updateVaultDialog(legacyPending ? 'migration' : mode);
  if (!vaultDialog.open) vaultDialog.showModal();
}

function activateBeta(snapshot) {
  registerVault.save(snapshot);
  loadVaultSnapshot(snapshot);
  legacyPending = false;
  rememberedLegacySnapshot = null;
  storageReady = true;
  navigator.storage?.persist?.().catch(() => {});
  showTab();
}

document.querySelector('#vault-open').onclick = () => openVaultDialog();
migrationButton.onclick = () => {
  if (!rememberedLegacySnapshot) {
    openVaultDialog('migration');
    return;
  }
  try {
    activateBeta(rememberedLegacySnapshot);
  } catch {
    migrationMessage.textContent = 'Impossible de reprendre les dossiers. Vérifie l’espace disponible sur cet appareil.';
  }
};
document.querySelector('#vault-restore-option').onclick = () => updateVaultDialog('restore');
document.querySelector('#vault-close').onclick = () => vaultDialog.close();
vaultDialog.addEventListener('close', () => {
  vaultAccess.reset();
  backupGeneration++;
  preparedBackup = null;
  backupShare.hidden = true;
});
vaultFile.onchange = () => {
  document.querySelector('#vault-password-label').hidden = true;
  vaultPassword.required = false;
  vaultPassword.value = '';
  vaultFeedback.textContent = '';
};
vaultAccess.onsubmit = async (event) => {
  event.preventDefault();
  const submit = document.querySelector('#vault-access-button');
  const password = vaultPassword.value;
  submit.disabled = true;
  try {
    let snapshot;
    if (backupMode === 'migration') {
      snapshot = await registerVault.recoverLegacy(registerVault.legacyData(), password);
    } else {
      const text = await vaultFile.files[0].text();
      if (JSON.parse(text).format === 'registre-digestif') {
        if (!password) {
          document.querySelector('#vault-password-label').hidden = false;
          vaultPassword.required = true;
          vaultPassword.focus();
          vaultFeedback.textContent = 'Saisis la phrase secrète choisie lors de la création de cette ancienne sauvegarde. Elle sert à ouvrir ce fichier.';
          return;
        }
        snapshot = await registerVault.recoverLegacy(text, password);
      } else {
        snapshot = registerVault.parseBackup(text);
      }
      if (!window.confirm('Remplacer le registre actuel par cette sauvegarde ?')) return;
    }
    await restoreSnapshotWithPhotos(snapshot);
    vaultDialog.close();
    vaultStatus.hidden = false;
    vaultStatus.textContent = 'Données reprises sur cet appareil.';
  } catch {
    vaultFeedback.textContent = 'Impossible de récupérer les données. Vérifie le fichier, la phrase secrète de l’ancienne version ou l’espace disponible.';
  } finally {
    submit.disabled = false;
  }
};

document.querySelector('#vault-export').onclick = async () => {
  const generation = ++backupGeneration;
  backupShare.hidden = true;
  preparedBackup = null;
  vaultFeedback.textContent = 'Préparation de la sauvegarde…';
  try {
    const snapshot = await snapshotWithPhotos(structuredClone(vaultSnapshot()));
    if (generation !== backupGeneration) return;
    preparedBackup = registerVault.serialize(snapshot);
    backupShare.hidden = false;
    vaultFeedback.textContent = 'Fichier prêt, photos comprises. Touche « Partager ou enregistrer », puis choisis Mail ou « Enregistrer dans Fichiers ».';
  } catch {
    if (generation === backupGeneration) vaultFeedback.textContent = 'Impossible de préparer la sauvegarde et ses photos.';
  }
};

backupShare.onclick = async () => {
  const text = preparedBackup;
  if (!text) return;
  try {
    const filename = `registre-beta-${today}.json`;
    if (navigator.share && navigator.canShare) {
      const file = new File([text], filename, { type: 'application/json' });
      const share = { files: [file] };
      if (navigator.canShare(share)) {
        try {
          await navigator.share(share);
          refreshExportReminder(true);
          vaultFeedback.textContent = 'Sauvegarde exportée.';
          return;
        } catch (error) {
          if (error.name === 'AbortError') return;
        }
      }
    }
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    refreshExportReminder(true);
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    vaultFeedback.textContent = 'Sauvegarde générée.';
  } catch {
    vaultFeedback.textContent = 'Impossible de générer la sauvegarde.';
  }
};

window.addEventListener('beforeunload', (event) => {
  if (storageDirty) {
    event.preventDefault();
    event.returnValue = '';
  }
});

async function initializeBeta() {
  try {
    const current = registerVault.readBeta();
    if (current) {
      loadVaultSnapshot(current);
      storageReady = true;
      showTab();
      return;
    }
    legacyPending = Boolean(registerVault.legacyData());
    if (legacyPending) {
      migrationMessage.textContent = 'Recherche des données de l’ancienne version…';
      showTab();
      try { rememberedLegacySnapshot = await registerVault.recoverRemembered(); } catch { /* try the original phrase */ }
      migrationButton.hidden = false;
      migrationMessage.textContent = rememberedLegacySnapshot ?
        'Reprends les dossiers fictifs de l’ancienne version dans la bêta. Ils seront accessibles sans mot de passe.' :
        'L’ancienne version est protégée. Saisis sa phrase secrète une dernière fois pour reprendre tes dossiers fictifs dans la bêta.';
      return;
    }
    const settings = Object.create(null);
    for (const key of [customGridKey, reportBankKey, savedReportsKey, catalogueKey, personalModelsKey, serviceReviewsKey]) {
      const value = clinicalStorage.getItem(key);
      if (value !== null) settings[key] = value;
    }
    activateBeta({ version: 1, cases: [...cases], settings });
  } catch {
    if (legacyPending) {
      migrationButton.hidden = false;
      migrationMessage.textContent = 'Reprise automatique impossible. Réessaie avec l’ancienne phrase secrète.';
    } else {
      vaultStatus.hidden = false;
      vaultStatus.textContent = 'Le stockage local est indisponible. Exporte la sauvegarde avant de fermer.';
    }
    showTab();
  }
}

function showTab() {
  const panels = new Map([
    ['#registre', '#register-panel'],
    ['#stats', '#stats-panel'],
    ['#connaissances', '#knowledge-panel'],
  ]);
  const serviceStats = location.hash === '#stats-service';
  const active = serviceStats ? '#stats' : (panels.has(location.hash) ? location.hash : '#registre');
  const locked = legacyPending && active !== '#connaissances';
  document.querySelector('#vault-lock-screen').hidden = !locked;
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
  if (active === '#registre') { render(); refreshExportReminder(); }
}

document.querySelector('#manage-portfolio').onclick = () => { vaultDialog.close(); openPortfolio(); };
document.querySelector('#open-semester').onclick = openSemester;
document.querySelector('#export-reminder').onclick = () => openVaultDialog();
for (const close of document.querySelectorAll('[data-dismiss]')) close.onclick = () => close.closest('dialog').close();
document.querySelector('#print-semester').onclick = () => {
  const dialog = document.querySelector('#semester-dialog');
  const copy = dialog.querySelector('article').cloneNode(true);
  copy.id = 'print-report';
  document.querySelector('#print-report')?.remove();
  document.body.append(copy);
  dialog.close();
  window.addEventListener('afterprint', () => { copy.remove(); if (!dialog.open) dialog.showModal(); }, {once:true});
  window.print();
};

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
const weeklyExport = document.querySelector('#weekly-export');
function checkWeeklyExport() {
  if (!storageReady || legacyPending || document.visibilityState !== 'visible' ||
      document.querySelector('dialog[open]')) return;
  refreshExportReminder();
  if (document.querySelector('#export-reminder').hidden) return;
  try {
    const last = Number(localStorage.getItem('registre.last-export'));
    let since = Number(localStorage.getItem('registre.first-backup-reminder'));
    if (!last && !since) {
      since = Date.now();
      localStorage.setItem('registre.first-backup-reminder', String(since));
    }
    if (Date.now() - (last || since) <= 7 * 86400000) return;
    document.querySelector('#weekly-message').textContent = last ?
      'Le dernier export a été lancé le ' + new Date(last).toLocaleDateString('fr-FR') + '. Préparer une nouvelle copie avec les photos ?' :
      'Aucun export enregistré depuis plus de sept jours. Préparer une copie avec les photos ?';
    weeklyExport.showModal();
  } catch { /* The manual export remains available in settings. */ }
}
document.querySelector('#weekly-later').onclick = () => weeklyExport.close();
document.querySelector('#weekly-now').onclick = () => {
  weeklyExport.close();
  openVaultDialog();
  document.querySelector('#vault-export').click();
};
document.addEventListener('visibilitychange', checkWeeklyExport);
window.addEventListener('pageshow', event => { if (event.persisted) checkWeeklyExport(); });
initializeBeta().then(checkWeeklyExport);
