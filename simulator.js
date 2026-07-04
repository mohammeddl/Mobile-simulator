// ---------- Elements ----------
const urlInput = document.getElementById("urlInput");
const goBtn = document.getElementById("goBtn");
const reloadBtn = document.getElementById("reloadBtn");
const rotateBtn = document.getElementById("rotateBtn");
const zoomSelect = document.getElementById("zoomSelect");
const shotBtn = document.getElementById("shotBtn");
const stage = document.getElementById("stage");
const stageInner = document.getElementById("stageInner");
const deviceWrap = document.getElementById("deviceWrap");
const deviceEl = document.getElementById("device");
const screenFrame = document.getElementById("screen");
const deviceLabel = document.getElementById("deviceLabel");
const sidebar = document.getElementById("sidebar");
const themeBtn = document.getElementById("themeBtn");

// ---------- State ----------
let currentDevice = DEVICES[0];
let landscape = false;

// ---------- Sidebar: device grid grouped by category ----------
function shortName(d) {
  // Compact label for the 5-column grid; the tooltip keeps the full name
  return d.name.replace(/^(iPhone|Google|Samsung|MacBook)\s+/, "");
}

function viewHeightOf(d) {
  // Height the website sees, derived from the mockup screen's aspect ratio
  return Math.round(d.screenH / (d.screenW / d.viewW));
}

function buildSidebar() {
  const categories = [];
  DEVICES.forEach((d) => {
    if (!categories.includes(d.category)) categories.push(d.category);
  });

  categories.forEach((cat) => {
    const h = document.createElement("h3");
    h.textContent = cat;
    sidebar.appendChild(h);

    const grid = document.createElement("div");
    grid.className = "device-grid";

    DEVICES.filter((d) => d.category === cat).forEach((d) => {
      const btn = document.createElement("button");
      btn.className = "device-btn";
      btn.dataset.id = d.id;
      btn.title = `${d.name} — ${d.viewW} × ${viewHeightOf(d)}`;
      btn.innerHTML = `<span class="d-name">${shortName(d)}</span>`;
      btn.addEventListener("click", () => selectDevice(d));
      grid.appendChild(btn);
    });

    sidebar.appendChild(grid);
  });
}

function selectDevice(d) {
  currentDevice = d;
  localStorage.setItem("device", d.id);
  if (d.type === "laptop") landscape = false; // laptops have no rotation
  applyDevice();
  // pop-in animation on device switch
  gsap.fromTo(deviceWrap,
    { opacity: 0, scale: 0.94, y: 14 },
    { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: "power3.out", clearProps: "transform,opacity" }
  );
  gsap.fromTo(deviceLabel,
    { opacity: 0, y: 6 },
    { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "all" }
  );
}

function markActive() {
  sidebar.querySelectorAll(".device-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.id === currentDevice.id);
  });
}

// ---------- Theme (dark / light) ----------
document.documentElement.dataset.theme = localStorage.getItem("theme") || "dark";

themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  localStorage.setItem("theme", next);
  gsap.fromTo(themeBtn,
    { rotate: -90, scale: 0.6 },
    { rotate: 0, scale: 1, duration: 0.5, ease: "back.out(2)", clearProps: "transform" }
  );
});

// ---------- Init ----------
buildSidebar();

const savedDevice = localStorage.getItem("device");
if (savedDevice && DEVICES.some((d) => d.id === savedDevice)) {
  currentDevice = DEVICES.find((d) => d.id === savedDevice);
}
landscape = localStorage.getItem("landscape") === "1" && currentDevice.type !== "laptop";
zoomSelect.value = localStorage.getItem("zoom") || "fit";

// Load the URL passed from the toolbar click
const params = new URLSearchParams(location.search);
const startUrl = params.get("url") || "https://www.google.com";
urlInput.value = startUrl;
screenFrame.src = startUrl;

applyDevice();

// ---------- Entrance animations ----------
gsap.from("#toolbar > *", {
  y: -14, opacity: 0, duration: 0.45, stagger: 0.05, ease: "power2.out", clearProps: "all"
});
gsap.from(".device-btn", {
  y: 14, opacity: 0, duration: 0.4, stagger: 0.012, ease: "power2.out", clearProps: "all"
});
gsap.from("#sidebar h3", {
  x: 10, opacity: 0, duration: 0.4, stagger: 0.06, ease: "power2.out", clearProps: "all"
});
gsap.from(deviceWrap, {
  y: 30, opacity: 0, scale: 0.92, duration: 0.7, ease: "back.out(1.3)", clearProps: "transform,opacity"
});

