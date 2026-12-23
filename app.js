// Apna Google Apps Script Web App URL
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycby8_UyEpzmV2XVz30tU4MsvQCWsrn1JtnqB_j4Nd8mnMUTfSKYU88u_GnFfY50_A1-1/exec";

const SAAVN_API = "https://saavn.sumit.co/api/search/songs";
const SUGGEST_API = "https://saavn.sumit.co/api/songs";
const AUDIUS_API = "https://api.audius.co/v1/tracks/search";
const LYRICS_API = "https://lrclib.net/api/search";
const FALLBACK_COVER = "https://via.placeholder.com/300/1a1a1a/ff6a00?text=RideBeats";

const SVG = {
  play: `<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  playLg: `<svg class="ic-lg" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  playSm: `<svg class="ic-sm" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
  pause: `<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`,
  pauseLg: `<svg class="ic-lg" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`,
  pauseSm: `<svg class="ic-sm" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`,
  heart: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  heartFill: `<svg class="ic" viewBox="0 0 24 24" fill="currentColor"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`,
  download: `<svg class="ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  downloadMd: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  checkSm: `<svg class="ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  checkMd: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  trash: `<svg class="ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>`,
  repeat: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/></svg>`,
  repeat1: `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/><path d="M11 10h1v4"/></svg>`,
  close: `<svg class="ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  eq: `<span class="eq-bars"><span></span><span></span><span></span></span>`
};

// ==========================================================
// IN-APP OFFLINE STORAGE (Browser IndexedDB — Zero Backend)
// ==========================================================

const OfflineDB = {
  dbName: "RideBeatsOfflineDB",
  storeName: "tracks",
  dbPromise: null,

  open() {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(this.dbName, 1);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(this.storeName)) {
          db.createObjectStore(this.storeName, { keyPath: "id" });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return this.dbPromise;
  },

  async saveTrack(record) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readwrite");
      tx.objectStore(this.storeName).put(record);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  },

  async getTrack(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readonly");
      const req = tx.objectStore(this.storeName).get(String(id));
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => reject(req.error);
    });
  },

  async getAllMeta() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readonly");
      const req = tx.objectStore(this.storeName).getAll();
      req.onsuccess = () => {
        const list = (req.result || [])
          .map((item) => ({
            id: String(item.id),
            title: item.title,
            artist: item.artist,
            mood: item.mood || "Offline",
            cover: item.coverDataUrl || item.cover || FALLBACK_COVER,
            audioUrl: item.audioUrl || "",
            sizeBytes: item.sizeBytes || (item.audioBlob ? item.audioBlob.size : 0),
            savedAt: item.savedAt || 0
          }))
          .sort((a, b) => b.savedAt - a.savedAt);
        resolve(list);
      };
      req.onerror = () => reject(req.error);
    });
  },

  async deleteTrack(id) {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readwrite");
      tx.objectStore(this.storeName).delete(String(id));
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  },

  async clearAll() {
    const db = await this.open();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(this.storeName, "readwrite");
      tx.objectStore(this.storeName).clear();
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error);
    });
  }
};

// State
let homeSongs = [];
let activeQueue = [];
let currentIndex = -1;
let isPlaying = false;
let isShuffle = false;
let repeatMode = "all"; // "off" | "all" | "one"
let speeds = [1, 1.25, 1.5, 0.75];
let speedIndex = 0;
let timerOptions = [0, 15, 30, 45];
let timerIndex = 0;
let sleepTimeout = null;
let isBikeMode = false;
let wakeLock = null;

let autoPlayEnabled = true;
let isFetchingUpNext = false;
let playedIds = new Set();
let playedBaseTitles = new Set();
let activePlayerTab = "player";
let syncedLyricsData = [];
let activeLyricIndex = -1;
let lyricsCache = new Map();

// Offline State
let offlineTracksCache = [];
let offlineIds = new Set();
let downloadingIds = new Set();
let activeAudioBlobUrl = null;

// DOM Refs
const regScreen = document.getElementById("register-screen");
const appScreen = document.getElementById("app-screen");
const regForm = document.getElementById("register-form");
const submitBtn = document.getElementById("submit-btn");
const formStatus = document.getElementById("form-status");
const welcomeText = document.getElementById("welcome-text");

const audio = document.getElementById("audio-player");
const miniPlayer = document.getElementById("mini-player");
const fullPlayer = document.getElementById("full-player");
const seekBar = document.getElementById("seek-bar");

// Storage & Utility Helpers
function getLikedSongs() {
  return JSON.parse(localStorage.getItem("ridebeats_liked") || "[]");
}

function saveLikedSongs(list) {
  localStorage.setItem("ridebeats_liked", JSON.stringify(list));
}

function isSongLiked(id) {
  return getLikedSongs().some((s) => String(s.id) === String(id));
}

function isSongOffline(id) {
  return offlineIds.has(String(id));
}

function formatMB(bytes = 0) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function blobToDataUrl(blob) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result || "");
    reader.onerror = () => resolve("");
    reader.readAsDataURL(blob);
  });
}

function cleanText(str = "") {
  const txt = document.createElement("textarea");
  txt.innerHTML = str;
  return txt.value;
}

function formatTime(sec) {
  if (!sec || isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.add("hidden"), 2200);
}

async function syncOfflineState() {
  try {
    offlineTracksCache = await OfflineDB.getAllMeta();
    offlineIds = new Set(offlineTracksCache.map((t) => String(t.id)));
  } catch (e) {
    offlineTracksCache = [];
    offlineIds = new Set();
  }
}

// ==========================================================
// 1. STARTUP & REGISTRATION
// ==========================================================

async function init() {
  updateRepeatUI();
  await syncOfflineState();
  renderLiked();
  renderDownloads();

  // Optional Service Worker registration for offline app launch
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }

  const savedUser = JSON.parse(localStorage.getItem("ridebeats_user") || "null");
  if (savedUser && savedUser.name) {
    showApp(savedUser.name);
    if (!navigator.onLine && offlineTracksCache.length > 0) {
      switchMainTab("downloads");
      showToast("Offline Mode: Saved songs ready!");
    } else {
      await loadFeaturedOrTrending();
    }
  }
}

function showApp(userName) {
  regScreen.classList.add("hidden");
  appScreen.classList.remove("hidden");
  welcomeText.textContent = `Welcome, ${userName}`;
}

regForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  formStatus.classList.remove("error");

  if (!SCRIPT_URL || SCRIPT_URL.includes("PASTE_YOUR_WEB_APP_URL")) {
    formStatus.classList.add("error");
    formStatus.textContent = "Pehle app.js mein apna Google Apps Script URL paste karo.";
    return;
  }

  submitBtn.disabled = true;
  formStatus.textContent = "Details save ho rahi hain...";

  const fd = new FormData(regForm);
  const userName = fd.get("name").trim();
  const payload = new URLSearchParams({
    action: "register",
    name: userName,
    phone: fd.get("phone").trim(),
    email: fd.get("email").trim(),
    mood: fd.get("mood")
  });

  try {
    const res = await fetch(SCRIPT_URL, { method: "POST", body: payload });
    const data = await res.json();
    if (data.status === "success") {
      localStorage.setItem("ridebeats_user", JSON.stringify({
        name: userName,
        mood: fd.get("mood")
      }));
      showApp(userName);
      await loadFeaturedOrTrending();
    } else {
      throw new Error(data.message || "Sheet error");
    }
  } catch (err) {
    formStatus.classList.add("error");
    formStatus.textContent = "Sheet mein save nahi hua. Deploy 'Anyone' check karo.";
    submitBtn.disabled = false;
  }
});

