<div align="center">

<img src="icons/icon128.png" width="90" alt="Mobile Simulator logo" />

# Mobile Simulator

**Preview any website inside realistic iPhone, Android, iPad and MacBook mockups — right in Chrome.**

![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-4285F4?logo=googlechrome&logoColor=white)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-34A853)
![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GSAP](https://img.shields.io/badge/Animations-GSAP-88CE02?logo=greensock&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-blue)

</div>

---

## ✨ Features

| | |
|---|---|
| 📱 **45+ device mockups** | Every iPhone from 8 to 17 Pro Max, Pixel, Galaxy, iPad Pro and three MacBooks — drawn in pure CSS with notches, Dynamic Islands and side buttons |
| 🎯 **Real viewports** | Each model uses its true CSS resolution (e.g. iPhone 16 Pro Max = 440 px), so websites respond exactly as on the real phone |
| 🔄 **Rotate** | Portrait / landscape with a smooth animation — the page stays upright while the frame turns |
| 🔍 **Zoom** | Fit-to-screen or fixed 50–125 % |
| 📸 **One-click screenshot** | Saves a clean PNG of just the device screen |
| 🌗 **Dark / light mode** | Full theme toggle, remembered between sessions |
| 🧡 **iPhone 17 in Cosmic Orange** | Custom color variant of the mockup frame |
| ⚡ **GSAP animations** | Buttery entrance, device-switch and rotate transitions |

## 🚀 Installation

This extension runs unpacked (it is not on the Chrome Web Store):

1. **Download** this repository — green `Code` button → `Download ZIP` → unzip (or `git clone`)
2. Open Chrome and go to `chrome://extensions`
3. Turn on **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select the project folder
5. Pin **Mobile Simulator** from the puzzle-piece menu 🧩

## 🕹️ Usage

1. Visit any website
2. Click the **Mobile Simulator** icon — the site opens inside a device mockup
3. Pick any device from the grid on the right, grouped by generation
4. Use the toolbar to **reload · rotate · zoom · screenshot · switch theme**, or type another URL

> 💡 If a site stays blank, it actively refuses to be embedded (common for banking and some login pages). That's the site's policy, not a bug.

## 🔧 How it works

- A **Manifest V3** extension: the toolbar button opens a full-page simulator tab
- The website loads in an `<iframe>` sized to the device's real viewport, then scaled into the mockup screen
- `declarativeNetRequest` rules strip `X-Frame-Options` / CSP headers **for sub-frames only**, so sites that normally refuse iframes still load
- Screenshots use `chrome.tabs.captureVisibleTab`, cropped to the device screen on a canvas
- No build step, no frameworks — plain HTML/CSS/JS you can read in one sitting

## 📁 Project structure

```
├── manifest.json      # extension manifest (MV3)
├── background.js      # opens the simulator tab
├── rules.json         # header-stripping rules for iframes
├── simulator.html     # the simulator page
├── simulator.css      # app styles + themes + orange iPhone 17 variant
├── simulator.js       # device rendering, rotate/zoom/screenshot/theme
├── devices.js         # device catalog (45+ models with real viewports)
├── devices.min.css    # devices.css mockup library (bundled)
├── gsap.min.js        # GSAP animation library (bundled)
├── fonts/             # Inter variable font (bundled)
└── icons/             # extension icons
```

## 🙏 Credits

- Device mockups: [devices.css](https://github.com/picturepan2/devices.css) by Yan Zhu — MIT
- Font: [Inter](https://rsms.me/inter/) by Rasmus Andersson — SIL OFL
- Icons: [Lucide](https://lucide.dev/) shapes, inlined as SVG — ISC
- Animations: [GSAP](https://gsap.com/) — standard license, bundled locally

## 📄 License

MIT — free to use, modify and share.
