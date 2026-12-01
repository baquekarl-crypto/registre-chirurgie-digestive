function portfolio() {
  return JSON.parse(clinicalStorage.getItem('parcours.v1') || '{"name":"","specialty":"","stages":[]}');
}

function semesterStart(date) {
  const year = Number(date.slice(0, 4));
  const month = Number(date.slice(5, 7));
  if (month < 5) return (year - 1) + '-11-01';
  return year + (month < 11 ? '-05-01' : '-11-01');
}

function semesterEnd(start) {
  return start.endsWith('05-01') ? start.slice(0, 4) + '-10-31' : (Number(start.slice(0, 4)) + 1) + '-04-30';
}

function stageFor(date, override, stages) {
  return override ? stages.find(s => s.id === override) : stages.find(s => s.start <= date && date <= s.end);
}

function stageLabel(stage) {
  return [stage.unit, stage.hospital].join(' · ');
}

function configureStageField(form, record, dateField) {
  const stages = portfolio().stages;
  const select = form.elements.stageId;
  select.parentElement.hidden = !stages.length;
  for (const stage of stages) select.add(new Option(stageLabel(stage) + ' · ' + frenchDate(stage.start), stage.id));
  select.value = record?.stageId || '';
  function refresh() {
    const stage = stageFor(dateField.value, '', stages);
    select.options[0].text = stage ? 'Selon la date · ' + stageLabel(stage) : 'Selon la date · aucun stage correspondant';
  }
  refresh();
  dateField.addEventListener('change', refresh);
}

function savePortfolio(profile) {
  const snapshot = vaultSnapshot();
  const settings = { ...snapshot.settings, 'parcours.v1': JSON.stringify(profile) };
  registerVault.save({ ...snapshot, settings });
  vaultSettings = settings;
}

function openPortfolio() {
  const profile = portfolio();
  const dialog = document.querySelector('#portfolio-dialog');
  const body = document.querySelector('#portfolio-body');
  body.replaceChildren();
  const form = document.createElement('form');
  form.innerHTML = '<label>Nom de l’interne<input name="name" maxlength="120"></label><label>Spécialité<input name="specialty" maxlength="120"></label><button>Enregistrer le profil</button>';
  form.elements.name.value = profile.name;
  form.elements.specialty.value = profile.specialty;
  const status = element('p', '');
  status.setAttribute('role','status');
  form.onsubmit = event => {
    event.preventDefault();
    try {
      savePortfolio({...portfolio(), name:form.elements.name.value.trim(), specialty:form.elements.specialty.value.trim()});
      status.textContent = 'Profil enregistré.';
    } catch { status.textContent = 'Enregistrement impossible sur cet appareil.'; }
  };
  body.append(form, status, element('h3','Mes stages'));
  function editStage(stage) {
    dialog.close();
    showForm(stage ? 'Modifier le stage' : 'Ajouter un stage', `
      <label>Établissement<input name="hospital" required maxlength="120"></label>
      <label>Service<input name="unit" required maxlength="120"></label>
      <label>Début<input name="start" type="date" required></label>
      <label>Fin incluse<input name="end" type="date" required></label>
      <p role="status"></p>`, data => {
      const current = portfolio();
      const item = {...Object.fromEntries(data), id:stage?.id || crypto.randomUUID()};
      item.unit = item.unit.trim(); item.hospital = item.hospital.trim();
      const others = current.stages.filter(s => s.id !== item.id);
      const error = !item.unit || !item.hospital || item.start > item.end ? 'Vérifie le service, l’établissement et les dates.' :
        others.some(s => s.start <= item.end && item.start <= s.end) ? 'Ces dates chevauchent un stage déjà enregistré.' : '';
      if (error) { editor.querySelector('[role=status]').textContent = error; return false; }
      try { savePortfolio({...current, stages:[...others,item].sort((a,b) => b.start.localeCompare(a.start))}); }
      catch { editor.querySelector('[role=status]').textContent = 'Enregistrement impossible.'; return false; }
    });
    const fields = editor.querySelector('form').elements;
    const defaults = stage || {hospital:'', unit:'', start:semesterStart(today), end:semesterEnd(semesterStart(today))};
    for (const key of ['hospital','unit','start','end']) fields[key].value = defaults[key];
    editor.addEventListener('close',openPortfolio,{once:true});
  }
  for (const stage of profile.stages) body.append(button(stageLabel(stage) + ' · ' + frenchDate(stage.start) + ' – ' + frenchDate(stage.end), () => editStage(stage)));
  body.append(button('+ Ajouter un stage', () => editStage()));
  if (!dialog.open) dialog.showModal();
}