// ==========================================================
// 2. BOTTOM NAVIGATION & CHIPS
// ==========================================================

function switchMainTab(tab) {
  document.querySelectorAll(".nav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === tab);
  });
  document.querySelectorAll(".tab-content").forEach((c) => c.classList.add("hidden"));
  const target = document.getElementById(`tab-${tab}`);
  if (target) target.classList.remove("hidden");
  if (tab === "liked") renderLiked();
  if (tab === "downloads") renderDownloads();
}

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => switchMainTab(btn.dataset.tab));
});

function selectChip(el) {
  document.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  if (el) el.classList.add("active");
}

// ==========================================================
// 3. CATEGORIZED HOMEPAGE & DYNAMIC FRESH DISCOVERY ENGINE
// ==========================================================

const DISCOVERY_SHELVES = [
  {
    key: "trending",
    kicker: "HOT RIGHT NOW",
    title: "Trending Now",
    layout: "cards",
    queries: ["Trending Hindi", "Latest Bollywood Hits", "Top Hindi Songs", "Viral Bollywood", "New Hindi Releases"]
  },
  {
    key: "bike",
    kicker: "HIGHWAY VIBES",
    title: "Bike Ride Anthems",
    layout: "cards",
    queries: ["Bollywood road trip", "Hindi highway driving", "High energy Bollywood", "Car bass Hindi songs", "Punjabi car bass"]
  },
  {
    key: "punjabi",
    kicker: "FULL VOLUME",
    title: "Punjabi Bangers",
    layout: "cards",
    queries: ["Punjabi hits", "Karan Aujla hits", "Diljit Dosanjh top", "Sidhu Moose Wala", "AP Dhillon hits", "New Punjabi songs"]
  },
  {
    key: "lofi",
    kicker: "CHILL & CRUISE",
    title: "Late Night Lo-Fi",
    layout: "cards",
    queries: ["Hindi lofi", "Bollywood slowed reverb", "Arijit Singh unplugged", "Acoustic Hindi", "Late night Bollywood"]
  }
];

const TOP_ARTISTS = [
  { name: "Arijit Singh", query: "Arijit Singh hits" },
  { name: "Karan Aujla", query: "Karan Aujla" },
  { name: "Diljit Dosanjh", query: "Diljit Dosanjh" },
  { name: "Sidhu Moose Wala", query: "Sidhu Moose Wala" },
  { name: "AP Dhillon", query: "AP Dhillon" },
  { name: "Pritam", query: "Pritam hits" },
  { name: "Shreya Ghoshal", query: "Shreya Ghoshal hits" },
  { name: "Yo Yo Honey Singh", query: "Honey Singh hits" }
];

let shelfDataMap = {};
let lastRenderedShelves = [];
let allDiscoveredSongs = [];
let isRefreshingHome = false;

function setDynamicGreeting() {
  const hr = new Date().getHours();
  let label = "NIGHT RIDE VIBES";
  if (hr >= 5 && hr < 12) label = "GOOD MORNING • RIDE MODE";
  else if (hr >= 12 && hr < 17) label = "GOOD AFTERNOON • FRESH MIX";
  else if (hr >= 17 && hr < 21) label = "EVENING CRUISE";
  const el = document.getElementById("time-greeting");
  if (el) el.textContent = label;
}

function renderHomeSkeletons() {
  const container = document.getElementById("shelves-container");
  if (!container) return;
  const block = `
    <div class="shelf-block">
      <div class="shelf-header"><h3 style="color:#444;">Loading fresh tracks...</h3></div>
      <div class="shelf-row">
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
        <div class="skeleton-card"></div>
      </div>
    </div>
  `;
  container.innerHTML = block + block;
}

async function fetchCategoryTracks(queries, limit = 14) {
  const pickedQuery = queries[Math.floor(Math.random() * queries.length)];
  const randomPage = Math.random() < 0.55 ? 0 : 1;

  try {
    let res = await fetch(`${SAAVN_API}?query=${encodeURIComponent(pickedQuery)}&page=${randomPage}&limit=${limit}`);
    let json = await res.json();
    let results = json?.data?.results || [];

    if (!results.length && randomPage > 0) {
      res = await fetch(`${SAAVN_API}?query=${encodeURIComponent(pickedQuery)}&page=0&limit=${limit}`);
      json = await res.json();
      results = json?.data?.results || [];
    }

    const mapped = results.map(mapSaavnItem).filter((s) => s.audioUrl);
    return { queryUsed: pickedQuery, tracks: shuffleArray(mapped) };
  } catch (e) {
    try {
      const aRes = await fetch(`${AUDIUS_API}?query=${encodeURIComponent(pickedQuery)}&app_name=RideBeats`);
      const aJson = await aRes.json();
      const tracks = (aJson.data || []).slice(0, 10).map((t) => ({
        id: String(t.id),
        title: t.title,
        artist: t.user?.name || "Artist",
        mood: t.genre || "Online",
        cover: t.artwork?.["480x480"] || t.artwork?.["150x150"] || FALLBACK_COVER,
        audioUrl: `https://api.audius.co/v1/tracks/${t.id}/stream?app_name=RideBeats`
      }));
      return { queryUsed: pickedQuery, tracks: shuffleArray(tracks) };
    } catch (e2) {
      return { queryUsed: pickedQuery, tracks: [] };
    }
  }
}

async function hydrateArtistAvatars() {
  const jobs = TOP_ARTISTS.map(async (artist) => {
    if (artist.img) return artist;
    try {
      const res = await fetch(`${SAAVN_API}?query=${encodeURIComponent(artist.query)}&page=0&limit=1`);
      const json = await res.json();
      const first = json?.data?.results?.[0];
      artist.img = first?.image?.[first.image.length - 1]?.url || FALLBACK_COVER;
    } catch (e) {
      artist.img = FALLBACK_COVER;
    }
    return artist;
  });
  await Promise.allSettled(jobs);
}

