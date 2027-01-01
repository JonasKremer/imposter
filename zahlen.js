// Themen für „Falsche Zahl“, eine Zeile pro Thema: Thema|das heißt 1|das heißt 10
// Kurz halten (Thema bis 40 Zeichen, Enden bis 25), und zu jeder Zahl muss einem schnell etwas einfallen.
const SKALEN = [
  { id: 'z-alltag', name: 'Alltag & Ausreden', woerter: `
Ausreden fürs Zuspätkommen|glaubt jeder|glaubt kein Mensch
Sätze im vollen Aufzug|ganz normal|alle steigen aus
Geräusche nachts in der Wohnung|völlig harmlos|du ziehst aus
Suchanfragen im Internet|völlig normal|die Polizei kommt
Funde in der Sofaritze|ganz normal|ruf die Polizei
Gründe, nicht ans Telefon zu gehen|sehr verständlich|total frech
Dinge, die du verlieren kannst|völlig egal|Weltuntergang
Macken von Nachbarn|stört keinen|du ziehst aus
Fehler bei der Arbeit oder in der Schule|merkt keiner|du fliegst raus
Sachen, die man im Bus macht|stört keinen|Hausverbot
Gründe, morgens aufzustehen|bleib liegen|sofort hellwach
Outfits für eine Hochzeit|passt perfekt|du fliegst raus
Dinge, die im Koffer fehlen können|völlig egal|Urlaub gelaufen
Gründe, die Polizei zu rufen|völlig lächerlich|sofort anrufen
Funde im Badschrank von Freunden|langweilig|du rennst weg
Nachrichten nachts um drei|schlaf weiter|sofort hellwach
Hobbys|völlig normal|ruf die Polizei
Käufe nachts im Internet|sehr vernünftig|totaler Unsinn` },
  { id: 'z-leute', name: 'Liebe & Leute', woerter: `
Pannen beim ersten Date|halb so wild|du wanderst aus
Geschenke für deine Mutter|sie ist enttäuscht|sie weint vor Glück
Orte für ein erstes Date|sofort vorbei|sofort verliebt
Sprüche beim Flirten|sofort peinlich|sofort verliebt
Gründe fürs Schlussmachen|total kleinlich|absolut berechtigt
Kosenamen|richtig süß|sofort Schluss
Sätze in einer Hochzeitsrede|rührend|Hochzeit vorbei
Geheimnisse vor dem Partner|völlig harmlos|sofort Schluss
Themen beim Familienessen|ganz entspannt|großer Streit
Namen für ein Baby|ganz normal|ruf das Jugendamt
Sätze zu den Schwiegereltern|sehr höflich|Hausverbot
Geschenke zum Jahrestag|sofort Schluss|Heiratsantrag
Macken von Mitbewohnern|stört kaum|du ziehst aus
Bitten an deine Freunde|machen alle gern|Freundschaft vorbei
Komplimente|fast beleidigend|du wirst rot
Lügen|harmlose Notlüge|du landest im Knast
Berufe für deinen Traumpartner|lieber nicht|Jackpot
Sätze am Ende eines Dates|nie wieder|ihr heiratet morgen` },
  { id: 'z-essen', name: 'Essen & Party', woerter: `
Snacks nachts um drei|noch vernünftig|hol dir Hilfe
Pizzabeläge|sehr lecker|ein Verbrechen
Mitbringsel zur Party|blamabel|du bist der Star
Lieder auf einer Party|alle gehen|alle rasten aus
Essen beim ersten Date|sehr elegant|totale Sauerei
Getränke zum Frühstück|ganz normal|ruf einen Arzt
Dinge, die man in Nutella tunkt|köstlich|ekelhaft
Ideen für eine Mottoparty|keiner kommt|Party des Jahres
Eissorten, echt oder erfunden|sofort bestellen|sofort ausspucken
Funde im Kühlschrank einer WG|ganz normal|ruf das Gesundheitsamt
Sätze vom Kellner|ganz normal|du gehst sofort
Zutaten für eine Suppe|sehr lecker|lebensgefährlich
Gründe, eine Party zu verlassen|bleib hier|nichts wie weg
Scharfes Essen|spürst du kaum|du spuckst Feuer
Trinksprüche|alle gähnen|alle jubeln
Tanzmoves auf einer Hochzeit|sehr elegant|Krankenwagen
Dinge, die du für Geld essen würdest|sogar umsonst|nur für eine Million
Pannen beim Kochen|merkt keiner|Feuerwehr` },
  { id: 'z-wild', name: 'Wild & Absurd', woerter: `
Tiere als Gegner im Kampf|schaffst du locker|dein letzter Tag
Superkräfte|komplett nutzlos|Weltherrschaft
Sätze vom Zahnarzt beim Bohren|beruhigend|blanke Panik
Durchsagen vom Piloten|ganz entspannt|alle schreien
Haustiere|sehr pflegeleicht|Lebensgefahr
Waffen gegen Zombies aus dem Haushalt|völlig nutzlos|rettet die Welt
Dinge für eine einsame Insel|völlig nutzlos|rettet dein Leben
Nachrichten von Außerirdischen|sehr freundlich|Weltuntergang
Neue Gesetze, wenn du König bist|sehr vernünftig|Volksaufstand
Tattoos|echt schick|sofort weglasern
Erfindungen|braucht kein Mensch|verändert die Welt
Verstecke für eine Leiche|findet jeder|findet keiner
Sätze vom Arzt nach der Operation|alles bestens|blanke Panik
Mutproben|macht jedes Kind|macht nur ein Irrer
Wünsche an eine gute Fee|total bescheiden|größenwahnsinnig
Gegner beim Armdrücken|gewinnst du locker|Arm ab
Fluchtfahrzeuge nach einem Bankraub|sofort geschnappt|du entkommst immer
Namen für einen Hund|zum Kuscheln|alle rennen weg` },
].map(k => ({ ...k, woerter: k.woerter.trim().split('\n').map(z => z.split('|')) }));
