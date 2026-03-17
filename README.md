# Datazymes Certification Tracker (Google Apps Script)

Google Apps Script web app that reads/writes a certification roster stored in a Google Sheet.

## What’s in this repo

- **`WebApp.gs`**: `doGet` / `doPost` entrypoints and routing (`action=read|write|writeAll`)
- **`RosterService.gs`**: roster read/write logic
- **`Sheets.gs`**: Sheet access + one-time header initialization
- **`Config.gs`**: constants (`SHEET_ID`, `SHEET_NAME`)
- **`appsscript.json`**: Apps Script manifest

## Behavior / compatibility

This repo preserves the original behavior:

- Same global functions: **`doGet`**, **`doPost`**, **`handleRequest`**, **`getSheet`**, **`readAll`**, **`writeRow`**, **`writeAll`**
- Same request/response shapes and JSON encoding
- No added runtime overhead (files are only reorganized)

## Data model (Sheet)

Sheet name: **`Roster`**

Header row (created automatically if missing):

`name, title, dept, clients, dbSkill, track, wave, status, examDate, notes, lastUpdated`

## Web app usage

Deploy as a Web App:

- **Execute as**: Me
- **Who has access**: Anyone (or your preferred scope)

### `GET` (serves UI if present)

- If `action` is **not** provided, the app returns `index.html` from the Apps Script project.
- If `action` **is** provided, the app returns JSON.

### API actions

#### Read all

`GET ?action=read`

Response:

```json
{ "roster": [ { "name": "…", "title": "…", "...": "..." } ] }
```

#### Write one row (upsert by `name`)

`POST` JSON:

```json
{
  "action": "write",
  "name": "Alice",
  "data": {
    "title": "Analyst",
    "dept": "Data",
    "status": "In Progress"
  }
}
```

Response:

```json
{ "success": true, "name": "Alice" }
```

#### Write all (replace all data rows)

`POST` JSON:

```json
{
  "action": "writeAll",
  "roster": [
    { "name": "Alice", "title": "Analyst" },
    { "name": "Bob", "title": "Engineer" }
  ]
}
```

Response:

```json
{ "success": true, "count": 2 }
```

## UI (`index.html`)

This repo includes a full UI in `index.html`.

- **Apps Script Editor**: add an HTML file named `index` and paste the contents of this repo’s `index.html`.
- **Same-origin mode**: when opened from the Apps Script Web App URL, the UI will auto-detect `script.google.com` and use same-origin calls.
- **External hosting mode**: when hosted elsewhere, the UI falls back to the `SCRIPT_URL` constant inside `index.html`. Update that value to your own `/exec` URL.

There is also `SHEETS_SETUP.md` with a step-by-step setup guide.

## Configuration

Update these in `Config.gs`:

- `SHEET_ID`: the target Google Spreadsheet ID
- `SHEET_NAME`: the target sheet tab name (default `Roster`)

## Local development (optional, recommended)

This is optional and does not affect production runtime.

### 1) Install clasp

```bash
npm i -g @google/clasp
clasp login
```

### 2) Create or clone a script

- If you already have an Apps Script project, clone it and copy these files in.
- Or create a new project:

```bash
clasp create --type webapp --title "Datazymes Cert Tracker"
```

### 3) Push

```bash
clasp push
```

> Tip: Do **not** commit `.clasp.json` (it contains your `scriptId`).

## License

See `LICENSE`.

