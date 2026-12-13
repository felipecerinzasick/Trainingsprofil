# Trainingslogik – Full-Stack MVP

Dieses Projekt verbindet den bestehenden **Trainings-Check** mit einer vollständigen lokalen Anwendung:

- responsive React-Oberfläche für Desktop und Smartphone
- Registrierung und Anmeldung
- gespeichertes Trainingsprofil pro Benutzerkonto
- regelbasierte, reproduzierbare Trainingsplan-Engine
- Filterung anhand von Equipment, Beschwerden und Bewegungsrestriktionen
- gespeicherte Trainingspläne im persönlichen Dashboard
- formatierte Planansicht im Browser
- PDF-Export jedes Plans
- SQLite-Datenbank für die lokale Entwicklung
- automatisierte Backend-Tests und zwei vollständige Beispielpläne

> **Am einfachsten:** Verwende diesen gesamten Ordner als neues Projektverzeichnis. Er enthält bereits das aktualisierte Frontend und die Übungsdatenbank. Du musst die zuvor gespeicherten Einzeldateien nicht manuell zusammenführen.

## Was bereits funktioniert

Der lokale Ablauf ist vollständig verbunden:

1. Eine Person füllt den Trainings-Check aus.
2. Sie erstellt ein Konto oder meldet sich an.
3. Das Profil wird serverseitig gespeichert.
4. Die Sicherheitslogik prüft Red Flags und Einschränkungen.
5. Die Engine erzeugt einen 4-, 8-, 12- oder 16-Wochen-Plan.
6. Der Plan wird im Benutzerkonto gespeichert.
7. Der Plan kann online in der lokal laufenden Web-App geöffnet und als PDF heruntergeladen werden.

„Online“ bedeutet im aktuellen Entwicklungsstand: über den Browser auf deinem Computer. Für einen öffentlich erreichbaren Dienst muss das Projekt später auf einen Server beziehungsweise eine Cloud-Plattform bereitgestellt werden. Die dafür noch erforderlichen Schritte stehen in [`PRODUCTION_CHECKLIST.md`](PRODUCTION_CHECKLIST.md).

---

# 1. Voraussetzungen

Installiere auf deinem Computer:

- **Visual Studio Code**
- **Python 3.11 oder neuer**
- **Node.js 22.12 oder neuer**
- Git ist hilfreich, aber für den ersten lokalen Test nicht zwingend erforderlich.

Prüfe im Terminal:

```bash
python3 --version
node --version
npm --version
```

Unter Windows kann der Python-Befehl stattdessen `py` lauten:

```powershell
py --version
```

## Empfohlene VS-Code-Erweiterungen

Beim Öffnen des Projekts schlägt VS Code die Erweiterungen aus `.vscode/extensions.json` vor:

- Python
- Python Debugger
- Ruff
- Prettier

---

# 2. Projekt in VS Code öffnen

Entpacke den ZIP-Ordner beispielsweise auf deinen Desktop. Öffne danach **den Ordner `trainingsplan-fullstack` selbst** in VS Code.

Auf macOS oder Linux:

```bash
cd ~/Desktop/trainingsplan-fullstack
code .
```

Unter Windows PowerShell, falls der Ordner auf dem Desktop liegt:

```powershell
cd "$HOME\Desktop\trainingsplan-fullstack"
code .
```

Alternativ: **VS Code → File/Datei → Open Folder/Ordner öffnen**.

---

# 3. Einmalige Installation

## Variante A – über die mitgelieferten Setup-Skripte

### macOS / Linux

Öffne in VS Code ein Terminal und führe aus:

```bash
bash scripts/setup.sh
```

### Windows PowerShell

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\scripts\setup.ps1
```

Nach dem Setup in VS Code einmal `Cmd/Ctrl + Shift + P` öffnen, **Python: Select Interpreter** wählen und den Interpreter aus `backend/.venv` auswählen. Das ist insbesondere für den Debug-Button wichtig.

Die Skripte:

- erstellen `backend/.venv`
- installieren die Python-Abhängigkeiten
- installieren die Frontend-Abhängigkeiten mit `npm install`
- legen lokale `.env`-Dateien aus den Beispielen an, falls noch keine bestehen

## Variante B – manuell

### Backend

macOS / Linux:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip install -r requirements-dev.txt
cp .env.example .env
```

Windows PowerShell:

