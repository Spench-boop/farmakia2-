const STORAGE_KEY = "swapcy_listings_v1";

const seedListings = [
  { id: "s1", title: "Calculus textbook, 2nd edition", category: "books", price: 15, seller: "Maria", campus: "ucy", desc: "Barely used, all pages intact. Pickup near main campus.", createdAt: Date.now() - 1000 * 60 * 60 * 2 },
  { id: "s2", title: "Bike, needs a new back tyre", category: "transport", price: 45, seller: "Kostas", campus: "ucy", desc: "Rides fine otherwise. Great for getting around Engomi.", createdAt: Date.now() - 1000 * 60 * 60 * 20 },
  { id: "s3", title: "Maths tutoring, grade 10-12", category: "tutoring", price: 10, seller: "Elena", campus: "cut", desc: "Online or in person, Limassol area. First session free.", createdAt: Date.now() - 1000 * 60 * 30 },
  { id: "s4", title: "Mini fridge, dorm size", category: "dorm", price: 35, seller: "Andreas", campus: "uclan", desc: "Works perfectly, moving out end of month so need it gone.", createdAt: Date.now() - 1000 * 60 * 60 * 5 },
  { id: "s5", title: "Organic Chemistry textbook", category: "books", price: 20, seller: "Sofia", campus: "cut", desc: "Some highlighting in chapters 1-3, rest is clean.", createdAt: Date.now() - 1000 * 60 * 60 * 40 },
  { id: "s6", title: "English essay editing / proofreading", category: "tutoring", price: 8, seller: "Nick", campus: "frederick", desc: "Fast turnaround, native-level English.", createdAt: Date.now() - 1000 * 60 * 10 },
];

function loadListings() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedListings));
    return [...seedListings];
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [...seedListings];
  }
}

function saveListings(listings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(listings));
}

let listings = loadListings();
let activeCategory = "all";
let activeCampus = "all";
let searchTerm = "";
let sortMode = "newest";

const campusNames = {
  ucy: "UCY, Nicosia",
  uclan: "UCLan, Larnaca",
  cut: "CUT, Limassol",
  frederick: "Frederick, Nicosia",
};

const categoryLabels = {
  books: "Books",
  dorm: "Dorm gear",
  transport: "Transport",
  tutoring: "Tutoring",
};

function timeAgo(ts) {
  const diffMs = Date.now() - ts;
  const mins = Math.round(diffMs / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  return `${days}d ago`;
}

function render() {
  const grid = document.getElementById("listingsGrid");
  const empty = document.getElementById("emptyState");
  const countEl = document.getElementById("resultsCount");

  let filtered = listings.filter((l) => {
    const matchCat = activeCategory === "all" || l.category === activeCategory;
    const matchCampus = activeCampus === "all" || l.campus === activeCampus;
    const matchSearch = l.title.toLowerCase().includes(searchTerm) || l.desc.toLowerCase().includes(searchTerm);
    return matchCat && matchCampus && matchSearch;
  });

  if (sortMode === "price-low") filtered.sort((a, b) => a.price - b.price);
  else if (sortMode === "price-high") filtered.sort((a, b) => b.price - a.price);
  else filtered.sort((a, b) => b.createdAt - a.createdAt);

  countEl.textContent = `${filtered.length} listing${filtered.length === 1 ? "" : "s"}`;

  grid.innerHTML = "";
  empty.hidden = filtered.length !== 0;

  filtered.forEach((l) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <span class="tag tag-${l.category}">${categoryLabels[l.category]}</span>
      <div class="card-top">
        <p class="card-title">${escapeHtml(l.title)}</p>
        <span class="card-price">€${l.price}</span>
      </div>
      <p class="card-desc">${escapeHtml(l.desc || "")}</p>
      <div class="card-meta">
        <span>${escapeHtml(l.seller)} · ${campusNames[l.campus]}</span>
        <span>${timeAgo(l.createdAt)}</span>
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

document.getElementById("categoryChips").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  btn.classList.add("active");
  activeCategory = btn.dataset.cat;
  render();
});

document.getElementById("campus").addEventListener("change", (e) => {
  activeCampus = e.target.value;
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

const modalBackdrop = document.getElementById("modalBackdrop");
document.getElementById("openPostModal").addEventListener("click", () => {
  modalBackdrop.hidden = false;
});
document.getElementById("closeModal").addEventListener("click", () => {
  modalBackdrop.hidden = true;
});
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) modalBackdrop.hidden = true;
});

document.getElementById("postForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const newListing = {
    id: "s" + Date.now(),
    title: document.getElementById("fTitle").value.trim(),
    category: document.getElementById("fCategory").value,
    price: parseFloat(document.getElementById("fPrice").value) || 0,
    seller: document.getElementById("fSeller").value.trim(),
    campus: document.getElementById("fCampus").value,
    desc: document.getElementById("fDesc").value.trim(),
    createdAt: Date.now(),
  };
  listings.unshift(newListing);
  saveListings(listings);
  e.target.reset();
  modalBackdrop.hidden = true;
  render();
});

render();
