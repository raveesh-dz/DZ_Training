# Google Sheets setup — start to finish

Your codebase is built for Google Sheets. Follow these steps to get sync and save working.

---

## Step 1: Create or use a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com) and sign in.
2. Either:
   - **New:** **Blank** (or use a template), or  
   - **Existing:** Open the sheet you want to use.
3. Get the **Sheet ID** from the URL:
   - URL looks like: `https://docs.google.com/spreadsheets/d/ **1O_lIvFyQ_snsjtD21-9wqQDicjcQDXLuFtzOsQKLHQg** /edit`
   - The long string between `/d/` and `/edit` is the **Sheet ID**. Copy it.

---

## Step 2: Put the Sheet ID in Code.gs

1. In your project folder, open **Code.gs**.
2. Find the line:
   ```javascript
   const SHEET_ID   = '1WBujlWHLmXI-ZElriNbF9wtxCxCR-aciQ9fPwyzJxl0'; // ← paste Sheet ID from URL
   ```
3. Replace the quoted value with **your** Sheet ID (keep the quotes):
   ```javascript
   const SHEET_ID   = 'YOUR_SHEET_ID_HERE';
   ```
4. The script uses a sheet tab named **Roster**. If your spreadsheet doesn’t have a tab called `Roster`, the script will create it and add the header row the first time it runs. No need to create it by hand.

---

## Step 3: Create the Apps Script project and add the code

1. Go to [Google Apps Script](https://script.google.com) and sign in with the same Google account you use for the Sheet.
2. Click **New project** (or **+**).
3. Name the project (e.g. **Cert Tracker**).
4. You need **two files** in this project:

   **File 1 — Code.gs**  
   - The default file is `Code.gs`. Delete its contents and paste in the **entire** contents of your local **Code.gs** (including the correct `SHEET_ID`).  
   - Save (**Ctrl+S** or File → Save).

   **File 2 — index.html**  
   - **File → New → HTML**.  
   - Name it **index** (replace “Untitled”).  
   - Delete any default content and paste in the **entire** contents of your local **index.html**.  
   - Save.

5. In the Apps Script editor, the **first time** you run the Web App it will use the Sheet and create the **Roster** tab and headers if they don’t exist. Make sure the account that runs the script has **edit access** to the Google Sheet (you’re the owner or editor).

---

## Step 4: Deploy as Web App

1. In Apps Script, click **Deploy** → **New deployment**.
2. Click the gear icon next to **Select type** and choose **Web app**.
3. Set:
   - **Description:** e.g. “Cert Tracker v1”.
   - **Execute as:** **Me** (your account).
   - **Who has access:** **Anyone** (so the app works for everyone, including when called from Netlify or incognito).
4. Click **Deploy**.
5. If prompted, **Authorize** the app:
   - Click **Authorize access**, choose your Google account, then **Advanced** → **Go to [project name] (unsafe)** → **Allow**.
6. Copy the **Web app URL**. It should look like:
   - `https://script.google.com/macros/s/AKfycb.../exec`  
   You need this for the next step.

---

## Step 5: Use the app

You can use the app in two ways. Pick one.



1. Paste the **Web app URL** (the `.../exec` link) into your browser and open it.
2. The app loads from Google’s domain, so it uses **google.script.run** for sync and save. No CORS, no proxy.
3. Share this URL with others; they can use the same Sheet (no sign-in if you left “Anyone” on).


---

## Quick checklist

- [ ] Google Sheet created or chosen; Sheet ID copied.
- [ ] **Code.gs** in Apps Script has the correct `SHEET_ID` (and optional `SHEET_NAME` if you changed it).
- [ ] **index.html** added to Apps Script (File → New → HTML, name “index”, full contents pasted).
- [ ] **Deploy → New deployment → Web app**: Execute as **Me**, Who has access **Anyone**; deploy and copy the **exec** URL.
- [ ] Open the app via that URL (Option A) or set that URL in index.html and use Netlify (Option B).

---

## Does Sheets work in the codebase?

Yes. The app is built for Google Sheets:

- **Code.gs** reads and writes the Sheet (readAll, writeRow, writeAll) and serves the app (doGet/doPost).
- **index.html** uses that backend when `USE_SHEETS` is true: it syncs (read) and saves (write row / write all) via either **google.script.run** (when opened from the Web App URL) or **fetch** via the sheet-proxy (when hosted on Netlify).

After the setup above, Sheets is the source of truth and sync/save work as designed.