```powershell
cd backend
py -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements-dev.txt
Copy-Item .env.example .env
```

### Frontend

In einem zweiten Terminal:

```bash
cd frontend
npm install
```

macOS / Linux:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

---

# 4. Anwendung starten

Du brauchst zwei laufende Terminals.

## Terminal 1 – Backend/API

macOS / Linux:

```bash
cd backend
source .venv/bin/activate
python run.py
```

Windows PowerShell:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
python run.py
```

Das Backend läuft danach unter:

- API: `http://127.0.0.1:8000`
- interaktive API-Dokumentation: `http://127.0.0.1:8000/docs`
- Health Check: `http://127.0.0.1:8000/api/health`

## Terminal 2 – Frontend

```bash
cd frontend
npm run dev
```

Öffne danach:

```text
http://127.0.0.1:5173
```

## Starten über VS Code Tasks

Öffne die Befehlspalette mit `Cmd/Ctrl + Shift + P` und wähle:

```text
Tasks: Run Task
```

Verfügbare Aufgaben:

- `Setup: complete project`
- `Backend: run API`
- `Frontend: run Vite`
- `Dev: run frontend + backend`
- `Backend: tests`
- `Frontend: typecheck`
- `Frontend: production build`
- `Project: run all checks`

---

# 5. Erster Funktionstest

Führe den kompletten Weg einmal selbst durch:

1. Öffne die Landingpage.
2. Starte den Trainings-Check.
3. Wähle ein Ziel, zum Beispiel Marathon, allgemeine Kraft oder gesundes Älterwerden.
4. Wähle Trainingstage, Dauer, Ort und Equipment.
5. Erfasse testweise eine Einschränkung, zum Beispiel Schulterbeschwerden mit der Strategie „vermeiden“.
6. Schliesse das Profil ab.
7. Erstelle ein neues Konto.
8. Wähle einen 4-Wochen-Plan für den ersten Test.
9. Öffne den Plan im Dashboard.
10. Wechsle zwischen den Wochen und öffne einzelne Einheiten.
11. Lade den Plan als PDF herunter.
12. Melde dich ab und wieder an. Profil und Plan sollten weiterhin vorhanden sein.

## Test des Sicherheitsblocks

Erfasse testweise eine aktive Red Flag wie Brustschmerz, ungeklärten Schwindel oder Bewusstseinsverlust. Die Engine muss die automatische Planerstellung mit dem Code `MEDICAL_CLEARANCE_REQUIRED` blockieren.

Danach die Testangabe wieder entfernen.

---

# 6. Automatisierte Tests

## Backend

macOS / Linux:

```bash
cd backend
source .venv/bin/activate
pytest -q
```

Windows PowerShell:

```powershell
cd backend
.\.venv\Scripts\Activate.ps1
pytest -q
```

Die Tests decken unter anderem ab:

- Registrierung und geschützte Endpunkte
- Speichern des Trainingsprofils
- Planerstellung und Persistenz
- PDF-Download
- Equipment-Filter
- Schulterrestriktion
- Marathon-Progression
- Triathlon-Mix
- Trailrunning-spezifische Einheiten
- Blockierung bei medizinischen Red Flags

## Frontend

```bash
cd frontend
npm run typecheck
npm run build
```

---

# 7. Daten und Zurücksetzen

Standardmässig liegt die lokale SQLite-Datenbank hier:

```text
backend/data/trainingsplan.db
```

Zum vollständigen Zurücksetzen der lokalen Benutzer, Profile und Pläne:

1. Backend stoppen.
2. Datei `backend/data/trainingsplan.db` löschen.
3. Backend neu starten.

Die Tabellen werden automatisch neu erstellt.

Der Browser speichert zusätzlich einen lokalen Profilentwurf. Diesen kannst du über die Reset-Funktion in der App oder über die Browser-Entwicklertools unter Local Storage löschen.

---

# 8. Konfiguration

## Backend: `backend/.env`

```dotenv
TRAINING_ENVIRONMENT=development
TRAINING_DATABASE_URL=sqlite:///./data/trainingsplan.db
TRAINING_JWT_SECRET_KEY=replace-with-a-long-random-secret-before-deployment
TRAINING_ACCESS_TOKEN_EXPIRE_MINUTES=720
TRAINING_CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
TRAINING_PAYWALL_ENABLED=true
TRAINING_PREVIEW_WEEKS=2
TRAINING_STRIPE_SECRET_KEY=
TRAINING_STRIPE_WEBHOOK_SECRET=
```

