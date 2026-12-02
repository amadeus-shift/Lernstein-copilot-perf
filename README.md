# Lernstein

Lernstein ist eine kostenlose Lern-App für Edelsteine. Übe Namen, Eigenschaften und Erkennungsmerkmale in kurzen Runden – auf Deutsch oder Englisch und auch ohne dauerhafte Internetverbindung.

<p>
  <a href="https://wasserfall-matrix.github.io/Lernstein/">
    <img src="./assets/icon.png" width="40" height="40" alt="Lernstein">
    <strong>Lernstein öffnen ↗</strong>
  </a>
</p>

## Auf dem Handy oder Computer nutzen

Du kannst Lernstein direkt im Browser öffnen. Wenn du möchtest, legst du zusätzlich ein App-Symbol auf den Startbildschirm:

- **iPhone oder iPad:** Öffne Lernstein in Safari, tippe auf **Teilen** und wähle **Zum Home-Bildschirm**.
- **Android:** Öffne Lernstein in Chrome und wähle im Browsermenü **App installieren** oder **Zum Startbildschirm hinzufügen**.
- **Computer:** Chrome und Edge bieten je nach Version ein Installationssymbol in der Adressleiste oder den Menüpunkt **Lernstein installieren**. Bei Firefox und anderen Browsern unterscheiden sich die Möglichkeiten. Fehlt die Installationsoption, kannst du die Seite als Lesezeichen speichern.

Die genauen Menünamen können je nach Gerät und Browser etwas abweichen.

## Lernstein offline verwenden

Öffne die App zuerst mit Internetverbindung und lass sie laden, bis der Status **Offline-Bibliothek bereit** anzeigt. Die Grunddaten und die normalen Steinbilder werden dann auf diesem Gerät gespeichert. Zusätzliche Galeriebilder kannst du unter **Einstellungen** separat laden.

Dein Lernstand bleibt im Browser auf diesem Gerät. Er wird nicht automatisch auf andere Geräte übertragen. Wenn du Browserdaten löschst oder den Browser wechselst, kann dein Lernstand verloren gehen. Sichere ihn deshalb vorher unter **Einstellungen** als Datei und bewahre diese Datei auf.

## Eine Lernrunde starten

1. Wähle auf **Start** dein Lernziel: Basissteine, Favoriten, eine Steingruppe oder die ganze Bibliothek.
2. Wähle über die Lernbereich-Tabs, was du üben möchtest, zum Beispiel Namen oder Härte.
3. Wähle eine Übungsart: selbst eintippen, Karteikarten, Auswahl, Zuordnen oder Wiederholen.
4. Beantworte die Frage. Mit **Enter** kannst du deine Antwort prüfen und danach zur nächsten Frage gehen.

Deine Fundserie und die Zahl der zur Wiederholung vorgemerkten Steine stehen oben auf der Startseite. In der **Steinbibliothek** kannst du Steine suchen und als Favoriten markieren. Unter **Werkstatt** findest du die Empfindlichkeitstabellen.

## Einstellungen und Aktualisierungen

Unter **Einstellungen** kannst du unter anderem den Rückmeldeton nach richtigen Antworten ein- oder ausschalten, das Erscheinungsbild ändern und deinen Lernstand sichern oder wiederherstellen. Das Erscheinungsbild steht standardmäßig auf **Automatisch**: dunkel von 21:00 bis 07:30 Uhr nach der lokalen Gerätezeit, sonst hell. Eine manuelle Hell- oder Dunkel-Auswahl bleibt aktiv, bis du wieder **Automatisch** wählst. Ältere gespeicherte Hell-/Dunkel-Auswahlen werden als manuelle Präferenz übernommen.

Für Aktualisierungen öffnest du das Symbol mit den kreisenden Pfeilen. Auf dem Handy findest du es im Menü ☰. Das Symbol prüft sofort; sobald die neue Version tatsächlich übernommen wurde, lädt sich die App automatisch neu.

## Wenn etwas nicht klappt

- **Die Offline-Bibliothek ist unvollständig:** Verbinde dich mit dem Internet, öffne das Offline-Symbol und wähle **Offline-Bilder laden**. Warte, bis der Status bereit ist.
- **Die App wirkt veraltet:** Öffne **Aktualisierungen prüfen**. Die App meldet, ob sie aktuell ist, lädt ein verfügbares Update und startet danach neu.
- **Dein Lernstand fehlt:** Prüfe, ob du denselben Browser auf demselben Gerät verwendest. Einen zuvor exportierten Lernstand kannst du in den Einstellungen wiederherstellen.
- **Du kannst Lernstein nicht installieren:** Die Installationsfunktion hängt von Browser und Gerät ab. Nutze Lernstein direkt im Browser oder speichere die Seite als Lesezeichen.

## Quellen und Datenschutz

Die Stein-Steckbriefe verlinken auf die jeweilige Quelle, darunter die [Edelstein-Enzyklopädie von Patrick Voillot](https://www.patrickvoillot.com/de/enzyklopaedie/). Lernstein benötigt kein Benutzerkonto. Lernfortschritt und Einstellungen bleiben im lokalen Browserspeicher; Sicherungsdateien werden nur dann übertragen, wenn du sie selbst weitergibst.

## Hinweise für Mitwirkende

Lernstein ist eine statische Web-App. Für eine lokale Vorschau im Repository kannst du einen einfachen Webserver starten:

```sh
python3 -m http.server 8000
```

Öffne anschließend `http://localhost:8000`. Für Offline-Funktionen muss die App über HTTP oder HTTPS laufen. Die Tests startest du mit `node --test tests/*.test.js`. Veröffentlichungen auf GitHub Pages werden nach Änderungen auf `main` automatisch gestartet.
