# Rechnungen & Termine + Haushalt – eigenständige Version (ohne Claude)

Die App läuft komplett ohne Claude. Sie hat zwei Bereiche:
- **Kleingewerbe:** Termine, Rechnungen, Kunden, Steuer. Diesen Bereich siehst nur du.
- **Haushalt:** Einkauf, Aufgaben, Hausarbeits-Termine, Gemeinschaftskonto, Budget und Fixkosten, Auslagen, Sparziele. Diesen Bereich nutzt du gemeinsam mit deinem Mann.

Die Daten liegen auf euren Geräten und in **deinem eigenen** Firebase-Projekt. Nimm dafür dein privates Google-Konto, nicht das der Firma.

| Datei | Wofür |
|---|---|
| `index.html` | die App |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` | damit man sie als App installieren kann und sie offline startet |
| `database.rules.json` | Zugriffsregeln, siehe Schritt 2 |
| `firebase.json` | nur für Variante B in Schritt 3 |

---

## 1 – Daten aus der Claude-Version mitnehmen (falls schon etwas eingetragen ist)

In der bisherigen App: **Einstellungen → Datensicherung → „Sicherung herunterladen (JSON)“**.

## 2 – Firebase-Projekt anlegen (kostenlos)

1. https://console.firebase.google.com mit deinem **privaten** Google-Konto öffnen → **Projekt hinzufügen**, z. B. `cindy-rechnungen`.
   Leg ein eigenes Projekt an und nicht das der Stall-App.
2. **Build → Authentication → Loslegen → „E-Mail/Passwort“** aktivieren.
   - Tab **Benutzer → Nutzer hinzufügen**: einen Benutzer für dich **und einen für deinen Mann**, jeweils mit E-Mail und starkem Passwort.
   - Tab **Einstellungen → Nutzeraktionen**: „Erstellen (Registrierung) zulassen“ **ausschalten**.
3. **Build → Realtime Database → Datenbank erstellen**
   - Standort: **Belgien (europe-west1)**
   - Modus: **im gesperrten Modus starten**
   - Tab **Regeln**: den kompletten Inhalt von `database.rules.json` einfügen → **Veröffentlichen**
   - Die Adresse oben kopieren (`https://…europe-west1.firebasedatabase.app`)
4. **Zahnrad → Projekteinstellungen → Allgemein → Web-API-Schlüssel** kopieren.
   Wird keiner angezeigt: unter „Meine Apps“ eine Web-App (`</>`) hinzufügen. Dann steht er als `apiKey` in der Konfiguration.

**Was die Regeln bewirken:**
- Dein Kleingewerbe liegt unter `users/<deine ID>`. Darauf hat nur dein eigener Login Zugriff, dein Mann auch nicht.
- Der Haushalt liegt unter `households/…`. Lesen und schreiben dürfen dort nur Mitglieder. Mitglied wird man nur mit dem Einladungscode.

**Du hast die Regeln schon einmal eingetragen?** Dann ersetze sie bitte durch die neue Fassung aus diesem ZIP. Sonst lassen sich kein Haushalt anlegen und keine Belege speichern.
- Belege (Fotos und PDFs) liegen getrennt: deine geschäftlichen unter `belege/<deine ID>`, die des Haushalts unter `hbelege/…`. Die des Haushalts können nur Mitglieder sehen.

## 3 – App ins Internet stellen

**Variante A – GitHub Pages (einfach, ohne Programme)**
1. Mit deinem privaten GitHub-Konto: **„+“ → New repository**, Name z. B. `rechnungen`, Sichtbarkeit **Public**.
   Das Repository ist öffentlich, aber darin liegt nur der Programmcode, keine Daten und keine Zugangsdaten.
2. **„uploading an existing file“** → die **entpackten einzelnen Dateien** hineinziehen, nicht die ZIP-Datei: `index.html`, `manifest.webmanifest`, `sw.js` und die drei PNG-Bilder → **Commit changes**. Gleichnamige Dateien werden dabei ersetzt.
3. **Settings → Pages → „Deploy from a branch“ → main / (root)** → Save.
4. Nach 1–2 Minuten läuft die App unter `https://<dein-name>.github.io/rechnungen/`.

Für eine neue Version lädst du einfach die neue `index.html` hoch und ersetzt die alte.

**Variante B – Firebase Hosting:** Node.js installieren, dann im Ordner ausführen:
`npm install -g firebase-tools` → `firebase login` → `firebase use --add` → `firebase deploy --only hosting,database`

## 4 – Bei dir einrichten

1. App öffnen → **„Kleingewerbe und Haushalt“** wählen.
2. **Einstellungen → Sync einrichten**: Web-API-Schlüssel, Datenbank-URL, deine E-Mail und dein Passwort eintragen.
3. **Einstellungen → Sicherung einspielen**: die Datei aus Schritt 1 wählen.
4. Oben auf **„Haushalt“** umschalten → **„Haushalt anlegen“** → unter **Haushalt → Einstellungen** erscheint der **Einladungscode**.

## 5 – Bei deinem Mann einrichten

1. Er öffnet die App-Adresse auf seinem Handy und wählt **„Nur den gemeinsamen Haushalt“**.
2. Er trägt ein: Web-API-Schlüssel, Datenbank-URL, **seine** E-Mail und sein Passwort aus Schritt 2, den **Einladungscode** und seinen Namen.
3. Fertig. Er sieht nur den Haushalt, dein Kleingewerbe nicht.

