"use strict";

const icons = {
  bag: '<rect x="4" y="6" width="16" height="15" rx="4"/><path d="M9 6V4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M4 15h16m-10-4h4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  list: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 9h6m-6 4h6m-6 4h4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-12 5h.01m3.99 0h.01m3.99 0h.01"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  shield: '<path d="M12 22c5-2 8-5.5 8-10V5l-8-3-8 3v7c0 4.5 3 8 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  "check-circle": '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  sort: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
  "chevron-down": '<path d="m6 9 6 6 6-6"/>',
  "chevron-left": '<path d="m15 6-6 6 6 6"/>',
  "chevron-right": '<path d="m9 6 6 6-6 6"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  x: '<path d="m6 6 12 12M6 18 18 6"/>',
  book: '<path d="M12 6a9 9 0 0 0-9-2v15a10 10 0 0 1 9 2 10 10 0 0 1 9-2V4a9 9 0 0 0-9 2Zm0 0v15"/>',
  calculator: '<rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 7h8m-8 4h1m6 0h1m-8 3.5h1m6 0h1m-8 3.5h1m6 0h1"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  language: '<path d="M3 5h11m-5-2v2M5 9c1 3 3 5 6 7m1-11c-1 6-4 9-9 12m11 3 4-9 4 9m-6.5-3h5"/>',
  flask: '<path d="M9 3h6m-5 0v7l-6 8a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-8V3M7 15h10"/>',
  leaf: '<path d="M20 4c-9 0-16 3-16 10a6 6 0 0 0 6 6c7 0 10-7 10-16ZM5 19l9-9"/>',
  monitor: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v4m-4 0h8"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.5 1.5 1.5 0 0 1 1-2.5h3a3 3 0 0 0 3-3c0-5-4-9-9-9Z"/><path d="M7.5 12h.01M9 8h.01m4.5-1h.01m3.5 3h.01"/>',
  music: '<path d="M9 18V5l11-2v13"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
  activity: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  edit: '<path d="m15 5 4 4m-14 6 11-11a2 2 0 0 1 4 4L9 19l-5 1 1-5Z"/>',
  trash: '<path d="M3 6h18M9 6V3h6v3m4 0-1 15H6L5 6m5 4v7m4-7v7"/>'
};

const palette = {
  lilas: ["#9a77df", "#efe8fe", "#6743a8", "Lilas"],
  indigo: ["#7883e5", "#eaeafa", "#5153a6", "Indigo"],
  orange: ["#e6a14e", "#fff0de", "#92551f", "Orange"],
  vert: ["#57b296", "#e3f5ec", "#2a7560", "Vert"],
  rose: ["#e18aae", "#fce9f1", "#a23b65", "Rose"],
  bleu: ["#68a8dd", "#e6f2fd", "#326b9e", "Bleu"],
  corail: ["#e98e7a", "#fcebe7", "#a74b3a", "Corail"],
  turquoise: ["#58b1ba", "#e2f5f6", "#2c737b", "Turquoise"],
  gris: ["#9392ac", "#efeff6", "#605e7c", "Gris"]
};

const initialSubjects = [
  ["maths", "Mathématiques", "lilas", "calculator"],
  ["francais", "Français", "rose", "book"],
  ["histoire", "Histoire-géographie", "bleu", "globe"],
  ["anglais", "Anglais · LV1", "vert", "language"],
  ["espagnol", "Espagnol · LV2", "orange", "language"],
  ["svt", "SVT", "turquoise", "leaf"],
  ["physique", "Physique-chimie", "indigo", "flask"],
  ["technologie", "Technologie", "corail", "monitor"],
  ["arts", "Arts plastiques", "lilas", "palette"],
  ["musique", "Éducation musicale", "rose", "music"],
  ["eps", "EPS", "vert", "activity"],
  ["emc", "EMC", "gris", "shield"]
].map(([id, name, color, icon]) => ({ id, name, color, icon }));

const types = {
  exercise: "Exercices",
  lesson: "Leçon",
  both: "Leçon et exercices",
  assessment: "Contrôle",
  project: "Projet ou exposé",
  other: "Autre"
};
const levels = { easy: "Facile", medium: "Moyen", hard: "Difficile" };

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const fullDate = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const shortDate = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" });
const monthDate = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" });
const dayLabel = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });
const now = new Date();
const today = dateKey(now);
const storageKey = "cartable-agenda-v1";
const endOfWeek = shiftedDate(now, (7 - now.getDay()) % 7);
const state = readState();

