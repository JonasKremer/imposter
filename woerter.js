// Wortlisten. Format pro Eintrag: Wort|Hilfswort oder Wort|Hilfswort|Art. Hilfswort und Art sieht nur der Imposter.
// Ohne eigene Art gilt die Art der Kategorie (art: ...).
// Neue Kategorie: einfach einen weiteren Block mit eigener id ergänzen.
const KATEGORIEN = [
  { id: 'essen', name: 'Essen & Trinken', art: 'Essen', woerter: `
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
Espresso|Klein|Getränk
Glühwein|Kalt|Getränk
Kaugummi|Schuh
Spiegelei|Morgen
Chili|Schmerz
Zuckerwatte|Klebrig
Gulasch|Topf
Avocado|Hipster
Energydrink|Müde|Getränk
Eiswürfel|Glas|Gegenstand
Currywurst|Bude
Maultaschen|Versteck
Tiramisu|Löffel
Erdnussbutter|Klebrig
Zwiebel|Tränen
Banane|Affe
Honig|Bär
Rührei|Pfanne
Gurke|Glas
Tomatensaft|Flugzeug|Getränk
Kartoffelpüree|Stampfen
Marshmallow|Lagerfeuer
Bratapfel|Winter
Austern|Schlürfen
Lakritz|Geschmackssache
Fischstäbchen|Kapitän
Kaviar|Reich
Tofu|Ersatz
Weißbier|Schaum|Getränk
Haferflocken|Pferd` },
  { id: 'tiere', name: 'Tiere', art: 'Tier', woerter: `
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
  { id: 'orte', name: 'Orte', art: 'Ort', woerter: `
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
Kreuzfahrtschiff|Buffet|Fahrzeug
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
  { id: 'berufe', name: 'Berufe', art: 'Person', woerter: `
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
Hausmeister|Schlüssel
Metzger|Messer` },
  { id: 'alltag', name: 'Dinge im Haushalt', art: 'Gegenstand', woerter: `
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
  { id: 'sport', name: 'Sport & Hobbys', art: 'Aktivität', woerter: `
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
Trampolin|Oben|Gegenstand
Sumoringen|Gewicht
Ballett|Spitze
Bogenschießen|Mitte
Billard|Kugel
Eiskunstlauf|Pirouette
Skateboard|Knie|Gegenstand
Rudern|Takt
Bungee-Jumping|Gummi
Briefmarke|Album|Gegenstand
Schlittschuh|Eis|Gegenstand
Tauziehen|Seil
Seifenkiste|Eigenbau|Fahrzeug
Breakdance|Kopf
Lagerfeuer|Gitarre|Ereignis
Federball|Wind` },
  { id: 'film', name: 'Filme, Serien & Figuren', art: 'Film oder Serie', woerter: `
Titanic|Kälte
Harry Potter|Narbe|Figur
Star Wars|Vater
Shrek|Zwiebel|Figur
Tatort|Sonntag
James Bond|Geschüttelt|Figur
Spider-Man|Wand|Figur
Der König der Löwen|Onkel
Jurassic Park|Zaun
Batman|Nacht|Figur
Findet Nemo|Suche
SpongeBob|Gelb|Figur
Der Herr der Ringe|Schmuck
Die Simpsons|Sofa
Pippi Langstrumpf|Stark|Figur
Kevin allein zu Haus|Fallen
Barbie|Rosa|Figur
Matrix|Tablette
Die Eiskönigin|Loslassen
Pumuckl|Kobold|Figur
Breaking Bad|Chemie
Squid Game|Kinderspiel
Dracula|Durst|Figur
Godzilla|Groß|Figur
Indiana Jones|Hut|Figur
Fluch der Karibik|Rum
E.T.|Telefon|Figur
Avatar|Blau
Rocky|Treppe|Figur
Terminator|Wiederkommen|Figur
Zurück in die Zukunft|Auto
Ghostbusters|Schleim
Dinner for One|Stolpern
Der weiße Hai|Boot
King Kong|Hochhaus|Figur
Pokémon|Fangen|Figur
Asterix und Obelix|Trank|Figur
Tom und Jerry|Jagd|Figur
Forrest Gump|Pralinen
Game of Thrones|Stuhl
Haus des Geldes|Maske
Die Sendung mit der Maus|Erklären
Bibi Blocksberg|Kartoffelbrei|Figur
Der Schuh des Manitu|Western
Minions|Banane|Figur
Wednesday|Zöpfe|Figur
Stranger Things|Lichterkette
Dirty Dancing|Melone` },
  { id: 'maerchen', name: 'Märchen & Fantasie', art: 'Figur', woerter: `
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
Fliegender Teppich|Reise|Gegenstand
Hexe|Besen
Zombie|Langsam
Pinocchio|Holz
Weihnachtsmann|Schornstein
Yeti|Schnee
Zwerg|Mütze
Frau Holle|Betten
Gestiefelter Kater|Schuhe
Bremer Stadtmusikanten|Stapel
Der Wolf und die sieben Geißlein|Kreide
Prinzessin auf der Erbse|Matratze
Sterntaler|Hemd
Goldene Gans|Kleben
Zauberspiegel|Ehrlich|Gegenstand
Riese|Schuhgröße
Phönix|Asche
Troll|Brücke
Kobold|Streich
Kristallkugel|Zukunft|Gegenstand
Zauberstab|Holz|Gegenstand
Tarnumhang|Weg|Gegenstand` },
  { id: 'deutsch', name: 'Typisch deutsch', witzig: true, art: 'Gegenstand', woerter: `
Handtuch|Liege
Sandalen|Socken|Kleidung
Mülltrennung|Farben|Aktivität
Pfandflasche|Automat
Gartenzwerg|Aufpassen
Mittagsruhe|Leise|Begriff
Steuererklärung|Papier|Begriff
Spargel|Weiß|Essen
Grillen|Männer|Aktivität
Schützenfest|Uniform|Ereignis
Abendbrot|Kalt|Essen
Bielefeld|Existenz|Ort
Funkloch|Stille|Ort
Warnweste|Leuchten
Bausparvertrag|Zukunft|Begriff
Bratwurst|Senf|Essen
Verspätung|Durchsage|Ereignis
TÜV|Plakette|Begriff
Schwarzfahren|Kontrolle|Aktivität
Rasenmäher|Samstag
Kartoffelsalat|Tradition|Essen
Schrankwand|Eiche
Brückentag|Planung|Ereignis
Bargeld|Klimpern
Lüften|Frisch|Aktivität
Apfelschorle|Mischung|Getränk
Kegeln|Neun|Aktivität
Bierbank|Wackeln
Mettbrötchen|Zwiebeln|Essen
Rathaus|Nummer|Ort
Kuckucksuhr|Vogel
Sauerkraut|Fass|Essen
Pünktlichkeit|Uhr|Begriff
Stammtisch|Kneipe|Ereignis
Hausschuhe|Bequem|Kleidung
Personalausweis|Foto
Fahrradhelm|Sicher
Sauerbraten|Sonntag|Essen
Verein|Mitglied|Begriff` },
  { id: 'peinlich', name: 'Peinliches', witzig: true, art: 'Körper', woerter: `
Pups|Verdacht
Rülpser|Cola
Hosenstall|Offen|Kleidung
Mundgeruch|Kaugummi
Schweißfleck|Arme
Stolpern|Stein|Aktivität
Schnarchen|Säge|Aktivität
Popel|Finger
Sabbern|Kissen|Aktivität
Schuppen|Schulter
Käsefüße|Socken
Versprecher|Zunge|Ereignis
Lästern|Rücken|Aktivität
Liebeskummer|Eis|Gefühl
Korb bekommen|Nein|Ereignis
Rot werden|Tomate|Aktivität
Selbstgespräch|Allein|Aktivität
Blackout|Prüfung|Ereignis
Nasenhaar|Schere
Ohrenschmalz|Stäbchen
Spitzname|Freunde|Begriff
Knutschen|Lippen|Aktivität
Tagebuch|Schloss|Gegenstand
Babyfoto|Früher|Gegenstand
Lüge|Nase|Begriff
Verschlafen|Wecker|Aktivität
Ausrutschen|Banane|Aktivität
Unterhose|Drunter|Kleidung
Singen unter der Dusche|Seife|Aktivität
Fettfleck|Hemd|Gegenstand
Achselhaare|Rasieren
Zungenkuss|Nass|Aktivität
Nacktbaden|See|Aktivität
Heulen|Taschentuch|Aktivität` },
  { id: 'buero', name: 'Büro & Arbeit', witzig: true, art: 'Gegenstand', woerter: `
Drucker|Papierstau
Meeting|Zeit|Ereignis
E-Mail|Postfach|Begriff
Kaffeemaschine|Treffpunkt
Obstkorb|Gesund
Weihnachtsfeier|Peinlich|Ereignis
Chef|Oben|Person
Gehaltserhöhung|Mut|Ereignis
Krankmeldung|Bett|Begriff
Tabelle|Zellen|Begriff
Homeoffice|Jogginghose|Ort
Praktikant|Kopieren|Person
Großraumbüro|Laut|Ort
Passwort|Geheim|Begriff
Kündigung|Schluss|Ereignis
Betriebsrat|Rechte|Begriff
Schreibtisch|Schublade
Bürostuhl|Rollen
Tastatur|Buchstaben
Computermaus|Klick
Stempel|Tinte
Locher|Konfetti
Tacker|Klammer
Kugelschreiber|Mine
Ordner|Regal
Feierabend|Endlich|Ereignis
Überstunden|Dunkel|Begriff
Kantine|Tablett|Ort
Klimaanlage|Kalt
Aktenvernichter|Streifen
Bewerbung|Lebenslauf|Begriff
Visitenkarte|Name
Büroklammer|Biegen
Gehalt|Monatsende|Begriff
Rente|Alt|Begriff
Streik|Schild|Ereignis
Urlaubsantrag|Datum|Begriff
Mittagspause|Zwölf|Ereignis
Telefonkonferenz|Stumm|Ereignis
Notizzettel|Gelb
Werkzeugkasten|Hammer
Paketbote|Treppe|Person` },
  { id: 'party', name: 'Party & Feiern', witzig: true, art: 'Gegenstand', woerter: `
Kater|Reue|Körper
Polonaise|Schultern|Aktivität
Bierpong|Becher|Aktivität
Flaschendrehen|Kreis|Aktivität
DJ|Knöpfe|Person
Nudelsalat|Mitbringen|Essen
Konfetti|Schnipsel
Junggesellenabschied|Bauchladen|Ereignis
Discokugel|Glitzer
Luftgitarre|Unsichtbar|Aktivität
Mottoparty|Verkleidung|Ereignis
Ballermann|Eimer|Ort
Trinkspiel|Regeln|Aktivität
Fotobox|Requisiten
Taxi|Gelb|Fahrzeug
Limbo|Tief|Aktivität
Topfschlagen|Löffel|Aktivität
Reise nach Jerusalem|Stühle|Aktivität
Garderobe|Nummer|Ort
Wunderkerze|Funken
Geburtstag|Alter|Ereignis
Wahrheit oder Pflicht|Geheimnis|Aktivität
Hüpfburg|Socken
Karneval|Bonbons|Ereignis
Raclette|Pfännchen|Essen
Bowle|Obst|Getränk
Überraschungsparty|Licht|Ereignis
Sekt|Korken|Getränk
Cocktail|Schirmchen|Getränk
Luftballon|Platzen
Torte|Schicht|Essen
Geschenk|Schleife
Tanzfläche|Mitte|Ort
Barkeeper|Schütteln|Person
Feuerwerk|Himmel|Ereignis
Hochzeit|Ring|Ereignis
Strohhalm|Saugen
Jägermeister|Hirsch|Getränk
Shisha|Rauch
Chips|Knacken|Essen
Einladung|Karte
Bierfass|Hahn` },
  { id: 'absurd', name: 'Lustige Dinge', witzig: true, art: 'Gegenstand', woerter: `
Furzkissen|Geräusch
Gummihuhn|Quietschen
Toupet|Wind
Quietscheentchen|Wanne
Klobrille|Sitzen
Außerirdischer|Fremd|Figur
Dinosaurier|Ausgestorben|Tier
Ninja|Lautlos|Person
Pirat|Papagei|Person
Hula-Hoop|Hüfte
Kuscheltier|Bett
Clownsnase|Rot
Marionette|Fäden
Bauchredner|Puppe|Person
Kitzeln|Lachen|Aktivität
Schielen|Augen|Aktivität
Purzelbaum|Rolle|Aktivität
Grimasse|Zunge|Aktivität
Kissenschlacht|Federn|Aktivität
Wasserbombe|Werfen
Tortenschlacht|Sahne|Aktivität
Schlafwandler|Nachts|Person
Hypnose|Pendel|Aktivität
Handstand|Kopfüber|Aktivität
Tollpatsch|Scherben|Person
Nacktschnecke|Schleim|Tier
Mops|Schnaufen|Tier
Nacktkatze|Falten|Tier
Gebiss|Glas
Stelzen|Hoch
Rassel|Baby
Kaugummiblase|Platzen
Schneeballschlacht|Winter|Aktivität
Cowboy|Hut|Person
Mumie|Klopapier|Figur
Seiltänzer|Balance|Person
Witz|Pointe|Begriff
Bart|Männer|Körper
Arschbombe|Spritzen|Aktivität` },
  { id: 'beziehung', name: 'Liebe & Familie', witzig: true, art: 'Person', woerter: `
Schwiegermutter|Besuch
Erstes Date|Nervös|Ereignis
Kosename|Hase|Begriff
Familienfoto|Lächeln|Gegenstand
Heiratsantrag|Knie|Ereignis
Bettdecke|Klauen|Gegenstand
Familienchat|Handy|Begriff
Dating-App|Wischen|Begriff
Jahrestag|Blumen|Ereignis
Geschwister|Streit
Brautstrauß|Fangen|Gegenstand
Fernbeziehung|Bahn|Begriff
Pubertät|Tür|Begriff
Ehering|Finger|Gegenstand
Umzug|Kartons|Ereignis
Beste Freundin|Geheimnis
Hochzeitstanz|Üben|Aktivität
Flitterwochen|Palme|Ereignis
Stammbaum|Äste|Begriff
Valentinstag|Rosen|Ereignis
Babyfon|Rauschen|Gegenstand
Erbtante|Geld
Zwillinge|Gleich
Knutschfleck|Schal|Körper
Liebesbrief|Parfüm|Gegenstand
Eifersucht|Misstrauen|Gefühl
Oma|Kekse
Opa|Sessel
Baby|Schlaflos
Schnuller|Mund|Gegenstand
Windel|Wechseln|Gegenstand
Kinderwagen|Schieben|Gegenstand
Kuss|Lippen|Aktivität
Umarmung|Arme|Aktivität
Scheidung|Anwalt|Ereignis
Affäre|Heimlich|Begriff
Trauzeuge|Rede
Schwangerschaft|Bauch|Ereignis
Romeo und Julia|Balkon|Figur
Amor|Pfeil|Figur
Enkel|Verwöhnen
Haustier|Füttern|Tier` },
  { id: 'laender', name: 'Länder & Städte', art: 'Ort', woerter: `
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
  { id: 'musik', name: 'Musik & Instrumente', art: 'Instrument', woerter: `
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
Oper|Glas|Ort
Schlager|Klatschen|Musik
Nationalhymne|Aufstehen|Musik
Ohrwurm|Kopf|Musik
Schallplatte|Kratzer|Gegenstand
Dirigent|Stock|Person
Boyband|Kreischen|Personengruppe
Last Christmas|Jährlich|Musik
Bohemian Rhapsody|Lang|Musik
Happy Birthday|Kerzen|Musik
Alphorn|Berg
Techno|Bum|Musik
Heavy Metal|Haare|Musik
Kopfhörer|Verknotet|Gegenstand
Festival|Matsch|Ereignis
Eurovision Song Contest|Punkte|Ereignis
Beatles|Pilz|Personengruppe
Michael Jackson|Rückwärts|Person
Mozart|Kugel|Person
Chor|Gemeinsam|Personengruppe
Mikrofon|Test|Gegenstand
Jodeln|Echo|Aktivität` },
  { id: 'koerper', name: 'Körper & Gesundheit', art: 'Körper', woerter: `
Bauchnabel|Fusseln
Ellenbogen|Ecke
Schluckauf|Erschrecken
Gänsehaut|Kalt
Blinddarm|Überflüssig
Weisheitszahn|Backe
Gips|Unterschreiben|Gegenstand
Sonnenbrand|Krebs
Zunge|Frech
Achselhöhle|Kitzeln
Glatze|Glänzen
Augenbraue|Zupfen
Muskelkater|Treppe
Niesen|Gesundheit|Aktivität
Fieber|Glas
Pickel|Drücken
Ohrläppchen|Hängen
Kniescheibe|Rund
Mückenstich|Kratzen
Pflaster|Abreißen|Gegenstand
Spritze|Wegschauen|Gegenstand
Zahnspange|Draht|Gegenstand
Blauer Fleck|Farbe
Locken|Wickler
Schnurrbart|Milch
Gehirn|Nuss
Fingerabdruck|Tatort
Doppelkinn|Foto
Milchzahn|Wackeln
Kleiner Zeh|Tischbein
Magenknurren|Laut
Gähnen|Ansteckend|Aktivität
Rippe|Gitter
Lachfalten|Alter` },
  { id: 'natur', name: 'Natur & Wetter', art: 'Natur', woerter: `
Regenbogen|Topf
Gewitter|Zählen
Vulkan|Spucken
Tornado|Drehen
Schneemann|Karotte|Gegenstand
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
  { id: 'technik', name: 'Technik & Internet', art: 'Gegenstand', woerter: `
WLAN|Unsichtbar|Begriff
Selfie-Stick|Arm
Emoji|Gesicht|Begriff
Algorithmus|Vorschlag|Begriff
Akku|Rot
Drohne|Summen
Roboter|Metall
USB-Stick|Umdrehen
Taschenrechner|Zahlen
Satellit|Oben
3D-Drucker|Schicht
Smartwatch|Schritte
Computervirus|Schutz|Begriff
Streaming|Noch eine|Begriff
Podcast|Reden|Begriff
Meme|Lachen|Begriff
Katzenvideo|Zeit|Begriff
Ladekabel|Zu kurz
Alexa|Zuhören
Taschenlampe|Batterie
E-Scooter|Gehweg|Fahrzeug
Künstliche Intelligenz|Schlau|Begriff
Spam|Prinz|Begriff
Screenshot|Beweis|Begriff
QR-Code|Quadrat|Begriff
Wikipedia|Hausaufgaben|Begriff
Rechtschreibung|Falsch|Begriff
Windrad|Drehen
Solaranlage|Dach
Faxgerät|Piepen
Hashtag|Zaun|Begriff
Livestream|Jetzt|Begriff` },
  { id: 'fahrzeuge', name: 'Fahrzeuge & Verkehr', art: 'Fahrzeug', woerter: `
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
Blitzer|Foto|Gegenstand
Kreisverkehr|Runden|Ort
Parklücke|Kurbeln|Ort
Stau|Geduld|Ereignis
Blinker|Vergessen|Gegenstand
Reifenpanne|Luft|Ereignis
Einkaufswagen|Münze|Gegenstand
Bagger|Loch
Tretboot|Schwan
Rolltreppe|Stehen|Ort
Zebrastreifen|Vorsicht|Ort
Warndreieck|Kofferraum|Gegenstand` },
  { id: 'kleidung', name: 'Kleidung & Mode', art: 'Kleidung', woerter: `
Krawatte|Knoten
Bikini|Zwei
Lederhose|Tracht
Zylinder|Kaninchen
Gummistiefel|Matsch
High Heels|Schmerzen
Bademantel|Frotté
Jogginghose|Kontrolle
Strumpfhose|Laufmasche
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
Ohrringe|Loch|Gegenstand
Perücke|Falsch|Gegenstand
Regenjacke|Kapuze
Bauchtasche|Tourist
Skianzug|Toilette
Kochmütze|Hoch
Dirndl|Schleife
Pelzmantel|Farbbeutel
Reißverschluss|Klemmen|Gegenstand
Knopf|Faden|Gegenstand
Schlaghose|Siebziger
Weihnachtspullover|Hässlich
Poncho|Loch
Zwangsjacke|Umarmung` },
  { id: 'promis', name: 'Berühmte Personen', art: 'Person', woerter: `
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
  { id: 'kindheit', name: 'Kindheit & Nostalgie', art: 'Gegenstand', woerter: `
Tamagotchi|Hunger
Gameboy|Grau
Kassettenrekorder|Bleistift
Diddl-Maus|Tauschen|Figur
Poesiealbum|Reime
Furby|Unheimlich
Lego|Barfuß
Playmobil|Frisur
Seilspringen|Reim|Aktivität
Gummitwist|Beine|Aktivität
Verstecken|Zählen|Aktivität
Schultüte|Süß
Seepferdchen|Abzeichen|Begriff
Kaufladen|Klein
Puppenhaus|Möbel
Murmeln|Rollen
Jo-Jo|Schnur
Überraschungsei|Schütteln|Essen
Capri-Sonne|Strohhalm|Getränk
Brausepulver|Kribbeln|Essen
Sandburg|Eimer
Baumhaus|Leiter|Ort
Schaukelpferd|Vor und zurück
Klingelstreich|Rennen|Aktivität
Steckenpferd|Reiten
Knete|Formen
Seifenblasen|Platzen
Lenkdrachen|Herbst
Teddybär|Kuscheln
Klapprad|Halb|Fahrzeug
Videothek|Zurückspulen|Ort
Telefonzelle|Münzen|Ort
Wassereis|Aufschneiden|Essen` },
  { id: 'schule', name: 'Schule & Uni', art: 'Gegenstand', woerter: `
Tafel|Quietschen
Spickzettel|Klein
Pausenbrot|Tauschen|Essen
Klassenfahrt|Bus|Ereignis
Bunsenbrenner|Flamme
Geodreieck|Winkel
Zeugnis|Unterschrift
Overheadprojektor|Folie
Turnbeutel|Vergessen
Elternsprechtag|Angst|Ereignis
Hitzefrei|Jubel|Ereignis
Nachsitzen|Strafe|Ereignis
Radiergummi|Weg
Füller|Patrone
Vokabeltest|Zettel|Ereignis
Bundesjugendspiele|Urkunde|Ereignis
Abiball|Kleid|Ereignis
Gedicht|Reim|Begriff
Pythagoras|Quadrat|Person
Klassenclown|Lachen|Person
Streber|Erste Reihe|Person
Mensa|Schlange|Ort
Hausarbeit|Kaffee|Begriff
Putzplan|WG
Zirkel|Kreis
Skelett|Biologie
Schulbus|Hinten|Fahrzeug
Sitzenbleiben|Nochmal|Ereignis
Gruppenarbeit|Einer|Aktivität
Hausaufgaben|Vergessen|Begriff
Schwänzen|Verstecken|Aktivität
Völkerball|Abwerfen|Aktivität` },
  { id: 'feste', name: 'Feste & Feiertage', art: 'Ereignis', woerter: `
Adventskalender|Türchen|Gegenstand
Halloween|Klingeln
Silvester|Knall
Ostereier|Bunt|Essen
Nikolaus|Stiefel|Figur
Lametta|Früher|Gegenstand
Christkind|Glöckchen|Figur
Maibaum|Klauen|Gegenstand
Rosenmontag|Wagen
Taufe|Wasser
Konfirmation|Umschlag
Muttertag|Frühstück
Vatertag|Bollerwagen
Adventskranz|Vier|Gegenstand
Weihnachtsmarkt|Tasse|Ort
Krippe|Stroh|Gegenstand
Wichteln|Auslosen|Aktivität
Geschenkpapier|Reißen|Gegenstand
Gutschein|Einfallslos|Gegenstand
Vorsätze|Februar|Begriff
Polterabend|Scherben
Goldene Hochzeit|Lang
Richtfest|Dach
Plätzchen backen|Mehl|Aktivität
Weihnachtsgans|Ofen|Essen
Lebkuchenhaus|Zuckerguss|Essen
Kürbis|Gesicht|Essen
Aprilscherz|Glauben
Einschulung|Tüte
Erntedankfest|Korb
Räuchermännchen|Mund|Gegenstand
Lichterkette|Knoten|Gegenstand` },
  { id: 'gegenstand', name: 'Erfindungen & Kurioses', art: 'Gegenstand', woerter: `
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
  { id: 'urlaub', name: 'Urlaub & Reisen', witzig: true, art: 'Gegenstand', woerter: `
Koffer|Rollen
Buffet|Teller|Essen
Animateur|Gute Laune|Person
Sonnencreme|Rücken
Fähre|Winken|Fahrzeug
Zelt|Aufbauen
Strand|Handtuch|Ort
Liegestuhl|Klappen
Reisepass|Stempel
Postkarte|Marke
Souvenir|Kühlschrank
Mietwagen|Kaution|Fahrzeug
Kamelreiten|Schaukeln|Aktivität
Schnorchel|Atmen
Bananenboot|Festhalten|Fahrzeug
Dixi-Klo|Blau|Ort
Hotel|Schlüssel|Ort
Jugendherberge|Etagenbett|Ort
Rucksack|Schwer
Schlafsack|Reißverschluss
Jetlag|Uhr|Körper
Stadtplan|Falten
Reiseführer|Regenschirm
Flugzeug|Flügel|Fahrzeug
Stewardess|Tomatensaft|Person
Pool|Chlor|Ort
Sonnenschirm|Schatten
Sonnenuntergang|Romantisch|Natur
Kokosnuss|Hart|Essen
Palme|Insel|Natur
Cocktailbar|Abend|Ort
Meer|Salz|Ort
Skilift|Bügel
Safari|Jeep|Aktivität
Navi|Wenden
Zoll|Fragen|Ort
Wohnwagen|Anhänger|Fahrzeug
Ferienwohnung|Selbst kochen|Ort
Handgepäck|Klein
Flip-Flops|Zehen|Kleidung
Surfbrett|Welle
Seekrankheit|Übel|Körper` },
  { id: 'gefuehle', name: 'Gefühle & Verhalten', witzig: true, art: 'Gefühl oder Eigenschaft', woerter: `
Angst|Dunkel
Langeweile|Sonntag
Heimweh|Zuhause
Lampenfieber|Bühne
Schadenfreude|Lachen
Neid|Nachbar
Wut|Rot
Glück|Klee
Ungeduld|Warten
Faulheit|Sofa
Stolz|Brust
Scham|Boden
Hunger|Loch
Müdigkeit|Augen
Ekel|Nase
Höhenangst|Unten
Geiz|Sparen
Verliebtheit|Bauch
Stress|Termin
Sehnsucht|Fern
Vorfreude|Bald
Überraschung|Plötzlich
Trauer|Schwarz
Mut|Löwe
Schüchternheit|Leise
Neugier|Schlüsselloch
Albtraum|Schreien|Ereignis
Fluchen|Wort|Aktivität
Träumen|Nacht|Aktivität
Flirten|Zwinkern|Aktivität
Angeben|Muskeln|Aktivität
Schmollen|Lippe|Aktivität
Petzen|Lehrer|Aktivität
Schummeln|Karten|Aktivität
Tanzen|Füße|Aktivität
Streiten|Laut|Aktivität
Kuscheln|Decke|Aktivität
Klatschen|Hände|Aktivität
Pfeifen|Lippen|Aktivität
Flüstern|Ohr|Aktivität` },
  { id: 'superkraft', name: 'Superhelden & Superkräfte', witzig: true, art: 'Fähigkeit', woerter: `
Fliegen|Oben
Unsichtbarkeit|Weg
Gedankenlesen|Kopf
Zeitreise|Uhr
Superstärke|Muskeln
Röntgenblick|Knochen
Teleportation|Schnell
Unsterblichkeit|Ewig
Superman|Umhang|Figur
Hulk|Grün|Figur
Iron Man|Rüstung|Figur
Thor|Hammer|Figur
Wonder Woman|Lasso|Figur
Captain America|Schild|Figur
Catwoman|Krallen|Figur
Wolverine|Krallen|Figur
Joker|Grinsen|Figur
Robin|Zweiter|Figur
Aquaman|Fische|Figur
Flash|Blitz|Figur
Black Panther|Anzug|Figur
Deadpool|Witze|Figur
Hellsehen|Kugel
Gestaltwandler|Verkleidung|Figur
Laseraugen|Rot
Telekinese|Löffel
Wunderheilung|Hände
Superschurke|Lachen|Figur
Geheimidentität|Brille|Begriff
Superheldenkostüm|Eng|Kleidung
Geheimversteck|Höhle|Ort
Batmobil|Schwarz|Fahrzeug
Feuerspucken|Heiß
Mit Tieren sprechen|Papagei
Kraftfeld|Schutz
Klonen|Doppelt
Schrumpfen|Klein
Zaubertrank|Kessel|Getränk` },
  { id: 'supermarkt', name: 'Supermarkt & Einkaufen', witzig: true, art: 'Gegenstand', woerter: `
Kasse|Schlange|Ort
Einkaufszettel|Vergessen
Kassenbon|Papier
Kassenband|Rollen
Warentrenner|Grenze
Pfandautomat|Flaschen
Gratisprobe|Zahnstocher|Essen
Tiefkühlpizza|Ofen|Essen
Ladendetektiv|Unauffällig|Person
Sonderangebot|Rot|Begriff
Einkaufstasche|Tragen
Plastiktüte|Rascheln
Wursttheke|Scheibe|Ort
Käsetheke|Geruch|Ort
Brötchen|Morgens|Essen
Milch|Kuh|Getränk
Eier|Karton|Essen
Butter|Weich|Essen
Mehl|Staub|Essen
Zucker|Süß|Essen
Nudeln|Kochen|Essen
Ketchup|Flasche|Essen
Tiefkühltruhe|Kalt
Einkaufskorb|Henkel
Kleingeld|Zählen
EC-Karte|Geheim
Rabatt|Prozent|Begriff
Mindesthaltbarkeitsdatum|Ablauf|Begriff
Regal|Reihe
Klopapier|Panik
Gummibärchen|Tüte|Essen
Schokolade|Schmelzen|Essen
Kiosk|Ecke|Ort
Wochenmarkt|Stand|Ort
Schaufenster|Puppe|Ort
Umkleidekabine|Vorhang|Ort
Umtausch|Quittung|Aktivität
Online-Shopping|Paket|Aktivität
Ladendieb|Jacke|Person
Drogerie|Shampoo|Ort` },
  { id: 'pannen', name: 'Pech & Pannen', witzig: true, art: 'Missgeschick', woerter: `
Stromausfall|Kerze
Wasserrohrbruch|Keller
Verlorener Schlüssel|Suchen
Handy im Klo|Reis
Lebensmittelvergiftung|Eimer
Zahnschmerzen|Nelken
Kaffeefleck|Hemd
Laufmasche|Nagellack
Kaugummi im Haar|Schere
Hundehaufen|Schuh
Vogelkacke|Glück
Leerer Akku|Unterwegs
Strafzettel|Scheibe
Saure Milch|Kaffee
Angebranntes Essen|Fenster
Wespenstich|Sommer
Nasenbluten|Kopf
Kabelsalat|Entwirren
Kopfläuse|Kamm
Mottenloch|Pullover
Schimmel|Ecke
Verstopftes Klo|Besuch
Fehlalarm|Nachts
Verlorener Koffer|Band
Glatteis|Langsam
Platzregen|Rennen
Hexenschuss|Bücken
Zugefallene Tür|Socken
Spoiler|Ende
Fußpilz|Schwimmbad
Motorschaden|Rauch
Sackgasse|Wenden
Zugausfall|Durchsage
Offener Schnürsenkel|Stolpern
Platzwunde|Nähen
Scherben|Barfuß
Falsch zugeknöpft|Schief
Papierstau|Klappe
Peinliche Stille|Räuspern
Hingefallenes Brot|Seite` },
  { id: 'spiele', name: 'Spiele & Zocken', witzig: true, art: 'Spiel', woerter: `
Monopoly|Miete
Mensch ärgere dich nicht|Rauswurf
Uno|Letzte
Scrabble|Steine
Memory|Umdrehen
Jenga|Zittern
Twister|Punkte
Tabu|Verboten
Stadt, Land, Fluss|Stopp
Schere, Stein, Papier|Faust
Siedler von Catan|Tauschen
Cluedo|Mord
Risiko|Welt
Kniffel|Becher
Mau-Mau|Aussetzen
Skat|Drei
Autoquartett|Vergleichen
Domino|Umfallen
Mikado|Ruhig
Dame|Diagonal
Schiffe versenken|Kästchen
Vier gewinnt|Reihe
Galgenmännchen|Strich
Ich sehe was, was du nicht siehst|Autofahrt
Stille Post|Missverständnis
Montagsmaler|Stift
Bingo|Rufen
Roulette|Kugel
Blackjack|Dealer
Solitär|Allein
Snake|Lang
Tetris|Drehen
Pac-Man|Gelb
Super Mario|Röhre
Mario Kart|Banane
Minecraft|Blöcke
Die Sims|Leben
FIFA|Controller
Candy Crush|Süß
Moorhuhn|Büro
Flipper|Kugel
Tischkicker|Stange
Escape Room|Schloss
Blinde Kuh|Tuch
Sackhüpfen|Kartoffel` },
  { id: 'spicy', name: 'Spicy', ab18: true, art: 'Gegenstand', woerter: `
Kondom|Gummi
Dessous|Spitze
String-Tanga|Faden
Push-up-BH|Mehr
Strapse|Strümpfe
Plüschhandschellen|Schlüssel
Peitsche|Knall
Augenbinde|Dunkel
Vibrator|Batterie
Gleitgel|Rutschig
Massageöl|Warm
Kamasutra|Verrenkung
Sexshop|Unauffällig|Ort
Stripclub|Stange|Ort
Bordell|Rot|Ort
FKK-Strand|Sonnencreme|Ort
Swingerclub|Tauschen|Ort
Stundenhotel|Kurz|Ort
Darkroom|Tasten|Ort
Whirlpool|Blubbern
Wasserbett|Wellen
Spiegel an der Decke|Aussicht
Seidenbettwäsche|Luxus
Rosenblätter|Spur
Schlagsahne|Sprühen|Essen
Erdbeeren mit Schokolade|Füttern|Essen
Lederoutfit|Quietschen
One-Night-Stand|Morgens|Ereignis
Hochzeitsnacht|Müde|Ereignis
Stöhnen|Nachbarn|Aktivität
Höhepunkt|Gipfel|Ereignis
Das erste Mal|Aufregung|Ereignis
Vorspiel|Anfang|Aktivität
Quickie|Eile|Aktivität
Dreier|Zahl|Aktivität
Striptease|Musik|Aktivität
Lapdance|Stuhl|Aktivität
Strip-Poker|Karten|Aktivität
Tantra|Atmen|Aktivität
Rollenspiel|Kostüm|Aktivität
Dirty Talk|Worte|Aktivität
Sexting|Handy|Aktivität
Fesselspiele|Seil|Aktivität
Fummeln|Hände|Aktivität
Fremdgehen|Lüge|Aktivität
Walk of Shame|Heimweg|Aktivität
Telefonsex|Stimme|Aktivität
Nacktfoto|Senden
Pornofilm|Handlung
Stripper|Feuerwehr|Person
Domina|Leder|Person
Callboy|Stunde|Person
Pornostar|Künstlername|Person
Sugar Daddy|Reich|Person
Freundschaft Plus|Bonus|Begriff
Jungfrau|Sternzeichen|Person
Orgasmus|Laut|Begriff
Libido|Lust|Begriff
Potenzpille|Blau
Schwangerschaftstest|Warten
Popo|Sitzen|Körper
Brüste|Zwei|Körper
Brustwarze|Kalt|Körper
Intimrasur|Vorsicht|Aktivität` },
].map(k => ({ ...k, woerter: k.woerter.trim().split('\n').map(z => z.split('|')).map(([w, h, a]) => [w, h, a || k.art]) }));