Für den lokalen Test funktionieren die Defaults. Vor jeder echten Bereitstellung muss mindestens der JWT-Schlüssel ersetzt werden.

### Preismodell und Stripe

| Tarif | Preis | Inhalt |
| --- | --- | --- |
| Kostenlos | 0 € | Konto, Trainings-Check, beliebig viele Pläne – jeweils als Vorschau der ersten `TRAINING_PREVIEW_WEEKS` Wochen (Standard: 2) |
| Plus | 9,99 € pro Monat oder 59,99 € pro Jahr | vollständige Pläne und PDF-Export |
| Einzelner Trainingsblock | 24,99 € einmalig | schaltet genau einen Plan dauerhaft frei |
| Coach-Tarif | später (ca. 49–79 € pro Monat) | wird auf der Startseite als „in Vorbereitung“ angezeigt, ist nicht buchbar |

Technisch: `GET /api/plans/{id}` liefert Konten ohne Freischaltung nur die Vorschau-Wochen und ein `access`-Objekt (`level: preview`, `previewWeeks`, `totalWeeks`). `GET /api/plans/{id}/pdf` antwortet dann mit `402 UPGRADE_REQUIRED`. Plan erstellen, auflisten, Profil und Löschen bleiben immer möglich. `TRAINING_PAYWALL_ENABLED=false` deaktiviert die Sperre (z. B. lokal).

Die Preise werden nicht als IDs konfiguriert, sondern über Stripe-Lookup-Keys aufgelöst (`trainingsprofil_plus_monthly`, `trainingsprofil_plus_yearly`, `trainingsprofil_single_block`; änderbar über `TRAINING_STRIPE_LOOKUP_KEY_*`). Die Produkte und Preise sind im Stripe-Konto angelegt. Ist Stripe nicht erreichbar oder nicht konfiguriert, zeigt die Anwendung die Werte aus dem Preismodell als Fallback an; kaufen lässt sich dann nichts (`503`).

Einrichtung:

1. Den geheimen API-Schlüssel (`sk_live_...` bzw. `sk_test_...`) als `TRAINING_STRIPE_SECRET_KEY` setzen. Für eine Testumgebung die gleichen Produkte mit denselben Lookup-Keys im Stripe-Testmodus anlegen.
2. Unter *Developers → Webhooks* einen Endpunkt auf `https://<api-domain>/api/billing/webhook` anlegen und diese Events auswählen: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`. Das Signing Secret (`whsec_...`) als `TRAINING_STRIPE_WEBHOOK_SECRET` setzen.
3. Das Stripe-Kundenportal (*Settings → Billing → Customer portal*) aktivieren, damit Plus-Mitglieder Zahlungsmethode, Intervall und Kündigung selbst verwalten können.
4. `TRAINING_FRONTEND_URL` auf die öffentliche Frontend-URL setzen (auf Render automatisch verdrahtet); dorthin leitet Stripe nach dem Bezahlen zurück.

Lokal lässt sich der Webhook mit der Stripe CLI testen: `stripe listen --forward-to 127.0.0.1:8000/api/billing/webhook`. Das dabei ausgegebene Secret in `backend/.env` eintragen.

Ablauf im Frontend: Die Startseite zeigt die Tarife unter `#preise` (Preise kommen von `GET /api/billing/prices`). Im Plan sind Wochen ab der dritten als gesperrt markiert; „Vollständig freischalten“ öffnet die Tarifseite (`#abo`) mit Plus und dem Einzelkauf genau dieses Plans. Nach erfolgreicher Zahlung kehrt der Browser mit `?checkout=success&session_id=...` zurück; das Frontend bestätigt die Sitzung über `POST /api/billing/checkout/complete`, sodass der Zugang sofort frei ist, auch wenn der Webhook noch unterwegs ist.

## Frontend: `frontend/.env`

```dotenv
VITE_API_URL=http://127.0.0.1:8000/api
```

---

# 9. Wie die Planlogik arbeitet

Die Engine ist bewusst **deterministisch und regelbasiert**. Dieselben Eingaben ergeben strukturell denselben Plan. Der Kernablauf ist:

