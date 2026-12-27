// Fragenpaare für den Modus „Falsche Frage“. Format pro Zeile: Frage|Ähnliche Frage
// Das Spiel lost aus, welche der beiden der Imposter bekommt. Beide brauchen dieselbe Sorte Antwort,
// aber die meisten Leute sollten auf beide etwas anderes antworten.
// Jede Frage spricht den Spieler direkt an (über sich selbst oder die eigene Meinung), und zwar so, dass man mit einer Zahl oder freiem Text antwortet (keine Entweder-oder-Fragen).
const FRAGEN = [
  { id: 'f-alltag', name: 'Alltag', woerter: `
Wie viele Minuten brauchst du morgens im Bad?|Wie viele Minuten bleibst du nach dem Wecker noch liegen?
Um wie viel Uhr gehst du normalerweise ins Bett?|Um wie viel Uhr isst du zu Abend?
Welche Hausarbeit hasst du am meisten?|Welche Hausarbeit machst du am häufigsten?
Was hast du immer in der Tasche dabei?|Was verlierst du ständig?
Welche App benutzt du am meisten?|Welche App würdest du sofort löschen?
Was machst du als Erstes nach dem Aufstehen?|Was machst du als Letztes vor dem Schlafen?
Was kaufst du viel zu oft?|Was hast du noch nie in deinem Leben gekauft?
Welches Geräusch nervt dich am meisten?|Welches Geräusch findest du beruhigend?
Was liegt gerade neben deinem Bett?|Was liegt gerade auf deinem Küchentisch?
Womit verschwendest du die meiste Zeit?|Womit entspannst du dich am besten?
Welchen Wochentag magst du am wenigsten?|Welchen Wochentag magst du am liebsten?
Wie viele Stunden Schlaf brauchst du?|Wie viele Stunden am Tag bist du am Handy?
Welche Farbe trägst du am häufigsten?|Welche Farbe würdest du nie anziehen?
Was machst du an einem Regentag?|Was machst du am ersten warmen Frühlingstag?
Worüber regst du dich im Straßenverkehr auf?|Worüber regst du dich im Supermarkt auf?
Was schiebst du immer auf?|Was erledigst du immer sofort?
Welches Wort sagst du viel zu oft?|Welches Wort kannst du nicht leiden?
Welchen Gegenstand würdest du aus deiner brennenden Wohnung retten?|Welchen Gegenstand in deiner Wohnung benutzt du nie?
Welches Möbelstück ist dein liebstes?|Welches Möbelstück würdest du sofort austauschen?
Was riecht für dich richtig gut?|Welchen Geruch hältst du keine Minute aus?
Welche Jahreszeit magst du am liebsten?|In welchem Monat hast du die schlechteste Laune?
Welche Angewohnheit willst du loswerden?|Welche Angewohnheit stört dich bei anderen?
Wie viele ungelesene Nachrichten hast du gerade?|Wie viele Fotos hast du heute gemacht?
Was machst du beim Autofahren oder in der Bahn?|Was machst du unter der Dusche?
Was hängt bei dir an der Wand?|Was steht bei dir im Keller herum?
Was machst du, wenn du nicht einschlafen kannst?|Was machst du, wenn du auf jemanden warten musst?
Was nervt dich an deinen Nachbarn?|Was nervt dich an deiner Wohnung?
Was hast du heute schon geschafft?|Was hättest du heute eigentlich machen sollen?
Welches Emoji benutzt du am häufigsten?|Welches Emoji findest du schrecklich?
Wem hast du zuletzt geschrieben?|Mit wem hast du zuletzt gestritten?
Welches Gerät könntest du nicht entbehren?|Welches Gerät hast du gekauft und nie benutzt?
Womit belohnst du dich nach einem harten Tag?|Womit startest du in einen guten Tag?
Was steht ganz oben auf deiner To-do-Liste?|Was steht ganz oben auf deiner Wunschliste?
Was ist auf deinem Handy-Hintergrund zu sehen?|Was hast du zuletzt fotografiert?` },
  { id: 'f-ich', name: 'Ganz persönlich', woerter: `
Wovor hast du am meisten Angst?|Worüber hast du zuletzt laut gelacht?
Worauf bist du richtig stolz?|Was kriegst du einfach nicht hin?
Was bereust du am meisten?|Was würdest du jederzeit wieder tun?
Was ist deine größte Schwäche?|Was ist deine größte Stärke?
Was macht dich sofort wütend?|Was macht dich sofort traurig?
Was macht dich sofort glücklich?|Was beruhigt dich, wenn du gestresst bist?
Wen rufst du an, wenn es dir schlecht geht?|Bei wem gehst du ungern ans Telefon?
Was würdest du an dir ändern?|Was magst du an dir am liebsten?
Was denken andere zuerst über dich?|Was sagt deine Familie über dich?
Welches Kompliment hörst du am liebsten?|Welche Kritik hörst du ständig?
Was hast du noch nie jemandem erzählt?|Was erzählst du auf jeder Party?
Was war der schönste Tag in deinem Leben?|Welchen Tag in deinem Leben würdest du gern löschen?
Was war deine schlechteste Entscheidung?|Was war deine beste Entscheidung?
Worum beneidest du andere?|Worum beneiden dich andere?
Was willst du in fünf Jahren erreicht haben?|Was hast du dieses Jahr endlich geschafft?
Welcher Mensch hat dich am meisten geprägt?|Welchen Menschen vermisst du am meisten?
Was ist dir in einer Freundschaft am wichtigsten?|Woran ist bei dir mal eine Freundschaft zerbrochen?
Worüber denkst du zu viel nach?|Worüber könntest du stundenlang reden?
Wofür gibst du zu viel Geld aus?|Wofür würdest du nie Geld ausgeben?
Welche Lüge erzählst du oft über dich?|Welche Wahrheit über dich glaubt keiner?
Was war dein bisher größter Streit?|Was war dein bisher größtes Glück?
Wie alt fühlst du dich?|Welches Alter war bisher dein bestes?
Wie viele Leute kennen dich wirklich gut?|Wie viele Leute gehen dir richtig auf die Nerven?
Wie oft hast du dieses Jahr geweint?|Wie oft hast du dieses Jahr richtig gestritten?
Wie oft am Tag schaust du in den Spiegel?|Wie oft am Tag denkst du ans Essen?
Auf einer Skala von 1 bis 10: Wie glücklich bist du gerade?|Auf einer Skala von 1 bis 10: Wie gestresst bist du gerade?
Auf einer Skala von 1 bis 10: Wie ehrlich bist du?|Auf einer Skala von 1 bis 10: Wie stur bist du?
Auf einer Skala von 1 bis 10: Wie gut siehst du aus?|Auf einer Skala von 1 bis 10: Wie schlau bist du?
Auf einer Skala von 1 bis 10: Wie zufrieden bist du mit deinem Job oder der Schule?|Auf einer Skala von 1 bis 10: Wie faul bist du?
Auf einer Skala von 1 bis 10: Wie selbstbewusst bist du?|Auf einer Skala von 1 bis 10: Wie schüchtern bist du bei Fremden?
Auf einer Skala von 1 bis 10: Wie nachtragend bist du?|Auf einer Skala von 1 bis 10: Wie neugierig bist du?
Wie viele Euro hast du mal für etwas völlig Unnötiges ausgegeben?|Wie viele Euro möchtest du im Monat verdienen?
Wofür bist du dankbar?|Worauf könntest du locker verzichten?
Was hat dich dieses Jahr am meisten überrascht?|Was hat dich dieses Jahr am meisten genervt?
Welchen Rat hättest du besser befolgt?|Welchen Rat gibst du anderen ständig?
Was hast du von deiner Mutter geerbt?|Was machst du ganz anders als deine Eltern?
Wer bringt dich immer zum Lachen?|Wer bringt dich immer zur Weißglut?
Was gibt dir Energie?|Was raubt dir Energie?
Mit welchem Wort würdest du dich beschreiben?|Mit welchem Wort würde dich dein Ex beschreiben?
Was wolltest du schon immer lernen?|Was hast du gelernt und nie wieder gebraucht?
Welche Regel brichst du regelmäßig?|Welche Regel ist dir heilig?
Wofür würdest du nachts um vier aufstehen?|Wofür würdest du nie eine Party verlassen?` },
  { id: 'f-zahlen', name: 'Zahlen & Schätzen', woerter: `
Wie viele Paar Schuhe hast du?|Wie viele Pflanzen hast du?
Wie alt möchtest du werden?|Ab welchem Alter findest du jemanden alt?
Wie viele Liegestütze schaffst du?|Wie viele Minuten kannst du ohne Pause joggen?
Wie viele Euro zahlst du höchstens für einen Döner?|Wie viele Euro zahlst du höchstens für einen Kaffee?
Wie viele Stücke Pizza schaffst du?|Wie viele Kugeln Eis schaffst du?
Wie viele Tage hältst du es ohne Handy aus?|Wie viele Tage hältst du es ohne andere Menschen aus?
Wie viele Tassen Kaffee oder Tee trinkst du am Tag?|Wie viele Gläser Wasser trinkst du am Tag?
Wie viele Kissen liegen in deinem Bett?|Wie viele Handtücher besitzt du?
Wie viele enge Freunde hast du?|Wie viele Leute lädst du zum Geburtstag ein?
Wie viele Länder hast du besucht?|Wie viele Umzüge hast du schon hinter dir?
Wie viele Stunden könntest du am Stück Serien schauen?|Wie viele Stunden hast du am längsten am Stück geschlafen?
Auf einer Skala von 1 bis 10: Wie ordentlich bist du?|Auf einer Skala von 1 bis 10: Wie pünktlich bist du?
Auf einer Skala von 1 bis 10: Wie gut kannst du kochen?|Auf einer Skala von 1 bis 10: Wie gut kannst du tanzen?
Auf einer Skala von 1 bis 10: Wie mutig bist du?|Auf einer Skala von 1 bis 10: Wie schmerzempfindlich bist du?
Auf einer Skala von 1 bis 10: Wie gut kannst du singen?|Auf einer Skala von 1 bis 10: Wie gut fährst du Auto oder Fahrrad?
Wie viele Euro müsste man dir zahlen, damit du dir eine Glatze rasierst?|Wie viele Euro müsste man dir zahlen, damit du eine Spinne isst?
Wie viele Minuten Verspätung findest du noch okay?|Wie viele Minuten wartest du in einer Schlange, bevor du gehst?
Wie oft in der Woche bestellst du Essen?|Wie oft in der Woche machst du Sport?
Wie viele Kinder möchtest du haben?|Wie viele Haustiere hättest du gern?
Wie viele Wecker stellst du dir?|Wie viele Tabs hast du im Browser offen?
Wie viele Tage trägst du dieselbe Jeans?|Wie viele Tage hältst du eine Diät durch?
Wie viele Euro hast du gerade in bar dabei?|Wie viele Euro war dein teuerstes T-Shirt wert?
Wie viele Pullover besitzt du?|Wie viele Tassen stehen in deinem Schrank?
Wie viele Stunden warst du am längsten am Stück wach?|Wie viele Stunden hast du am längsten auf einen Zug oder Flug gewartet?
Wie viele Apps hast du auf dem Handy?|Wie viele Telefonnummern kannst du auswendig?
Wie viele Kilometer läufst du höchstens zu Fuß, bevor du ein Taxi nimmst?|Wie viele Kilometer würdest du für ein gutes Konzert fahren?
Wie viele Euro würdest du einem Freund leihen?|Wie viele Euro zahlst du höchstens für einen Haarschnitt?
Wie viele Bücher hast du dieses Jahr gelesen?|Wie viele Serien hast du dieses Jahr geschaut?
Wie viele Sprachen möchtest du sprechen können?|Wie viele Instrumente hast du schon ausprobiert?
Auf einer Skala von 1 bis 10: Wie gern gehst du auf Partys?|Auf einer Skala von 1 bis 10: Wie gern stehst du früh auf?
Auf einer Skala von 1 bis 10: Wie geduldig bist du?|Auf einer Skala von 1 bis 10: Wie abergläubisch bist du?
Auf einer Skala von 1 bis 10: Wie gern magst du Kinder?|Auf einer Skala von 1 bis 10: Wie gern magst du Katzen?` },
  { id: 'f-essen', name: 'Essen & Trinken', woerter: `
Was ist dein Lieblingsessen?|Welches Essen konntest du als Kind nicht ausstehen?
Was willst du auf keinen Fall auf deiner Pizza?|Was muss unbedingt auf deine Pizza?
Welches Gemüse kannst du nicht ausstehen?|Welches Gemüse isst du am liebsten?
Was isst du nachts um drei?|Was isst du mittags am häufigsten?
Was kannst du am besten kochen?|Was hast du beim Kochen schon mal verbrannt?
Was bestellst du im Restaurant fast immer?|Was bestellst du nie im Restaurant?
Welches Getränk brauchst du morgens?|Welches Getränk bestellst du abends in der Bar?
Welche Eissorte nimmst du immer?|Welche Eissorte findest du völlig überbewertet?
Was isst du an Weihnachten?|Was isst du an einem heißen Sommertag?
Bei welcher Süßigkeit kannst du nicht aufhören?|Welche Süßigkeit lässt du immer liegen?
Was wäre deine Henkersmahlzeit?|Was würdest du beim ersten Date kochen?
Welche Soße nimmst du zu Pommes?|Welche Soße kannst du nicht ausstehen?
Was hast du heute gefrühstückt?|Was hast du gestern Abend gegessen?
Welches Lebensmittel ist immer in deinem Kühlschrank?|Welches Lebensmittel vergammelt bei dir ständig?
Welches Obst isst du am liebsten?|Welches Obst nervt dich beim Essen?
Aus welchem Land magst du das Essen am liebsten?|Aus welchem Land findest du das Essen merkwürdig?
Was isst du bei Liebeskummer?|Was isst du, wenn du dich gesund ernähren willst?
Welche Chipssorte kaufst du am liebsten?|Welche Chipssorte würdest du verbieten?
Was bringst du zur Grillparty mit?|Was kochst du, wenn deine Schwiegereltern kommen?
Welches Essen isst du nur mit den Händen?|Welches Essen würdest du nie im Bus essen?
Was isst du, wenn du keine Lust zum Kochen hast?|Was kochst du, wenn du jemanden beeindrucken willst?
Welches Fast Food magst du am liebsten?|Welches Fast Food würdest du nie wieder essen?
Was trinkst du beim Feiern?|Was trinkst du am Morgen danach?
Welches Gewürz benutzt du ständig?|Welches Gewürz schmeckt für dich nach Seife?
Was klaust du anderen vom Teller?|Was lässt du auf dem Teller liegen?
Was kommt bei dir aufs Brot?|Was kommt bei dir in den Salat?
Welches Gericht kocht deine Mutter am besten?|Welches Gericht aus der Kantine fandest du furchtbar?
Welchen Kuchen wünschst du dir zum Geburtstag?|Welchen Kuchen rührst du nicht an?` },
  { id: 'f-frueher', name: 'Kindheit & Schule', woerter: `
Was wolltest du als Kind werden?|Welchen Beruf hättest du heute gern?
Welches Schulfach war dein liebstes?|In welchem Schulfach warst du am schlechtesten?
Wovor hattest du als Kind Angst?|Was fandest du als Kind total langweilig?
Was war dein Lieblingsspielzeug?|Was war dein Lieblingskleidungsstück als Kind?
Welche Serie hast du als Kind geschaut?|Welche Serie hast du als Erwachsener am schnellsten durchgeschaut?
Wofür hast du als Kind Ärger bekommen?|Wofür hast du als Kind Lob bekommen?
Was haben deine Eltern immer zu dir gesagt?|Was haben deine Lehrer immer zu dir gesagt?
Was hast du auf dem Pausenhof gemacht?|Was hast du im Unterricht heimlich gemacht?
Wie alt warst du bei deinem ersten Handy?|Wie alt warst du, als du das erste Mal allein zu Hause warst?
Welchen Star fandest du früher toll?|Welchen Star konntest du früher nicht leiden?
Wie lautete dein Spitzname?|Wie würdest du dich als Rapper nennen?
Was war das beste Geschenk deiner Kindheit?|Was war das schlechteste Geschenk, das du je bekommen hast?
Welche Mode aus deiner Jugend ist heute peinlich?|Welche Mode aus deiner Jugend sollte zurückkommen?
Was hast du als Kind gesammelt?|Was hast du als Kind kaputt gemacht?
Welches Spiel hast du früher draußen gespielt?|Welches Brettspiel hast du früher gespielt?
Welche Ausrede hattest du für fehlende Hausaufgaben?|Welche Ausrede benutzt du, wenn du zu spät kommst?
Wie alt warst du beim ersten Kuss?|Wie alt warst du, als du zum ersten Mal verliebt warst?
Woran hast du als Kind geglaubt?|Was hast du als Kind falsch verstanden?
Welcher Lehrer ist dir in Erinnerung geblieben und warum?|Welcher Mitschüler ist dir in Erinnerung geblieben und warum?
Was hattest du in deinem Kinderzimmer?|Was hattest du in deinem Schulranzen?
Was hast du mit deinem Taschengeld gekauft?|Was hast du von deinem ersten Gehalt gekauft?
Was musstest du zu Hause immer helfen?|Was durftest du zu Hause nie?
Wohin seid ihr mit deiner Familie in den Urlaub gefahren?|Wohin ging deine schönste Klassenfahrt?
Als was hast du dich an Karneval verkleidet?|Als was würdest du dich heute verkleiden?
Was hast du als Kind heimlich gemacht?|Was hast du als Kind zusammen mit Oma oder Opa gemacht?
Was war dein größter Unfall als Kind?|Was war dein größter Erfolg als Kind?
Welches Haustier hattest du als Kind?|Welches Tier hat dich schon mal gebissen?
Welches Essen musstest du als Kind aufessen?|Welches Essen hast du dir als Kind immer gewünscht?` },
  { id: 'f-reisen', name: 'Reisen & Freizeit', woerter: `
In welches Land würdest du auswandern?|In welches Land würdest du nie reisen?
Was vergisst du immer beim Kofferpacken?|Was packst du für den Urlaub ein und benutzt es nie?
Was machst du am ersten Urlaubstag?|Was machst du am ersten Tag nach dem Urlaub?
Welche Stadt findest du am schönsten?|Welche Stadt findest du überbewertet?
Was nervt dich im Flugzeug am meisten?|Was nervt dich im Hotel am meisten?
Welches Hobby würdest du gern anfangen?|Welches Hobby hast du schnell wieder aufgegeben?
Was würdest du auf eine einsame Insel mitnehmen?|Was würdest du auf ein Festival mitnehmen?
Welche Sportart schaust du gern?|Welche Sportart findest du todlangweilig?
Was machst du an einem freien Samstag?|Was machst du an einem Montagabend?
Welches Tier würdest du gern im Urlaub sehen?|Welchem Tier willst du im Urlaub nie begegnen?
Was bringst du aus dem Urlaub mit?|Was schenkst du deiner Mutter zum Geburtstag?
Mit welchem Promi würdest du verreisen?|Mit welchem Promi würdest du im Aufzug stecken bleiben?
Was machst du am Strand?|Was machst du beim Wandern?
Wohin würdest du spontan übers Wochenende fahren?|Wohin würdest du in die Flitterwochen fahren?
Welche Sprache würdest du gern können?|Welche Sprache klingt für dich am lustigsten?
Was steht auf deiner Bucketlist?|Was hast du dich schon mal getraut, worauf du stolz bist?
Was war dein schönster Urlaub?|Was war dein schlimmster Urlaub?
Was bestellst du an der Strandbar?|Was bestellst du an der Skihütte?
Welche Sehenswürdigkeit willst du unbedingt sehen?|Welche Sehenswürdigkeit hat dich enttäuscht?
Mit wem würdest du nie wieder verreisen?|Mit wem würdest du sofort eine Weltreise machen?
Was machst du auf langen Autofahrten?|Was machst du abends im Hotel?
Was hast du auf einer Reise mal verloren?|Was hast du auf einer Reise zu viel bezahlt?
Welchen Sport würdest du gern beherrschen?|Bei welchem Sport hast du dich blamiert?
Welches Souvenir steht bei dir zu Hause?|Welches Spiel hast du zu Hause im Schrank?
Worauf freust du dich im Sommer?|Worauf freust du dich im Winter?
Was machst du im Schwimmbad als Erstes?|Was machst du im Freizeitpark als Erstes?` },
  { id: 'f-medien', name: 'Filme, Musik & Stars', woerter: `
Welchen Film kannst du mitsprechen?|Bei welchem Film schläfst du ein?
Bei welchem Song tanzt du sofort los?|Welchen Song kannst du nicht mehr hören?
Welche Serie hast du zuletzt geschaut?|Welche Serie hast du abgebrochen?
Welcher Promi nervt dich?|Welchen Promi würdest du gern treffen?
Welcher Film hat dich zum Weinen gebracht?|Welcher Film hat dir Angst gemacht?
Welches Lied singst du unter der Dusche?|Welches Lied soll auf deiner Beerdigung laufen?
Welche Filmfigur wärst du gern?|Welche Filmfigur würdest du heiraten?
Welcher Schauspieler soll dich im Film deines Lebens spielen?|Welchen Schauspieler findest du überbewertet?
Welche Band würdest du gern live sehen?|Welche Band findest du schrecklich?
Welches Computerspiel hast du am längsten gespielt?|Bei welchem Computerspiel bist du ausgerastet?
Welchen Disneyfilm magst du am liebsten?|Welchen Disneyfilm findest du langweilig?
Welches Lied ist dein peinlichster Lieblingssong?|Welches Lied macht dich traurig?
Welchen Superhelden findest du am coolsten?|Welchen Superhelden findest du langweilig?
In welcher Show würdest du mitmachen?|Welche Show schaust du heimlich?
Welches Buch hast du zuletzt gelesen?|Welches Buch musstest du in der Schule lesen?
Welchen Promi würdest du zum Bundeskanzler wählen?|Welchen Promi hättest du gern als Mitbewohner?
Welche Serie könntest du immer wieder schauen?|Welche Serie finden alle toll, nur du nicht?
Welches Lied war dein letzter Ohrwurm?|Welches Lied hörst du, wenn du wütend bist?
Welcher Film hat dich als Kind verstört?|Welchen Film hast du im Kino gesehen und bereut?
Welchem Promi folgst du auf Social Media?|Welchem Promi würdest du gern mal die Meinung sagen?
Welches Konzert war dein bestes?|Zu welchem Konzert würde man dich nie kriegen?
In welchem Film würdest du gern leben?|In welchem Film würdest du als Erster sterben?
Welche Zeichentrickfigur ähnelt dir?|Welche Zeichentrickfigur hat dich als Kind genervt?
Mit welcher Serienfigur wärst du gern befreundet?|Welche Serienfigur könntest du ohrfeigen?
Worüber würdest du einen Podcast machen?|Worüber hast du zuletzt ein Video geschaut?
Welches Instrument würdest du gern spielen?|Welches Instrument kannst du nicht mehr hören?` },
  { id: 'f-waswaere', name: 'Was wäre, wenn …', woerter: `
Was würdest du mit einer Million Euro machen?|Was würdest du mit 1000 Euro machen?
Welche Superkraft hättest du gern?|Welche Superkraft könntest du überhaupt nicht gebrauchen?
Was würdest du an deinem letzten Tag auf der Erde tun?|Was würdest du tun, wenn du einen Tag unsichtbar wärst?
Welches Tier wärst du?|Welches Tier hättest du gern als Haustier?
Welches Gesetz würdest du als Kanzler einführen?|Welches Gesetz würdest du abschaffen?
In welcher Zeit würdest du gern leben?|In welcher Zeit hättest du keinen Tag überlebt?
Mit wem würdest du für einen Tag tauschen?|Mit wem würdest du gern zu Abend essen?
Was würdest du deinem jüngeren Ich sagen?|Was würdest du dein zukünftiges Ich fragen?
Was würdest du bei Stromausfall machen?|Was würdest du machen, wenn du morgen frei hättest?
Welche Waffe nimmst du in der Zombie-Apokalypse?|Welchen Haushaltsgegenstand nimmst du gegen einen Einbrecher?
Wie würde deine eigene Kneipe heißen?|Wie würde deine eigene Band heißen?
Was würdest du klauen, wenn es straffrei wäre?|Was würdest du nie weggeben, egal für wie viel Geld?
Was würdest du dir von einer Fee wünschen?|Was würdest du deinem schlimmsten Feind wünschen?
Welcher Name würde besser zu dir passen?|Wie würdest du dein Kind nennen?
Was würde auf deinem Grabstein stehen?|Was würde auf deinem T-Shirt stehen?
Welchen Beruf könntest du nie machen?|Welchen Beruf würdest du für einen Tag ausprobieren?
Was würdest du tun, wenn du morgen berühmt aufwachst?|Was würdest du tun, wenn du morgen dein ganzes Geld verlierst?
Was würdest du tun, wenn du die Zeit anhalten könntest?|Was würdest du tun, wenn du fliegen könntest?
Welchen Laden würdest du eröffnen?|In welchem Laden würdest du dich einschließen lassen?
Wofür würdest du ins Gefängnis kommen?|Wofür würdest du einen Preis gewinnen?
Was würdest du auf eine riesige Plakatwand schreiben?|Was würdest du in eine Flaschenpost schreiben?
Was würdest du in deinem Traumhaus einbauen?|Was würdest du in deinen Bunker mitnehmen?
Welche Schlagzeile würde über dich in der Zeitung stehen?|Welcher Satz würde in deinem Glückskeks stehen?
Was würdest du fragen, wenn du einem Außerirdischen begegnest?|Was würdest du fragen, wenn dein Haustier sprechen könnte?
Was würdest du als König als Erstes verbieten?|Was würdest du als König als Erstes verschenken?
Was würdest du machen, wenn du nie wieder arbeiten müsstest?|Was würdest du machen, wenn dich einen Tag lang niemand erkennt?
Welche Olympiadisziplin würdest du gewinnen?|Welche Quizkategorie würdest du verlieren?
Womit würdest du bei „Das Supertalent“ auftreten?|Womit würdest du bei „Wetten, dass ..?“ scheitern?` },
  { id: 'f-peinlich', name: 'Peinliche Wahrheiten', woerter: `
Was ist dir zuletzt peinlich gewesen?|Was ist dir zuletzt richtig gut gelungen?
Wobei wurdest du schon mal erwischt?|Wobei hast du dich schon mal verletzt?
Worüber hast du zuletzt gelogen?|Worüber hast du dich zuletzt gefreut?
Was machst du nur, wenn niemand zusieht?|Was machst du nur, um andere zu beeindrucken?
Was ist dein schlechtestes Talent?|Für welches Talent wirst du oft gelobt?
Was hast du schon mal heimlich gegessen?|Was hast du schon mal gegessen und es sofort bereut?
Wen hast du schon mal aus Versehen angerufen?|Wen hast du schon mal absichtlich ignoriert?
Was googelst du heimlich?|Was hast du zuletzt online bestellt?
Wann hast du zuletzt geweint?|Wann hast du zuletzt so richtig gelacht?
Welches Kleidungsstück ist dir peinlich?|In welchem Kleidungsstück fühlst du dich am besten?
Was war dein peinlichstes Erlebnis in der Schule?|Was war dein peinlichstes Erlebnis auf einer Party?
Wie viele Tage hast du mal nicht geduscht?|Wie viele Tage hast du mal kein Wort mit jemandem geredet?
Welche schlechte Angewohnheit hast du im Bad?|Welche schlechte Angewohnheit hast du beim Essen?
Womit könnte man dich erpressen?|Womit kann man dir eine Freude machen?
Wovor ekelst du dich?|Was finden andere eklig, du aber nicht?
Welche Frisur bereust du?|Welchen Kauf bereust du?
Was hast du schon mal kaputt gemacht und nicht zugegeben?|Was hast du schon mal gefunden und behalten?
Was war deine peinlichste Phase?|Was war dein peinlichstes Hobby?
Was hast du schon mal in der Öffentlichkeit laut gesagt und bereut?|Was wolltest du schon mal sagen und hast dich nicht getraut?
Bei wem hast du dich schon mal blamiert?|Bei wem hast du dich schon mal heimlich beschwert?
Was tust du so, als ob du es verstehst?|Was tust du so, als ob es dir gefällt?
Was sollte niemand auf deinem Handy finden?|Was sollte niemand unter deinem Bett finden?
Was hast du schon mal betrunken gekauft oder bestellt?|Was hast du schon mal vor Wut weggeworfen?
Welche Nachricht hast du zu spät beantwortet?|Welche Nachricht hättest du lieber nie geschickt?
Welches Geschenk hast du heimlich weiterverschenkt?|Welches Geschenk hast du in letzter Minute gekauft?
Wovor drückst du dich immer?|Worin übertreibst du immer?` },
  { id: 'f-spicy', name: 'Spicy', ab18: true, woerter: `
Wen hier findest du am attraktivsten?|Wen hier würdest du beim ersten Date sitzen lassen?
Wen hier würdest du küssen?|Mit wem hier hältst du es keine Woche in einer WG aus?
Was war dein heißester Kuss?|Was war dein peinlichster Kuss?
Was war dein bestes Date?|Was war dein teuerstes Date?
Was hat dich beim letzten Flirt schwach gemacht?|Was hat dich an deinem letzten Schwarm gestört?
Was war das Mutigste, was du beim Flirten getan hast?|Was war das Peinlichste, was du beim Flirten getan hast?
Was hast du schon mal nackt gemacht?|Was würdest du niemals nackt machen?
Bei welchem Kompliment wirst du schwach?|Bei welchem Kompliment ergreifst du die Flucht?
Welches Geheimnis kennt dein Ex von dir?|Welches Geheimnis kennst du von deinem Ex?
Warum ging deine letzte Beziehung zu Ende?|Warum bist du mal bei einem Date gegangen?
In wen warst du verliebt, obwohl es nicht ging?|Wen hast du mal gedatet, obwohl du nicht verliebt warst?
Was ist dein größter Fehler in Beziehungen?|Was ist deine beste Eigenschaft in Beziehungen?
Was macht dich eifersüchtig?|Was macht dich in einer Beziehung glücklich?
Was hast du an einem One-Night-Stand bereut?|Was hast du an deinem letzten Partner geliebt?
Womit hat dich jemand im Bett überrascht?|Womit hat dich jemand beim Date überrascht?
Was war die beste Nachricht, die du nachts verschickt hast?|Was war die schlimmste Nachricht, die du nachts verschickt hast?
Was trägst du, wenn du verführen willst?|Was trägst du, wenn du garantiert keinen Besuch erwartest?
Wo hattest du deinen letzten Kuss?|Wo hättest du gern mal Sex?
Wobei wärst du beim Sex fast erwischt worden?|Wobei musstest du beim Sex schon mal lachen?
Was sollte dein Partner im Bett öfter machen?|Was sollte dein Partner im Haushalt öfter machen?
Was findest du heiß, was andere komisch finden?|Was finden andere heiß, was dich kaltlässt?
Was brauchst du, um in Stimmung zu kommen?|Was ruiniert dir sofort die Stimmung?
Was machst du direkt nach dem Sex?|Was machst du direkt nach einem Date?
Wie viele One-Night-Stands hattest du?|Wie viele Jahre warst du insgesamt Single?
Wie viele Leute hier hast du dir schon mal nackt vorgestellt?|Wie viele Leute hier würdest du küssen?
Wie viele Nacktbilder hast du schon verschickt?|Wie viele Nacktbilder hast du schon bekommen?
Wie viele Leute hast du schon geghostet?|Wie viele Leute haben dich schon geghostet?
Wie viele Dating-Apps hattest du schon?|Wie viele Matches wurden bei dir zu echten Dates?
Wie viele Leute hast du an einem Abend maximal geküsst?|Wie viele Drinks brauchst du, um jemanden anzusprechen?
Wie oft hast du schon einen Orgasmus vorgetäuscht?|Wie oft hast du schon Kopfschmerzen vorgetäuscht?
Wie oft hast du deinem Ex schon betrunken geschrieben?|Wie oft hast du das Profil deines Ex schon gestalkt?
Wie viele Wochen war dein letztes Mal her?|Wie viele Wochen war dein letzter Kuss her?
Wie viele Euro müsste man dir für ein Nacktfoto zahlen?|Wie viele Euro hast du für dein teuerstes Date ausgegeben?
Auf einer Skala von 1 bis 10: Wie heiß findest du dich nackt?|Auf einer Skala von 1 bis 10: Wie wohl fühlst du dich in der Sauna?
Auf einer Skala von 1 bis 10: Wie laut bist du im Bett?|Auf einer Skala von 1 bis 10: Wie faul bist du im Bett?
Auf einer Skala von 1 bis 10: Wie gern würdest du einen Dreier haben?|Auf einer Skala von 1 bis 10: Wie gern würdest du nackt baden gehen?
Auf einer Skala von 1 bis 10: Wie gut war dein letztes Mal?|Auf einer Skala von 1 bis 10: Wie gut war dein letztes Date?
Auf einer Skala von 1 bis 10: Wie sehr stehst du auf Dirty Talk?|Auf einer Skala von 1 bis 10: Wie sehr stehst du auf Kuscheln?
Auf einer Skala von 1 bis 10: Wie leicht bist du zu verführen?|Auf einer Skala von 1 bis 10: Wie leicht verliebst du dich?
Auf einer Skala von 1 bis 10: Wie sehr hängst du noch am Ex?|Auf einer Skala von 1 bis 10: Wie sehr nervt dich dein Ex?
Mit wie vielen Leuten hast du schon geknutscht?|Wie viele Dates hattest du schon?
Mit wie vielen Leuten hast du geschlafen?|Wie viele Leute hast du schon nackt gesehen?
Wie viele Dates wartest du bis zum ersten Mal?|Wie viele Dates wartest du bis zum ersten Kuss?
Wie viele Körbe hast du schon bekommen?|Wie viele Körbe hast du schon verteilt?
Wie viele Beziehungen hattest du?|Wie oft warst du richtig verliebt?
Wie oft in der Woche hättest du am liebsten Sex?|Wie oft in der Woche denkst du an Sex?
Wie viele Minuten Sex sind für dich ideal?|Wie viele Minuten Vorspiel sind für dich ideal?
Wie viele Tage hältst du es höchstens ohne Sex aus?|Wie viele Tage wartest du nach einem Date mit der Nachricht?
Wie viele Ex-Partner hast du noch in den Kontakten?|Wie viele Ex-Partner würdest du noch mal küssen?
Wie viele Jahre Altersunterschied sind für dich okay?|Wie viele Jahre älter war dein ältestes Date?
Auf einer Skala von 1 bis 10: Wie gut küsst du?|Auf einer Skala von 1 bis 10: Wie gut flirtest du?
Auf einer Skala von 1 bis 10: Wie gut bist du im Bett?|Auf einer Skala von 1 bis 10: Wie wichtig ist dir Sex?
Auf einer Skala von 1 bis 10: Wie experimentierfreudig bist du?|Auf einer Skala von 1 bis 10: Wie romantisch bist du?
Auf einer Skala von 1 bis 10: Wie eifersüchtig bist du?|Auf einer Skala von 1 bis 10: Wie treu bist du?
Auf einer Skala von 1 bis 10: Wie versaut bist du?|Auf einer Skala von 1 bis 10: Wie verklemmt bist du?
Auf einer Skala von 1 bis 10: Wie gern magst du es, wenn man dich beißt?|Auf einer Skala von 1 bis 10: Wie kitzelig bist du?
Was findest du an anderen am attraktivsten?|Was findest du an anderen total unsexy?
Welches Körperteil findest du am heißesten?|Welches Körperteil magst du an dir am liebsten?
Wo wirst du am liebsten geküsst?|Wo bist du am kitzeligsten?
Wo würdest du gern mal heimlich Sex haben?|Wo würdest du auf keinen Fall Sex haben?
Was war der verrückteste Ort, an dem du Sex hattest?|Was war der verrückteste Ort, an dem du aufgewacht bist?
Was turnt dich im Bett sofort ab?|Was nervt dich morgens an deinem Partner?
Was macht dich sofort an?|Womit bringt man dich beim Flirten zum Lachen?
Welcher Promi dürfte sofort in dein Bett?|Mit welchem Promi würdest du nur einen trinken gehen?
Welchen Promi findest du heimlich heiß?|Welchen Promi findest du überhaupt nicht attraktiv?
Welche Musik hörst du beim Sex?|Welche Musik hörst du beim Aufräumen?
Welcher Song passt zu deinem Liebesleben?|Welcher Song passt zu deinem Ex?
Was trägst du im Bett?|Was trägst du beim ersten Date?
Welche Farbe hat deine Unterwäsche gerade?|Welche Farbe findest du bei Unterwäsche am heißesten?
Was sagst du nach dem Sex?|Was sagst du nach einem schlechten Date?
Was willst du beim Sex niemals hören?|Was willst du beim Sex unbedingt hören?
Mit welchem Vornamen könntest du niemanden daten?|Welchen Vornamen findest du sexy?
Was ist dein bester Anmachspruch?|Mit welchem Satz lässt du jemanden abblitzen?
Welches Wort beschreibt dein Liebesleben?|Welches Wort beschreibt deinen letzten Kuss?
Welches Wort beschreibt dich im Bett?|Welches Wort beschreibt dich morgens?
Welches Tier bist du im Bett?|Welches Tier bist du auf der Tanzfläche?
Welches Essen findest du erotisch?|Welches Essen würdest du beim ersten Date nie bestellen?
Welches Getränk macht dich mutig beim Flirten?|Welches Getränk hat dich schon mal abstürzen lassen?
Welchen Beruf findest du richtig sexy?|Bei welchem Beruf würdest du ein Date absagen?
Welches Kostüm wäre dein Favorit für ein Rollenspiel?|Welches Kostüm trägst du an Karneval?
Welche Uniform findest du am heißesten?|Welche Uniform findest du total abtörnend?
Welches Sternzeichen findest du am heißesten?|Welches Sternzeichen würdest du nie daten?
Was liegt in deiner Nachttischschublade?|Was versteckst du, wenn deine Eltern zu Besuch kommen?
Welches Spielzeug würdest du gern mal ausprobieren?|Was würdest du nie in dein Schlafzimmer lassen?
Was ist deine geheime Fantasie?|Was ist deine größte Angst beim ersten Mal mit jemandem?
Was wolltest du im Bett schon immer ausprobieren?|Was wolltest du im Urlaub schon immer ausprobieren?
Was würdest du im Bett niemals machen?|Was machst du im Bett am liebsten, wenn du allein bist?
Was ist deine Lieblingsstellung?|Was ist deine liebste Einschlafposition?
Was war dein schlimmstes Date?|Was war dein schlimmster Kuss?
Wie hast du zuletzt jemanden abserviert?|Wie wurdest du zuletzt abserviert?
Mit welcher Ausrede verschwindest du morgens nach einer Nacht?|Mit welchem Satz lädst du jemanden zu dir nach Hause ein?
Was ist das Heißeste, was dir jemand geschrieben hat?|Was ist das Dümmste, was dir jemand auf einer Dating-App geschrieben hat?
Was würdest du deinem Ex gern noch sagen?|Was würdest du deinem Schwarm gern sagen?
Was steht in deinem Dating-Profil?|Was steht in deiner letzten Nachricht an deinen Schwarm?
Was ist für dich beim Dating ein Warnsignal?|Woran merkst du beim Date, dass es passt?
Ab wann ist es für dich Fremdgehen?|Ab wann bist du mit jemandem offiziell zusammen?
Um wie viel Uhr hast du am liebsten Sex?|Um wie viel Uhr triffst du dich am liebsten zum Date?
Wie nennst du jemanden im Bett?|Wie nennst du deinen Partner vor den Eltern?
Welchen Film findest du richtig heiß?|Welchen Film schaust du am liebsten beim Kuscheln?
Bei welcher Filmszene mit deinen Eltern wärst du gestorben?|Welche Filmszene findest du richtig romantisch?
Worauf stehst du heimlich?|Worauf bist du heimlich stolz?
Wovon hast du zuletzt Versautes geträumt?|Welcher Albtraum kommt bei dir immer wieder?
Wer hat dich zuletzt nackt gesehen?|Wer hat dich zuletzt umarmt?
Was ist das Verrückteste, was du für ein Date getan hast?|Was ist das Verrückteste, was du betrunken getan hast?
Wo hast du schon mal jemanden kennengelernt?|Wo würdest du nie jemanden anflirten?
Was wäre dein Name als Pornostar?|Was wäre dein Name als Wrestler?
Was wäre der Titel eines Films über dein Sexleben?|Was wäre der Titel eines Films über dein Leben?
Was stört dich beim Kuscheln?|Was liebst du beim Kuscheln?
Welcher Geruch macht dich an?|Welcher Geruch ruiniert dir jedes Date?
Was war dein peinlichster Moment beim Sex?|Was war dein romantischster Moment mit jemandem?
Wobei hast du beim Dating schon mal gelogen?|Wobei warst du beim Dating zu ehrlich?
Wie lange war deine längste Durststrecke?|Wie lange war deine längste Beziehung?
Was darf in deinem Schlafzimmer nicht fehlen?|Was darf auf keinen Fall in dein Schlafzimmer?
Welche Eigenschaft findest du sexy?|Welche Eigenschaft findest du unerträglich?
Was denkst du beim ersten Kuss?|Was denkst du, wenn sich jemand auszieht?
Womit kann man dich verführen?|Womit kann man dich im Bett vergraulen?
Was hat dich zuletzt so richtig heiß gemacht?|Was hat dich zuletzt beim Date gelangweilt?
Was flüsterst du jemandem ins Ohr?|Was rufst du, wenn es richtig gut ist?
Was ist dein Trick, um jemanden rumzukriegen?|Was ist dein Trick, um jemanden loszuwerden?
Was ziehst du beim Strip-Poker als Erstes aus?|Was behältst du im Bett immer an?
Welches Date würdest du gern wiederholen?|Welches Date würdest du gern vergessen?
Was machst du beim Vorspiel am liebsten?|Was machst du beim Sexting am liebsten?
Womit könnte dich jemand im Schlafzimmer überraschen?|Womit könnte dich jemand im Schlafzimmer verjagen?
Wie viele Tage nach der Trennung hattest du wieder ein Date?|Wie viele Tage war deine kürzeste Beziehung lang?
Wie viele Leute hier hast du schon mal geküsst?|Wie viele Leute hier wissen von deinem letzten Date?
Auf einer Skala von 1 bis 10: Wie abenteuerlustig bist du im Bett?|Auf einer Skala von 1 bis 10: Wie nervös bist du vor dem ersten Mal mit jemandem?` },
].map(k => ({ ...k, woerter: k.woerter.trim().split('\n').map(z => z.split('|')) }));