// ---------- Device rendering ----------
function applyDevice() {
  const d = currentDevice;
  const isLaptop = d.type === "laptop";
  const rotated = landscape && !isLaptop;

  // scale between the real viewport the site sees and the mockup's screen box
  const s = d.screenW / d.viewW;
  const viewH = viewHeightOf(d);

  deviceEl.className = "device " + d.frameClass;
  deviceWrap.classList.toggle("rotated", rotated);

  if (rotated) {
    // the mockup is rotated -90°; the page inside is counter-rotated to stay upright
    screenFrame.style.width = viewH + "px";
    screenFrame.style.height = d.viewW + "px";
    screenFrame.style.transform =
      `rotate(90deg) translateY(-${d.viewW * s}px) scale(${s})`;
  } else {
    screenFrame.style.width = d.viewW + "px";
    screenFrame.style.height = viewH + "px";
    screenFrame.style.transform = `scale(${s})`;
  }

  // size the wrapper to the mockup's (possibly rotated) bounding box
  const fw = deviceEl.offsetWidth;
  const fh = deviceEl.offsetHeight;
  deviceWrap.style.width = (rotated ? fh : fw) + "px";
  deviceWrap.style.height = (rotated ? fw : fh) + "px";

  const vw = rotated ? viewH : d.viewW;
  const vh = rotated ? d.viewW : viewH;
  const orientation = isLaptop ? "" : rotated ? " · landscape" : " · portrait";
  deviceLabel.textContent = `${d.name} — ${vw}×${vh}${orientation}`;

  rotateBtn.style.display = isLaptop ? "none" : "";

  markActive();
  applyZoom();
}

function applyZoom() {
  const value = zoomSelect.value;
  let scale;
  if (value === "fit") {
    // Leave some breathing room around the device
    const availW = stage.clientWidth - 60;
    const availH = stage.clientHeight - 110;
    scale = Math.min(availW / deviceWrap.offsetWidth, availH / deviceWrap.offsetHeight, 1);
  } else {
    scale = parseFloat(value);
  }
  stageInner.style.transform = `scale(${scale})`;
}

// ---------- Controls ----------
rotateBtn.addEventListener("click", () => {
  landscape = !landscape;
  localStorage.setItem("landscape", landscape ? "1" : "0");
  applyDevice();
  gsap.fromTo(deviceWrap,
    { rotation: landscape ? 8 : -8, opacity: 0.4, scale: 0.96 },
    { rotation: 0, opacity: 1, scale: 1, duration: 0.55, ease: "power3.out", clearProps: "transform,opacity" }
  );
});

zoomSelect.addEventListener("change", () => {
  localStorage.setItem("zoom", zoomSelect.value);
  applyZoom();
});

window.addEventListener("resize", () => {
  if (zoomSelect.value === "fit") applyZoom();
});

function loadUrl() {
  let url = urlInput.value.trim();
  if (!url) return;
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;
  urlInput.value = url;
  screenFrame.src = url;
}

goBtn.addEventListener("click", loadUrl);
urlInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") loadUrl();
});

reloadBtn.addEventListener("click", () => {
  // Re-assign src to force a reload of the framed site
  screenFrame.src = screenFrame.src;
});

// ---------- Screenshot ----------
shotBtn.addEventListener("click", async () => {
  try {
    const dataUrl = await chrome.tabs.captureVisibleTab(null, { format: "png" });
    const rect = screenFrame.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;

    const img = new Image();
    img.onload = () => {
      // Crop the capture to just the device screen (clipped to the visible area)
      const sx = Math.max(rect.left, 0) * dpr;
      const sy = Math.max(rect.top, 0) * dpr;
      const sw = Math.min(rect.right, window.innerWidth) * dpr - sx;
      const sh = Math.min(rect.bottom, window.innerHeight) * dpr - sy;
      if (sw <= 0 || sh <= 0) return;

      const canvas = document.createElement("canvas");
      canvas.width = sw;
      canvas.height = sh;
      canvas.getContext("2d").drawImage(img, sx, sy, sw, sh, 0, 0, sw, sh);

      const a = document.createElement("a");
      const stamp = new Date().toISOString().replace(/[:T]/g, "-").slice(0, 19);
      a.download = `${currentDevice.id}-${stamp}.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
    img.src = dataUrl;

    // Little white flash so you know the shot was taken
    document.body.classList.add("flash");
    setTimeout(() => document.body.classList.remove("flash"), 400);
  } catch (err) {
    alert("Screenshot failed: " + err.message);
  }
});
