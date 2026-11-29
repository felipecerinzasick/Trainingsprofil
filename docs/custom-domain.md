# Eigene Domain: trainingslogik.de

Die App läuft weiter auf Render; die Domain wird nur per DNS auf die bestehenden
Render-Dienste gezeigt. Infomaniak liefert ausschließlich die DNS-Zone. Das dort
gebuchte Webhosting wird nicht angefasst und auch nicht für die App benötigt.

Reihenfolge einhalten: Schritt 1 bis 3 sind rein additiv, der alte Hostname
`trainingsprofil-web.onrender.com` funktioniert währenddessen unverändert.

## 1. Custom Domain in Render anlegen

Render Dashboard → Static Site **trainingsprofil-web** → *Settings* → *Custom Domains*
→ *Add Custom Domain* → `trainingslogik.de`.

Render legt `www.trainingslogik.de` automatisch mit an und leitet `www` auf die
Apex-Domain um. Render zeigt danach die zu setzenden DNS-Einträge an (für die
Apex-Domain ein A-Record auf Renders IP, für `www` ein CNAME auf
`trainingsprofil-web.onrender.com`). Diese Werte aus dem Dashboard übernehmen.

## 2. DNS bei Infomaniak setzen

Infomaniak Manager → *Domains* → `trainingslogik.de` → *DNS-Zone*.

| Typ   | Name  | Ziel                                  | TTL  |
| ----- | ----- | ------------------------------------- | ---- |
| A     | `@`   | IP-Adresse aus dem Render-Dashboard   | 300  |
| CNAME | `www` | `trainingsprofil-web.onrender.com`    | 300  |

Vorhandene A-/AAAA-Einträge für `@` und `www` (meist auf das Infomaniak-Webhosting)
vorher entfernen; andere Einträge (MX, TXT, Subdomains) unverändert lassen.
Falls Infomaniak einen AAAA-Eintrag für `@` vorgibt, ebenfalls entfernen, sofern
Render keinen eigenen anzeigt.

Nach wenigen Minuten in Render auf *Verify* klicken. Render stellt das
TLS-Zertifikat automatisch aus; das dauert in der Regel unter einer Stunde.
Prüfen: `https://trainingslogik.de` und `https://www.trainingslogik.de` öffnen.

## 3. Google-Anmeldung freischalten

Google Cloud Console → *APIs & Services* → *Credentials* → OAuth-Client
`448679981151-…` → *Authorized JavaScript origins* ergänzen:

- `https://trainingslogik.de`
- `https://www.trainingslogik.de`

Die bestehenden Origins bleiben eingetragen. Redirect-URIs sind nicht nötig.

## 4. Diesen Branch mergen

Mit dem Merge auf `main` synchronisiert Render das Blueprint `render.yaml`:

- `TRAINING_CORS_ORIGINS` enthält Domain, `www` und den alten Render-Hostnamen
- `TRAINING_FRONTEND_URL` zeigt für Stripe-Rücksprünge auf `https://trainingslogik.de`
- `SITE_URL` setzt kanonische URLs, Sitemap und Open-Graph auf die Domain
- Alle Seiten leiten Besucher von `*.onrender.com` im Browser auf die Domain um

Erst nach Schritt 2 mergen, damit die Stripe-Rücksprünge nicht auf eine Domain
zeigen, die noch nicht auflöst.

## 5. Prüfen

- Anmeldung mit Google auf `https://trainingslogik.de`
- Plan erzeugen (API-Aufruf von der Domain aus, prüft CORS)
- `https://trainingsprofil-web.onrender.com/blog/` landet auf `https://trainingslogik.de/blog/`
- `https://trainingslogik.de/sitemap.xml` enthält nur Domain-URLs
- Stripe-Testkauf, Rücksprung landet auf der Domain

## Optional: API unter api.trainingslogik.de

Die API bleibt unter `trainingsprofil-api.onrender.com` erreichbar; das Frontend
nutzt diese Adresse weiter über `VITE_API_URL`. Eine eigene Subdomain für die API
ist möglich (CNAME `api` → `trainingsprofil-api.onrender.com`, Custom Domain am
API-Dienst), erfordert aber zusätzlich einen neuen Stripe-Webhook-Endpunkt auf
`https://api.trainingslogik.de/api/billing/webhook` mit neuem Signing Secret und
`VITE_API_URL` als fester Wert. Nicht nötig für den Start.

## Infomaniak-Webhosting

Es bleibt ungenutzt und unverändert. Ein Umzug der App dorthin ist nicht
sinnvoll: Das klassische Webhosting führt kein dauerhaftes Python/FastAPI aus und
stellt keine PostgreSQL-Datenbank wie `trainingsprofil-db` bereit; Benutzerkonten
und Pläne liegen dort.
