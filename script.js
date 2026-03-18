const STORAGE_KEY = "berichtfix-pwa-v2";

const weekdays = [
  { key: "monday", label: "Montag" },
  { key: "tuesday", label: "Dienstag" },
  { key: "wednesday", label: "Mittwoch" },
  { key: "thursday", label: "Donnerstag" },
  { key: "friday", label: "Freitag" }
];

const initialTemplates = [
  { id: "t1", category: "Laborvorbereitung", title: "Normen durchgelesen", text: "die für den Versuch relevanten DIN-Normen durchgelesen und mich mit dem Ablauf vertraut gemacht" },
  { id: "t2", category: "Laborvorbereitung", title: "Laborleitfaden erstellt", text: "einen Laborleitfaden erstellt und die einzelnen Arbeitsschritte sowie die anzuwendenden Normen zusammengestellt" },
  { id: "t3", category: "Laborvorbereitung", title: "Proben vorbereitet", text: "die Proben für den anstehenden Versuch vorbereitet" },
  { id: "t4", category: "Laborvorbereitung", title: "Proben geteilt", text: "die Proben mittels Riffelteiler geteilt und für den weiteren Versuch vorbereitet" },
  { id: "t5", category: "Laborvorbereitung", title: "Proben gewaschen", text: "die Proben gewaschen" },
  { id: "t6", category: "Laborvorbereitung", title: "Proben gesiebt", text: "die Proben gesiebt" },
  { id: "t7", category: "Laborvorbereitung", title: "Proben gewaschen und gesiebt", text: "die Proben gewaschen und gesiebt" },
  { id: "t8", category: "Laborvorbereitung", title: "Proben getrocknet", text: "die vorbereiteten Proben in den Trockenschrank gestellt, damit sie bis zur Massekonstanz trocknen konnten" },
  { id: "t9", category: "Laborvorbereitung", title: "Proben beschriftet", text: "die Proben beschriftet und den jeweiligen Prüfungen zugeordnet" },
  { id: "t10", category: "Laborvorbereitung", title: "Prüfgeräte vorbereitet", text: "die benötigten Prüfgeräte für die anstehenden Versuche vorbereitet" },

  { id: "t11", category: "Prüfungen", title: "Siebanalyse durchgeführt", text: "eine Siebanalyse an den vorbereiteten Proben durchgeführt und die Ergebnisse dokumentiert" },
  { id: "t12", category: "Prüfungen", title: "Rohdichte bestimmt", text: "die Rohdichte der Gesteinskörnungen bestimmt und die Messwerte dokumentiert" },
  { id: "t13", category: "Prüfungen", title: "Pyknometer kalibriert", text: "die Pyknometer für den späteren Versuch kalibriert" },
  { id: "t14", category: "Prüfungen", title: "Pyknometerversuch durchgeführt", text: "den Pyknometerversuch an den vorbereiteten Gesteinskörnungen durchgeführt und die Messwerte aufgenommen" },
  { id: "t15", category: "Prüfungen", title: "Rohdichteversuch durchgeführt", text: "den Rohdichteversuch mit den vorbereiteten Gesteinskörnungen durchgeführt und die entsprechenden Messwerte dokumentiert" },
  { id: "t16", category: "Prüfungen", title: "Druckfestigkeit geprüft", text: "Proben gemäß DIN-Norm auf ihre Druckfestigkeit geprüft" },
  { id: "t17", category: "Prüfungen", title: "Bohrkerne geprüft", text: "Bohrkerne im Labor geprüft und die Ergebnisse festgehalten" },
  { id: "t18", category: "Prüfungen", title: "Größtes Korn bestimmt", text: "das größte sichtbare Korn der geprüften Proben bestimmt" },
  { id: "t19", category: "Prüfungen", title: "Messwerte dokumentiert", text: "die aufgenommenen Messwerte dokumentiert und geordnet" },
  { id: "t20", category: "Prüfungen", title: "Prüfbericht erstellt", text: "einen Prüfbericht zu den durchgeführten Untersuchungen erstellt" },

  { id: "t21", category: "Beton und Mörtel", title: "Betonmischung hergestellt", text: "gemeinsam mit meinen Kollegen Betonmischungen hergestellt und die einzelnen Arbeitsschritte protokolliert" },
  { id: "t22", category: "Beton und Mörtel", title: "Mörtelmischung hergestellt", text: "eine Mörtelmischung hergestellt und die verwendeten Bestandteile protokolliert" },
  { id: "t23", category: "Beton und Mörtel", title: "Ausbreitmaß geprüft", text: "unter anderem das Ausbreitmaß des Frischbetons geprüft und dokumentiert" },
  { id: "t24", category: "Beton und Mörtel", title: "Konsistenz geprüft", text: "die Konsistenz des Frischbetons geprüft und die Ergebnisse festgehalten" },
  { id: "t25", category: "Beton und Mörtel", title: "Mischungsprotokoll erstellt", text: "die Herstellung und die zugehörigen Daten in einem Mischungsprotokoll dokumentiert" },

  { id: "t26", category: "Baustelle und Außendienst", title: "Außentermin durchgeführt", text: "gemeinsam mit meinen Kollegen bei einem Außentermin gearbeitet" },
  { id: "t27", category: "Baustelle und Außendienst", title: "Proben entnommen", text: "vor Ort Proben entnommen und für die weitere Untersuchung vorbereitet" },
  { id: "t28", category: "Baustelle und Außendienst", title: "Bohrkerne entnommen", text: "Bohrkerne entnommen und für das Labor beschriftet" },
  { id: "t29", category: "Baustelle und Außendienst", title: "Baustelle dokumentiert", text: "die Arbeiten auf der Baustelle zusätzlich dokumentiert" },
  { id: "t30", category: "Baustelle und Außendienst", title: "Maschine verladen", text: "eine größere Maschine gemeinsam auf einen Anhänger verladen" },

  { id: "t31", category: "Labororganisation", title: "Laborgeräte gereinigt", text: "die verwendeten Laborgeräte gereinigt und für weitere Prüfungen vorbereitet" },
  { id: "t32", category: "Labororganisation", title: "Arbeitsplatz aufgeräumt", text: "zum Abschluss den Arbeitsplatz aufgeräumt und das benötigte Material sortiert" },
  { id: "t33", category: "Labororganisation", title: "Versuch dokumentiert", text: "den durchgeführten Versuch vollständig dokumentiert" },
  { id: "t34", category: "Labororganisation", title: "Dokumente bearbeitet", text: "verschiedene ausbildungsrelevante Dokumente bearbeitet" },
  { id: "t35", category: "Labororganisation", title: "Ausbildungsnachweis bearbeitet", text: "meinen Ausbildungsnachweis aktualisiert und geordnet" },

  { id: "t36", category: "Ausbildung und Organisation", title: "Lehrplan besprochen", text: "gemeinsam mit meinem Ausbilder den Ausbildungslehrplan durchgegangen" },
  { id: "t37", category: "Ausbildung und Organisation", title: "Ausbildungskalender ausgefüllt", text: "meinen Ausbildungskalender ausgefüllt" },
  { id: "t38", category: "Ausbildung und Organisation", title: "Normen nachgeschlagen", text: "verschiedene Normen nachgeschlagen und die relevanten Inhalte notiert" },
  { id: "t39", category: "Ausbildung und Organisation", title: "Versuch ausgewertet", text: "den Versuch ausgewertet und die Ergebnisse zusammengefasst" },

  { id: "t40", category: "Abwesenheit", title: "Krank", text: "war ich krankheitsbedingt entschuldigt.", shortMode: true },
  { id: "t41", category: "Abwesenheit", title: "Urlaub", text: "hatte ich Urlaub.", shortMode: true },
  { id: "t42", category: "Abwesenheit", title: "Berufsschule", text: "war ich in der Berufsschule.", shortMode: true }
];