let view = "overview";
let statusFilter = "all";
let subjectFilter = "";
let periodFilter = "";
let selectedDay = "";
let monthShown = monthStart(now);
let editingTask = "";
let previewingTask = "";
let deletingTask = "";
let toastTimer;
let mobileOpen = false;
let activeMenu = "";

function icon(name) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || icons.book}</svg>`;
}

function element(tag, className = "", content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function iconElement(name, className = "") {
  const node = element("span", className);
  node.dataset.icon = name;
  node.innerHTML = icon(name);
  return node;
}

function dateKey(date) {
  return [String(date.getFullYear()).padStart(4, "0"), String(date.getMonth() + 1).padStart(2, "0"), String(date.getDate()).padStart(2, "0")].join("-");
}

function fromKey(key) {
  const [year, month, day] = key.split("-").map(Number);
  const local = new Date(2000, month - 1, day, 12);
  local.setFullYear(year, month - 1, day);
  return local;
}

function monthStart(date, offset = 0) {
  const result = new Date(date);
  result.setMonth(result.getMonth() + offset, 1);
  return result;
}

function shiftedDate(date, offset) {
  const result = new Date(date);
  result.setDate(result.getDate() + offset);
  return dateKey(result);
}

function sampleTasks() {
  const examples = [
    ["maths", "Exercices sur les fractions", "exercise", "medium", 0, "Faire les exercices 12 et 13 de la page 48.", false],
    ["espagnol", "Apprendre le vocabulaire de la famille", "lesson", "easy", 1, "Revoir les mots de la fiche et s’entraîner à les dire à voix haute.", false],
    ["francais", "Lire le chapitre 3", "lesson", "easy", 3, "Noter les personnages qui apparaissent dans le chapitre.", false],
    ["histoire", "Réviser la Révolution française", "both", "hard", 5, "Apprendre les dates clés et relire le document étudié.", false],
    ["svt", "Compléter le schéma de la cellule", "exercise", "medium", -1, "", true]
  ];
  return examples.map(([subject, title, type, difficulty, offset, notes, done], index) => ({
    id: `example-${index}`, subject, title, type, difficulty, due: shiftedDate(now, offset), notes, done,
    example: true, created: Date.now() - index
  }));
}

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.tasks) && Array.isArray(saved?.subjects)) return saved;
  } catch {
    // The agenda can still run when browser storage is unavailable.
  }
  return { subjects: initialSubjects, tasks: sampleTasks() };
}

function notify(message) {
  const toast = $("#toast");
  clearTimeout(toastTimer);
  toast.hidden = false;
  toast.textContent = message;
  toastTimer = setTimeout(() => { toast.hidden = true; }, 3600);
}

function commit(message) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
    if (message) notify(message);
  } catch {
    $(".sidebar-footer small").textContent = "Stockage indisponible";
    notify("Le navigateur ne permet pas d’enregistrer les changements.");
  }
  render();
}

function findSubject(id) {
  return state.subjects.find(subject => subject.id === id);
}

function applyPalette(node, color) {
  const [accent, background, ink] = palette[color] || palette.gris;
  node.style.setProperty("--subject-color", accent);
  node.style.setProperty("--subject-bg", background);
  node.style.setProperty("--subject-ink", ink);
}

function setView(next, subject = "") {
  view = next;
  statusFilter = "all";
  subjectFilter = subject;
  periodFilter = "";
  selectedDay = "";
  $("#type-filter").value = "";
  $("#difficulty-filter").value = "";
  setMobile(false);
  render();
  window.scrollTo(0, 0);
}

function setMobile(isOpen) {
  mobileOpen = isOpen;
  $("#sidebar").classList.toggle("is-visible", isOpen);
  $("#sidebar-shade").hidden = !isOpen;
  $("#mobile-toggle").setAttribute("aria-expanded", isOpen);
  if (isOpen) $(".nav-link[aria-current], .nav-link").focus();
}

function renderSidebar(openTasks) {
  $$(".nav-link").forEach(button => {
    if (button.dataset.view === view && !subjectFilter) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });
  $("#nav-count").textContent = openTasks.length;
  const counts = new Map();
  openTasks.forEach(task => counts.set(task.subject, (counts.get(task.subject) || 0) + 1));
  const subjects = state.subjects.map(subject => {
    const button = element("button", "subject-link");
    button.type = "button";
    button.dataset.subject = subject.id;
    button.setAttribute("aria-pressed", subjectFilter === subject.id);
    button.append(element("span", "subject-dot"), element("span", "", subject.name), element("span", "subject-count", counts.get(subject.id) || ""));
    applyPalette(button, subject.color);
    return button;
  });
  $("#subjects").replaceChildren(...subjects);
}

function renderStats(openTasks) {
  const done = state.tasks.length - openTasks.length;
  const share = state.tasks.length ? Math.round((done / state.tasks.length) * 100) : 0;
  $("#open-count").textContent = openTasks.length;
  $("#week-count").textContent = openTasks.filter(task => task.due >= today && task.due <= endOfWeek).length;
  $("#done-count").textContent = done;
  $("#progress-value").textContent = `${share} %`;
  $("#progress-fill").style.width = `${share}%`;
}

function taskDate(task) {
  if (!task.due) return element("span", "task-date", "Sans date");
  const isToday = task.due === today;
  const tomorrow = task.due === shiftedDate(now, 1);
  let modifier = "";
  if (!task.done) {
    if (task.due < today || isToday) modifier = task.due < today ? "overdue" : "today";
    else if (tomorrow) modifier = "tomorrow";
  }
  const date = fromKey(task.due);
  const time = element("time", `task-date ${modifier}`);
  time.dateTime = task.due;
  time.title = fullDate.format(date);
  time.append(iconElement("calendar"), document.createTextNode(isToday ? "Aujourd’hui" : tomorrow ? "Demain" : shortDate.format(date)));
  return time;
}

function taskRow(task) {
  const subject = findSubject(task.subject);
  const row = element("li", `task-row${task.done ? " is-done" : ""}`);
  row.dataset.task = task.id;
  applyPalette(row, subject?.color);

  const checkbox = element("input", "task-check");
  checkbox.type = "checkbox";
  checkbox.checked = task.done;
  checkbox.setAttribute("aria-label", `Devoir terminé — ${task.title}`);
  checkbox.addEventListener("change", () => {
    toggleTask(task);
    const newRow = $$(".task-row").find(item => item.dataset.task === task.id);
    (newRow ? $(".task-check", newRow) : $("#task-list")).focus();
  });

  const summary = element("button", "task-summary");
  summary.type = "button";
  summary.setAttribute("aria-label", `Aperçu du devoir — ${task.title}`);
  const details = element("span", "task-meta");
  details.append(element("span", "subject", subject?.name || "Autre"), element("span", "task-type", types[task.type] || types.other));
  if (levels[task.difficulty]) details.append(element("span", `difficulty ${task.difficulty}`, levels[task.difficulty]));
  summary.append(element("span", "task-name", task.title), details);
  summary.addEventListener("click", () => openPreview(task));

  const menuWrap = element("div", "task-menu-wrap");
  const menuButton = element("button", "icon-button task-menu-toggle");
  menuButton.type = "button";
  menuButton.setAttribute("aria-label", `Options — ${task.title}`);
  menuButton.setAttribute("aria-expanded", activeMenu === task.id);
  menuButton.append(iconElement("more"));

  const menu = element("div", "task-menu");
  menu.hidden = activeMenu !== task.id;
  for (const [action, label, handler] of [["edit", "Modifier", openTaskForm], ["delete", "Supprimer", openDelete]]) {
    const option = element("button");
    option.type = "button";
    option.dataset.action = action;
    option.append(iconElement(action === "delete" ? "trash" : "edit"), document.createTextNode(label));
    option.addEventListener("click", () => {
      menuButton.focus();
      closeMenu();
      handler(task);
    });
    menu.append(option);
  }
  menuButton.addEventListener("click", () => {
    const show = menu.hidden;
    closeMenu();
    if (show) {
      activeMenu = task.id;
      menu.hidden = false;
      menuButton.setAttribute("aria-expanded", "true");
      $("button", menu).focus();
    }
  });
  menuWrap.append(menuButton, menu);
  row.append(checkbox, iconElement(subject?.icon || "book", "task-symbol"), summary, taskDate(task), menuWrap);
  return row;
}

function renderTasks() {
  closeMenu();
  const statusMatches = task => statusFilter === "all" || task.done === (statusFilter === "done");
  const type = $("#type-filter").value;
  const level = $("#difficulty-filter").value;
  const tasks = state.tasks.filter(task =>
    statusMatches(task) &&
    (!subjectFilter || subjectFilter === task.subject) &&
    (!selectedDay || selectedDay === task.due) &&
    (!periodFilter || (task.due >= today && task.due <= endOfWeek)) &&
    (!type || type === task.type || (task.type === "both" && ["lesson", "exercise"].includes(type))) &&
    (!level || level === task.difficulty)
  );

  const sort = $("#sort").value;
  tasks.sort((a, b) => {
    if (sort === "recent") return b.created - a.created;
    if (sort === "subject") return (findSubject(a.subject)?.name || "").localeCompare(findSubject(b.subject)?.name || "", "fr") || a.title.localeCompare(b.title, "fr");
    return Number(a.done) - Number(b.done) || (a.due || "9999-12-31").localeCompare(b.due || "9999-12-31") || b.created - a.created;
  });

  $("#tasks-title").textContent = selectedDay ? dayLabel.format(fromKey(selectedDay)) : findSubject(subjectFilter)?.name || "Mes devoirs";
  const list = $("#task-list");
  list.replaceChildren(...tasks.map(taskRow));
  const hasExamples = state.tasks.some(task => task.example);
  $("#demo-footer").hidden = !(view === "overview" && hasExamples);
  $("#empty-state").hidden = !!tasks.length;
  $("#empty-title").textContent = state.tasks.length ? "Aucun devoir ici" : "Ton agenda est vide";
  $("#empty-text").textContent = state.tasks.length ? "Essaie une autre date ou modifie les filtres." : "Clique sur « Nouveau devoir » pour commencer.";
  $$("[data-filter]").forEach(button => button.setAttribute("aria-pressed", button.dataset.filter === statusFilter));
  const clear = $("#clear-filter");
  clear.hidden = !(selectedDay || periodFilter || subjectFilter);
  clear.textContent = `${selectedDay ? dayLabel.format(fromKey(selectedDay)) : periodFilter ? "Cette semaine" : findSubject(subjectFilter)?.name} ×`;
  clear.setAttribute("aria-label", "Retirer le filtre de date ou de matière");
}

function renderCalendar() {
  $("#month-label").textContent = monthDate.format(monthShown);
  const dueCounts = new Map();
  for (const task of state.tasks) {
    if (!task.done && task.due) dueCounts.set(task.due, (dueCounts.get(task.due) || 0) + 1);
  }
  const start = (monthShown.getDay() + 6) % 7;
  const grid = [];
  for (let i = 0; i < 42; i++) {
    const value = shiftedDate(monthShown, i - start);
    const date = fromKey(value);
    const due = dueCounts.get(value) || 0;
    const button = element("button", "calendar-day", date.getDate());
    button.type = "button";
    button.dataset.day = value;
    button.classList.toggle("outside", date.getMonth() !== monthShown.getMonth());
    button.classList.toggle("today", value === today);
    button.classList.toggle("has-due", !!due);
    if (value === today) button.setAttribute("aria-current", "date");
    button.setAttribute("aria-pressed", value === selectedDay);
    button.setAttribute("aria-label", `${fullDate.format(date)}${due ? `, ${due} devoir${due === 1 ? "" : "s"} à faire` : ""}`);
    grid.push(button);
  }
  $("#calendar-grid").replaceChildren(...grid);
}

function render() {
  const openTasks = state.tasks.filter(task => !task.done);
  const overview = view === "overview";
  $("#hero").hidden = !overview;
  $("#stats").hidden = !overview;
  $("#calendar-panel").hidden = view === "tasks";
  $("#workspace").classList.toggle("no-calendar", view === "tasks");
  $("#workspace").classList.toggle("calendar-view", view === "calendar");
  $("#view-title").textContent = findSubject(subjectFilter)?.name || { overview: "Vue d’ensemble", tasks: "Mes devoirs", calendar: "Calendrier" }[view];
  $("#topbar-icon").innerHTML = icon({ overview: "grid", tasks: "list", calendar: "calendar" }[view]);
  renderSidebar(openTasks);
  renderStats(openTasks);
  renderTasks();
  renderCalendar();
}

function closeMenu(returnFocus = false) {
  const menu = $(".task-menu:not([hidden])");
  if (menu) {
    menu.hidden = true;
    const button = $(".task-menu-toggle", menu.parentElement);
    button.setAttribute("aria-expanded", "false");
    if (returnFocus) button.focus();
  }
  activeMenu = "";
}

function toggleTask(task) {
  task.done = !task.done;
  task.example = false;
  commit(task.done ? "Devoir coché." : "Devoir remis à faire.");
}

function openTaskForm(task) {
  const form = $("#task-form");
  form.reset();
  editingTask = task?.id || "";
  const subjectSelect = form.elements.subject;
  subjectSelect.replaceChildren(...state.subjects.map(subject => new Option(subject.name, subject.id)));
  const fields = {
    title: task?.title || "",
    subject: task?.subject || subjectFilter || state.subjects[0].id,
    due: task?.due || (!task ? selectedDay : ""),
    type: task?.type || "exercise",
    difficulty: task?.difficulty || "",
    notes: task?.notes || ""
  };
  Object.entries(fields).forEach(([name, value]) => { form.elements[name].value = value; });
  form.elements.title.setCustomValidity("");
  $("#task-dialog-title").textContent = task ? "Modifier le devoir" : "Nouveau devoir";
  $("#save-task").textContent = task ? "Enregistrer" : "Ajouter le devoir";
  $("#task-dialog").showModal();
}

function openPreview(task) {
  previewingTask = task.id;
  $("#preview-title").textContent = task.title;
  const data = [
    ["Matière", findSubject(task.subject)?.name || "Autre"],
    ["Date limite", task.due ? dayLabel.format(fromKey(task.due)) : "Sans date"],
    ["Type de devoir", types[task.type] || types.other],
    ["Difficulté", levels[task.difficulty] || "À préciser"],
    ["État", task.done ? "Terminé" : "À faire"]
  ];
  $("#preview-details").replaceChildren(...data.map(([label, value]) => {
    const detail = element("div");
    detail.append(element("dt", "", label), element("dd", "", value));
    return detail;
  }));
  $("#preview-notes-block").hidden = !task.notes;
  $("#preview-notes").textContent = task.notes;
  $("#preview-toggle span:last-child").textContent = task.done ? "Remettre à faire" : "Marquer comme terminé";
  if (!$("#preview-dialog").open) $("#preview-dialog").showModal();
}

function openDelete(task) {
  deletingTask = task.id;
  $("#delete-description").textContent = `Le devoir « ${task.title} » sera retiré de ton agenda.`;
  $("#delete-dialog").showModal();
}

function openSubjectForm() {
  const form = $("#subject-form");
  form.reset();
  form.elements.name.setCustomValidity("");
  $("#subject-dialog").showModal();
}

$$("[data-icon]").forEach(node => { node.innerHTML = icon(node.dataset.icon); });
$("#today-label").textContent = dayLabel.format(now).replace(/^./u, letter => letter.toLocaleUpperCase("fr"));

$$("[data-view]").forEach(item => item.addEventListener("click", event => {
  event.preventDefault();
  setView(item.dataset.view);
}));
$("#subjects").addEventListener("click", event => {
  const button = event.target.closest("[data-subject]");
  if (button) setView("tasks", button.dataset.subject);
});
$("#mobile-toggle").addEventListener("click", () => setMobile(!mobileOpen));
$("#sidebar-shade").addEventListener("click", () => {
  setMobile(false);
  $("#mobile-toggle").focus();
});
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  if (activeMenu) closeMenu(true);
  else if (mobileOpen && !$("dialog[open]")) {
    setMobile(false);
    $("#mobile-toggle").focus();
  }
});
document.addEventListener("click", event => {
  if (!event.target.closest(".task-menu-wrap")) closeMenu();
});
$$("[data-filter]").forEach(button => button.addEventListener("click", () => {
  statusFilter = button.dataset.filter;
  renderTasks();
}));
$$("[data-stat]").forEach(button => button.addEventListener("click", () => {
  setView("tasks");
  if (button.dataset.stat === "week") {
    periodFilter = "week";
    statusFilter = "open";
  } else statusFilter = button.dataset.stat;
  renderTasks();
}));
for (const id of ["#type-filter", "#difficulty-filter", "#sort"]) $(id).addEventListener("change", renderTasks);
$("#clear-filter").addEventListener("click", () => {
  selectedDay = "";
  periodFilter = "";
  subjectFilter = "";
  render();
});
$("#prev-month").addEventListener("click", () => {
  monthShown = monthStart(monthShown, -1);
  renderCalendar();
});
$("#next-month").addEventListener("click", () => {
  monthShown = monthStart(monthShown, 1);
  renderCalendar();
});
$("#jump-today").addEventListener("click", () => {
  monthShown = monthStart(now);
  selectedDay = today;
  renderTasks();
  renderCalendar();
});
$("#calendar-grid").addEventListener("click", event => {
  const button = event.target.closest("[data-day]");
  if (!button) return;
  selectedDay = selectedDay === button.dataset.day ? "" : button.dataset.day;
  periodFilter = "";
  if (selectedDay) monthShown = monthStart(fromKey(selectedDay));
  renderTasks();
  renderCalendar();
  const equivalent = $$(".calendar-day").find(day => day.dataset.day === button.dataset.day);
  equivalent?.focus();
});

$$("[data-close]").forEach(button => button.addEventListener("click", () => button.closest("dialog").close()));
$("#add-task").addEventListener("click", () => openTaskForm());
$("#add-subject").addEventListener("click", openSubjectForm);
$("#preview-edit").addEventListener("click", () => {
  const task = state.tasks.find(item => item.id === previewingTask);
  $("#preview-dialog").close();
  if (task) openTaskForm(task);
});
$("#preview-toggle").addEventListener("click", () => {
  const task = state.tasks.find(item => item.id === previewingTask);
  if (task) {
    toggleTask(task);
    openPreview(task);
  }
});

$("#task-form").elements.title.addEventListener("input", event => event.target.setCustomValidity(""));
$("#task-form").addEventListener("submit", event => {
  event.preventDefault();
  const fields = Object.fromEntries(new FormData(event.currentTarget));
  fields.title = fields.title.trim();
  fields.notes = fields.notes.trim();
  if (!fields.title) {
    const input = event.currentTarget.elements.title;
    input.setCustomValidity("Écris un titre pour ce devoir.");
    input.reportValidity();
    return;
  }
  const previous = state.tasks.find(task => task.id === editingTask);
  if (previous) Object.assign(previous, fields, { example: false });
  else state.tasks.push({ ...fields, id: crypto.randomUUID(), created: Date.now(), done: false });
  $("#task-dialog").close();

  if (!previous) {
    statusFilter = "all";
    if (subjectFilter && subjectFilter !== fields.subject) subjectFilter = "";
    if (selectedDay && selectedDay !== fields.due) selectedDay = "";
    periodFilter = "";
    $("#type-filter").value = "";
    $("#difficulty-filter").value = "";
  }
  if (fields.due) monthShown = monthStart(fromKey(fields.due));
  commit(previous ? "Devoir modifié." : "Devoir ajouté.");
});

const subjectForm = $("#subject-form");
for (const [key, values] of Object.entries(palette)) {
  const label = element("label");
  const input = element("input");
  input.type = "radio";
  input.name = "color";
  input.value = key;
  input.defaultChecked = key === "lilas";
  input.setAttribute("aria-label", values[3]);
  label.title = values[3];
  applyPalette(label, key);
  label.append(input);
  $("#swatches").append(label);
}
subjectForm.elements.name.addEventListener("input", event => event.target.setCustomValidity(""));
subjectForm.addEventListener("submit", event => {
  event.preventDefault();
  const { name: value, color } = Object.fromEntries(new FormData(subjectForm));
  const name = value.trim();
  if (!name || state.subjects.some(subject => subject.name.localeCompare(name, "fr", { sensitivity: "base" }) === 0)) {
    subjectForm.elements.name.setCustomValidity(name ? "Cette matière existe déjà." : "Écris le nom de la matière.");
    subjectForm.elements.name.reportValidity();
    return;
  }
  state.subjects.push({ id: crypto.randomUUID(), name, color, icon: "book" });
  $("#subject-dialog").close();
  commit("Matière ajoutée.");
});

$("#delete-form").addEventListener("submit", event => {
  event.preventDefault();
  state.tasks = state.tasks.filter(task => task.id !== deletingTask);
  $("#delete-dialog").close();
  commit("Devoir supprimé.");
});

$("#remove-examples").addEventListener("click", () => {
  state.tasks = state.tasks.filter(task => !task.example);
  commit("Exemples retirés.");
});

render();