async function loadFeaturedOrTrending(isManualRefresh = false) {
  if (isRefreshingHome) return;
  isRefreshingHome = true;

  setDynamicGreeting();
  const refreshBtn = document.getElementById("refresh-home-btn");
  if (refreshBtn) refreshBtn.classList.add("spinning");

  if (!Object.keys(shelfDataMap).length || isManualRefresh) {
    renderHomeSkeletons();
  }

  shelfDataMap = {};
  const seenTitlesGlobal = new Set();
  const renderedShelves = [];

  let featuredPromise = Promise.resolve([]);
  if (SCRIPT_URL && !SCRIPT_URL.includes("PASTE_YOUR_WEB_APP_URL")) {
    featuredPromise = fetch(`${SCRIPT_URL}?action=getFeatured`)
      .then((r) => r.json())
      .then((d) => (d.status === "success" && Array.isArray(d.songs) ? d.songs : []))
      .catch(() => []);
  }

  const categoryPromises = DISCOVERY_SHELVES.map((cat) => fetchCategoryTracks(cat.queries, 14));
  const [featuredSongs, ...catResults] = await Promise.all([featuredPromise, ...categoryPromises]);

  if (featuredSongs.length) {
    const shuffledFeat = shuffleArray(featuredSongs);
    shelfDataMap["featured"] = shuffledFeat;
    shuffledFeat.forEach((s) => seenTitlesGlobal.add(normalizeTitle(s.title)));
    renderedShelves.push({
      key: "featured",
      kicker: "CURATED BY ADMIN",
      title: "Admin Featured Bike Mix",
      layout: "cards",
      queryUsed: "Trending Hindi"
    });
  }

  const quickPickPool = [];
  DISCOVERY_SHELVES.forEach((cat, idx) => {
    const res = catResults[idx] || { queryUsed: cat.queries[0], tracks: [] };
    const uniqueTracks = [];
    for (const track of res.tracks) {
      const base = normalizeTitle(track.title);
      if (!base || seenTitlesGlobal.has(base)) continue;
      seenTitlesGlobal.add(base);
      uniqueTracks.push(track);
      if (uniqueTracks.length >= 10) break;
    }

    if (uniqueTracks.length) {
      shelfDataMap[cat.key] = uniqueTracks;
      quickPickPool.push(...uniqueTracks.slice(0, 3));
      renderedShelves.push({ ...cat, queryUsed: res.queryUsed });
    }
  });

  if (quickPickPool.length >= 4) {
    const qpTracks = shuffleArray(quickPickPool).slice(0, 8);
    shelfDataMap["quickpicks"] = qpTracks;
    const insertAt = featuredSongs.length ? 1 : 0;
    renderedShelves.splice(insertAt, 0, {
      key: "quickpicks",
      kicker: "START RADIO FROM A SONG",
      title: "Quick Picks",
      layout: "quickpicks"
    });
  }

  await hydrateArtistAvatars();

  const uniqueMap = new Map();
  Object.values(shelfDataMap).flat().forEach((s) => uniqueMap.set(s.id, s));
  allDiscoveredSongs = Array.from(uniqueMap.values());

  if (document.getElementById("search-results-view").classList.contains("hidden")) {
    homeSongs = [...allDiscoveredSongs];
  }

  lastRenderedShelves = renderedShelves;
  renderHomepageShelves(renderedShelves);

  if (refreshBtn) refreshBtn.classList.remove("spinning");
  isRefreshingHome = false;
  if (isManualRefresh) showToast("Fresh songs loaded!");
}

function refreshHomepage() {
  closeSearchView();
  loadFeaturedOrTrending(true);
}

function renderHomepageShelves(shelves = lastRenderedShelves) {
  const container = document.getElementById("shelves-container");
  if (!container) return;
  const cur = getCurrentSong();

  if (!shelves.length) {
    container.innerHTML = offlineTracksCache.length
      ? `<p class="sub-text">Internet offline lag raha hai. <button type="button" class="mini-btn" style="margin-left:8px;" onclick="switchMainTab('downloads')">Open Offline Downloads</button></p>`
      : "<p class='sub-text'>Songs load nahi ho paye. Fresh button dabakar dubara try karo.</p>";
    return;
  }

  let html = "";

  shelves.forEach((shelf, shelfIdx) => {
    const tracks = shelfDataMap[shelf.key] || [];
    if (!tracks.length) return;

    if (shelf.layout === "quickpicks") {
      html += `
        <div class="shelf-block">
          <div class="shelf-header">
            <div>
              <span class="shelf-sub">${shelf.kicker}</span>
              <h3>${shelf.title}</h3>
            </div>
          </div>
          <div class="quick-picks-grid">
            ${tracks.map((s, idx) => {
              const active = cur && cur.id === s.id;
              const saved = isSongOffline(s.id);
              const busy = downloadingIds.has(String(s.id));
              return `
                <div class="qp-card ${active ? "playing" : ""}" data-song-id="${s.id}" onclick="playShelfTrack('${shelf.key}', ${idx})">
                  <img src="${s.cover}" alt="cover" loading="lazy" />
                  <div class="qp-info">
                    <strong>${s.title}</strong>
                    <small>${s.artist}</small>
                  </div>
                  <button type="button" class="quick-icon ${saved ? "saved" : ""} ${busy ? "downloading" : ""}" onclick="event.stopPropagation(); downloadById('${s.id}')" aria-label="Save Offline">${saved ? SVG.checkSm : SVG.download}</button>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    } else {
      const safeQuery = (shelf.queryUsed || shelf.title).replace(/'/g, "");
      html += `
        <div class="shelf-block">
          <div class="shelf-header">
            <div>
              <span class="shelf-sub">${shelf.kicker}</span>
              <h3>${shelf.title}</h3>
            </div>
            <button type="button" class="shelf-more" onclick="searchSongs('${safeQuery}')">See all →</button>
          </div>
          <div class="shelf-row">
            ${tracks.map((s, idx) => {
              const active = cur && cur.id === s.id;
              return `
                <div class="shelf-card ${active ? "playing" : ""}" data-song-id="${s.id}" onclick="playShelfTrack('${shelf.key}', ${idx})">
                  <div class="shelf-thumb">
                    <img src="${s.cover}" alt="cover" loading="lazy" />
                    <span class="shelf-play-badge">${active && isPlaying ? SVG.pauseSm : SVG.playSm}</span>
                  </div>
                  <strong>${s.title}</strong>
                  <small>${s.artist}</small>
                </div>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }

    if (shelfIdx === 1) {
      html += `
        <div class="shelf-block">
          <div class="shelf-header">
            <div>
              <span class="shelf-sub">TAP TO EXPLORE</span>
              <h3>Top Artists</h3>
            </div>
          </div>
          <div class="shelf-row">
            ${TOP_ARTISTS.map((a) => `
              <div class="artist-card" onclick="searchSongs('${a.query.replace(/'/g, "")}')">
                <div class="artist-avatar">
                  <img src="${a.img || FALLBACK_COVER}" alt="${a.name}" loading="lazy" />
                </div>
                <span>${a.name}</span>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
  });

  container.innerHTML = html;
}

function playShelfTrack(shelfKey, idx) {
  const tracks = shelfDataMap[shelfKey] || [];
  const chosen = tracks[idx];
  if (!chosen) return;

  activeQueue = [chosen];
  document.getElementById("fp-source").textContent = isSongOffline(chosen.id) ? "Offline Saved" : "Smart Radio";
  playAtIndex(0);

  if (autoPlayEnabled && navigator.onLine) {
    fetchSmartUpNext(chosen, false);
  } else {
    tracks.forEach((t) => {
      if (!isDuplicateTrack(t, activeQueue)) activeQueue.push(t);
    });
    renderQueue();
  }
}

function updateShelfPlayingState() {
  const cur = getCurrentSong();
  document.querySelectorAll("[data-song-id]").forEach((el) => {
    const isThis = cur && el.dataset.songId === String(cur.id);
    el.classList.toggle("playing", Boolean(isThis));
    const badge = el.querySelector(".shelf-play-badge");
    if (badge) badge.innerHTML = isThis && isPlaying ? SVG.pauseSm : SVG.playSm;
  });
}

// Mobile Pull-to-Refresh gesture
let ptrStartY = 0;
let ptrTriggered = false;

window.addEventListener("touchstart", (e) => {
  if (
    window.scrollY === 0 &&
    !document.getElementById("tab-home").classList.contains("hidden") &&
    !fullPlayer.classList.contains("open")
  ) {
    ptrStartY = e.touches[0].clientY;
    ptrTriggered = false;
  } else {
    ptrStartY = 0;
  }
}, { passive: true });

window.addEventListener("touchmove", (e) => {
  if (!ptrStartY) return;
  const dist = e.touches[0].clientY - ptrStartY;
  if (dist > 85 && !ptrTriggered) {
    ptrTriggered = true;
    document.getElementById("ptr-indicator").classList.remove("hidden");
  }
}, { passive: true });

window.addEventListener("touchend", async () => {
  if (ptrTriggered) {
    ptrTriggered = false;
    ptrStartY = 0;
    await loadFeaturedOrTrending(true);
    document.getElementById("ptr-indicator").classList.add("hidden");
  }
});

// ==========================================================
// 4. SEARCH VIEW & ONLINE API SEARCH
// ==========================================================

function openSearchView(headingText) {
  document.getElementById("home-shelves-view").classList.add("hidden");
  document.getElementById("search-results-view").classList.remove("hidden");
  document.getElementById("clear-search-btn").classList.remove("hidden");
  document.getElementById("list-heading").textContent = headingText;
}

function closeSearchView() {
  document.getElementById("search-results-view").classList.add("hidden");
  document.getElementById("home-shelves-view").classList.remove("hidden");
  document.getElementById("clear-search-btn").classList.add("hidden");
  document.getElementById("search-input").value = "";
  homeSongs = [...allDiscoveredSongs];
  updateShelfPlayingState();
}

async function searchSongs(query = "Trending Hindi") {
  openSearchView(`Results for "${query}"`);
  const listEl = document.getElementById("song-list");
  listEl.innerHTML = "<p class='sub-text'>Online songs dhoondh rahe hain...</p>";

  try {
    const res = await fetch(`${SAAVN_API}?query=${encodeURIComponent(query)}&page=0&limit=20`);
    const json = await res.json();
    const results = json?.data?.results || [];

    if (!results.length) {
      listEl.innerHTML = "<p class='sub-text'>Koi song nahi mila. Kuch aur search karo.</p>";
      return;
    }

    const seen = new Set();
    homeSongs = results
      .map(mapSaavnItem)
      .filter((s) => {
        const base = normalizeTitle(s.title);
        if (!s.audioUrl || !base || seen.has(base)) return false;
        seen.add(base);
        return true;
      });

    renderHomeSongs();
  } catch (err) {
    try {
      const aRes = await fetch(`${AUDIUS_API}?query=${encodeURIComponent(query)}&app_name=RideBeats`);
      const aJson = await aRes.json();
      homeSongs = (aJson.data || []).slice(0, 15).map((t) => ({
        id: String(t.id),
        title: t.title,
        artist: t.user?.name || "Artist",
        mood: t.genre || "Online",
        cover: t.artwork?.["480x480"] || t.artwork?.["150x150"] || FALLBACK_COVER,
        audioUrl: `https://api.audius.co/v1/tracks/${t.id}/stream?app_name=RideBeats`
      }));
      renderHomeSongs();
    } catch (e2) {
      listEl.innerHTML = "<p class='sub-text'>Online API connect nahi ho payi.</p>";
    }
  }
}

document.getElementById("search-btn").addEventListener("click", () => {
  const q = document.getElementById("search-input").value.trim();
  if (q) searchSongs(q);
});

document.getElementById("search-input").addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const q = e.target.value.trim();
    if (q) searchSongs(q);
  }
});