const defaultReportMeta = {
  appTitle: "BerichtFix – Baustoffprüfer Berichtsheft",
  reportNumber: "23",
  yearOfTraining: "1. Ausbildungsjahr",
  weekRange: "09.03 bis 13.03",
  weekStart: "2026-03-09",
  name: "Mohammed Amin Saidi El Hadri",
  job: "Baustoffprüfer"
};

const demoDays = {
  monday: { date: "09.03", templateIds: ["t1"], customNotes: "" },
  tuesday: { date: "10.03", templateIds: ["t2"], customNotes: "" },
  wednesday: { date: "11.03", templateIds: ["t4", "t7", "t8"], customNotes: "" },
  thursday: { date: "12.03", templateIds: ["t13"], customNotes: "" },
  friday: { date: "13.03", templateIds: ["t15", "t19"], customNotes: "" }
};

function makeInitialDays() {
  return {
    monday: { date: "", templateIds: [], customNotes: "" },
    tuesday: { date: "", templateIds: [], customNotes: "" },
    wednesday: { date: "", templateIds: [], customNotes: "" },
    thursday: { date: "", templateIds: [], customNotes: "" },
    friday: { date: "", templateIds: [], customNotes: "" }
  };
}

let state = {
  reportMeta: clone(defaultReportMeta),
  templates: clone(initialTemplates),
  days: clone(demoDays),
  savedReports: [],
  activeDay: "monday",
  modalEditId: null,
  autosaveTime: ""
};