function openSemester() {
  const dialog = document.querySelector('#semester-dialog');
  const select = dialog.querySelector('select');
  const output = dialog.querySelector('article');
  const profile = portfolio();
  const reviews = serviceHistory();
  const starts = new Set([semesterStart(today), ...cases.map(c => semesterStart(c.date)), ...reviews.map(r => semesterStart(r.start))]);
  for (const stage of profile.stages) {
    for (let start = semesterStart(stage.start); start <= stage.end;) {
      starts.add(start);
      const end = semesterEnd(start);
      start = end.endsWith('04-30') ? end.slice(0,4)+'-05-01' : end.slice(0,4)+'-11-01';
    }
  }
  select.replaceChildren();
  for (const start of [...starts].sort().reverse()) select.add(new Option(frenchDate(start)+' – '+frenchDate(semesterEnd(start)),start));
  select.value = semesterStart(today);
  function refresh() {
    const start = select.value, end = semesterEnd(start);
    const within = date => start <= date && date <= end;
    const entries = cases.filter(c => within(c.date));
    const weeks = reviews.filter(r => within(r.start));
    output.replaceChildren(element('h2','Bilan de semestre'), element('p',select.selectedOptions[0].text));
    if (profile.name || profile.specialty) output.append(element('p',[profile.name,profile.specialty].filter(Boolean).join(' · ')));
    output.append(element('h3','Stages'));
    const stages = new Map(profile.stages.filter(s => s.start <= end && start <= s.end).map(s => [s.id,s]));
    for (const c of entries) { const s = stageFor(c.date,c.stageId,profile.stages); if (s) stages.set(s.id,s); }
    for (const s of stages.values()) output.append(element('p',stageLabel(s)+' · '+frenchDate(s.start)+' – '+frenchDate(s.end)));
    if (!stages.size) output.append(element('p','Aucun stage renseigné.'));
    output.append(element('h3','Activité au bloc'),element('p',entries.length+' intervention(s)'));
    const totals = new Map();
    for (const c of entries) {
      for (const label of [c.act,c.role,c.context].filter(Boolean)) totals.set(label,(totals.get(label)||0)+1);
    }
    for (const [label,n] of totals) output.append(element('p',label+' · '+n));
    output.append(element('h3','Progression technique'));
    const steps = new Map();
    for (const c of [...entries].sort((a,b)=>a.date.localeCompare(b.date))) {
      c.steps.forEach((step,i) => {
        const label = c.act+' · '+step;
        const row = steps.get(label) || {count:0, ratings:[]};
        row.count++;
        const rating = c.evaluation?.['step'+i];
        if (rating && rating !== 'Non évalué') row.ratings.push(rating);
        steps.set(label,row);
      });
    }
    for (const [label,row] of steps) output.append(element('p',label+' — '+row.count+' réalisation(s), '+row.ratings.length+' observation(s)'+(row.ratings.length ? ' · '+[row.ratings[0], ...(row.ratings.length>1 ? [row.ratings.at(-1)] : [])].join(' → ') : '')));
    if (!steps.size) output.append(element('p','Aucune étape renseignée.'));
    output.append(element('h3','Gestion du service'),element('p',weeks.length+' bilan(s) de semaine'));
    for (const r of weeks) output.append(element('h4',weekLabel(r)),element('p','Point fort · '+r.strength),element('p','Objectif · '+r.objective));
  }
  select.onchange = refresh;
  refresh();
  dialog.showModal();
}

function refreshExportReminder(exported = false) {
  try {
    const key = 'registre.last-export';
    if (exported) localStorage.setItem(key,String(Date.now()));
    const last = Number(localStorage.getItem(key));
    document.querySelector('#export-history').textContent = last ? 'Dernier export lancé le '+new Date(last).toLocaleDateString('fr-FR')+'.' : 'Aucun export enregistré sur cet appareil.';
    document.querySelector('#export-reminder').hidden = !storageReady || (!cases.length && !serviceHistory().length && !portfolio().stages.length) || Date.now()-last < 7*86400000;
  } catch { /* Local storage may be unavailable. */ }
}