// ==========================================================
// 5. RENDER LISTS (Search Results, Liked, In-App Downloads, Queue)
// ==========================================================

function getCurrentSong() {
  return activeQueue[currentIndex] || null;
}

function getAllKnownSongs() {
  const map = new Map();
  [...offlineTracksCache, ...allDiscoveredSongs, ...homeSongs, ...getLikedSongs(), ...activeQueue].forEach((s) => {
    if (s && s.id) map.set(String(s.id), s);
  });
  return Array.from(map.values());
}

function renderHomeSongs() {
  updateShelfPlayingState();
  const container = document.getElementById("song-list");
  if (!container) return;
  const cur = getCurrentSong();

  container.innerHTML = homeSongs.map((song, idx) => {
    const active = cur && cur.id === song.id;
    const liked = isSongLiked(song.id);
    const saved = isSongOffline(song.id);
    const busy = downloadingIds.has(String(song.id));
    return `
      <div class="song-card ${active ? "playing" : ""}" onclick="playFromSource('home', ${idx})">
        <img src="${song.cover}" alt="cover" loading="lazy" />
        <div class="song-info">
          <strong>${active && isPlaying ? SVG.eq : ""}${song.title}</strong>
          <small>${song.artist}${saved ? ` <span class="offline-pill-tag">Offline</span>` : ` • ${song.mood}`}</small>
        </div>
        <div class="card-actions">
          <button type="button" class="quick-icon ${liked ? "liked" : ""}" onclick="event.stopPropagation(); toggleLikeByObj('home', ${idx})" aria-label="Like">${liked ? SVG.heartFill : SVG.heart}</button>
          <button type="button" class="quick-icon ${saved ? "saved" : ""} ${busy ? "downloading" : ""}" onclick="event.stopPropagation(); downloadById('${song.id}')" aria-label="Save Offline">${saved ? SVG.checkSm : SVG.download}</button>
        </div>
      </div>
    `;
  }).join("") || "<p class='sub-text'>Koi song available nahi hai.</p>";
}

function renderLiked() {
  const likedSongs = getLikedSongs();
  const container = document.getElementById("liked-list");
  document.getElementById("liked-count").textContent = likedSongs.length;
  const cur = getCurrentSong();

  container.innerHTML = likedSongs.map((song, idx) => {
    const active = cur && cur.id === song.id;
    const saved = isSongOffline(song.id);
    const busy = downloadingIds.has(String(song.id));
    return `
      <div class="song-card ${active ? "playing" : ""}" onclick="playFromSource('liked', ${idx})">
        <img src="${song.cover}" alt="cover" loading="lazy" />
        <div class="song-info">
          <strong>${active && isPlaying ? SVG.eq : ""}${song.title}</strong>
          <small>${song.artist}${saved ? ` <span class="offline-pill-tag">Offline</span>` : ""}</small>
        </div>
        <div class="card-actions">
          <button type="button" class="quick-icon liked" onclick="event.stopPropagation(); toggleLikeByObj('liked', ${idx})" aria-label="Unlike">${SVG.heartFill}</button>
          <button type="button" class="quick-icon ${saved ? "saved" : ""} ${busy ? "downloading" : ""}" onclick="event.stopPropagation(); downloadById('${song.id}')" aria-label="Save Offline">${saved ? SVG.checkSm : SVG.download}</button>
        </div>
      </div>
    `;
  }).join("") || "<p class='sub-text'>Abhi tak koi song like nahi kiya hai.</p>";
}

