# Imposter

Deutsches Partyspiel für 3 bis 20 Leute und ein Handy, das herumgereicht wird. Alle sehen dasselbe geheime Wort, nur der Imposter nicht.

**Starten:** `index.html` im Browser öffnen. Kein Build, keine Installation.

## Ablauf

1. Namen eintragen, Kategorien und Regeln wählen.
2. Reihum die Karte gedrückt halten, Wort merken, weitergeben.
3. Jeder sagt ein passendes Wort, danach wird diskutiert und abgestimmt.
4. Auflösung. Ein erwischter Imposter darf das Wort noch raten.

**Punkte:** Alle Imposter erwischt: +1 für alle anderen. Unentdeckter Imposter: +2. Erwischt, aber Wort erraten: +1.

## Wörter ändern

Alle Wörter stehen in `woerter.js`, eine Zeile pro Eintrag: `Wort|Hilfswort` oder `Wort|Hilfswort|Art`. Ohne eigene Art gilt die der Kategorie. Eigene Wörter lassen sich auch direkt im Spiel eintragen; sie bleiben im Browser gespeichert.

## Figuren ändern

Die 20 Spielfiguren (Name, Farbe, Verkleidung) stehen in `figuren.js`.
