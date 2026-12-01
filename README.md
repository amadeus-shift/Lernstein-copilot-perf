# Lernstein

Eine zweisprachige, offlinefähige Web-App zum Lernen von Edelstein-Namen und ihren Eigenschaften. Die App ist eine statische PWA ohne Laufzeit-Abhängigkeiten und kann auf Mobilgeräten, Tablets und Desktop-Browsern verwendet werden.

<p align="center">
  <a href="https://wasserfall-matrix.github.io/Lernstein/"><img src="assets/open-web-app.svg" alt="Lernstein-Web-App öffnen"></a>
</p>

## Lokal starten

Die Dateien müssen über HTTP ausgeliefert werden, damit Service Worker und Offline-Speicherung funktionieren:

```sh
python3 -m http.server 8000
```

Anschließend `http://localhost:8000` öffnen. Die erste Online-Sitzung lädt die Browser-Datendatei und alle verfügbaren Steinbilder in den Service-Worker-Cache. Der Status oben zeigt an, ob die Offline-Bibliothek vollständig ist.

Die aktuelle App-Version steht in `version.json` und wird in der Kopfzeile angezeigt. Bei einer Veröffentlichung müssen `version.json` und `CACHE_NAME` in `service-worker.js` gemeinsam aktualisiert werden; der sichtbare Button prüft den Service Worker auf eine neue Fassung.

## Inhalte und Herkunft

- `data/gemstones.sqlite` ist die SQLite-Quelldatenbank.
- `data/gemstones.json` ist der statische, von der Web-App offline lesbare Export derselben Einträge.
- `data/sensitivity-table.json` enthält die vom Nutzer bereitgestellte Werkstatttabelle (Seite 42). Dunkle Markierungen werden neutral wiedergegeben, da die Vorlage ihre Bedeutung nicht erklärt; unleserliche Zellnotizen sind zur Prüfung markiert.
- `data/workshop-sensitivity-pdf.json` enthält getrennt davon die drei Seiten der PDF „Chemisches Verhalten der Edel- und Schmucksteine“ von Benno Bühlmann / Schule für Gestaltung Zürich (Fasser / Goldschmiede GO 17 A). Die Originalformulierungen, leeren Felder und Bindestriche bleiben erhalten; die PDF enthält keine ausdrückliche Legende.
- `assets/gems/` enthält lokale Bilder. Dateinamen basieren auf dem deutschen Eintragsnamen.
- `assets/gems/*-extra-*.jpg|png|webp` enthält 901 zusätzliche, quellenbelegte Galerieaufnahmen. Die JSON-/SQLite-Metadaten behalten Bildcaption und Patrick-Voillot-Quell-URL je Aufnahme; 251 von 281 Steckbriefen haben mindestens eine zusätzliche Aufnahme.
- Die Zusatzbilder werden nicht automatisch Teil des Basis-Caches. In **Einstellungen** können sie über „Zusatzbilder laden“ einmalig in einen separaten Offline-Cache geladen werden. Danach lässt sich die Bildvariante optional beim Üben aktivieren; eine Wiederholung desselben Fotos unmittelbar nacheinander wird vermieden.
- `assets/crystal-systems/` enthält sieben lokal gespeicherte Kristallform-Abbildungen aus den passenden Patrick-Voillot-Steckbriefen. In der Kristallsystem-Übung erscheinen sie mit Beispielstein und verlinkter Quelle; amorphe Stoffe erhalten bewusst keine erfundene Kristallform.
- `assets/mit/tabler/` enthält lokal gebündelte Tabler-Icons für Navigation und Antwortfeedback. Tabler Icons stehen unter MIT-Lizenz; die Lizenz und Dateiattribution liegen im selben Ordner.
- Die deutsche und englische Enzyklopädie sowie der direkte Steckbrief sind je Eintrag als Quelle verlinkt; auch die Bildquelle ist in der Datenbank vermerkt.
- Der Importer speichert ausschließlich Angaben, die in den Steckbriefen belegt sind. Fehlende Werte bleiben leer. Die Quelle weist keine separate geologische Entstehung aus; dieses Feld bleibt daher ausdrücklich unbelegt statt ergänzt.
- Bei manchen Mohs-Angaben nennt die Quelle `0.0` als obere Grenze. Da das kein gültiger Wert der Mohs-Skala ist, zeigt die App nur den vorhandenen Wert und markiert die Angabe als unvollständig.
- Zur Aktualisierung der Quelle: `python3 scripts/import_encyclopedia.py`. Das benötigt eine Internetverbindung; die fertige App nicht.
- Lernstand, Wiederholungsplan, Serie und schwierige Steine liegen ausschließlich im lokalen Browser-Speicher. Es gibt keine Konten oder Synchronisierung.