function renderDownloads() {
  const container = document.getElementById("download-list");
  const statsBar = document.getElementById("offline-stats-bar");
  const countEl = document.getElementById("dl-count");
  const storageEl = document.getElementById("dl-storage-text");
  const cur = getCurrentSong();

  if (countEl) countEl.textContent = offlineTracksCache.length;

  if (!offlineTracksCache.length) {
    if (statsBar) statsBar.classList.add("hidden");
    container.innerHTML = `
      <p class="sub-text" style="text-align:center; padding: 28px 12px;">
        Abhi koi song in-app saved nahi hai.<br>
        Kisi bhi gaane ke download icon par tap karo — wo bina file manager mein gaye yahin offline save ho jayega.
      </p>
    `;
    return;
  }

  const totalBytes = offlineTracksCache.reduce((sum, t) => sum + (t.sizeBytes || 0), 0);
  if (statsBar) statsBar.classList.remove("hidden");
  if (storageEl) storageEl.textContent = `${formatMB(totalBytes)} used • ${offlineTracksCache.length} tracks`;

  container.innerHTML = offlineTracksCache.map((song, idx) => {
    const active = cur && cur.id === song.id;
    return `
      <div class="song-card ${active ? "playing" : ""}" onclick="playFromSource('downloads', ${idx})">
        <img src="${song.cover}" alt="cover" />
        <div class="song-info">
          <strong>${active && isPlaying ? SVG.eq : ""}${song.title}</strong>
          <small>${song.artist} • ${formatMB(song.sizeBytes)} <span class="offline-pill-tag">Offline</span></small>
        </div>
        <div class="card-actions">
          <button type="button" class="quick-icon danger-icon" onclick="event.stopPropagation(); deleteOfflineTrack('${song.id}')" aria-label="Remove Offline">${SVG.trash}</button>
        </div>
      </div>
    `;
  }).join("");
}

function renderQueue() {
  const list = document.getElementById("queue-list");
  document.getElementById("queue-count").textContent = activeQueue.length;

  list.innerHTML = activeQueue.map((song, idx) => `
    <div class="song-card ${idx === currentIndex ? "playing" : ""}" onclick="playAtIndex(${idx})">
      <img src="${song.cover}" alt="cover" />
      <div class="song-info">
        <strong>${idx === currentIndex && isPlaying ? SVG.eq : ""}${song.title}</strong>
        <small>${song.artist}${idx === currentIndex ? " • Playing Now" : ""}</small>
      </div>
      ${idx === currentIndex
        ? `<span class="mini-btn">Now</span>`
        : `<button type="button" class="queue-remove-btn" onclick="event.stopPropagation(); removeFromQueue(${idx})" aria-label="Remove">${SVG.close}</button>`
      }
    </div>
  `).join("") || "<p class='sub-text'>Queue khali hai.</p>";
}

// ==========================================================
// 6. SMART ALGORITHM (YT Music Style Deduplication + Radio)
// ==========================================================

