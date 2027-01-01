# Imposter

Deutsches Partyspiel für 3 bis 30 Leute. Entweder geht ein Handy herum, oder alle spielen in einer Lobby am eigenen Handy. Es gibt zwei Spiele:

- **Geheimes Wort:** Alle sehen dasselbe Wort, nur der Imposter nicht.
- **Falsche Frage:** Alle beantworten geheim dieselbe Frage, nur der Imposter bekommt unbemerkt eine ähnliche andere. Danach erscheinen alle Antworten.

**Starten:** `index.html` im Browser öffnen. Kein Build, keine Installation. Das Spiel ist fürs Handy gemacht; über „Zum Home-Bildschirm“ startet es wie eine App.

## Ablauf (Geheimes Wort)

1. Namen eintragen, Kategorien und Regeln wählen.
2. Reihum die Karte gedrückt halten, Wort merken, weitergeben.
3. Jeder sagt ein passendes Wort, danach wird diskutiert und abgestimmt.
4. Auflösung. Ein erwischter Imposter darf das Wort noch raten.

**Punkte:** Alle Imposter erwischt: +1 für alle anderen. Unentdeckter Imposter: +2. Erwischt, aber Wort erraten: +1.

## Lobby (jeder am eigenen Handy)

Oben „Online“ wählen. Einer tippt auf „Lobby öffnen“ und ist Host. Die anderen scannen den QR-Code, öffnen den Link oder geben den Code ein. Mit nur ein oder zwei Leuten startet nach einer Warnung eine Testrunde ohne Punkte. Jeder sieht seine Karte oder Frage auf dem eigenen Handy, antwortet und stimmt dort ab. Der Host wählt Spiel und Kategorien und schaltet weiter; sein Handy muss dabei an und die Seite offen bleiben. Der Host kann die Leitung abgeben; verschwindet er, kann jeder Gast übernehmen (Punkte bleiben, die laufende Runde verfällt).

Einstellbar sind Antwort-, Diskussions- und Abstimmzeit. „Runde sofort auflösen“ beendet eine Runde ohne Punkte.

Die Seite hat keinen eigenen Server. Die Handys tauschen sich über öffentliche MQTT-Vermittler aus (Liste oben in `netz.js`), die Nachrichten sind mit einem Schlüssel aus dem Lobby-Code verschlüsselt. Wer den Code hat, kann mitlesen, also nur an Mitspieler geben. Die Lobby braucht Internet, das Spiel mit einem Handy nicht. Der QR-Code entsteht mit `qrcode.js` (Kazuhiko Arase, MIT-Lizenz).

## Wörter ändern

Alle Wörter stehen in `woerter.js`, eine Zeile pro Eintrag: `Wort|Hilfswort` oder `Wort|Hilfswort|Art`. Ohne eigene Art gilt die der Kategorie. Eigene Wörter lassen sich auch direkt im Spiel eintragen; sie bleiben im Browser gespeichert.

## Fragen ändern

Alle Fragenpaare stehen in `fragen.js`, eine Zeile pro Runde: `Frage|Ähnliche Frage`.

## Figuren ändern

Die 40 Spielfiguren (Name, Farbe, Verkleidung) stehen in `figuren.js`, dazu der Kopfschmuck und die Farben für selbst gestaltete Enten.

Nach Änderungen an einer `.js`-Datei die Nummer hinter `?v=` in `index.html` hochzählen, damit alle Handys die neue Fassung laden.