Quelle: [Patrick Voillot – Enzyklopädie](https://www.patrickvoillot.com/de/enzyklopaedie/).

## GitHub Pages

Der Workflow unter `.github/workflows/pages.yml` prüft die JavaScript-Dateien und Zustands-Tests, bevor er ein Pages-Artefakt erstellt und veröffentlicht. Pushes auf `main` starten die Veröffentlichung automatisch.

**Manuell per Knopfdruck veröffentlichen:** Öffne auf GitHub im Repository den Tab **Actions**, wähle **Deploy Lernstein to GitHub Pages**, klicke **Run workflow**, wähle den Branch **main** und bestätige mit **Run workflow**. Der Lauf ist im selben Tab sichtbar; nach erfolgreichem Abschluss ist die Version unter [wasserfall-matrix.github.io/Lernstein](https://wasserfall-matrix.github.io/Lernstein/) verfügbar.

**Aus Copilot heraus veröffentlichen:** Nutze im Workspace den **Run**-Button, um `.github/github-app.yml` auszuführen; das Script startet den Pages-Workflow auf `main` direkt über die GitHub-API. Alternativ öffne das Canvas **Lernstein veröffentlichen** und klicke **Jetzt veröffentlichen**, um zusätzlich den Laufstatus zu sehen. Für den Run-Button muss die Repository-Konfiguration in Copilot geprüft und akzeptiert sein. GitHub benötigt ein Konto mit Admin-Rechten auf diesem Repository; das Script nutzt `GH_TOKEN` oder den von Copilot bereitgestellten Token für das Konto `wasserfall-matrix`. Das Canvas fragt separat ausdrücklich nach der Token-Freigabe; weder Script noch Canvas speichern das Token.

Der Ablauf ist in Prüfung/Artefakt und Veröffentlichung getrennt. Veröffentlichungen werden serialisiert statt während eines laufenden Deploys abgebrochen; zum Paketieren gelten nur Lese-Rechte, und Schreib-/OIDC-Rechte für Pages gibt es ausschließlich im Deploy-Job. Aktionen sind auf feste Commit-SHAs gepinnt. Bei einem Wiederholungsversuch prüft der Paket-Job, ob das Artefakt für genau diesen Lauf bereits existiert, und lädt es nicht ein zweites Mal hoch. Ein manueller Lauf muss von `main` ausgehen. Für einen Retry entweder **Re-run failed jobs** nutzen oder mit **Run workflow** einen neuen Lauf auf `main` starten; nicht **Re-run all jobs** verwenden, da diese Option bei GitHub-Artefakten einen doppelten Namen erzeugen kann.

GitHub Pages muss im Repository auf **GitHub Actions** als Quelle gesetzt sein.

Die veröffentlichte Projektseite dieses Repositorys ist [wasserfall-matrix.github.io/Lernstein](https://wasserfall-matrix.github.io/Lernstein/).

## Übungsarten

Namen, Mohs-Härte und weitere Eigenschaften sind jeweils mit Eingabe, Karteikarten, Auswahl, Zuordnen und zeitlich gestaffelter Wiederholung verfügbar. Fortschritt und Quellenangaben funktionieren offline; Sprache und Hell-/Dunkelmodus werden lokal gemerkt.

## Lernpfade und Steinbibliothek

Auf der Startseite wird vor jeder Runde ein Lernpfad gewählt: 20 Basissteine, persönliche Favoriten, eine Steingruppe oder die gesamte Bibliothek. Der Umfang einer Runde richtet sich nach dem gewählten Pfad. Eigenschaften zum Üben werden ausschließlich über die Lernbereich-Tabs ausgewählt. Die Steinbibliothek zeigt unter anderem Gruppen, Härte, Farbe und Kristallsystem und kann Favoriten markieren.

## Sammlung und Datensicherung

Ein Stein kommt nach drei richtigen Wiederholungen in die eigene Sammlung. Ränge richten sich ausschließlich nach der Zahl dieser sicher gelernten Steine; „Glanz“ bleibt eine Mineraleigenschaft und ist keine Spielwährung. Das Tagesziel zählt richtige Antworten, das Wochenziel führt zu einer konkreten Auszeichnung. Sammlung, Fundserie und Auszeichnungen sind optional und bleiben lokal. Sicherungen lassen sich in den Einstellungen als JSON-Datei exportieren oder wiederherstellen; dort lässt sich der lokale Lernstand auch zurücksetzen. Bewahre exportierte Sicherungen selbst auf; sie werden nicht an einen Server übertragen.