```text
validiertes Trainingsprofil
        ↓
Sicherheitsprüfung / Red-Flag-Gate
        ↓
Beschwerden → blockierte oder anzupassende Bewegungsmuster
        ↓
verfügbares Equipment einschließlich Equipment-Implikationen
        ↓
Zieltyp, Sportfokus, Erfahrung, Alter, Zeit und Trainingstage
        ↓
Wochenstruktur und Einheiten-Blueprints
        ↓
Ranking passender Übungen aus 1'396 Varianten
        ↓
Sätze, Wiederholungen, RPE, Pausen und Progression
        ↓
Plan-JSON + Datenbankeintrag + PDF
```

Die relevante Dokumentation findest du in:

- [`docs/PLAN_ENGINE.md`](docs/PLAN_ENGINE.md)
- [`docs/API.md`](docs/API.md)
- [`ARCHITECTURE.md`](ARCHITECTURE.md)
- [`docs/training-plan.schema.json`](docs/training-plan.schema.json)
- [`QA_REPORT.md`](QA_REPORT.md)

---

# 10. Deployment auf Render

Die Datei [`render.yaml`](render.yaml) beschreibt die Render-Infrastruktur:

- `trainingsprofil-api` – FastAPI-Web-Service aus `backend/`
- `trainingsprofil-web` – statische Vite-/React-Seite aus `frontend/`
- `trainingsprofil-db` – Render-Postgres-Datenbank für gespeicherte Konten, Profile und Pläne

Render verwendet dabei:

- Python `3.11.13` für das Backend
- Node `22.23.2` für den Frontend-Build
- `TRAINING_DATABASE_URL` aus der internen Render-Postgres-Verbindung
- automatisch generierten `TRAINING_JWT_SECRET_KEY`
- `TRAINING_GOOGLE_CLIENT_ID` für die Anmeldung mit Google
- `TRAINING_STRIPE_SECRET_KEY` und `TRAINING_STRIPE_WEBHOOK_SECRET` als im Render-Dashboard hinterlegte Secrets (`sync: false`)
- die öffentliche Domain `https://trainingslogik.de` für CORS, Stripe-Redirects und kanonische URLs (`SITE_URL`); die Render-Adresse `trainingsprofil-web.onrender.com` bleibt erreichbar und leitet im Browser auf die Domain um

Die Einrichtung der Domain (DNS bei Infomaniak, Custom Domain in Render, Google-Origins) ist in [`docs/custom-domain.md`](docs/custom-domain.md) beschrieben.

## Blog

Der Blog wird beim Build als statische, suchmaschinenlesbare HTML-Seiten erzeugt (ohne JavaScript im Browser) und liegt unter `/blog/`.

- Artikel: `frontend/content/blog/<slug>.md` (Markdown mit Frontmatter: `title`, `metaTitle`, `description`, `date`, `updated`, `author`, `category`, `keywords`, `takeaways`, `sources`; `draft: true` blendet einen Artikel aus)
- Generator und Vite-Plugin: `frontend/blog/render.ts`, `frontend/blog/plugin.ts`, Gestaltung in `frontend/blog/blog.css`
- Vorschaubild für soziale Netzwerke (1200 × 630): `frontend/public/blog/og/<slug>.jpg`, sonst `default.jpg`
- Zusätzlich erzeugt: `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/blog/feed.xml` und je Artikel eine Markdown-Fassung `/blog/<slug>.md`
- Strukturierte Daten: `BlogPosting`, `BreadcrumbList` und, wenn der Artikel einen Abschnitt „Häufige Fragen …“ mit `###`-Fragen enthält, automatisch `FAQPage`

Konventionen im Markdown: Ein Absatz, der nur aus einem fett gesetzten Link besteht, wird zum Button. Zitatblöcke (`>`) werden zu Hinweisboxen. Überschriften der Form `### 1. Titel` erhalten eine Nummernplakette.

Die öffentliche Adresse für kanonische URLs und Sitemap stammt aus `SITE_URL` (in `render.yaml` auf `https://trainingslogik.de` gesetzt), sonst aus `RENDER_EXTERNAL_URL`.

## Impressum

Die Anbieterkennzeichnung nach § 5 DDG und § 18 Abs. 2 MStV liegt unter `/#impressum` (`frontend/src/components/ImpressumPage.tsx`) und ist von jeder Ansicht und vom Blog aus mit einem Klick erreichbar.

