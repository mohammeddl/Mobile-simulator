// Device catalog, mapped to devices.css mockup frames (https://github.com/picturepan2/devices.css, MIT).
//
// frameClass : the devices.css class that draws the realistic mockup.
//              iPhones X→13 (and 14/14 Plus/16e) share the notch look;
//              14 Pro→17 Pro Max share the Dynamic Island look.
// screenW/H  : the mockup's visible screen box in px (borders already subtracted)
// viewW      : the real viewport width of that model (CSS points) — the website
//              sees this width and is scaled to fit the mockup screen.

// Shared mockup shells
const FRAME_NOTCH_375 = { frameClass: "device-iphone-x", screenW: 375, screenH: 812 };
const FRAME_NOTCH_390 = { frameClass: "device-iphone-14", screenW: 390, screenH: 830 };
const FRAME_ISLAND    = { frameClass: "device-iphone-14-pro", screenW: 390, screenH: 830 };
// Cosmic-orange edition for the iPhone 17 family (custom color variant in simulator.css)
const FRAME_ISLAND_ORANGE = { frameClass: "device-iphone-14-pro device-orange", screenW: 390, screenH: 830 };

function iphone(id, name, category, viewW, frame) {
  return { id, name, category, type: "phone", viewW, ...frame };
}

const DEVICES = [
  // ---- iPhone 8 / X / 11 ----
  {
    id: "iphone-8", name: "iPhone 8", category: "iPhone 8 / X / 11", type: "phone",
    frameClass: "device-iphone-8 device-silver", screenW: 371, screenH: 663, viewW: 371
  },
  iphone("iphone-x",           "iPhone X",           "iPhone 8 / X / 11", 375, FRAME_NOTCH_375),
  iphone("iphone-xr",          "iPhone XR",          "iPhone 8 / X / 11", 414, FRAME_NOTCH_375),
  iphone("iphone-xs",          "iPhone XS",          "iPhone 8 / X / 11", 375, FRAME_NOTCH_375),
  iphone("iphone-xs-max",      "iPhone XS Max",      "iPhone 8 / X / 11", 414, FRAME_NOTCH_375),
  iphone("iphone-11",          "iPhone 11",          "iPhone 8 / X / 11", 414, FRAME_NOTCH_375),
  iphone("iphone-11-pro",      "iPhone 11 Pro",      "iPhone 8 / X / 11", 375, FRAME_NOTCH_375),
  iphone("iphone-11-pro-max",  "iPhone 11 Pro Max",  "iPhone 8 / X / 11", 414, FRAME_NOTCH_375),

  // ---- iPhone 12 / 13 ----
  iphone("iphone-12-mini",     "iPhone 12 mini",     "iPhone 12 / 13", 360, FRAME_NOTCH_375),
  iphone("iphone-12",          "iPhone 12",          "iPhone 12 / 13", 390, FRAME_NOTCH_390),
  iphone("iphone-12-pro",      "iPhone 12 Pro",      "iPhone 12 / 13", 390, FRAME_NOTCH_390),
  iphone("iphone-12-pro-max",  "iPhone 12 Pro Max",  "iPhone 12 / 13", 428, FRAME_NOTCH_390),
  iphone("iphone-13-mini",     "iPhone 13 mini",     "iPhone 12 / 13", 360, FRAME_NOTCH_375),
  iphone("iphone-13",          "iPhone 13",          "iPhone 12 / 13", 390, FRAME_NOTCH_390),
  iphone("iphone-13-pro",      "iPhone 13 Pro",      "iPhone 12 / 13", 390, FRAME_NOTCH_390),
  iphone("iphone-13-pro-max",  "iPhone 13 Pro Max",  "iPhone 12 / 13", 428, FRAME_NOTCH_390),

  // ---- iPhone 14 / 15 ----
  iphone("iphone-14",          "iPhone 14",          "iPhone 14 / 15", 390, FRAME_NOTCH_390),
  iphone("iphone-14-plus",     "iPhone 14 Plus",     "iPhone 14 / 15", 428, FRAME_NOTCH_390),
  iphone("iphone-14-pro",      "iPhone 14 Pro",      "iPhone 14 / 15", 393, FRAME_ISLAND),
  iphone("iphone-14-pro-max",  "iPhone 14 Pro Max",  "iPhone 14 / 15", 430, FRAME_ISLAND),
  iphone("iphone-15",          "iPhone 15",          "iPhone 14 / 15", 393, FRAME_ISLAND),
  iphone("iphone-15-plus",     "iPhone 15 Plus",     "iPhone 14 / 15", 430, FRAME_ISLAND),
  iphone("iphone-15-pro",      "iPhone 15 Pro",      "iPhone 14 / 15", 393, FRAME_ISLAND),
  iphone("iphone-15-pro-max",  "iPhone 15 Pro Max",  "iPhone 14 / 15", 430, FRAME_ISLAND),

  // ---- iPhone 16 / 17 ----
  iphone("iphone-16",          "iPhone 16",          "iPhone 16 / 17", 393, FRAME_ISLAND),
  iphone("iphone-16-plus",     "iPhone 16 Plus",     "iPhone 16 / 17", 430, FRAME_ISLAND),
  iphone("iphone-16e",         "iPhone 16e",         "iPhone 16 / 17", 390, FRAME_NOTCH_390),
  iphone("iphone-16-pro",      "iPhone 16 Pro",      "iPhone 16 / 17", 402, FRAME_ISLAND),
  iphone("iphone-16-pro-max",  "iPhone 16 Pro Max",  "iPhone 16 / 17", 440, FRAME_ISLAND),
  iphone("iphone-17",          "iPhone 17",          "iPhone 16 / 17", 402, FRAME_ISLAND_ORANGE),
  iphone("iphone-air",         "iPhone Air",         "iPhone 16 / 17", 420, FRAME_ISLAND),
  iphone("iphone-17-pro",      "iPhone 17 Pro",      "iPhone 16 / 17", 402, FRAME_ISLAND_ORANGE),
  iphone("iphone-17-pro-max",  "iPhone 17 Pro Max",  "iPhone 16 / 17", 440, FRAME_ISLAND_ORANGE),

  // ---- Android ----
  {
    id: "pixel-6-pro", name: "Google Pixel 6 Pro", category: "Android", type: "phone",
    frameClass: "device-google-pixel-6-pro", screenW: 376, screenH: 816, viewW: 376
  },
  {
    id: "galaxy-s8", name: "Samsung Galaxy S8", category: "Android", type: "phone",
    frameClass: "device-galaxy-s8", screenW: 356, screenH: 736, viewW: 356
  },

  // ---- Tablet ----
  {
    id: "ipad-pro", name: "iPad Pro", category: "Tablet", type: "tablet",
    frameClass: "device-ipad-pro device-silver", screenW: 502, screenH: 720, viewW: 834
  },

  // ---- MacBook ----
  {
    id: "macbook-air", name: "MacBook Air 13\"", category: "MacBook", type: "laptop",
    frameClass: "device-macbook", screenW: 572, screenH: 356, viewW: 1280
  },
  {
    id: "macbook-pro-14", name: "MacBook Pro 14\"", category: "MacBook", type: "laptop",
    frameClass: "device-macbook-pro-2018", screenW: 572, screenH: 356, viewW: 1512
  },
  {
    id: "macbook-pro-16", name: "MacBook Pro 16\"", category: "MacBook", type: "laptop",
    frameClass: "device-macbook-pro", screenW: 596, screenH: 371, viewW: 1728
  }
];
