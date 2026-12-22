# 🏠 Room Expense Splitter

A free, private **roommate/room expense splitter website** that runs from your personal Google account — record who paid for what, see who owes whom, settle up, and everything auto-saves into a **Google Sheet in your own Drive** (Excel-exportable).

- **Add room expense** → amount + category (Groceries 🛒, Food 🍔, Utilities 💡, Rent 🏠, Cleaning 🧹, Repairs 🔧, Furniture 🪑, Fun 🎬, Travel 🚌, Other) + **who paid** + **split between** any selection of roommates (live "₹x each" preview).
- **Balances** — each roommate's *paid*, *share* and live **net balance** (green = should get, red = should give).
- **💡 Who should give whom** — the minimum set of transfers that clears all dues; tap **"Settled ✓"** when a payment happens.
- **Expense record** — month-wise history of shared expenses and settlements.
- **Room analyzer** — category-wise analysis (with ▲▼ vs last month), paid-vs-share per person, donut, 6-month trend, daily chart.
- **Google Sheets auto-save** — tabs: **Room Expenses** + **Settlements**; one-tap **Excel (.xlsx)** export.
- **Android shortcut** — installable PWA (⋮ → Add to Home screen), works offline.
- **Android shortcut:** open the site in Chrome → ⋮ → *Add to Home screen* → it behaves like an app (full-screen, offline-capable).

---

## 📁 Files

```
smart-expense-tracker/
├── index.html            ← the whole website (tracker + analyzer)
├── manifest.webmanifest  ← makes it installable on Android
├── sw.js                 ← offline support
├── icons/                ← app icons
├── server.js             ← optional local preview server (node server.js)
└── apps-script/
    ├── Code.gs           ← paste into Google Apps Script (backend + host)
    └── Index.html        ← paste as the "Index" HTML file in Apps Script
```

---

## 🚀 Run it online with YOUR Google account (recommended, ~3 min)

This makes Google itself host your expense website — **no external hosting, no server, and data goes straight into your own Google Sheet.**

1. Open **https://script.new** (sign in with your Google account) → **New project**.
2. **Code.gs:** delete the sample code → paste the entire contents of **`apps-script/Code.gs`**.
3. **Add the page:** click **＋ ▾ next to Files → HTML** → name it exactly **`Index`** → delete its sample content → paste the entire contents of **`apps-script/Index.html`** → Save (Ctrl+S).
4. **Deploy → New deployment** → type: **Web app**
   - *Execute as:* **Me**
   - *Who has access:* **Anyone**  ← important (this lets your own browser page call the API)
   - Click **Deploy** → **Authorize access** → Allow.
5. Copy the **Web app URL** (ends with `/exec`) and open it — 🎉 **that's your website**, running online from your Google account. The first entry you add automatically creates the spreadsheet **“Smart Expense Tracker”** in your Drive with two tabs:
   - **Expenses**: Date · Time · Category · Amount · Paid By · Note · Added At · ID
   - **Credits**: Date · Time · Source · Amount · Received Via · Note · Added At · ID

> The site detects that it's running inside your Google deployment and shows **🟢 Connected — saving directly into your Google Sheet** in Settings. If you later edit the code: *Deploy → Manage deployments → ✏ Edit → New version* (same URL keeps working).

## 🌐 Alternative: host it anywhere + connect by URL

Prefer your own host (Netlify Drop, GitHub Pages, Vercel — all free)? Drag/upload `index.html`, `manifest.webmanifest`, `sw.js`, `icons/` (skip `apps-script/`). Still create the Apps Script backend above (only Code.gs matters for this mode — skip the Index file), then in the site: **Settings → paste your `/exec` URL → Save → Test connection**. Both modes store data in the same Google Sheet.

## 📲 Get it on your phone as a shortcut (home-screen app)

### Route A — Easiest: add your Google-hosted site to the home screen (works from phone alone)
*Use this if your website is the Apps Script `/exec` URL.*

1. Open your `/exec` URL in **Chrome** on your Android phone (not in the Apps Script preview — open the link directly in the browser).
2. Tap **⋮** (top-right corner of Chrome) → **Add to Home screen** (some phones say **"Install app"** — even better, tap that).
3. Confirm — the 💸 wallet icon now appears on your home screen / app drawer.
4. Tap it any time — your expense website opens, saves straight into your Google Sheet. ✅

### Route B — Most app-like: free static hosting + install as a real app
*This gives a true app: full-screen (no browser bars), offline support, proper Android app icon — because the manifest, service worker and icons all load from one site.*

1. On a computer, go to **app.netlify.com/drop** and drag the folder with `index.html`, `manifest.webmanifest`, `sw.js` and `icons/` onto the page. You instantly get a link like `https://your-site.netlify.app`. (Alternative: GitHub Pages, Vercel, Cloudflare Pages — any works.)
2. Open that link in **Chrome** on your phone → **⋮ → Install app / Add to Home screen**.
3. In the app: **Settings → paste your Apps Script `/exec` URL → Save → Test connection** (one time) so everything saves into your Google account.

### Route C — Phone only, no computer
1. In your phone's browser open **script.google.com** → create the project & paste both files as in the setup steps above (the editor works on mobile — use a Bluetooth/OTG keyboard if you have one, it's easier).
2. Deploy → open the `/exec` URL → continue with **Route A** step 2.

> **Tips**
> - If Chrome doesn't show "Install app", just use "Add to Home screen" — both create the shortcut.
> - On Samsung Internet: Menu (☰) → **Add page to → Home screen**. Chrome is recommended though.
> - The shortcut opens your live website, so it always has the latest version; expenses saved offline sync when you're back online.


## 📗 Getting your data as Excel

- In the site: **Settings → Export Excel file** → a real `Smart Expense Tracker (date).xlsx` appears in your Google Drive.
- Or open the Google Sheet → **File → Download → Microsoft Excel (.xlsx)** — the sheet is always up to date.

## ❓ Troubleshooting

| Problem | Fix |
|---|---|
| “Failed to fetch” in URL mode | Check internet; URL must end with `/exec`; deployment access must be **Anyone**. |
| Changed code but nothing changed | Deploy → **Manage deployments** → ✏ Edit → **New version**. |
| Deleted expense still in the Sheet | Deletions sync on next auto-sync (instant when online; retry every 90 s / on reconnect / tap the header pill). |
| Link to Drive file won't open | Google frames sometimes block pop-ups — find the file at drive.google.com. |
| Wrong currency | Settings → Currency (default ₹ INR). |

## 🔒 Privacy

Expenses live only in your browser's local storage and **your own** Google Drive/Sheet. The Apps Script runs **as you**; there is no third-party server.
