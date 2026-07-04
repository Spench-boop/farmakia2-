const STORAGE_KEY = "farmakia_live_reports_v1";

const seedReports = [
  { id: "f1", medicine: "Ventolin inhaler", pharmacy: "Farmakeio Papadopoulou", city: "nicosia", status: "in", onDuty: false, notes: "Full shelf, both dosages available.", updatedAt: Date.now() - 1000 * 60 * 25 },
  { id: "f2", medicine: "Insulin Lantus", pharmacy: "Farmakeio Georgiou", city: "limassol", status: "low", onDuty: false, notes: "Only 2 pens left, restock expected Friday.", updatedAt: Date.now() - 1000 * 60 * 60 * 3 },
  { id: "f3", medicine: "Paracetamol 500mg", pharmacy: "Farmakeio Kyriakou", city: "larnaca", status: "out", onDuty: true, notes: "Generic version also out, only branded left.", updatedAt: Date.now() - 1000 * 60 * 12 },
  { id: "f4", medicine: "Amoxicillin 500mg", pharmacy: "Farmakeio Christodoulou", city: "paphos", status: "in", onDuty: false, notes: "", updatedAt: Date.now() - 1000 * 60 * 60 * 6 },
  { id: "f5", medicine: "Ventolin inhaler", pharmacy: "Farmakeio Nicolaou", city: "famagusta", status: "out", onDuty: true, notes: "Expected delivery tomorrow morning.", updatedAt: Date.now() - 1000 * 60 * 48 },
  { id: "f6", medicine: "Ibuprofen 400mg", pharmacy: "Farmakeio Papadopoulou", city: "nicosia", status: "in", onDuty: false, notes: "", updatedAt: Date.now() - 1000 * 60 * 60 * 10 },
];

function loadReports() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedReports));
    return [...seedReports];
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [...seedReports];
  }
}

function saveReports(reports) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}

let reports = loadReports();
let activeCity = "all";
let searchTerm = "";
let sortMode = "updated";
let onDutyOnly = false;

const cityNames = {
  nicosia: "Nicosia",
  limassol: "Limassol",
  larnaca: "Larnaca",
  paphos: "Paphos",
  famagusta: "Famagusta area",
};

const statusLabels = { in: "In stock", low: "Low stock", out: "Out of stock" };

function timeAgo(ts) {
  const mins = Math.round((Date.now() - ts) / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function render() {
  const grid = document.getElementById("stockGrid");
  const empty = document.getElementById("emptyState");
  const countEl = document.getElementById("resultsCount");

  let filtered = reports.filter((r) => {
    const matchCity = activeCity === "all" || r.city === activeCity;
    const matchSearch = r.medicine.toLowerCase().includes(searchTerm) || r.pharmacy.toLowerCase().includes(searchTerm);
    const matchDuty = !onDutyOnly || r.onDuty;
    return matchCity && matchSearch && matchDuty;
  });

  if (sortMode === "name") filtered.sort((a, b) => a.medicine.localeCompare(b.medicine));
  else filtered.sort((a, b) => b.updatedAt - a.updatedAt);

  countEl.textContent = `${filtered.length} result${filtered.length === 1 ? "" : "s"}`;
  grid.innerHTML = "";
  empty.hidden = filtered.length !== 0;

  filtered.forEach((r) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <p class="card-title">${escapeHtml(r.medicine)}</p>
        <span class="status-pill status-${r.status}">${statusLabels[r.status]}</span>
      </div>
      <p class="card-pharmacy">${escapeHtml(r.pharmacy)} · ${cityNames[r.city]}</p>
      ${r.onDuty ? `<span class="onduty-badge">On duty today</span>` : ""}
      ${r.notes ? `<p class="card-notes">${escapeHtml(r.notes)}</p>` : ""}
      <div class="card-meta">
        <span>Community reported</span>
        <span>Updated ${timeAgo(r.updatedAt)}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

document.getElementById("city").addEventListener("change", (e) => {
  activeCity = e.target.value;
  render();
});

document.getElementById("searchInput").addEventListener("input", (e) => {
  searchTerm = e.target.value.toLowerCase();
  render();
});

document.getElementById("sortSelect").addEventListener("change", (e) => {
  sortMode = e.target.value;
  render();
});

document.getElementById("onDutyOnly").addEventListener("change", (e) => {
  onDutyOnly = e.target.checked;
  render();
});

const modalBackdrop = document.getElementById("modalBackdrop");
document.getElementById("openReportModal").addEventListener("click", () => {
  modalBackdrop.hidden = false;
});
document.getElementById("closeModal").addEventListener("click", () => {
  modalBackdrop.hidden = true;
});
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) modalBackdrop.hidden = true;
});

document.getElementById("reportForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newReport = {
    id: "f" + Date.now(),
    medicine: document.getElementById("fMedicine").value.trim(),
    pharmacy: document.getElementById("fPharmacy").value.trim(),
    city: document.getElementById("fCity").value,
    status: document.getElementById("fStatus").value,
    onDuty: document.getElementById("fOnDuty").checked,
    notes: document.getElementById("fNotes").value.trim(),
    updatedAt: Date.now(),
  };
  reports.unshift(newReport);
  saveReports(reports);
  e.target.reset();
  modalBackdrop.hidden = true;
  render();
});

render();
