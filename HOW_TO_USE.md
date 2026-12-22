# 🏠 How to use — Room Expense Splitter

Your app is now **only for roommate/room expenses** (all personal-expense stuff removed).

---

## STEP 1 — Put the website online (ONE time, ~3 min)

1. On a laptop open **script.google.com** → **New project**.
2. Open **`apps-script/Code.gs`** → copy ALL → paste into the editor (replacing sample code).
3. Click **＋ → HTML** next to Files → name it exactly **`Index`** → open **`apps-script/Index.html`** → copy ALL → paste → **Ctrl+S**.
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone** ← important
   - Deploy → **Authorize access** → Allow.
5. Copy the **Web app URL** (`https://script.google.com/…/exec`) — **this is your website** 🎉

### ⚠️ Already deployed an older version?
Open your existing project → replace BOTH files' contents → **Deploy → Manage deployments → ✏ Edit → New version → Deploy**. Same URL, new app. (Also: hard-refresh the page or reopen it so your phone doesn't use the old cached copy.)

---

## STEP 2 — Phone shortcut (ONE time)

Open the URL in **Chrome** on your phone → **⋮ → Add to Home screen** (or *Install app*) → 🏠 icon on your home screen.

---

## STEP 3 — First time in the app

1. Open the **Room** tab.
2. Add every roommate — **including yourself**: type name → **＋ Add**. Each gets a colored avatar.

---

## STEP 4 — Daily use: record a shared expense

**Add** tab:
1. Type the **amount**.
2. Tap a **category**: 🛒 Groceries, 🍔 Food, 💡 Utilities, 🏠 Rent, 🧹 Cleaning, 🔧 Repairs, 🪑 Furniture, 🎬 Fun, 🚌 Travel, 📦 Other.
3. **Who paid?** → tap that roommate's avatar.
4. **Split between** → default is *everyone*; tap avatars to include/exclude. Live hint shows *"Splitting ₹900 3 ways → ₹300 each"*.
5. Date / paid-by method (UPI, FamPay, Cash…) / note — then **🏠 Save room expense**. ✅
   → Saves on the phone and auto-syncs to your Google Sheet.

---

## STEP 5 — Settling up (the important part!)

**Room** tab:
- **Balances card** — each person: green **should get** / red **should give**.
- **💡 Who should give whom** — the exact payments that clear ALL dues with minimum transfers, e.g. *Ramesh → ₹200 → Priya*.
- When someone actually pays → tap **Settled ✓** on that line. Done — balances update.
- Made a mistake? **🧾 Expense record** below shows everything month-by-month (‹ › to change month) — tap **✕** to delete any wrong entry (also removed from your Google Sheet).

---

## STEP 6 — Insights (room analyzer)

**Insights** tab, month by month:
- KPIs: month total, per head, avg/day, settlements count
- **Category-wise analysis** — how much on Groceries vs Rent vs Fun…, % of month, ▲▼ vs last month
- **Paid vs share** — did each person pay more or less than their fair share?
- Charts: donut, last 6 months, daily spend
- Highlights: top category, biggest expense, top payer

---

## STEP 7 — Your data in Google

- **Settings** tab → **Test connection** shows a link to your live Google Sheet (tabs: **Room Expenses**, **Settlements**).
- **⬇️ Export Excel file** → real `.xlsx` in your Drive.
- Top-right pill: ✓ Synced / ⏳ pending / ⚡ offline — it syncs by itself (also offline: saves on phone, syncs later).

---

## ❓ If buttons ever seem dead

- **Pull-to-refresh / reopen the site** — an old cached copy was the culprit before; the app now always loads its newest version automatically.
- If you deployed to Google earlier with old files, re-do **Step 1's "Already deployed"** box.
- A red/black toast will now show an error message instead of the app failing silently — tell me what it says and I'll fix it.