let deferredPrompt = null;

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function uid() {
  return "id-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function templateMap() {
  return Object.fromEntries(state.templates.map(t => [t.id, t]));
}

function categoryList() {
  return [...new Set(state.templates.map(t => t.category))].sort();
}

function groupTemplates() {
  const grouped = {};
  state.templates.forEach(t => {
    if (!grouped[t.category]) grouped[t.category] = [];
    grouped[t.category].push(t);
  });
  return grouped;
}

function parseISODate(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  if (!year || !month || !day) return null;
  return new Date(year, month - 1, day);
}

function toInputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDayMonth(date) {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${day}.${month}`;
}

function isMonday(value) {
  const date = parseISODate(value);
  return date ? date.getDay() === 1 : false;
}

function createWeekDataFromStartDate(value) {
  const startDate = parseISODate(value);
  if (!startDate) return { days: makeInitialDays(), weekRange: "" };

  const nextDays = makeInitialDays();

  weekdays.forEach((weekday, index) => {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + index);
    nextDays[weekday.key].date = formatDayMonth(date);
  });

  const friday = new Date(startDate);
  friday.setDate(startDate.getDate() + 4);

  return {
    days: nextDays,
    weekRange: `${formatDayMonth(startDate)} bis ${formatDayMonth(friday)}`
  };
}

function getNextWeekStart(value) {
  const startDate = parseISODate(value);
  if (!startDate) return "";
  const next = new Date(startDate);
  next.setDate(startDate.getDate() + 7);
  return toInputDate(next);
}

function validateDay(dayData) {
  const map = templateMap();
  const titles = dayData.templateIds.map(id => map[id]?.title).filter(Boolean);
  const absences = ["Krank", "Urlaub", "Berufsschule"];
  const hasAbsence = titles.some(title => absences.includes(title));
  const hasWork = titles.some(title => !absences.includes(title));

  if (hasAbsence && hasWork) return "Abwesenheit und Arbeit sind am selben Tag ausgewählt.";
  return "";
}

function collectWarnings() {
  const warnings = [];

  if (!state.reportMeta.weekStart) warnings.push("Der Wochenstart ist noch nicht gesetzt.");
  else if (!isMonday(state.reportMeta.weekStart)) warnings.push("Der gewählte Wochenstart ist kein Montag.");

  weekdays.forEach(day => {
    const data = state.days[day.key];
    if (!data.date) warnings.push(`Für ${day.label} fehlt ein Datum.`);
    const dayWarning = validateDay(data);
    if (dayWarning) warnings.push(`${day.label}: ${dayWarning}`);
  });

  return warnings;
}

function buildSmartSentence(date, template, note) {
  const title = template.title.toLowerCase();

  if (title.includes("prüfbericht erstellt")) {
    return `Am ${date} habe ich einen Prüfbericht ${note} erstellt.`;
  }

  if (title.includes("laborleitfaden erstellt")) {
    return `Am ${date} habe ich einen Laborleitfaden ${note} erstellt.`;
  }

  if (title.includes("mischungsprotokoll erstellt")) {
    return `Am ${date} habe ich ein Mischungsprotokoll ${note} erstellt.`;
  }

  if (title.includes("rohdichte bestimmt")) {
    return `Am ${date} habe ich die Rohdichte ${note} bestimmt und dokumentiert.`;
  }

  if (title.includes("druckfestigkeit geprüft")) {
    return `Am ${date} habe ich ${note} auf Druckfestigkeit geprüft.`;
  }

  if (title.includes("normen durchgelesen")) {
    return `Am ${date} habe ich die Normen ${note} durchgelesen und mich mit dem Ablauf vertraut gemacht.`;
  }

  if (title.includes("proben geteilt")) {
    return `Am ${date} habe ich die Proben ${note} mittels Riffelteiler geteilt.`;
  }

  if (title.includes("proben gewaschen")) {
    return `Am ${date} habe ich die Proben ${note} gewaschen.`;
  }

  if (title.includes("proben gesiebt")) {
    return `Am ${date} habe ich die Proben ${note} gesiebt.`;
  }

  if (title.includes("pyknometer kalibriert")) {
    return `Am ${date} haben wir die Pyknometer ${note} kalibriert.`;
  }

  if (title.includes("versuch dokumentiert")) {
    return `Am ${date} habe ich den Versuch ${note} dokumentiert.`;
  }

  if (title.includes("ausbildungsnachweis bearbeitet")) {
    return `Am ${date} habe ich meinen Ausbildungsnachweis ${note} bearbeitet.`;
  }

  return `Am ${date} habe ich ${template.text} ${note}.`;
}

function sentenceForDay(date, selectedTemplates, customNotes) {
  if (!date) return "";
  if (!selectedTemplates.length && !customNotes.trim()) return "";

  if (selectedTemplates.length === 1 && selectedTemplates[0].shortMode && !customNotes.trim()) {
    return `Am ${date} ${selectedTemplates[0].text}`;
  }

  const note = customNotes.trim();

  if (selectedTemplates.length === 1) {
    const template = selectedTemplates[0];

    if (note) {
      return buildSmartSentence(date, template, note);
    }

    return `Am ${date} habe ich ${template.text}.`;
  }

  const fragments = selectedTemplates.map(t => t.text.trim()).filter(Boolean);

  let sentence = `Am ${date} habe ich ${fragments[0]}`;

  if (fragments.length > 1) {
    sentence += " und anschließend " + fragments.slice(1).join(", ");
  }

  if (note) {
    sentence += `. ${note}`;
  }

  sentence += ".";

  return sentence;
}

function buildReportText() {
  const map = templateMap();

  return weekdays
    .map(day => {
      const data = state.days[day.key];
      const selected = data.templateIds.map(id => map[id]).filter(Boolean);
      return sentenceForDay(data.date, selected, data.customNotes);
    })
    .filter(Boolean)
    .join("\n\n");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function saveState() {
  state.autosaveTime = new Date().toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit"
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  document.getElementById("autosaveStatus").textContent = `✓ automatisch gespeichert · ${state.autosaveTime}`;
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;

  try {
    const parsed = JSON.parse(raw);
    state = {
      ...state,
      ...parsed,
      reportMeta: { ...defaultReportMeta, ...(parsed.reportMeta || {}) },
      templates: parsed.templates?.length ? parsed.templates : clone(initialTemplates),
      days: parsed.days || clone(demoDays),
      savedReports: parsed.savedReports || [],
      activeDay: parsed.activeDay || "monday",
      autosaveTime: parsed.autosaveTime || ""
    };
  } catch {
    state = {
      reportMeta: clone(defaultReportMeta),
      templates: clone(initialTemplates),
      days: clone(demoDays),
      savedReports: [],
      activeDay: "monday",
      modalEditId: null,
      autosaveTime: ""
    };
  }
}

function syncMetaInputs() {
  document.getElementById("appTitle").value = state.reportMeta.appTitle;
  document.getElementById("reportNumber").value = state.reportMeta.reportNumber;
  document.getElementById("yearOfTraining").value = state.reportMeta.yearOfTraining;
  document.getElementById("weekRange").value = state.reportMeta.weekRange;
  document.getElementById("weekStart").value = state.reportMeta.weekStart;
  document.getElementById("name").value = state.reportMeta.name;
  document.getElementById("job").value = state.reportMeta.job;
}

function renderTabs() {
  const wrap = document.getElementById("dayTabs");
  wrap.innerHTML = "";

  weekdays.forEach(day => {
    const btn = document.createElement("button");
    btn.className = "tab" + (state.activeDay === day.key ? " active" : "");
    btn.textContent = day.label;
    btn.addEventListener("click", () => {
      state.activeDay = day.key;
      renderTabs();
      renderDayEditor();
      renderPreview();
      saveState();
    });
    wrap.appendChild(btn);
  });
}

function renderDayEditor() {
  const day = state.days[state.activeDay];
  const dayLabel = weekdays.find(d => d.key === state.activeDay).label;

  document.getElementById("selectedDayLabel").textContent = dayLabel;
  document.getElementById("dayDate").value = day.date || "";
  document.getElementById("dayNotes").value = day.customNotes || "";
  document.getElementById("selectedCount").textContent = `${day.templateIds.length} ausgewählt`;

  const warning = validateDay(day);
  const warningBox = document.getElementById("dayWarning");
  if (warning) {
    warningBox.textContent = warning;
    warningBox.classList.remove("hidden");
  } else {
    warningBox.classList.add("hidden");
  }

  const grouped = groupTemplates();
  const list = document.getElementById("dayTemplateList");
  list.innerHTML = "";

  Object.keys(grouped).sort().forEach(category => {
    const group = document.createElement("div");
    group.className = "template-group";

    const title = document.createElement("div");
    title.className = "group-title";
    title.textContent = category;
    group.appendChild(title);

    grouped[category].forEach(template => {
      const checked = day.templateIds.includes(template.id);

      const label = document.createElement("label");
      label.className = "tpl-item";
      label.innerHTML = `
        <input type="checkbox" data-template-id="${template.id}" ${checked ? "checked" : ""}>
        <div class="tpl-meta">
          <div class="tpl-name">${escapeHtml(template.title)}</div>
          <div class="tpl-text">${escapeHtml(template.text)}</div>
        </div>
      `;

      group.appendChild(label);
    });

    list.appendChild(group);
  });

  list.querySelectorAll("input[type='checkbox']").forEach(input => {
    input.addEventListener("change", event => {
      const templateId = event.target.getAttribute("data-template-id");
      toggleTemplateForActiveDay(templateId, event.target.checked);
    });
  });

  renderSelectedBadges();
}

function renderSelectedBadges() {
  const wrap = document.getElementById("selectedBadges");
  wrap.innerHTML = "";

  const map = templateMap();
  const templates = state.days[state.activeDay].templateIds.map(id => map[id]).filter(Boolean);

  if (!templates.length) {
    wrap.innerHTML = `<span class="muted">Noch keine Bausteine gewählt.</span>`;
    return;
  }

  templates.forEach(template => {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = template.title;
    wrap.appendChild(badge);
  });
}

function renderTemplateCards() {
  const wrap = document.getElementById("templateCards");
  wrap.innerHTML = "";

  state.templates.forEach(template => {
    const card = document.createElement("div");
    card.className = "template-card";
    card.innerHTML = `
      <div class="template-card-head">
        <div>
          <div><strong>${escapeHtml(template.title)}</strong></div>
          <div class="muted">${escapeHtml(template.category)}</div>
        </div>
        <div class="template-card-actions">
          <button class="btn btn-secondary btn-small" data-edit="${template.id}">Bearbeiten</button>
          <button class="btn btn-danger btn-small" data-delete="${template.id}">Löschen</button>
        </div>
      </div>
      <div>${escapeHtml(template.text)}</div>
    `;
    wrap.appendChild(card);
  });

  wrap.querySelectorAll("[data-edit]").forEach(btn => {
    btn.addEventListener("click", () => openTemplateModal(btn.getAttribute("data-edit")));
  });

  wrap.querySelectorAll("[data-delete]").forEach(btn => {
    btn.addEventListener("click", () => deleteTemplate(btn.getAttribute("data-delete")));
  });
}

function renderArchive() {
  const wrap = document.getElementById("reportArchive");
  wrap.innerHTML = "";

  if (!state.savedReports.length) {
    wrap.innerHTML = `<div class="muted">Noch keine Berichte gespeichert.</div>`;
    return;
  }

  state.savedReports.forEach(report => {
    const item = document.createElement("div");
    item.className = "archive-item";
    item.innerHTML = `
      <div>
        <div><strong>${escapeHtml(report.label)}</strong></div>
        <div class="muted">Gespeichert am ${escapeHtml(report.savedAt)}</div>
      </div>
      <div class="archive-actions">
        <button class="btn btn-secondary btn-small" data-load="${report.id}">Laden</button>
        <button class="btn btn-danger btn-small" data-remove="${report.id}">Entfernen</button>
      </div>
    `;
    wrap.appendChild(item);
  });

  wrap.querySelectorAll("[data-load]").forEach(btn => {
    btn.addEventListener("click", () => loadSavedReport(btn.getAttribute("data-load")));
  });

  wrap.querySelectorAll("[data-remove]").forEach(btn => {
    btn.addEventListener("click", () => removeSavedReport(btn.getAttribute("data-remove")));
  });
}

function renderStatus() {
  const warnings = collectWarnings();
  const box = document.getElementById("warningsBox");

  if (!warnings.length) {
    box.className = "status ok";
    box.textContent = "Keine Auffälligkeiten gefunden.";
    return;
  }

  box.className = "status warn";
  box.innerHTML = `<strong>Hinweise</strong><div style="margin-top:6px;">${warnings.map(item => `• ${escapeHtml(item)}`).join("<br>")}</div>`;
}

function renderPreview() {
  document.getElementById("appTitleTop").textContent = state.reportMeta.appTitle;
  document.getElementById("paperAppTitle").textContent = state.reportMeta.appTitle;
  document.getElementById("paperReportTitle").textContent = `Ausbildungsnachweis Nr. ${state.reportMeta.reportNumber}`;
  document.getElementById("paperYear").textContent = state.reportMeta.yearOfTraining;
  document.getElementById("paperWeekRange").textContent = state.reportMeta.weekRange;
  document.getElementById("paperName").textContent = state.reportMeta.name;
  document.getElementById("paperJob").textContent = state.reportMeta.job;

  const text = buildReportText();
  document.getElementById("paperText").textContent = text || "Noch kein Inhalt ausgewählt.";
}

function renderAll() {
  syncMetaInputs();
  renderTabs();
  renderDayEditor();
  renderTemplateCards();
  renderArchive();
  renderStatus();
  renderPreview();

  if (state.autosaveTime) {
    document.getElementById("autosaveStatus").textContent = `✓ automatisch gespeichert · ${state.autosaveTime}`;
  }
}

function toggleTemplateForActiveDay(templateId, checked) {
  const ids = state.days[state.activeDay].templateIds;
  if (checked) {
    if (!ids.includes(templateId)) ids.push(templateId);
  } else {
    state.days[state.activeDay].templateIds = ids.filter(id => id !== templateId);
  }

  renderDayEditor();
  renderPreview();
  renderStatus();
  saveState();
}

function applyWeek(startDateValue) {
  const result = createWeekDataFromStartDate(startDateValue);
  state.reportMeta.weekStart = startDateValue;
  state.reportMeta.weekRange = result.weekRange;

  Object.keys(result.days).forEach(key => {
    state.days[key].date = result.days[key].date;
  });

  renderAll();
  saveState();
}

function nextWeek() {
  const next = getNextWeekStart(state.reportMeta.weekStart);
  if (!next) return;

  state.reportMeta.reportNumber = String((Number(state.reportMeta.reportNumber) || 0) + 1);
  applyWeek(next);
}

function loadDemo() {
  state.reportMeta = clone(defaultReportMeta);
  state.days = clone(demoDays);
  state.activeDay = "monday";
  renderAll();
  saveState();
}

function clearEditor() {
  state.reportMeta = clone(defaultReportMeta);
  state.days = makeInitialDays();
  state.activeDay = "monday";
  renderAll();
  saveState();
}

function saveCurrentReport() {
  const snapshot = {
    id: uid(),
    label: `Nr. ${state.reportMeta.reportNumber} · ${state.reportMeta.weekRange}`,
    reportMeta: clone(state.reportMeta),
    days: clone(state.days),
    savedAt: new Date().toLocaleString("de-DE")
  };

  state.savedReports.unshift(snapshot);
  renderArchive();
  saveState();
}

function loadSavedReport(reportId) {
  const found = state.savedReports.find(report => report.id === reportId);
  if (!found) return;

  state.reportMeta = clone(found.reportMeta);
  state.days = clone(found.days);
  state.activeDay = "monday";
  renderAll();
  saveState();
}

function removeSavedReport(reportId) {
  state.savedReports = state.savedReports.filter(report => report.id !== reportId);
  renderArchive();
  saveState();
}

function deleteTemplate(templateId) {
  const confirmed = window.confirm("Baustein wirklich löschen?");
  if (!confirmed) return;

  state.templates = state.templates.filter(template => template.id !== templateId);
  Object.keys(state.days).forEach(dayKey => {
    state.days[dayKey].templateIds = state.days[dayKey].templateIds.filter(id => id !== templateId);
  });

  renderAll();
  saveState();
}

function openTemplateModal(editId = null) {
  state.modalEditId = editId;

  const backdrop = document.getElementById("templateModalBackdrop");
  const categorySelect = document.getElementById("modalCategory");
  categorySelect.innerHTML = "";

  categoryList().forEach(category => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });

  const newOption = document.createElement("option");
  newOption.value = "__new__";
  newOption.textContent = "Neue Kategorie";
  categorySelect.appendChild(newOption);

  if (editId) {
    const template = state.templates.find(item => item.id === editId);
    document.getElementById("modalTitle").textContent = "Baustein bearbeiten";
    categorySelect.value = categoryList().includes(template.category) ? template.category : "__new__";
    document.getElementById("modalCustomCategory").value = categoryList().includes(template.category) ? "" : template.category;
    document.getElementById("modalTitleInput").value = template.title;
    document.getElementById("modalText").value = template.text;
    document.getElementById("modalShortMode").value = String(Boolean(template.shortMode));
  } else {
    document.getElementById("modalTitle").textContent = "Baustein hinzufügen";
    categorySelect.value = categoryList()[0] || "__new__";
    document.getElementById("modalCustomCategory").value = "";
    document.getElementById("modalTitleInput").value = "";
    document.getElementById("modalText").value = "";
    document.getElementById("modalShortMode").value = "false";
  }

  toggleCustomCategoryField();
  backdrop.classList.remove("hidden");
}

function closeTemplateModal() {
  document.getElementById("templateModalBackdrop").classList.add("hidden");
  state.modalEditId = null;
}

function toggleCustomCategoryField() {
  const value = document.getElementById("modalCategory").value;
  document.getElementById("customCategoryWrap").classList.toggle("hidden", value !== "__new__");
}

function saveTemplateFromModal() {
  const categoryValue = document.getElementById("modalCategory").value;
  const customCategory = document.getElementById("modalCustomCategory").value.trim();
  const title = document.getElementById("modalTitleInput").value.trim();
  const text = document.getElementById("modalText").value.trim();
  const shortMode = document.getElementById("modalShortMode").value === "true";
  const category = categoryValue === "__new__" ? customCategory : categoryValue;

  if (!category || !title || !text) {
    window.alert("Bitte Kategorie, Titel und Text ausfüllen.");
    return;
  }

  if (state.modalEditId) {
    state.templates = state.templates.map(template =>
      template.id === state.modalEditId
        ? { ...template, category, title, text, shortMode }
        : template
    );
  } else {
    state.templates.push({
      id: uid(),
      category,
      title,
      text,
      shortMode
    });
  }

  closeTemplateModal();
  renderAll();
  saveState();
}

function bindInstallPrompt() {
  const installBtn = document.getElementById("installBtn");

  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installBtn.hidden = false;
  });

  installBtn.addEventListener("click", async () => {
    if (!deferredPrompt) return;

    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installBtn.hidden = true;
  });

  window.addEventListener("appinstalled", () => {
    installBtn.hidden = true;
    deferredPrompt = null;
  });
}

function bindEvents() {
  document.getElementById("demoBtn").addEventListener("click", loadDemo);
  document.getElementById("clearBtn").addEventListener("click", clearEditor);
  document.getElementById("saveReportBtn").addEventListener("click", saveCurrentReport);
  document.getElementById("printBtn").addEventListener("click", () => window.print());
  document.getElementById("applyWeekBtn").addEventListener("click", () => applyWeek(document.getElementById("weekStart").value));
  document.getElementById("nextWeekBtn").addEventListener("click", nextWeek);
  document.getElementById("newTemplateBtn").addEventListener("click", () => openTemplateModal());
  document.getElementById("closeModalBtn").addEventListener("click", closeTemplateModal);
  document.getElementById("saveTemplateModalBtn").addEventListener("click", saveTemplateFromModal);
  document.getElementById("modalCategory").addEventListener("change", toggleCustomCategoryField);

  ["appTitle", "reportNumber", "yearOfTraining", "weekRange", "name", "job"].forEach(fieldId => {
    document.getElementById(fieldId).addEventListener("input", event => {
      state.reportMeta[fieldId] = event.target.value;
      renderPreview();
      if (fieldId === "appTitle") {
        document.getElementById("appTitleTop").textContent = event.target.value;
      }
      saveState();
    });
  });

  document.getElementById("weekStart").addEventListener("input", event => {
    state.reportMeta.weekStart = event.target.value;
    renderStatus();
    saveState();
  });

  document.getElementById("dayDate").addEventListener("input", event => {
    state.days[state.activeDay].date = event.target.value;
    renderPreview();
    renderStatus();
    saveState();
  });

  document.getElementById("dayNotes").addEventListener("input", event => {
    state.days[state.activeDay].customNotes = event.target.value;
    renderPreview();
    saveState();
  });

  document.getElementById("templateModalBackdrop").addEventListener("click", event => {
    if (event.target.id === "templateModalBackdrop") closeTemplateModal();
  });
}

function registerServiceWorker() {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js");
    });
  }
}

function startSplash() {
  window.addEventListener("load", () => {
    const splash = document.getElementById("splashScreen");
    if (splash) {
      setTimeout(() => {
        splash.classList.add("hide");
      }, 1400);
    }
  });
}

function init() {
  loadState();
  bindEvents();
  bindInstallPrompt();
  registerServiceWorker();
  startSplash();
  renderAll();
  saveState();
}

init();