function normalizeTitle(title = "") {
  return cleanText(title)
    .toLowerCase()
    .replace(/\(.*?\)|\[.*?\]/g, "")
    .replace(/[-–|].*?(remix|lofi|lo-fi|slowed|reverb|unplugged|live|version|mashup|cover|instrumental|dj).*/gi, "")
    .replace(/\b(feat\.?|ft\.?)\b.*/gi, "")
    .replace(/[^a-z0-9\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function mapSaavnItem(item) {
  const bestImg = item.image?.[item.image.length - 1]?.url || FALLBACK_COVER;
  const bestAudio =
    item.downloadUrl?.find((d) => d.quality === "320kbps")?.url ||
    item.downloadUrl?.find((d) => d.quality === "160kbps")?.url ||
    item.downloadUrl?.[item.downloadUrl.length - 1]?.url ||
    "";
  const artistNames =
    item.artists?.primary?.map((a) => a.name).join(", ") || "Unknown Artist";

  return {
    id: String(item.id),
    title: cleanText(item.name || ""),
    artist: cleanText(artistNames),
    mood: item.language || "Online",
    cover: bestImg,
    audioUrl: bestAudio
  };
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function isDuplicateTrack(song, existingQueue) {
  const base = normalizeTitle(song.title);
  if (!base || (!song.audioUrl && !isSongOffline(song.id))) return true;
  if (playedIds.has(song.id) || playedBaseTitles.has(base)) return true;
  return existingQueue.some((q) => q.id === song.id || normalizeTitle(q.title) === base);
}

async function fetchSmartUpNext(seedSong, isRefill = false) {
  if (!seedSong || !autoPlayEnabled || isFetchingUpNext || !navigator.onLine) return;
  isFetchingUpNext = true;

  const statusEl = document.getElementById("upnext-status");
  if (statusEl) statusEl.textContent = "Smart recommendations load ho rahe hain...";

  let candidates = [];

  try {
    const res = await fetch(`${SUGGEST_API}/${encodeURIComponent(seedSong.id)}/suggestions?limit=15`);
    const json = await res.json();
    const rawList = Array.isArray(json?.data) ? json.data : (json?.data?.results || []);
    candidates = rawList.map(mapSaavnItem).filter((s) => s.audioUrl);
  } catch (e) {}

  if (candidates.length < 6) {
    try {
      const primaryArtist = (seedSong.artist || "").split(",")[0].trim();
      const moodQuery = primaryArtist && primaryArtist !== "Unknown Artist"
        ? `${primaryArtist} top songs`
        : `${seedSong.mood || "Hindi"} trending hits`;
      const res2 = await fetch(`${SAAVN_API}?query=${encodeURIComponent(moodQuery)}&page=0&limit=18`);
      const json2 = await res2.json();
      const extra = (json2?.data?.results || []).map(mapSaavnItem).filter((s) => s.audioUrl);
      candidates = [...candidates, ...shuffleArray(extra)];
    } catch (e2) {}
  }

  const added = [];
  for (const track of candidates) {
    if (added.length >= 10) break;
    if (!isDuplicateTrack(track, [...activeQueue, ...added])) {
      added.push(track);
    }
  }

  if (!added.length && playedBaseTitles.size > 25) {
    playedIds.clear();
    playedBaseTitles.clear();
    playedIds.add(seedSong.id);
    playedBaseTitles.add(normalizeTitle(seedSong.title));
  }

  if (added.length) {
    activeQueue.push(...added);
    renderQueue();
    if (statusEl) {
      statusEl.textContent = isRefill
        ? `+${added.length} naye tracks auto-add kiye gaye`
        : `Based on "${seedSong.title}" • Zero duplicates`;
    }
  } else if (statusEl) {
    statusEl.textContent = "Smart Radio active";
  }

  isFetchingUpNext = false;
}

function toggleAutoplay() {
  autoPlayEnabled = !autoPlayEnabled;
  const btn = document.getElementById("autoplay-toggle-btn");
  btn.textContent = autoPlayEnabled ? "Autoplay: ON" : "Autoplay: OFF";
  btn.classList.toggle("active", autoPlayEnabled);
  showToast(autoPlayEnabled ? "Smart Autoplay ON" : "Smart Autoplay OFF");

  if (autoPlayEnabled && activeQueue.length - currentIndex <= 2 && getCurrentSong()) {
    fetchSmartUpNext(getCurrentSong(), true);
  }
}

function removeFromQueue(idx) {
  if (idx === currentIndex) {
    showToast("Chal raha song remove nahi hoga");
    return;
  }
  activeQueue.splice(idx, 1);
  if (idx < currentIndex) currentIndex--;
  renderQueue();
}

// ==========================================================
// 7. OFFLINE-FIRST PLAYBACK ENGINE
// ==========================================================

function playFromSource(source, idx) {
  if (source === "downloads") {
    if (!offlineTracksCache.length) return;
    activeQueue = [...offlineTracksCache];
    document.getElementById("fp-source").textContent = "Offline Downloads";
    playAtIndex(idx);
    return;
  }

  if (source === "liked") {
    activeQueue = [...getLikedSongs()];
    document.getElementById("fp-source").textContent = "Liked Playlist";
    playAtIndex(idx);
    return;
  }

  const chosen = homeSongs[idx];
  if (!chosen) return;

  activeQueue = [chosen];
  document.getElementById("fp-source").textContent = isSongOffline(chosen.id) ? "Offline Saved" : "Smart Radio";
  playAtIndex(0);

  if (autoPlayEnabled && navigator.onLine) {
    fetchSmartUpNext(chosen, false);
  } else {
    homeSongs.forEach((s) => {
      if (!isDuplicateTrack(s, activeQueue)) activeQueue.push(s);
    });
    renderQueue();
  }
}

function playAllOffline() {
  if (!offlineTracksCache.length) return;
  playFromSource("downloads", 0);
  openFullPlayer();
}

async function playAtIndex(idx) {
  if (!activeQueue[idx]) return;
  currentIndex = idx;
  const song = activeQueue[idx];

  playedIds.add(song.id);
  const base = normalizeTitle(song.title);
  if (base) playedBaseTitles.add(base);

  // Purana Blob URL release karo (memory clean rakhne ke liye)
  if (activeAudioBlobUrl) {
    URL.revokeObjectURL(activeAudioBlobUrl);
    activeAudioBlobUrl = null;
  }

  // Offline-First check: Agar app ke IndexedDB mein saved hai toh bina internet wahi se chalao
  let srcToPlay = song.audioUrl;
  let playingFromOffline = false;

  if (isSongOffline(song.id)) {
    try {
      const savedRec = await OfflineDB.getTrack(song.id);
      if (savedRec && savedRec.audioBlob) {
        activeAudioBlobUrl = URL.createObjectURL(savedRec.audioBlob);
        srcToPlay = activeAudioBlobUrl;
        playingFromOffline = true;
      }
    } catch (e) {}
  }

  if (!srcToPlay) {
    showToast("Audio unavailable offline");
    return;
  }

  if (playingFromOffline) {
    document.getElementById("fp-source").textContent = "Playing Offline";
  }

  audio.src = srcToPlay;
  audio.playbackRate = speeds[speedIndex];
  audio.play().catch(() => showToast("Tap Play to start audio"));
  isPlaying = true;
  syncSeekVisual(0);

  miniPlayer.classList.remove("hidden");
  updatePlayerUI();
  renderHomeSongs();
  renderLiked();
  renderDownloads();
  renderQueue();
  setupMediaSession(song);
  fetchLyricsForCurrent(false);

  if (autoPlayEnabled && navigator.onLine && !playingFromOffline && activeQueue.length - currentIndex <= 2) {
    fetchSmartUpNext(activeQueue[activeQueue.length - 1], true);
  }
}

function updatePlayerUI() {
  const song = getCurrentSong();
  if (!song) return;

  const cover = song.cover || FALLBACK_COVER;
  const liked = isSongLiked(song.id);
  const saved = isSongOffline(song.id);
  const busy = downloadingIds.has(String(song.id));

  // Mini Player
  document.getElementById("mini-cover").src = cover;
  document.getElementById("mini-title").textContent = song.title;
  document.getElementById("mini-artist").textContent = song.artist;
  document.getElementById("mini-play-btn").innerHTML = isPlaying ? SVG.pause : SVG.play;

  const miniLike = document.getElementById("mini-like-btn");
  miniLike.innerHTML = liked ? SVG.heartFill : SVG.heart;
  miniLike.classList.toggle("liked", liked);

  // Full Player + Dynamic Blurred Cover Backdrop
  document.getElementById("fp-cover").src = cover;
  document.getElementById("fp-bg-blur").style.backgroundImage = `url("${cover}")`;
  document.getElementById("fp-art-wrap").classList.toggle("is-playing", isPlaying);
  document.getElementById("fp-title").textContent = song.title;
  document.getElementById("fp-artist").textContent = song.artist;
  document.getElementById("fp-play-btn").innerHTML = isPlaying ? SVG.pauseLg : SVG.playLg;
  document.getElementById("lyrics-song-title").textContent = `${song.title} — ${song.artist}`;

  const fpLike = document.getElementById("fp-like-btn");
  fpLike.innerHTML = liked ? SVG.heartFill : SVG.heart;
  fpLike.classList.toggle("active", liked);

  const fpDl = document.getElementById("fp-dl-btn");
  fpDl.innerHTML = saved ? SVG.checkMd : SVG.downloadMd;
  fpDl.classList.toggle("saved", saved);
  fpDl.classList.toggle("downloading", busy);

  // Bike Mode
  document.getElementById("bike-title").textContent = song.title;
  document.getElementById("bike-artist").textContent = song.artist;
  document.getElementById("bike-play-btn").innerHTML = isPlaying
    ? `${SVG.pauseLg}<span>PAUSE</span>`
    : `${SVG.playLg}<span>PLAY</span>`;

  const bikeDl = document.getElementById("bike-dl-btn");
  if (bikeDl) {
    bikeDl.classList.toggle("saved", saved);
    bikeDl.innerHTML = saved
      ? `${SVG.checkMd}<span>Saved Offline in App</span>`
      : `${SVG.downloadMd}<span>Save Offline in App</span>`;
  }

  updateShelfPlayingState();
}

function togglePlay() {
  if (!audio.src) {
    if (homeSongs.length) playFromSource("home", 0);
    else if (offlineTracksCache.length) playFromSource("downloads", 0);
    return;
  }
  if (isPlaying) {
    audio.pause();
    isPlaying = false;
  } else {
    audio.play();
    isPlaying = true;
  }
  updatePlayerUI();
  renderHomeSongs();
  renderLiked();
  renderDownloads();
  renderQueue();
}

function playNext() {
  if (!activeQueue.length) return;
  if (isShuffle && activeQueue.length > 1) {
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * activeQueue.length);
    } while (nextIdx === currentIndex);
    playAtIndex(nextIdx);
    return;
  }
  const nextIdx = currentIndex + 1;
  if (nextIdx >= activeQueue.length) {
    if (repeatMode === "all") playAtIndex(0);
    else {
      audio.pause();
      isPlaying = false;
      updatePlayerUI();
    }
  } else {
    playAtIndex(nextIdx);
  }
}

function playPrev() {
  if (!activeQueue.length) return;
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  const prevIdx = (currentIndex - 1 + activeQueue.length) % activeQueue.length;
  playAtIndex(prevIdx);
}

audio.addEventListener("ended", () => {
  if (repeatMode === "one") {
    audio.currentTime = 0;
    audio.play();
  } else {
    playNext();
  }
});

// ==========================================================
// 8. DEDICATED LYRICS ENGINE (Synced LRC + Plain Fallback)
// ==========================================================

function parseLRC(lrcText = "") {
  const lines = [];
  const regex = /\[(\d{2}):(\d{2})(?:\.(\d{2,3}))?\]\s*(.*)/;
  lrcText.split("\n").forEach((raw) => {
    const m = raw.match(regex);
    if (!m) return;
    const mins = parseInt(m[1], 10);
    const secs = parseInt(m[2], 10);
    const ms = m[3] ? parseInt(m[3].padEnd(3, "0"), 10) : 0;
    const text = m[4].trim();
    if (text) lines.push({ time: mins * 60 + secs + ms / 1000, text });
  });
  return lines;
}

async function fetchLyricsForCurrent(forceRefresh = false) {
  const song = getCurrentSong();
  if (!song) return;

  const box = document.getElementById("lyrics-box");
  const badge = document.getElementById("lyrics-mode-badge");
  const cleanTitle = normalizeTitle(song.title);
  const primaryArtist = (song.artist || "").split(",")[0].trim();

  syncedLyricsData = [];
  activeLyricIndex = -1;

  if (!forceRefresh && lyricsCache.has(song.id)) {
    renderLyricsData(lyricsCache.get(song.id));
    return;
  }

  if (!navigator.onLine) {
    badge.textContent = "Offline Mode";
    box.innerHTML = "<p class='lyrics-empty'>Internet off hai — audio offline chalega, lyrics online hone par milengi.</p>";
    return;
  }

  badge.textContent = "Searching lyrics...";
  box.innerHTML = "<p class='lyrics-empty'>Lyrics dhoondh rahe hain...</p>";

  try {
    let res = await fetch(
      `${LYRICS_API}?track_name=${encodeURIComponent(cleanTitle)}&artist_name=${encodeURIComponent(primaryArtist)}`
    );
    let results = await res.json();

    if (!Array.isArray(results) || !results.length) {
      res = await fetch(`${LYRICS_API}?q=${encodeURIComponent(cleanTitle)}`);
      results = await res.json();
    }

    const best =
      (Array.isArray(results) && results.find((r) => r.syncedLyrics)) ||
      (Array.isArray(results) && results.find((r) => r.plainLyrics)) ||
      null;

    lyricsCache.set(song.id, best);
    if (getCurrentSong()?.id === song.id) {
      renderLyricsData(best);
    }
  } catch (err) {
    badge.textContent = "Lyrics unavailable";
    box.innerHTML = "<p class='lyrics-empty'>Lyrics server connect nahi ho paya. Niche search bar se try karo.</p>";
  }
}

async function manualSearchLyrics() {
  const input = document.getElementById("manual-lyrics-input");
  const q = input.value.trim();
  if (!q) return;

  const box = document.getElementById("lyrics-box");
  const badge = document.getElementById("lyrics-mode-badge");
  badge.textContent = `Searching "${q}"...`;
  box.innerHTML = "<p class='lyrics-empty'>Lyrics search ho rahi hain...</p>";

  try {
    const res = await fetch(`${LYRICS_API}?q=${encodeURIComponent(q)}`);
    const results = await res.json();
    const best =
      (Array.isArray(results) && results.find((r) => r.syncedLyrics)) ||
      (Array.isArray(results) && results.find((r) => r.plainLyrics)) ||
      null;

    if (getCurrentSong()) lyricsCache.set(getCurrentSong().id, best);
    renderLyricsData(best);
  } catch (e) {
    badge.textContent = "Error";
    box.innerHTML = "<p class='lyrics-empty'>Search fail ho gaya.</p>";
  }
}

document.getElementById("manual-lyrics-input").addEventListener("keypress", (e) => {
  if (e.key === "Enter") manualSearchLyrics();
});

function renderLyricsData(data) {
  const box = document.getElementById("lyrics-box");
  const badge = document.getElementById("lyrics-mode-badge");
  syncedLyricsData = [];
  activeLyricIndex = -1;

  if (!data) {
    badge.textContent = "Not Found";
    box.innerHTML = "<p class='lyrics-empty'>Is song ki lyrics auto-match nahi hui.<br>Niche song ka simple naam likh kar Find dabao.</p>";
    return;
  }

  if (data.syncedLyrics) {
    syncedLyricsData = parseLRC(data.syncedLyrics);
    if (syncedLyricsData.length) {
      badge.textContent = "Live Synced Lyrics • Line par tap karke seek karo";
      box.innerHTML = syncedLyricsData
        .map((line, i) => `<p class="lyric-line" id="lyric-${i}" onclick="seekToLyric(${line.time})">${line.text}</p>`)
        .join("");
      syncLyricsHighlight(audio.currentTime);
      return;
    }
  }

  if (data.plainLyrics) {
    badge.textContent = "Plain Lyrics";
    box.innerHTML = `<div class="lyric-plain">${data.plainLyrics.replace(/</g, "&lt;")}</div>`;
  }
}

function seekToLyric(timeSec) {
  audio.currentTime = timeSec;
  if (!isPlaying) togglePlay();
  syncLyricsHighlight(timeSec);
}

function syncLyricsHighlight(currentTime) {
  if (!syncedLyricsData.length) return;

  let foundIdx = -1;
  for (let i = 0; i < syncedLyricsData.length; i++) {
    if (currentTime + 0.25 >= syncedLyricsData[i].time) {
      foundIdx = i;
    } else {
      break;
    }
  }

  if (foundIdx === activeLyricIndex) return;

  if (activeLyricIndex >= 0) {
    const prevEl = document.getElementById(`lyric-${activeLyricIndex}`);
    if (prevEl) prevEl.classList.remove("active");
  }

  activeLyricIndex = foundIdx;
  if (foundIdx >= 0) {
    const currEl = document.getElementById(`lyric-${foundIdx}`);
    if (currEl) {
      currEl.classList.add("active");
      if (activePlayerTab === "lyrics" && fullPlayer.classList.contains("open")) {
        currEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }
}

// ==========================================================
// 9. SEEK, TABS, BIKE MODE, LIKE, IN-APP DOWNLOADS & GESTURES
// ==========================================================

function syncSeekVisual(pct) {
  seekBar.style.setProperty("--seek-pct", `${pct}%`);
}

audio.addEventListener("timeupdate", () => {
  const cur = audio.currentTime;
  const dur = audio.duration;
  document.getElementById("curr-time").textContent = formatTime(cur);
  if (dur) {
    const pct = (cur / dur) * 100;
    document.getElementById("total-time").textContent = formatTime(dur);
    seekBar.value = pct;
    syncSeekVisual(pct);
    document.getElementById("mini-progress-fill").style.width = `${pct}%`;
  }
  syncLyricsHighlight(cur);
});

seekBar.addEventListener("input", () => {
  syncSeekVisual(seekBar.value);
  if (audio.duration) {
    audio.currentTime = (seekBar.value / 100) * audio.duration;
  }
});

function seekBy(seconds) {
  if (!audio.duration) return;
  audio.currentTime = Math.max(0, Math.min(audio.duration, audio.currentTime + seconds));
  showToast(seconds > 0 ? `+${seconds}s` : `${seconds}s`);
}

function switchPlayerTab(tabName) {
  activePlayerTab = tabName;
  if (isBikeMode) toggleBikeMode();

  document.querySelectorAll(".seg-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.fptab === tabName);
  });

  document.getElementById("fp-tab-player").classList.toggle("hidden", tabName !== "player");
  document.getElementById("fp-tab-lyrics").classList.toggle("hidden", tabName !== "lyrics");
  document.getElementById("fp-tab-upnext").classList.toggle("hidden", tabName !== "upnext");

  if (tabName === "lyrics" && activeLyricIndex >= 0) {
    const currEl = document.getElementById(`lyric-${activeLyricIndex}`);
    if (currEl) currEl.scrollIntoView({ behavior: "smooth", block: "center" });
  }
  if (tabName === "upnext") renderQueue();
}

function toggleShuffle() {
  isShuffle = !isShuffle;
  document.getElementById("shuffle-btn").classList.toggle("active", isShuffle);
  showToast(isShuffle ? "Shuffle ON" : "Shuffle OFF");
}

function cycleRepeat() {
  const order = ["all", "one", "off"];
  repeatMode = order[(order.indexOf(repeatMode) + 1) % order.length];
  updateRepeatUI();
  const labels = { all: "Repeat All", one: "Repeat Current Song", off: "Repeat OFF" };
  showToast(labels[repeatMode]);
}

function updateRepeatUI() {
  const btn = document.getElementById("repeat-btn");
  btn.classList.toggle("active", repeatMode !== "off");
  btn.innerHTML = repeatMode === "one" ? SVG.repeat1 : SVG.repeat;
}

function cycleSpeed() {
  speedIndex = (speedIndex + 1) % speeds.length;
  const rate = speeds[speedIndex];
  audio.playbackRate = rate;
  const btn = document.getElementById("speed-btn");
  btn.textContent = `${rate}x`;
  btn.classList.toggle("active", rate !== 1);
  showToast(`Speed: ${rate}x`);
}

function cycleTimer() {
  clearTimeout(sleepTimeout);
  timerIndex = (timerIndex + 1) % timerOptions.length;
  const mins = timerOptions[timerIndex];
  const btn = document.getElementById("timer-btn");

  if (mins === 0) {
    btn.textContent = "Timer";
    btn.classList.remove("active");
    showToast("Sleep Timer OFF");
    return;
  }

  btn.textContent = `${mins}m`;
  btn.classList.add("active");
  showToast(`Music ${mins} min baad ruk jayega`);

  sleepTimeout = setTimeout(() => {
    audio.pause();
    isPlaying = false;
    timerIndex = 0;
    btn.textContent = "Timer";
    btn.classList.remove("active");
    updatePlayerUI();
    showToast("Sleep Timer complete");
  }, mins * 60 * 1000);
}

async function toggleBikeMode() {
  isBikeMode = !isBikeMode;
  document.getElementById("bike-mode-btn").classList.toggle("active", isBikeMode);
  document.getElementById("fp-tab-bar").classList.toggle("hidden", isBikeMode);
  document.getElementById("fp-bike-view").classList.toggle("hidden", !isBikeMode);

  if (isBikeMode) {
    document.getElementById("fp-tab-player").classList.add("hidden");
    document.getElementById("fp-tab-lyrics").classList.add("hidden");
    document.getElementById("fp-tab-upnext").classList.add("hidden");
  } else {
    document.getElementById("fp-tab-player").classList.toggle("hidden", activePlayerTab !== "player");
    document.getElementById("fp-tab-lyrics").classList.toggle("hidden", activePlayerTab !== "lyrics");
    document.getElementById("fp-tab-upnext").classList.toggle("hidden", activePlayerTab !== "upnext");
  }

  try {
    if (isBikeMode && "wakeLock" in navigator) {
      wakeLock = await navigator.wakeLock.request("screen");
    } else if (!isBikeMode && wakeLock) {
      await wakeLock.release();
      wakeLock = null;
    }
  } catch (e) {}

  showToast(isBikeMode ? "Bike Mode ON" : "Bike Mode OFF");
}

function openFullPlayer() {
  if (!getCurrentSong()) return;
  fullPlayer.classList.add("open");
  fullPlayer.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeFullPlayer() {
  fullPlayer.classList.remove("open");
  fullPlayer.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Swipe-down on Full Player header / handle to minimize
let fpTouchY = 0;
["fp-header", "fp-drag-handle"].forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener("touchstart", (e) => {
    fpTouchY = e.touches[0].clientY;
  }, { passive: true });
  el.addEventListener("touchend", (e) => {
    if (e.changedTouches[0].clientY - fpTouchY > 60) closeFullPlayer();
    fpTouchY = 0;
  }, { passive: true });
});

function toggleLikeSong(song) {
  if (!song) return;
  let liked = getLikedSongs();
  const exists = liked.some((s) => String(s.id) === String(song.id));

  if (exists) {
    liked = liked.filter((s) => String(s.id) !== String(song.id));
    showToast("Liked se hata diya");
  } else {
    liked.unshift(song);
    showToast("Liked Songs mein save ho gaya");
  }

  saveLikedSongs(liked);
  updatePlayerUI();
  renderHomeSongs();
  renderLiked();
}

function toggleLikeCurrent() {
  toggleLikeSong(getCurrentSong());
}

function toggleLikeByObj(source, idx) {
  const list = source === "home" ? homeSongs : getLikedSongs();
  toggleLikeSong(list[idx]);
}

function refreshAllDownloadIcons() {
  updatePlayerUI();
  renderHomepageShelves();
  renderHomeSongs();
  renderLiked();
  renderDownloads();
}

// In-App Save to IndexedDB (Zero File Manager Download)
async function downloadSongObj(song) {
  if (!song || !song.audioUrl) return;
  const id = String(song.id);

  if (isSongOffline(id)) {
    showToast("Ye song pehle se Downloads tab mein saved hai");
    return;
  }
  if (downloadingIds.has(id)) return;

  downloadingIds.add(id);
  refreshAllDownloadIcons();
  showToast(`Saving offline: ${song.title}...`);

  try {
    const res = await fetch(song.audioUrl);
    if (!res.ok) throw new Error("Audio fetch failed");
    const audioBlob = await res.blob();

    // Cover image bhi offline ke liye cache karne ki koshish (fail ho toh URL fallback)
    let coverDataUrl = "";
    if (song.cover) {
      try {
        const imgRes = await fetch(song.cover);
        if (imgRes.ok) {
          const imgBlob = await imgRes.blob();
          coverDataUrl = await blobToDataUrl(imgBlob);
        }
      } catch (e) {}
    }

    await OfflineDB.saveTrack({
      id,
      title: song.title,
      artist: song.artist,
      mood: song.mood || "Offline",
      cover: song.cover || FALLBACK_COVER,
      coverDataUrl,
      audioUrl: song.audioUrl,
      audioBlob,
      sizeBytes: audioBlob.size,
      savedAt: Date.now()
    });

    await syncOfflineState();
    showToast(`Saved in app (${formatMB(audioBlob.size)})`);
  } catch (err) {
    showToast("Offline save fail hua — internet ya CORS check karo");
  } finally {
    downloadingIds.delete(id);
    refreshAllDownloadIcons();
  }
}

async function deleteOfflineTrack(id) {
  await OfflineDB.deleteTrack(id);
  await syncOfflineState();
  refreshAllDownloadIcons();
  showToast("Offline storage se hata diya");
}

async function clearAllOffline() {
  if (!offlineTracksCache.length) return;
  if (!confirm("Saare in-app offline songs delete karne hain?")) return;
  await OfflineDB.clearAll();
  await syncOfflineState();
  refreshAllDownloadIcons();
  showToast("Saare offline downloads clear ho gaye");
}

function downloadCurrent() {
  downloadSongObj(getCurrentSong());
}

function downloadById(id) {
  const song = getAllKnownSongs().find((s) => String(s.id) === String(id));
  downloadSongObj(song);
}

function setupMediaSession(song) {
  if (!("mediaSession" in navigator)) return;
  navigator.mediaSession.metadata = new MediaMetadata({
    title: song.title,
    artist: song.artist,
    album: "RideBeats",
    artwork: [{ src: song.cover || FALLBACK_COVER, sizes: "500x500", type: "image/jpeg" }]
  });
  navigator.mediaSession.setActionHandler("play", () => togglePlay());
  navigator.mediaSession.setActionHandler("pause", () => togglePlay());
  navigator.mediaSession.setActionHandler("previoustrack", () => playPrev());
  navigator.mediaSession.setActionHandler("nexttrack", () => playNext());
  navigator.mediaSession.setActionHandler("seekbackward", () => seekBy(-10));
  navigator.mediaSession.setActionHandler("seekforward", () => seekBy(10));
}

init();