## 6 – Als App installieren

- **PC (Chrome/Edge):** Symbol „App installieren“ in der Adressleiste.
- **iPhone (Safari):** Teilen → **„Zum Home-Bildschirm“**.
- **Android (Chrome):** Menü → **„App installieren“**.

---

## Neu: Kosten, Belege und WhatsApp

- **„+ Kosten“** (der runde Knopf unten rechts, auf jeder Seite): Betrag und Zweck eintragen, dann wählen, wohin die Ausgabe gehört:
  - **Gemeinschaftskonto**
  - **ich privat** oder **dein Mann privat** (wird zur Auslage, standardmäßig 50/50)
  - **Kleingewerbe** (Betriebsausgabe)

  Einen Beleg anzuhängen ist freiwillig.
- **Rechnung aus WhatsApp übernehmen (Android):** Foto oder PDF im Chat öffnen → **Teilen → „Rechnungen“** → die App öffnet sich mit dem Beleg im Kosten-Fenster. Das klappt, sobald die App installiert ist (Schritt 6). Nach einem Update einmal neu installieren oder öffnen, damit sie in der Teilen-Liste erscheint.
- **iPhone:** Apple erlaubt Web-Apps nicht, in der Teilen-Liste zu erscheinen. Speichere das Bild aus WhatsApp in Fotos und wähle es unter „+ Kosten“ → **Beleg** aus.
- **Einkaufsliste in WhatsApp teilen:** Einkauf → **„In WhatsApp teilen“** schickt die offene Liste als Nachricht, mit Link zur App. Abgehakt wird in der App, live für euch beide.
- **Größen:** Fotos werden automatisch verkleinert. PDFs dürfen höchstens ca. 900 KB groß sein, bei größeren einfach einen Screenshot nehmen.

## Rechnungslayout pro Kunde

Unter **Kunden → bearbeiten → Rechnungslayout** wählst du **Standard** oder **Großdruck – gut lesbar**. Großdruck hat große Schrift, den Zahlbetrag im gelben Kasten auf Seite 1 und die einzelnen Termine auf Seite 2. Optional gibst du eine eigene Leistungsbeschreibung für Seite 1 an. Beim Festschreiben merkt sich jede Rechnung ihr Layout, spätere Änderungen am Kunden ändern alte Rechnungen also nicht. Unter Einstellungen gibt es dazu eine **„Muster Großdruck“**-Vorschau.

## Der Haushalt im Überblick

| Bereich | Was du dort machst |
|---|---|
| **Einkauf** | Gemeinsame Liste, nach Laden sortiert. Wird live synchronisiert: Was einer einträgt oder abhakt, sieht der andere sofort. |
| **Aufgaben** | Wiederkehrende Hausarbeiten mit Zuständigkeit. Nach „erledigt“ rutschen sie auf den nächsten Termin. Dazu eine kleine Statistik, wer im Monat wie viel erledigt hat. |
| **Hausarbeits-Termine** | Feste Zeiten zum gemeinsamen Arbeiten, mit Checkliste. Lassen sich auch in den Handy-Kalender exportieren. |
| **Gemeinschaftskonto** | Buchungen von Hand eintragen oder als CSV aus dem Online-Banking importieren. Einzahlungen werden Soll gegen Ist je Person gezeigt. Regeln wie „REWE → Lebensmittel“ kategorisieren automatisch. **Daueraufträge** für eure regelmäßigen Einzahlungen werden am Fälligkeitstag automatisch gebucht. Beim späteren Kontoimport ersetzt die echte Bankbuchung die automatische. |
| **Budget & Fixkosten** | Monatsbudget je Kategorie, geplant gegen ausgegeben. Verträge mit Zahlungsrhythmus, nächster Fälligkeit und dem Datum, bis wann ihr kündigen müsstet. |
| **Auslagen** | Wer hat privat für den Haushalt oder für den anderen bezahlt. Die App zeigt, wer wem wie viel schuldet. Mit „Ausgleich erfassen“ seid ihr wieder quitt. |
| **Sparziele** | Zielbetrag mit Termin. Die App zeigt, wie viel ihr pro Monat zurücklegen müsst. |

**Kontoauszug als CSV:** Im Online-Banking beim Gemeinschaftskonto die Umsätze als CSV exportieren (bei vielen Banken über „Export“ oder „Umsätze herunterladen“). Die Spalten erkennt die App selbst, du kannst die Zuordnung aber anpassen. Doppelte Buchungen werden übersprungen. IBANs aus der Datei werden nicht gespeichert.

## Gut zu wissen

- **Sicherung:** Der kostenlose Firebase-Tarif macht keine automatischen Backups. Lade deshalb einmal im Monat unter Kleingewerbe → Einstellungen eine Sicherung herunterladen. Sie enthält auch eine Kopie der Haushaltsdaten.
- **Offline:** Änderungen ohne Internet werden gespeichert und später übertragen.
- **Erinnerungen:** Benachrichtigungen kommen, solange die App läuft. Am zuverlässigsten auf dem Handy sind die Kalender-Exporte.
- **Kosten:** Der kostenlose Spark-Tarif von Firebase reicht für euch bei Weitem.
