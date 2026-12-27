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
Eiswürfel|Glas
Currywurst|Bude
Maultaschen|Versteck
Tiramisu|Löffel
Erdnussbutter|Klebrig
Zwiebel|Tränen
Banane|Affe
Honig|Bär
Rührei|Pfanne
Gurke|Glas
Tomatensaft|Flugzeug
Kartoffelpüree|Stampfen
Marshmallow|Lagerfeuer
Bratapfel|Winter
Austern|Schlürfen
Lakritz|Geschmackssache
Fischstäbchen|Kapitän
Kaviar|Reich
Tofu|Ersatz
Weißbier|Schaum
Haferflocken|Pferd` },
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
Känguru|Tasche
Elefant|Gedächtnis
Krokodil|Tränen
Schmetterling|Bauch
Schildkröte|Panzer
Pfau|Angeber
Wildschwein|Wald
Specht|Kopfschmerzen
Hamster|Rad
Esel|Stur
Qualle|Strand
Panda|Bambus
Koala|Umarmung
Zebra|Streifen
Hahn|Früh
Storch|Lieferung
Delfin|Lächeln
Schaf|Zählen
Erdmännchen|Wache
Ameise|Straße
Zecke|Gras` },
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
Wüste|Sand
Wartezimmer|Zeitschriften
Spielplatz|Rutsche
Kirche|Glocke
Eisdiele|Kugel
Tiefgarage|Suchen
Iglu|Bauen
Berghütte|Aussicht
Dachboden|Staub
Keller|Spinne
Waschsalon|Münzen
Flohmarkt|Feilschen
Pyramide|Dreieck
Oktoberfest|Zelt
Stadion|Welle
Bushaltestelle|Regen
Krankenhaus|Flur
Tropfsteinhöhle|Taschenlampe
Einsame Insel|Palme
Geisterbahn|Wagen
Standesamt|Ja` },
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
Klempner|Rohr
Kellner|Tablett
Bäcker|Nachts
Polizist|Blaulicht
Chirurg|Handschuhe
Lkw-Fahrer|Raststätte
Schiedsrichter|Beleidigt
Tätowierer|Bereuen
Model|Laufen
Gärtner|Schere
Postbote|Hund
Anwalt|Robe
Politiker|Versprechen
Stuntman|Aua
Archäologe|Pinsel
Kapitän|Mütze
Optiker|Buchstaben
Gerichtsvollzieher|Aufkleber
Hausmeister|Schlüssel
Metzger|Messer
Souffleuse|Flüstern` },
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
Verlängerungskabel|Reichweite
Spülmaschine|Einräumen
Spiegel|Wahrheit
Kissen|Schlacht
Teppich|Flecken
Dosenöffner|Kurbel
Nudelholz|Rollen
Pömpel|Saugen
Wärmflasche|Bauch
Blumenvase|Wasser
Schuhlöffel|Ferse
Korkenzieher|Drehen
Rauchmelder|Piepen
Fliegenklatsche|Jagd
Bilderrahmen|Schief
Nagelknipser|Halbmond
Müllbeutel|Reißen
Hängematte|Schaukeln
Heizung|Knopf
Knoblauchpresse|Putzen
Taschentuch|Nase` },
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
Poker|Gesicht
Fußball|Abseits
Trampolin|Oben
Sumoringen|Gewicht
Ballett|Spitze
Bogenschießen|Mitte
Stabhochsprung|Matte
Billard|Kugel
Eiskunstlauf|Pirouette
Skateboard|Knie
Synchronschwimmen|Nasenklammer
Rudern|Takt
Bungee-Jumping|Gummi
Briefmarken sammeln|Album
Geocaching|Schatz
Schlittschuhlaufen|Rutschig
Tauziehen|Seil
Seifenkistenrennen|Eigenbau
Breakdance|Kopf
Lagerfeuer machen|Gitarre
Federball|Wind` },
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
Godzilla|Groß
Indiana Jones|Hut
Fluch der Karibik|Rum
E.T.|Telefon
Avatar|Blau
Rocky|Treppe
Terminator|Wiederkommen
Zurück in die Zukunft|Auto
Ghostbusters|Schleim
Dinner for One|Stolpern
Der weiße Hai|Boot
King Kong|Hochhaus
Pokémon|Fangen
Asterix und Obelix|Trank
Tom und Jerry|Jagd
Forrest Gump|Pralinen
Game of Thrones|Stuhl
Haus des Geldes|Maske
Die Sendung mit der Maus|Erklären
Bibi Blocksberg|Kartoffelbrei
Der Schuh des Manitu|Western
Minions|Banane
Wednesday|Zöpfe
Stranger Things|Lichterkette
Dirty Dancing|Melone` },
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
Zwerg|Mütze
Rübezahl|Berge
Frau Holle|Betten
Gestiefelter Kater|Schuhe
Bremer Stadtmusikanten|Stapel
Der Wolf und die sieben Geißlein|Kreide
Prinzessin auf der Erbse|Matratze
Des Kaisers neue Kleider|Nackt
Sterntaler|Hemd
Tischlein deck dich|Essen
Goldesel|Reich
Zauberspiegel|Ehrlich
Riese|Schuhgröße
Phönix|Asche
Troll|Brücke
Kobold|Streich
Zentaur|Halb
Kristallkugel|Zukunft
Zauberstab|Holz
Tarnumhang|Weg
Hase und Igel|Rennen` },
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
Verspätete Bahn|Durchsage
Autobahn ohne Tempolimit|Links
TÜV|Plakette
Laterne laufen|November
Schwarzfahren|Kontrolle
Rasen mähen am Samstag|Lärm
Kartoffelsalat an Heiligabend|Tradition
Jack-Wolfskin-Jacke|Partnerlook
Schrankwand|Eiche
Kleingartenverein|Hecke
Brückentag|Planung
Rabattmarken|Kleben
Bargeld|Klimpern
Mahlzeit sagen|Mittag
Lüften im Winter|Kippen
Apfelschorle|Mischung
Fax|Amt
Kegelclub|Alle neune
Straßenfest|Bierbank
Mett-Igel|Zwiebeln
Einwohnermeldeamt|Nummer` },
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
Kompliment falsch verstanden|Schwanger
Alarmanlage im Laden ausgelöst|Piepen
Schwimmhose verloren|Welle
Vor allen stolpern|Bühne
Zweimal denselben Witz erzählen|Stille
Etikett hängt noch dran|Neu
Im Restaurant laut niesen|Suppe
Falsches Klo benutzt|Tür
Sprachnachricht laut abgespielt|Zug
Pulli falsch herum|Naht
Eltern auf der Klassenfahrt|Begleitung
Beim Selfie erwischt|Grimasse
Handyklingeln im Theater|Dunkel
Rede vergessen|Schweiß
Ausgestopftes Tier gestreichelt|Echt
Beim Vorstellungsgespräch rülpsen|Bewerbung
Küsschen links, Küsschen rechts|Nase
Mit vollem Mund antworten|Krümel
Brille auf dem Kopf suchen|Blind
Schweißflecken|Arme
Zu früh klatschen|Konzert` },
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
Betriebsrat|Rechte
Reply-All-Katastrophe|Alle
Kopierpapier leer|Fach
Kollege isst Thunfisch|Nase
Rückenschmerzen|Stuhl
Vertretung|Urlaub
Stempeluhr|Minuten
Klimaanlagen-Streit|Grad
Aktenvernichter|Streifen
Feierabend|Endlich
Betriebsausflug|Bus
Post-it|Gelb
Überstunden|Dunkel
Flipchart|Stift
Kantine|Mittwoch
Du bist noch stumm!|Video
Buzzword-Bingo|Englisch
Zimmerpflanze im Büro|Vertrocknet
IT-Hotline|Neustart
Visitenkarte|Hosentasche
Büroklammer|Biegen` },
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
Wer bringt Eis mit?|Schmelzen
Limbo|Tief
Topfschlagen|Löffel
Reise nach Jerusalem|Stühle
Schaumparty|Nass
Türsteher überreden|Schuhe
Garderobenmarke|Nummer
Wunderkerze|Funken
Geburtstag vergessen|Datum
Wahrheit oder Pflicht|Geheimnis
Hüpfburg|Socken
Karneval|Bonbons
Raclette|Pfännchen
Bleigießen|Orakel
Shots|Kurz
After-Hour|Sonne
Bowle|Obst
Playlist-Streit|Kabel
Schlafen auf der Couch|Rücken
Wette verloren|Einsatz
Überraschungsparty|Licht aus` },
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
Klo mit Aussicht|Sitzen
Kuh auf der Rolltreppe|Stufen
Nilpferd im Tutu|Ballett
Schwimmflügel für Fische|Sicherheit
Kaktus-Umarmung|Aua
Hamster mit Führerschein|Lenkrad
Pudel mit Dauerwelle|Locken
Aufblasbares Känguru|Luft
Toaster mit WLAN|Update
Pizza Ananas-Sauerkraut|Verbrechen
Skelett auf Diät|Knochen
Schnecke mit Raketenantrieb|Tempo
Gartenzwerg-Armee|Marschieren
Käse als Kopfkissen|Geruch
Eichhörnchen mit Bankkonto|Sparen
Geist mit Höhenangst|Schweben
Pirat mit Seekrankheit|Übel
Möwe klaut Pommes|Sturzflug
Fußpilz-Sammlung|Zehen
Gummihuhn|Quietschen
Einbeiniger Tausendfüßler|Schuhe` },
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
Eheringe|Finger
Fernseher-Streit|Knopf
Romantisches Dinner|Kerze
Zusammenziehen|Kartons
Beste Freundin|Geheimnis
Hochzeitstanz|Üben
Flitterwochen|Palme
Stammbaum|Äste
Ghosting|Stille
Valentinstag|Rosen
Zahnpastatube offen|Deckel
Pärchenurlaub|Test
Babyfon|Rauschen
Erbtante|Nett sein
Namen fürs Baby|Liste
Knutschfleck|Schal
Liebesbrief|Parfüm
Speeddating|Glocke
Klodeckel-Debatte|Oben
Eifersucht|Handy
Patchworkfamilie|Kompliziert` },
  { id: 'laender', name: 'Länder & Städte', woerter: `
Paris|Turm
Italien|Stiefel
Japan|Höflich
Australien|Kopfüber
Venedig|Nass
New York|Gelb
Ägypten|Sand
Schweiz|Neutral
Mallorca|Eimer
Berlin|Bär
Hamburg|Fisch
Köln|Dom
Island|Vulkan
Brasilien|Tanz
Schottland|Rock
Las Vegas|Licht
Rom|Alt
Holland|Rad
Norwegen|Tief
Mexiko|Scharf
China|Mauer
Indien|Bunt
Dubai|Hoch
London|Nebel
Hawaii|Blumen
Vatikan|Klein
Nordpol|Bart
Wien|Walzer
Griechenland|Säulen
Kanada|Sirup
Pisa|Schief
Transsilvanien|Biss
München|Teuer
Istanbul|Brücke` },
  { id: 'musik', name: 'Musik & Instrumente', woerter: `
Blockflöte|Schmerzen
Triangel|Ecke
Schlagzeug|Nachbarn
Dudelsack|Rock
Geige|Schulter
Klavier|Tasten
Harfe|Engel
Akkordeon|Ziehen
Trompete|Backen
E-Gitarre|Strom
Oper|Glas
Schlager|Klatschen
Nationalhymne|Aufstehen
Ohrwurm|Kopf
Schallplatte|Kratzer
Dirigent|Stock
Boyband|Kreischen
Last Christmas|Jährlich
Bohemian Rhapsody|Lang
Atemlos|Nacht
Happy Birthday|Kerzen
Alphorn|Berg
Techno|Bum
Heavy Metal|Haare
Kopfhörer|Verknotet
Festival|Matsch
Eurovision Song Contest|Punkte
Beatles|Pilz
Michael Jackson|Rückwärts
Mozart|Kugel
Chor|Gemeinsam
Mikrofon|Test
Jodeln|Echo
Maultrommel|Zähne` },
  { id: 'koerper', name: 'Körper & Gesundheit', woerter: `
Bauchnabel|Fusseln
Ellenbogen|Ecke
Schluckauf|Erschrecken
Gänsehaut|Kalt
Blinddarm|Überflüssig
Weisheitszahn|Backe
Gips|Unterschreiben
Sonnenbrand|Krebs
Zunge|Frech
Achselhöhle|Kitzeln
Glatze|Glänzen
Augenbraue|Zupfen
Muskelkater|Treppe
Niesen|Gesundheit
Fieber|Glas
Pickel|Drücken
Ohrläppchen|Hängen
Kniescheibe|Rund
Mückenstich|Kratzen
Pflaster|Abreißen
Spritze|Wegschauen
Zahnspange|Draht
Blaue Flecken|Farbe
Haare|Schlechter Tag
Schnurrbart|Milch
Gehirn|Nuss
Fingerabdruck|Tatort
Doppelkinn|Foto
Milchzahn|Wackeln
Kleiner Zeh|Tischbein
Magenknurren|Laut
Gähnen|Ansteckend
Rippe|Gitter
Lachfalten|Alter` },
  { id: 'natur', name: 'Natur & Wetter', woerter: `
Regenbogen|Topf
Gewitter|Zählen
Vulkan|Spucken
Tornado|Drehen
Schneemann|Karotte
Nordlicht|Grün
Wasserfall|Rauschen
Kaktus|Durst
Pilz|Männlein
Moos|Weich
Ebbe|Weg
Brennnessel|Tee
Sonnenblume|Kerne
Nebel|Scheinwerfer
Lawine|Rollen
Vollmond|Heulen
Sternschnuppe|Wunsch
Erdbeben|Wackeln
Pusteblume|Atem
Kastanie|Männchen
Eiszapfen|Tropfen
Treibsand|Langsam
Fata Morgana|Durst
Hagel|Beulen
Kleeblatt|Vier
Herbstlaub|Haufen
Tannenbaum|Nadeln
Muschel|Ohr
Koralle|Bunt
Gletscher|Schmelzen
Heuschnupfen|Frühling
Pfütze|Gummi
Sonnenfinsternis|Brille
Fossil|Stein` },
  { id: 'technik', name: 'Technik & Internet', woerter: `
WLAN|Unsichtbar
Selfie-Stick|Arm
Emoji|Gesicht
Algorithmus|Vorschlag
Akku leer|Rot
Drohne|Summen
Roboter|Metall
Cookies akzeptieren|Klicken
Captcha|Ampel
USB-Stick|Umdrehen
Taschenrechner|Zahlen
Satellit|Oben
3D-Drucker|Schicht
Smartwatch|Schritte
Virenscanner|Schutz
Streaming|Noch eine
Podcast|Reden
Meme|Lachen
Katzenvideo|Zeit
Ladekabel|Zu kurz
Alexa|Zuhören
Taschenlampe|Batterie
E-Scooter|Gehweg
Künstliche Intelligenz|Schlau
Bluescreen|Farbe
Spam|Prinz
Screenshot|Beweis
QR-Code|Quadrat
Wikipedia|Hausaufgaben
Autokorrektur|Falsch
Windrad|Drehen
Solaranlage|Dach
Faxgerät|Piepen
Hashtag|Zaun
Livestream|Jetzt` },
  { id: 'fahrzeuge', name: 'Fahrzeuge & Verkehr', woerter: `
U-Boot|Druck
Heißluftballon|Korb
Traktor|Langsam
Gabelstapler|Lager
Panzer|Kette
Feuerwehrauto|Leiter
Hubschrauber|Wind
Segelboot|Flaute
Rakete|Rückwärts
Tandem|Zwei
Einrad|Balance
Gondel|Singen
Wohnmobil|Rentner
Limousine|Lang
Bobbycar|Kinder
Schlitten|Hund
Straßenbahn|Schienen
Vespa|Italien
Müllauto|Früh
Rolls-Royce|Reich
Rikscha|Treten
Schwebebahn|Elefant
Blitzer|Foto
Kreisverkehr|Runden
Parklücke|Kurbeln
Stau|Geduld
Blinker|Vergessen
Reifenpanne|Luft
Einkaufswagen|Münze
Bagger|Loch
Tretboot|Schwan
Rolltreppe|Stehen
Zebrastreifen|Vorsicht
Warndreieck|Kofferraum` },
  { id: 'kleidung', name: 'Kleidung & Mode', woerter: `
Krawatte|Knoten
Bikini|Zwei
Lederhose|Tracht
Zylinder|Kaninchen
Gummistiefel|Matsch
High Heels|Schmerzen
Bademantel|Frotté
Jogginghose|Kontrolle
Strumpfhose|Laufmasche
Unterhose|Drunter
Rollkragenpullover|Hals
Sonnenbrille|Cool
Fliege|Hals
Ritterrüstung|Quietschen
Hosenträger|Halt
Schlafanzug|Streifen
Hochzeitskleid|Einmal
Crocs|Löcher
Tennissocken|Weiß
Handschuhe|Einer weg
Ohrringe|Loch
Perücke|Falsch
Regenjacke|Kapuze
Bauchtasche|Tourist
Skianzug|Toilette
Kochmütze|Hoch
Dirndl|Schleife
Pelzmantel|Farbbeutel
Reißverschluss|Klemmen
Knopf|Faden
Schlaghose|Siebziger
Weihnachtspullover|Hässlich
Poncho|Loch
Zwangsjacke|Umarmung` },
  { id: 'promis', name: 'Berühmte Personen', woerter: `
Albert Einstein|Zunge
Angela Merkel|Raute
Napoleon|Klein
Kleopatra|Bad
Heidi Klum|Foto
Dieter Bohlen|Jury
Thomas Gottschalk|Wette
Helene Fischer|Akrobatik
Udo Lindenberg|Hut
Taylor Swift|Armbänder
Elvis Presley|Hüfte
Marilyn Monroe|Wind
Arnold Schwarzenegger|Akzent
Charlie Chaplin|Stumm
Leonardo da Vinci|Lächeln
Vincent van Gogh|Ohr
Christoph Kolumbus|Falsch
Neil Armstrong|Schritt
Queen Elizabeth|Handtasche
Günther Jauch|Joker
Barbara Schöneberger|Moderation
Loriot|Nudel
Otto Waalkes|Ostfriese
Boris Becker|Hecht
Michael Schumacher|Rot
Steffi Graf|Vorhand
Lionel Messi|Floh
Usain Bolt|Blitz
Steve Jobs|Rollkragen
Goethe|Faust
Beethoven|Taub
Isaac Newton|Apfel
Cäsar|Salat
Karl Lagerfeld|Zopf` },
  { id: 'kindheit', name: 'Kindheit & Nostalgie', woerter: `
Tamagotchi|Hunger
Gameboy|Grau
Kassettenrekorder|Bleistift
Diddl-Maus|Tauschen
Poesiealbum|Reime
Furby|Unheimlich
Lego|Barfuß
Playmobil|Frisur
Bobby-Car-Rennen|Hang
Seilspringen|Reim
Gummitwist|Beine
Verstecken spielen|Zählen
Schultüte|Süß
Seepferdchen|Abzeichen
Kaufladen|Klein
Puppenhaus|Möbel
Murmeln|Rollen
Jo-Jo|Schnur
Überraschungsei|Schütteln
Capri-Sonne|Strohhalm
Brausepulver|Kribbeln
Sandburg|Eimer
Baumhaus|Leiter
Schaukelpferd|Vor und zurück
Klingelstreich|Rennen
Steckenpferd|Reiten
Knete|Formen
Seifenblasen|Platzen
Drachen steigen lassen|Herbst
Teddybär|Kuscheln
Klapprad|Halb
Videothek|Zurückspulen
Telefonzelle|Münzen
Wassereis|Aufschneiden` },
  { id: 'schule', name: 'Schule & Uni', woerter: `
Tafel|Quietschen
Spickzettel|Klein
Pausenbrot|Tauschen
Klassenfahrt|Bus
Hausmeister-Kiosk|Pause
Bunsenbrenner|Flamme
Geodreieck|Winkel
Zeugnis|Unterschrift
Overheadprojektor|Folie
Turnbeutel|Vergessen
Elternsprechtag|Angst
Hitzefrei|Jubel
Nachsitzen|Strafe
Radiergummi|Weg
Füller|Patrone
Vokabeltest|Zettel
Bundesjugendspiele|Urkunde
Abiball|Kleid
Gedichtinterpretation|Blauer Vorhang
Pythagoras|Quadrat
Vertretungsstunde|Film
Klassenclown|Lachen
Streber|Erste Reihe
Mensa|Schlange
Hausarbeit in letzter Nacht|Kaffee
WG-Putzplan|Ignorieren
Zirkel|Kreis
Skelett im Bioraum|Knochen
Schulbus|Hinten
Sitzenbleiben|Nochmal
Gruppenarbeit|Einer
Hund fraß Hausaufgaben|Ausrede
Schwänzen|Verstecken
Völkerball|Abwerfen` },
  { id: 'feste', name: 'Feste & Feiertage', woerter: `
Adventskalender|Türchen
Halloween|Klingeln
Silvester|Knall
Ostereier|Bunt
Nikolaus|Stiefel
Lametta|Früher
Christkind|Glöckchen
Maibaum|Klauen
Rosenmontag|Wagen
Taufe|Wasser
Konfirmation|Umschlag
Muttertag|Frühstück
Vatertag|Bollerwagen
Adventskranz|Vier
Weihnachtsmarkt|Tasse
Krippe|Stroh
Wichteln|Auslosen
Geschenkpapier|Reißen
Gutschein|Einfallslos
Neujahrsvorsätze|Februar
Polterabend|Scherben
Goldene Hochzeit|Lang
Richtfest|Dach
Plätzchen backen|Mehl
Weihnachtsgans|Ofen
Lebkuchenhaus|Zuckerguss
Kürbis|Gesicht
April, April!|Glauben
Tanz in den Mai|Nacht
Einschulung|Tüte
Fasching in der Schule|Cowboy
Erntedankfest|Korb
Räuchermännchen|Mund
Lichterkette|Knoten` },
  { id: 'gegenstand', name: 'Erfindungen & Kurioses', woerter: `
Kompass|Norden
Schatzkarte|Kreuz
Lupe|Nah
Zeitmaschine|Gestern
Magnet|Anziehend
Sanduhr|Umdrehen
Diamant|Hart
Handschellen|Klick
Lottoschein|Hoffnung
Fernglas|Weit
Voodoo-Puppe|Nadel
Bumerang|Zurück
Taucherglocke|Tief
Falltür|Unten
Tresor|Drehen
Flaschenpost|Meer
Vogelscheuche|Feld
Guillotine|Kopf
Glücksrad|Buchstaben
Rubik-Würfel|Farben
Schleudersitz|Raus
Mausefalle|Käse
Feuerlöscher|Rot
Anker|Schwer
Totempfahl|Gesichter
Megafon|Laut
Fernseher|Flach
Glühbirne|Idee
Reagenzglas|Labor
Goldbarren|Schwer
Walkie-Talkie|Over
Lavalampe|Blubbern
Wasserpistole|Sommer
Sparschwein|Hammer` },
  { id: 'urlaub', name: 'Urlaubs-Chaos', witzig: true, woerter: `
Koffer verloren|Band
Buffetschlacht|Teller
Animateur|Gute Laune
Sonnencreme vergessen|Rot
All-inclusive-Bändchen|Handgelenk
Fähre verpasst|Winken
Zelt im Sturm|Festhalten
Durchfall in Ägypten|Eis
Mit Händen und Füßen reden|Sprache
Sand in der Badehose|Reiben
Klatschen nach der Landung|Applaus
Im Mittelsitz eingeklemmt|Armlehne
Überteuertes Eis|Tourist
Selfie am Abgrund|Kante
Affe klaut Brille|Frech
Roaming-Rechnung|Handy
Jetlag|Drei Uhr
Reiseübelkeit|Tüte
Hotel sieht anders aus|Foto
Baustelle vor dem Balkon|Meerblick
Strandverkäufer|Kette
Kamelreiten|Schaukeln
Luftmatratze treibt ab|Horizont
Reisepass abgelaufen|Schalter
Postkarte kommt nach drei Monaten|Marke
Navi führt ins Feld|Links
Sind wir bald da?|Rückbank
Bananenboot|Festhalten
Dixi-Klo|Blau
Souvenir-Magnet|Kühlschrank
Mietwagen zerkratzt|Kaution
Kakerlake im Hotelzimmer|Beine
Schnorchel voller Wasser|Husten
Wanderung in Flipflops|Bergwacht` },
  { id: 'sprueche', name: 'Sprichwörter & Redensarten', witzig: true, woerter: `
Tomaten auf den Augen|Blind
Die Katze im Sack kaufen|Überraschung
Ins Fettnäpfchen treten|Fuß
Den Nagel auf den Kopf treffen|Genau
Schmetterlinge im Bauch|Kribbeln
Der frühe Vogel fängt den Wurm|Wecker
Perlen vor die Säue|Verschwendung
Die beleidigte Leberwurst|Schmollen
Einen Bären aufbinden|Lüge
Da steppt der Bär|Tanz
Den Löffel abgeben|Ende
Auf den Hund gekommen|Pleite
Ich verstehe nur Bahnhof|Gleis
Alles in Butter|Gut
Das ist mir Wurst|Egal
Schwein gehabt|Glück
Unter dem Pantoffel stehen|Zuhause
Aus dem Nähkästchen plaudern|Geheim
Wer anderen eine Grube gräbt|Schaufel
Elefant im Porzellanladen|Scherben
Zwei Fliegen mit einer Klappe|Doppelt
Die Kirche im Dorf lassen|Übertreiben
Kalte Füße bekommen|Rückzug
Ins Gras beißen|Kauen
Hals über Kopf|Eilig
Auf Wolke sieben|Oben
Morgenstund hat Gold im Mund|Reich
Seinen Senf dazugeben|Meinung
Jemandem die Daumen drücken|Hoffen
Den Kopf in den Sand stecken|Vogel
Eulen nach Athen tragen|Unnötig
Blau machen|Montag
Um den heißen Brei reden|Umweg
Lügen haben kurze Beine|Rennen` },
  { id: 'superkraft', name: 'Nutzlose Superkräfte', witzig: true, woerter: `
Mit Tauben reden|Brot
Immer die langsamste Schlange wählen|Kasse
Zwei Zentimeter schweben|Knapp
Toast riechen können|Morgen
Unsichtbar, aber nur im Dunkeln|Schalter
Socken-Telepathie|Paar
Eine Minute in die Zukunft sehen|Kurz
Lauwarmes Wasser erzeugen|Hahn
Gedanken von Goldfischen lesen|Blubb
Haare in Zeitlupe wachsen lassen|Geduld
Im Stehen schlafen|Pferd
Mit den Ohren wackeln|Kopf
Jeden Parkplatz knapp verpassen|Blinker
Käse durch Blicke schmelzen|Augen
Nur rückwärts fliegen|Spiegel
Superstärke im kleinen Finger|Gurkenglas
Mit Pflanzen streiten|Gießen
Regen, aber nur über sich selbst|Wolke
Laser aus dem Bauchnabel|Licht
Immer wissen, wie spät es war|Uhr
Durch offene Türen gehen|Rahmen
Leuchtende Nase|Rentier
Jeden Witz vorher kennen|Pointe
Seifenblasen rülpsen|Bauch
Joghurtdeckel sauber öffnen|Lecken
Sich in eine Topfpflanze verwandeln|Fensterbank
USB-Stick sofort richtig einstecken|Erster Versuch
Unzerstörbare Fingernägel|Kratzen
Kaugummi ewig kauen|Kiefer
Ampeln auf Rot stellen|Warten
Schneller Blinzeln|Lider
Nudeln perfekt abmessen|Portion
Klopapier teleportieren|Rettung
Zeitreise zum letzten Montag|Kalender` },
  { id: 'supermarkt', name: 'Supermarkt-Wahnsinn', witzig: true, woerter: `
Kassenband-Trennstab|Grenze
Zweite Kasse bitte!|Sprint
Einkaufszettel vergessen|Daheim
Wagen mit kaputtem Rad|Links
Pfandbon|Reichtum
Hungrig einkaufen|Zu viel
Quengelware|Augenhöhe
Rentner zahlt mit Kleingeld|Cent
Eier kontrollieren|Aufklappen
Avocado drücken|Daumen
Gratisprobe|Zahnstocher
Payback-Karte|Frage
Klopapier hamstern|Panik
Tiefkühlpizza-Regal|Beschlagen
Aufbackbrötchen|Zange
Tüte geht nicht auf|Finger
Etwas im falschen Regal ablegen|Heimlich
Kind schreit im Gang|Boden
Selbstbedienungskasse|Hilfe
Wassermelone abklopfen|Klang
Obst wiegen vergessen|Rückweg
Lebkuchen im August|Zu früh
Ladendetektiv|Unauffällig
Aktionsware Schlauchboot|Mittwoch
Joghurt kurz vor Ablauf|Rabatt
Wurstscheibe für Kinder|Gesicht
Umgefallenes Dosenregal|Pyramide
Vordrängler|Nur schnell
Tasche reißt|Orangen
Feierabend-Gedränge|Achtzehn Uhr
Bon wird immer länger|Papier
Kaputtes Gurkenglas|Wischen
Ex vor dem Tiefkühlfach|Ducken
Weinflasche nach Etikett kaufen|Schön` },
].map(k => ({ ...k, woerter: k.woerter.trim().split('\n').map(z => z.split('|')) }));
