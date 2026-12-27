// Wortlisten. Format pro Eintrag: Wort|Hilfswort (das Hilfswort sieht nur der Imposter).
// Neue Kategorie: einfach einen weiteren Block mit eigener id ergänzen.
const KATEGORIEN = [
  { id: 'essen', name: 'Essen & Trinken', woerter: `
Döner|Nacht
Spaghetti|Lang
Sushi|Roh
Pizza|Rund
Käsefondue|Runde
Popcorn|Laut
Lasagne|Schichten
Pfannkuchen|Wenden
Ananas|Stachelig
Knoblauch|Atem
Brezel|Knoten
Wassermelone|Sommer
Rosenkohl|Kindheit
Milchreis|Zimt
Espresso|Klein
Glühwein|Kalt
Kaugummi|Schuh
Spiegelei|Morgen
Chili|Schmerz
Zuckerwatte|Klebrig
Gulasch|Topf
Avocado|Hipster
Energydrink|Müde
Eiswürfel|Glas` },
  { id: 'tiere', name: 'Tiere', woerter: `
Pinguin|Frack
Faultier|Montag
Giraffe|Hals
Waschbär|Maske
Chamäleon|Farbe
Flamingo|Bein
Oktopus|Arme
Igel|Garten
Mücke|Schlaflos
Papagei|Echo
Maulwurf|Dunkel
Kamel|Durst
Hai|Musik
Dackel|Kurz
Schnecke|Eigenheim
Lama|Spucken
Biene|Fleißig
Eule|Weise
Kakerlake|Überleben
Nilpferd|Schwer
Goldfisch|Vergesslich
Fledermaus|Kopfüber
Stinktier|Abstand
Känguru|Tasche` },
  { id: 'orte', name: 'Orte', woerter: `
Flughafen|Warten
Freibad|Pommes
Friedhof|Ruhe
Sauna|Schwitzen
Bibliothek|Leise
Zahnarzt|Mund
Baumarkt|Samstag
Achterbahn|Schreien
Aufzug|Schweigen
Leuchtturm|Licht
Casino|Hoffnung
Gefängnis|Gitter
Raumstation|Schwerelos
Tankstelle|Teuer
Kreuzfahrtschiff|Buffet
Zirkus|Zelt
Campingplatz|Hering
Autobahn|Schnell
Schrebergarten|Zaun
Museum|Alt
Fitnessstudio|Januar
Kino|Dunkel
Bauernhof|Früh
Wüste|Sand` },
  { id: 'berufe', name: 'Berufe', woerter: `
Pilot|Durchsage
Friseur|Spiegel
Bestatter|Schwarz
Zauberer|Trick
Lehrer|Ferien
Feuerwehrmann|Stange
Hebamme|Anfang
Detektiv|Lupe
Schornsteinfeger|Glück
Influencer|Rabattcode
Bademeister|Pfeife
Dachdecker|Höhe
Richter|Hammer
Tierarzt|Kragen
Koch|Heiß
Fahrlehrer|Nerven
Türsteher|Nein
Astronaut|Anzug
Imker|Summen
Schaffner|Kontrolle
Müllmann|Orange
Wettermoderator|Karte
Clown|Nase
Klempner|Rohr` },
  { id: 'alltag', name: 'Dinge im Haushalt', woerter: `
Klobürste|Bad
Staubsauger|Lärm
Fernbedienung|Verschwunden
Wecker|Hass
Toaster|Springen
Regenschirm|Vergessen
Wäscheständer|Nass
Kühlschrank|Licht
Mülleimer|Voll
Duschvorhang|Anhänglich
Bügeleisen|Falten
Kerze|Stimmung
Zahnbürste|Zweimal
Luftmatratze|Pusten
Föhn|Warm
Mikrowelle|Drehen
Schere|Spitz
Matratze|Weich
Türklingel|Besuch
Wasserkocher|Dampf
Thermomix|Teuer
Bohrmaschine|Nachbar
Tupperdose|Deckel
Verlängerungskabel|Reichweite` },
  { id: 'sport', name: 'Sport & Hobbys', woerter: `
Yoga|Matte
Golf|Loch
Bowling|Schuhe
Minigolf|Bahn
Angeln|Geduld
Skifahren|Pause
Tauchen|Druck
Boxen|Runde
Marathon|Warum
Schach|König
Tanzkurs|Paar
Klettern|Seil
Karaoke|Mut
Stricken|Oma
Tischtennis|Schnell
Reiten|Hoch
Wandern|Blase
Fallschirmspringen|Vertrauen
Dart|Kneipe
Töpfern|Matschig
Puzzeln|Rand
Curling|Besen
Surfen|Balance
Poker|Gesicht` },
  { id: 'film', name: 'Filme, Serien & Figuren', woerter: `
Titanic|Kälte
Harry Potter|Narbe
Star Wars|Vater
Shrek|Zwiebel
Tatort|Sonntag
James Bond|Geschüttelt
Spider-Man|Wand
Der König der Löwen|Onkel
Jurassic Park|Zaun
Batman|Nacht
Findet Nemo|Suche
SpongeBob|Gelb
Der Herr der Ringe|Schmuck
Die Simpsons|Sofa
Pippi Langstrumpf|Stark
Kevin allein zu Haus|Fallen
Barbie|Rosa
Matrix|Tablette
Die Eiskönigin|Loslassen
Pumuckl|Kobold
Breaking Bad|Chemie
Squid Game|Kinderspiel
Dracula|Durst
Godzilla|Groß` },
  { id: 'maerchen', name: 'Märchen & Fantasie', woerter: `
Rotkäppchen|Korb
Hänsel und Gretel|Hunger
Rapunzel|Friseur
Froschkönig|Kuss
Schneewittchen|Obst
Aschenputtel|Schuh
Dornröschen|Müde
Rumpelstilzchen|Name
Einhorn|Regenbogen
Drache|Feuer
Meerjungfrau|Schuppen
Vampir|Zähne
Zahnfee|Kissen
Osterhase|Verstecken
Werwolf|Mond
Gespenst|Laken
Flaschengeist|Drei
Fliegender Teppich|Reise
Hexe|Besen
Zombie|Langsam
Pinocchio|Holz
Weihnachtsmann|Schornstein
Yeti|Schnee
Zwerg|Mütze` },
  { id: 'deutsch', name: 'Typisch deutsch', witzig: true, woerter: `
Handtuch auf der Liege|Morgens
Stoßlüften|Frisch
Sandalen mit Socken|Füße
Mülltrennung|Farben
Pfandautomat|Schlange
Gartenzwerg|Aufpassen
Ruhezeit|Sonntag
Bei Rot stehen bleiben|Vorbild
Steuererklärung|Papier
Spargelzeit|Weiß
Grillen|Männer
Jägerzaun|Grenze
Schützenfest|Uniform
Abendbrot|Kalt
Kaffeefahrt|Decke
Bielefeld|Existenz
Funkloch|Stille
Warnweste|Leuchten
Sauna-Aufguss|Handtuch
Passierschein A38|Wahnsinn
Kehrwoche|Dran
Bausparvertrag|Zukunft
Bratwurst|Senf
Verspätete Bahn|Durchsage` },
  { id: 'peinlich', name: 'Peinliche Momente', witzig: true, woerter: `
Hosenstall offen|Luftzug
Lehrerin „Mama“ nennen|Schule
Falschem Menschen zuwinken|Hand
Spinat zwischen den Zähnen|Lächeln
In die Glastür laufen|Unsichtbar
Klopapier am Schuh|Anhang
Pups im Aufzug|Verdacht
Laut im Bus telefonieren|Zuhörer
Namen vergessen|Begrüßung
Nachricht an den Falschen geschickt|Handy
Beim Singen erwischt|Dusche
Stolpern und Losjoggen|Tarnung
Mikro nicht stumm|Homeoffice
Kellner „Dir auch!“ sagen|Appetit
Hose geplatzt|Bücken
Beim Lästern erwischt|Dahinter
Tür drücken statt ziehen|Schild
Karte abgelehnt|Kasse
Altes Foto geliked|Daumen
Gleiches Outfit wie die Schwiegermutter|Zwilling
Über den eigenen Witz lachen|Allein
Schnarchen im Kino|Geräusch
Ins falsche Auto steigen|Parkplatz
Kompliment falsch verstanden|Schwanger` },
  { id: 'buero', name: 'Büro-Wahnsinn', witzig: true, woerter: `
Kaputter Drucker|Feind
Meeting, das eine Mail sein könnte|Zeit
Passiv-aggressive Mail|Grüße
Kaffeemaschine|Treffpunkt
Obstkorb|Motivation
Weihnachtsfeier|Montag
Fisch in der Mikrowelle|Täter
Geklauter Joghurt|Kühlschrank
Teambuilding|Seil
PowerPoint-Karaoke|Folien
Gehaltserhöhung|Mut
Krankmeldung am Freitag|Zufall
Excel-Tabelle|Zellen
Jogginghose im Homeoffice|Unten
Praktikant|Kopieren
Chef duzen|Feierabendbier
Großraumbüro|Laut
Passwort vergessen|Geburtstag
Mittagstief|Augen
Motivationsposter|Wand
Kuchen in der Küche|Rundmail
Bürostuhlrennen|Rollen
Kündigung|Schluss
Betriebsrat|Rechte` },
  { id: 'party', name: 'Party & Feiern', witzig: true, woerter: `
Kater|Reue
Polonaise|Schultern
Bierpong|Becher
Mitternachtssnack|Fettig
Flaschendrehen|Kreis
Nachbar klingelt|Uhrzeit
DJ Ötzi|Mütze
Nudelsalat|Mitbringen
Den Ex anrufen|Fehler
Konfetti|Monate
Junggesellenabschied|Bauchladen
Schlange vor dem Klo|Freundschaft
Discokugel|Glitzer
Luftgitarre|Unsichtbar
Mottoparty|Verkleidung
Ballermann|Eimer
Trinkspiel|Regeln
Nach Hause ohne Tschüss|Verschwinden
Fotobox|Requisiten
Taxi um vier Uhr früh|Adresse
Macarena|Hände
Betrunkener Onkel|Hochzeit
Jacken auf dem Bett|Haufen
Wer bringt Eis mit?|Schmelzen` },
  { id: 'absurd', name: 'Völlig absurd', witzig: true, woerter: `
Pinguin mit Regenschirm|Unnötig
Oma auf dem Skateboard|Hüfte
Aggressive Gans|Flucht
Furzkissen|Geräusch
Toupet im Wind|Fliegen
Nacktkatze|Kalt
Einzelne Socke|Einsam
Quietscheentchen|Wanne
Unsichtbarer Freund|Gespräch
Außerirdischer im Supermarkt|Fremd
Singender Fisch an der Wand|Batterien
Tanzende Banane|Krumm
Schnurrbart zum Ankleben|Verkleidung
Ziege auf dem Dach|Klettern
Taube mit Brotring|Kette
Sprechendes Navi|Wenden
Hund mit Schuhen|Gang
Achselhaar-Zopf|Flechten
Gebrauchte Zahnseide|Faden
Ninja im Altersheim|Lautlos
Vegetarischer Vampir|Tomate
Dinosaurier auf Rollschuhen|Bremsen
Bärtiges Baby|Rasieren
Klo mit Aussicht|Sitzen` },
  { id: 'beziehung', name: 'Liebe & Familie', witzig: true, woerter: `
Schwiegermutter|Besuch
Erstes Date|Nervös
Decke klauen|Nacht
Kosename|Hase
Möbelhaus zu zweit|Streit
Familienfoto|Lächeln
„Mir egal“ beim Essenbestellen|Entscheidung
Heiratsantrag|Knie
Kalte Füße im Bett|Schock
Familien-Chatgruppe|Guten Morgen
Dating-App|Wischen
Weihnachten mit allen|Politik
Vergessener Jahrestag|Blumen
Partnertattoo|Ewig
Geschwisterstreit|Vordersitz
Elternabend|Kleine Stühle
Schnarchender Partner|Sofa
„Wir müssen reden“|Angst
Brautstrauß|Fangen
Fernbeziehung|Bahn
Papawitz|Augenrollen
Omas Kekse|Dose
Pubertät|Tür
Eheringe|Finger` },
].map(k => ({ ...k, woerter: k.woerter.trim().split('\n').map(z => z.split('|')) }));