Alle Angaben stehen an einer Stelle in `frontend/src/legal/provider.ts`: Name, vertretungsberechtigte Personen, ladungsfähige Anschrift, E-Mail, optional Telefon und die redaktionell verantwortliche Person. Leere Pflichtfelder weist die Seite sichtbar als „wird ergänzt“ aus.

Solange `inFormation: true` gesetzt ist, zeigt die Seite den Hinweis „Unternehmen in Gründung“. Nach der Eintragung `inFormation` auf `false` setzen, `name` um die Rechtsform ergänzen und `registerCourt`, `registerNumber` sowie gegebenenfalls `vatId` ausfüllen.

## Google-Anmeldung

Die Anmeldung nutzt Google Identity Services mit einem ID-Token. Dafür wird der öffentliche Client-ID-Wert in Frontend und Backend konfiguriert; der Google-Client-Schlüssel wird nicht im Code oder in Render benötigt.

In der Google Cloud Console müssen beim OAuth-Client unter **Authorized JavaScript origins** mindestens diese Ursprünge eingetragen sein:

- `https://trainingslogik.de`
- `https://www.trainingslogik.de`
- `https://trainingsprofil-web.onrender.com`
- `http://127.0.0.1:5173`

Ohne den Eintrag der Domain schlägt die Google-Anmeldung dort mit einem Origin-Fehler fehl. Redirect-URIs sind für diesen Button-Flow nicht erforderlich.

Deployment:

1. In Render **New → Blueprint** wählen.
2. Das GitHub-Repository `felipecerinzasick/Trainingsprofil` verbinden.
3. Branch `main` und Blueprint-Datei `render.yaml` auswählen.
4. Blueprint anwenden und die Deploy-Logs der drei Ressourcen prüfen.

Hinweis: Die Datenbank nutzt `basic-256mb`, weil das MVP Benutzerkonten und Pläne dauerhaft speichern soll. Ohne Postgres oder persistenten Datenträger würde SQLite auf Render bei Neustarts/Deploys Daten verlieren.

---

# 11. Wichtige Grenzen dieses MVP

Der aktuelle Stand ist für **lokale Entwicklung und Produkttests**, nicht für den öffentlichen Betrieb mit echten Gesundheitsdaten.

Noch nicht produktionsreif sind unter anderem:

- keine E-Mail-Verifizierung
- kein Passwort-zurücksetzen-Prozess
- Zugriffstoken derzeit im Browser-Local-Storage
- keine Refresh-Token oder aktive Sitzungsverwaltung
- keine Datenbankmigrationen
- nur kompakte MVP-Datenschutzhinweise statt vollständiger rechtlicher Dokumentation
- keine administrative Oberfläche
- keine Abrechnung
- keine professionelle sportmedizinische Validierung aller Regeln

Vor einer öffentlichen Freischaltung unbedingt [`PRODUCTION_CHECKLIST.md`](PRODUCTION_CHECKLIST.md) abarbeiten.

---

# 12. Projektstruktur

```text
trainingsplan-fullstack/
├── .vscode/                    VS-Code-Tasks, Debug-Konfiguration, Erweiterungen
├── backend/
│   ├── app/
│   │   ├── api/                Auth-, Profil- und Plan-Endpunkte
│   │   ├── data/               deutsche Übungsdatenbank
│   │   ├── schemas/            Pydantic-Eingabe-/Ausgabemodelle
│   │   ├── services/           Planlogik, Restriktionen, Safety und PDF
│   │   ├── database.py         SQLAlchemy-Verbindung
│   │   ├── models.py           Benutzer-, Profil- und Planmodelle
│   │   └── main.py             FastAPI-Anwendung
│   ├── scripts/                Erzeugung der Beispielpläne
│   ├── tests/                  automatisierte Tests
│   ├── requirements.txt
│   └── run.py
├── frontend/
│   ├── src/
│   │   ├── api/                API-Client und Plan-Typen
│   │   ├── components/         Landingpage, Onboarding, Konto, Dashboard, Plan
│   │   ├── data/               Auswahloptionen und Equipment
│   │   ├── utils/              lokale Profilentwürfe
│   │   └── App.tsx
│   ├── training-profile.schema.json
│   └── package.json
├── sample-output/              zwei generierte JSON-/PDF-Beispielpläne
├── docs/                       technische Dokumentation und Plan-Schema
├── scripts/                    Setup- und Prüfskripte
├── ARCHITECTURE.md
├── PRODUCTION_CHECKLIST.md
└── README.md
```
