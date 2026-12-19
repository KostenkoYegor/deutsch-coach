# Firebase Setup

## 1. Authentication

1. Öffne Firebase Console und wähle das Projekt für DeutschCoach.
2. Gehe zu **Authentication > Sign-in method** und aktiviere **Email/password**.
3. Unter **Authentication > Settings > Authorized domains** füge hinzu:
   - `kostenkoyegor.github.io`
   - `localhost`
   - `127.0.0.1`
4. Erstelle in **Authentication > Users** genau diese fünf Benutzer:
   - Daniel: `daniel@deutsch-coach.example`
   - Julia: `julia@deutsch-coach.example`
   - Denis: `denis@deutsch-coach.example`
   - Yegor: `yegor@deutsch-coach.example`
   - Admin: `admin@deutsch-coach.example`

Die `.example`-Adressen können keine Firebase-Passwort-Reset-E-Mails empfangen. Vergessene Passwörter müssen daher manuell in der Firebase Console zurückgesetzt werden. Für echten E-Mail-Reset können später echte Adressen verwendet und in `auth.js` plus den Firebase-Benutzerkonten ersetzt werden.

## 2. Web-App-Konfiguration

Unter **Project settings > General > Your apps** eine Web-App auswählen oder erstellen. Die öffentlichen Webwerte in `DEUTSCH_COACH_FIREBASE_CONFIG` in `auth.js` eintragen:

- `apiKey`
- `authDomain`
- `databaseURL`
- `projectId`
- `appId`

## 3. Realtime Database und Rollen

Für jeden erstellten Benutzer in Firebase Authentication UID kopieren und in `/roles` eintragen:

```json
{
  "REPLACE_WITH_DANIEL_UID": {
    "profileKey": "daniel",
    "role": "student"
  },
  "REPLACE_WITH_JULIA_UID": {
    "profileKey": "julia",
    "role": "parent"
  },
  "REPLACE_WITH_DENIS_UID": {
    "profileKey": "denis",
    "role": "parent"
  },
  "REPLACE_WITH_YEGOR_UID": {
    "profileKey": "yegor",
    "role": "mentor"
  },
  "REPLACE_WITH_ADMIN_UID": {
    "profileKey": "admin",
    "role": "admin"
  }
}
```

Optionales `/canView`-Template:

```json
{
  "julia": {
    "daniel": true
  },
  "denis": {
    "daniel": true
  },
  "yegor": {
    "daniel": true
  }
}
```

Daniel kann nur den eigenen Stand lesen und schreiben. Eltern/Mentor können gemäß `/canView` zusätzlich Daniel lesen. Der Admin kann alle `/users/{profileKey}`-Stände verwalten.

## 4. Migration vor strikten Regeln

Bestehende Daten müssen vor dem Publizieren strikter Regeln gesichert werden. `database.rules.json` blockiert alle anderen Legacy-Pfade standardmäßig. Vor der Veröffentlichung deshalb:

1. Legacy-Daten aus einem bekannten alten RTDB-Pfad sichern oder direkt in Firebase Console als `/users/daniel/state` kopieren.
2. Daniel kann alternativ seine nicht-namespaced lokalen Daten beim ersten Login automatisch als `/users/daniel/state` übernehmen.
3. Danach den lokalen Legacy-Backup-Schlüssel nicht löschen.

Für eine vorhandene Legacy-RTDB-Quelle ohne Console-Copy kann kurz eine temporäre, exakt auf diesen Legacy-Pfad begrenzte Daniel-Leserregel verwendet werden. Keine temporäre Regel für alle Legacy-Daten oder alle Benutzer freigeben.

## 5. Veröffentlichung

`database.rules.json` erst veröffentlichen, wenn:

- die Web-App-Konfiguration in `auth.js` gesetzt ist,
- alle fünf Benutzer angelegt sind,
- `/roles` vollständig befüllt ist,
- `/canView` befüllt ist,
- Daniel-Daten als `/users/daniel/state` gesichert sind.
