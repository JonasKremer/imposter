// Fragenpaare für den Modus „Falsche Frage“. Format pro Zeile: Frage|Ähnliche Frage
// Das Spiel lost aus, welche der beiden der Imposter bekommt. Beide müssen dieselbe Sorte Antwort haben.
// Jede Frage spricht den Spieler direkt an (über sich selbst oder die eigene Meinung), und zwar so, dass man mit einer Zahl oder freiem Text antwortet (keine Entweder-oder-Fragen).
const FRAGEN = [
  { id: 'f-alltag', name: 'Alltag', woerter: `
Wie viele Minuten brauchst du morgens im Bad?|Wie viele Minuten bleibst du nach dem Wecker noch liegen?
Um wie viel Uhr gehst du normalerweise ins Bett?|Um wie viel Uhr isst du zu Abend?
Welche Hausarbeit hasst du am meisten?|Welche Hausarbeit machst du am häufigsten?
Was hast du immer in der Tasche dabei?|Was verlierst du ständig?
Welche App benutzt du am meisten?|Welche App würdest du sofort löschen?
Was machst du als Erstes nach dem Aufstehen?|Was machst du als Letztes vor dem Schlafen?
Was kaufst du viel zu oft?|Was hast du zuletzt gekauft?
Welches Geräusch nervt dich am meisten?|Welches Geräusch findest du beruhigend?
Was liegt gerade neben deinem Bett?|Was liegt gerade auf deinem Küchentisch?
Womit verschwendest du die meiste Zeit?|Womit entspannst du dich am besten?
Welchen Wochentag magst du am wenigsten?|Welchen Wochentag magst du am liebsten?
Wie viele Stunden Schlaf brauchst du?|Wie viele Stunden am Tag bist du am Handy?
Welche Farbe trägst du am häufigsten?|Welche Farbe hat dein Zimmer?
Was machst du an einem Regentag?|Was machst du, wenn du krank bist?
Worüber regst du dich im Straßenverkehr auf?|Worüber regst du dich im Supermarkt auf?
Was schiebst du immer auf?|Was erledigst du immer sofort?
Welches Wort sagst du viel zu oft?|Welches Wort kannst du nicht leiden?
Welchen Gegenstand würdest du aus deiner brennenden Wohnung retten?|Welchen Gegenstand würdest du nie verleihen?
Welches Möbelstück ist dein liebstes?|Welches Möbelstück würdest du sofort austauschen?
Was riecht für dich richtig gut?|Was riecht für dich nach Zuhause?
Welche Jahreszeit magst du am liebsten?|In welcher Jahreszeit bist du am faulsten?
Welche Angewohnheit willst du loswerden?|Welche Angewohnheit stört dich bei anderen?
Wie viele ungelesene Nachrichten hast du gerade?|Wie viele Fotos hast du heute gemacht?
Was machst du beim Autofahren oder in der Bahn?|Was machst du unter der Dusche?` },
  { id: 'f-ich', name: 'Ganz persönlich', woerter: `
Wovor hast du am meisten Angst?|Was macht dich nachts wach?
Worauf bist du richtig stolz?|Was kannst du besser als die meisten?
Was bereust du am meisten?|Was hättest du gern früher gewusst?
Was ist deine größte Schwäche?|Was ist deine größte Stärke?
Was macht dich sofort wütend?|Was macht dich sofort traurig?
Was macht dich sofort glücklich?|Was beruhigt dich, wenn du gestresst bist?
Wen rufst du an, wenn es dir schlecht geht?|Wen rufst du an, wenn du gute Nachrichten hast?
Was würdest du an dir ändern?|Was magst du an dir am liebsten?
Was denken andere zuerst über dich?|Was verstehen andere an dir immer falsch?
Welches Kompliment hörst du am liebsten?|Welches Kompliment hat dich mal überrascht?
Was hast du noch nie jemandem erzählt?|Was hast du deinen Eltern nie erzählt?
Was war der schönste Tag in deinem Leben?|Was war der aufregendste Tag in deinem Leben?
Was war deine schlechteste Entscheidung?|Was war deine mutigste Entscheidung?
Worum beneidest du andere?|Worum beneiden dich andere?
Was willst du in fünf Jahren erreicht haben?|Was wolltest du dieses Jahr schaffen?
Welcher Mensch hat dich am meisten geprägt?|Welchen Menschen vermisst du am meisten?
Was ist dir in einer Freundschaft am wichtigsten?|Woran ist bei dir mal eine Freundschaft zerbrochen?
Worüber denkst du zu viel nach?|Worüber redest du nicht gern?
Wofür gibst du zu viel Geld aus?|Wofür würdest du nie Geld ausgeben?
Welche Lüge erzählst du oft über dich?|Welche Wahrheit über dich glaubt keiner?
Was war dein bisher größter Streit?|Wofür müsstest du dich noch entschuldigen?
Wie alt fühlst du dich?|Welches Alter war bisher dein bestes?
Wie viele Leute kennen dich wirklich gut?|Wie viele Leute würdest du nachts um drei anrufen?
Wie oft hast du dieses Jahr geweint?|Wie oft hast du dieses Jahr richtig gestritten?
Wie oft am Tag schaust du in den Spiegel?|Wie oft am Tag denkst du ans Essen?
Auf einer Skala von 1 bis 10: Wie glücklich bist du gerade?|Auf einer Skala von 1 bis 10: Wie gestresst bist du gerade?
Auf einer Skala von 1 bis 10: Wie ehrlich bist du?|Auf einer Skala von 1 bis 10: Wie stur bist du?
Auf einer Skala von 1 bis 10: Wie gut siehst du aus?|Auf einer Skala von 1 bis 10: Wie schlau bist du?
Auf einer Skala von 1 bis 10: Wie zufrieden bist du mit deinem Job oder der Schule?|Auf einer Skala von 1 bis 10: Wie faul bist du?
Auf einer Skala von 1 bis 10: Wie selbstbewusst bist du?|Auf einer Skala von 1 bis 10: Wie schüchtern bist du bei Fremden?
Auf einer Skala von 1 bis 10: Wie nachtragend bist du?|Auf einer Skala von 1 bis 10: Wie neugierig bist du?
Wie viele Euro hast du mal für etwas völlig Unnötiges ausgegeben?|Wie viele Euro möchtest du im Monat verdienen?` },
  { id: 'f-zahlen', name: 'Zahlen & Schätzen', woerter: `
Wie viele Paar Schuhe hast du?|Wie viele Jacken hast du?
Wie alt möchtest du werden?|Ab welchem Alter findest du jemanden alt?
Wie viele Liegestütze schaffst du?|Wie viele Kniebeugen schaffst du?
Wie viele Euro zahlst du höchstens für einen Döner?|Wie viele Euro zahlst du höchstens für einen Kaffee?
Wie viele Stücke Pizza schaffst du?|Wie viele Kugeln Eis schaffst du?
Wie viele Tage hältst du es ohne Handy aus?|Wie viele Tage hältst du es ohne andere Menschen aus?
Wie viele Tassen Kaffee oder Tee trinkst du am Tag?|Wie viele Gläser Wasser trinkst du am Tag?
Wie viele Kissen liegen in deinem Bett?|Wie viele Handtücher besitzt du?
Wie viele enge Freunde hast du?|Wie viele Leute lädst du zum Geburtstag ein?
Wie viele Länder hast du besucht?|Wie viele Länder willst du noch besuchen?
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
Wie viele Tage trägst du dieselbe Jeans?|Wie viele Tage benutzt du dieselbe Bettwäsche?
Wie viele Euro hast du gerade in bar dabei?|Wie viele Euro war dein teuerstes T-Shirt wert?` },
  { id: 'f-essen', name: 'Essen & Trinken', woerter: `
Was ist dein Lieblingsessen?|Was könntest du jeden Tag essen?
Was willst du auf keinen Fall auf deiner Pizza?|Was muss unbedingt auf deine Pizza?
Welches Gemüse kannst du nicht ausstehen?|Welches Gemüse isst du am liebsten?
Was isst du nachts um drei?|Was isst du beim Filmabend?
Was kannst du am besten kochen?|Was hast du beim Kochen schon mal verbrannt?
Was bestellst du im Restaurant fast immer?|Was bestellst du nie im Restaurant?
Welches Getränk brauchst du morgens?|Welches Getränk bestellst du abends in der Bar?
Welche Eissorte nimmst du immer?|Welche Eissorte findest du völlig überbewertet?
Was isst du an Weihnachten?|Was isst du bei deiner Oma am liebsten?
Bei welcher Süßigkeit kannst du nicht aufhören?|Welche Süßigkeit hast du als Kind geliebt?
Was wäre deine Henkersmahlzeit?|Was würdest du beim ersten Date kochen?
Welche Soße nimmst du zu Pommes?|Welche Soße könntest du zu allem essen?
Was hast du heute gefrühstückt?|Wie sieht dein perfektes Frühstück aus?
Welches Lebensmittel ist immer in deinem Kühlschrank?|Welches Lebensmittel vergammelt bei dir ständig?
Welches Obst isst du am liebsten?|Welches Obst nervt dich beim Essen?
Aus welchem Land magst du das Essen am liebsten?|Aus welchem Land findest du das Essen merkwürdig?
Was isst du bei Liebeskummer?|Was isst du, wenn du krank bist?
Welche Chipssorte kaufst du am liebsten?|Welche Chipssorte würdest du verbieten?
Was bringst du zur Grillparty mit?|Was packst du für ein Picknick ein?
Welches Essen isst du nur mit den Händen?|Mit welchem Essen kleckerst du dich immer voll?` },
  { id: 'f-frueher', name: 'Kindheit & Schule', woerter: `
Was wolltest du als Kind werden?|Welchen Beruf hättest du heute gern?
Welches Schulfach war dein liebstes?|In welchem Schulfach warst du am schlechtesten?
Wovor hattest du als Kind Angst?|Wovor hast du heute noch Angst?
Was war dein Lieblingsspielzeug?|Welches Spielzeug hast du dir vergeblich gewünscht?
Welche Serie hast du als Kind geschaut?|Welche Kinderserie würdest du heute noch schauen?
Wofür hast du als Kind Ärger bekommen?|Wofür hast du in der Schule Ärger bekommen?
Was haben deine Eltern immer zu dir gesagt?|Was würdest du deinen eigenen Kindern ständig sagen?
Was hast du auf dem Pausenhof gemacht?|Was hast du im Unterricht heimlich gemacht?
Wie alt warst du bei deinem ersten Handy?|Wie alt warst du, als du das erste Mal allein zu Hause warst?
Welchen Star fandest du früher toll?|Von welchem Star hattest du ein Poster?
Wie lautete dein Spitzname?|Wie nennt dich deine Familie?
Was war das beste Geschenk deiner Kindheit?|Was war das schlechteste Geschenk, das du je bekommen hast?
Welche Mode aus deiner Jugend ist heute peinlich?|Welche Mode aus deiner Jugend sollte zurückkommen?
Was hast du als Kind gesammelt?|Was hast du als Kind kaputt gemacht?
Welches Spiel hast du früher draußen gespielt?|Welches Brettspiel hast du früher gespielt?
Welche Ausrede hattest du für fehlende Hausaufgaben?|Welche Ausrede benutzt du, wenn du zu spät kommst?
Wie alt warst du beim ersten Kuss?|Wie alt warst du, als du zum ersten Mal verliebt warst?
Woran hast du als Kind geglaubt?|Was hast du als Kind falsch verstanden?` },
  { id: 'f-reisen', name: 'Reisen & Freizeit', woerter: `
In welches Land würdest du auswandern?|In welches Land würdest du nie reisen?
Was vergisst du immer beim Kofferpacken?|Was nimmst du auf jede Reise mit?
Was machst du am ersten Urlaubstag?|Was machst du am letzten Urlaubstag?
Welche Stadt findest du am schönsten?|Welche Stadt findest du überbewertet?
Was nervt dich im Flugzeug am meisten?|Was nervt dich im Hotel am meisten?
Welches Hobby würdest du gern anfangen?|Welches Hobby hast du schnell wieder aufgegeben?
Was würdest du auf eine einsame Insel mitnehmen?|Was würdest du zum Camping mitnehmen?
Welche Sportart schaust du gern?|Welche Sportart findest du todlangweilig?
Was machst du an einem freien Samstag?|Was machst du an einem freien Sonntag?
Welches Tier würdest du gern im Urlaub sehen?|Welchem Tier willst du im Urlaub nie begegnen?
Was bringst du aus dem Urlaub mit?|Was bringst du als Gastgeschenk mit?
Mit welchem Promi würdest du verreisen?|Mit welchem Promi würdest du im Aufzug stecken bleiben?
Was machst du am Strand?|Was machst du am Pool?
Wohin würdest du spontan übers Wochenende fahren?|Wohin würdest du in die Flitterwochen fahren?
Welche Sprache würdest du gern können?|Welche Sprache klingt für dich am lustigsten?
Was steht auf deiner Bucketlist?|Was hast du dich schon mal getraut, worauf du stolz bist?` },
  { id: 'f-medien', name: 'Filme, Musik & Stars', woerter: `
Welchen Film kannst du mitsprechen?|Bei welchem Film schläfst du ein?
Bei welchem Song tanzt du sofort los?|Welchen Song kannst du nicht mehr hören?
Welche Serie hast du zuletzt geschaut?|Welche Serie hast du abgebrochen?
Welcher Promi nervt dich?|Welchen Promi würdest du gern treffen?
Welcher Film hat dich zum Weinen gebracht?|Welcher Film hat dir Angst gemacht?
Welches Lied singst du unter der Dusche?|Welches Lied singst du beim Karaoke?
Welche Filmfigur wärst du gern?|Welche Filmfigur würdest du heiraten?
Welcher Schauspieler soll dich im Film deines Lebens spielen?|Welchen Schauspieler findest du überbewertet?
Welche Band würdest du gern live sehen?|Welche Band findest du schrecklich?
Welches Computerspiel hast du am längsten gespielt?|Bei welchem Computerspiel bist du ausgerastet?
Welchen Disneyfilm magst du am liebsten?|Bei welchem Disneyfilm musst du weinen?
Welches Lied ist dein peinlichster Lieblingssong?|Welches Lied erinnert dich an die Schulzeit?
Welchen Superhelden findest du am coolsten?|Welchen Superhelden findest du langweilig?
In welcher Show würdest du mitmachen?|Welche Show schaust du heimlich?
Welches Buch hast du zuletzt gelesen?|Welches Buch musstest du in der Schule lesen?
Welchen Promi würdest du zum Bundeskanzler wählen?|Welchen Promi hättest du gern als Mitbewohner?` },
  { id: 'f-waswaere', name: 'Was wäre, wenn …', woerter: `
Was würdest du mit einer Million Euro machen?|Was würdest du mit 1000 Euro machen?
Welche Superkraft hättest du gern?|Welche Superkraft könntest du überhaupt nicht gebrauchen?
Was würdest du an deinem letzten Tag auf der Erde tun?|Was würdest du tun, wenn du einen Tag unsichtbar wärst?
Welches Tier wärst du?|Welches Tier hättest du gern als Haustier?
Welches Gesetz würdest du als Kanzler einführen?|Welches Gesetz würdest du abschaffen?
In welcher Zeit würdest du gern leben?|In welcher Zeit hättest du keinen Tag überlebt?
Mit wem würdest du für einen Tag tauschen?|Mit wem würdest du gern zu Abend essen?
Was würdest du deinem jüngeren Ich sagen?|Was würdest du dein zukünftiges Ich fragen?
Was würdest du bei Stromausfall machen?|Was würdest du ohne Internet machen?
Welche Waffe nimmst du in der Zombie-Apokalypse?|Welchen Haushaltsgegenstand nimmst du gegen einen Einbrecher?
Wie würde deine eigene Kneipe heißen?|Wie würde deine eigene Band heißen?
Was würdest du klauen, wenn es straffrei wäre?|Was würdest du kaufen, wenn Geld egal wäre?
Was würdest du dir von einer Fee wünschen?|Was wünschst du dir zum Geburtstag?
Welcher Name würde besser zu dir passen?|Wie würdest du dein Kind nennen?
Was würde auf deinem Grabstein stehen?|Was würde auf deinem T-Shirt stehen?
Welchen Beruf könntest du nie machen?|Welchen Beruf würdest du für einen Tag ausprobieren?` },
  { id: 'f-peinlich', name: 'Peinliche Wahrheiten', woerter: `
Was ist dir zuletzt peinlich gewesen?|Was ist dir vor deinen Eltern peinlich?
Wobei wurdest du schon mal erwischt?|Wobei hättest du fast erwischt werden können?
Worüber hast du zuletzt gelogen?|Welche Notlüge benutzt du ständig?
Was machst du nur, wenn niemand zusieht?|Was machst du nur, wenn du betrunken oder übermüdet bist?
Was ist dein schlechtestes Talent?|Was ist dein unnützestes Talent?
Was hast du schon mal heimlich gegessen?|Was hast du schon mal vom Boden gegessen?
Wen hast du schon mal aus Versehen angerufen?|Wem hast du schon mal eine falsche Nachricht geschickt?
Was googelst du heimlich?|Was hast du zuletzt gegoogelt?
Wann hast du zuletzt geweint?|Wann hast du zuletzt so richtig gelacht?
Welches Kleidungsstück ist dir peinlich?|Welches Kleidungsstück besitzt du viel zu lange?
Was war dein peinlichstes Erlebnis in der Schule?|Was war dein peinlichstes Erlebnis auf einer Party?
Wie viele Tage hast du mal nicht geduscht?|Wie viele Tage hast du mal dieselben Socken getragen?
Welche schlechte Angewohnheit hast du im Bad?|Welche schlechte Angewohnheit hast du beim Essen?
Womit könnte man dich erpressen?|Was darf dein Chef oder Lehrer nie erfahren?
Wovor ekelst du dich?|Was finden andere eklig, du aber nicht?
Welche Frisur bereust du?|Welchen Kauf bereust du?` },
  { id: 'f-spicy', name: 'Spicy', ab18: true, woerter: `
Wen hier findest du am attraktivsten?|Mit wem hier würdest du auf ein Date gehen?
Wen hier würdest du küssen?|Neben wem hier würdest du gern aufwachen?
Was war dein heißester Kuss?|Was war dein peinlichster Kuss?
Was war dein bestes Date?|Was war dein teuerstes Date?
Was hat dich beim letzten Flirt schwach gemacht?|Was hat dich an deinem letzten Schwarm gestört?
Was war das Mutigste, was du beim Flirten getan hast?|Was war das Peinlichste, was du beim Flirten getan hast?
Was hast du schon mal nackt gemacht?|Was hast du schon mal in Unterwäsche gemacht?
Bei welchem Kompliment wirst du schwach?|Bei welchem Kompliment ergreifst du die Flucht?
Welches Geheimnis kennt dein Ex von dir?|Welches Geheimnis kennst du von deinem Ex?
Warum ging deine letzte Beziehung zu Ende?|Warum bist du mal bei einem Date gegangen?
In wen warst du verliebt, obwohl es nicht ging?|In wen warst du verliebt, ohne es je zu sagen?
Was ist dein größter Fehler in Beziehungen?|Was ist dein größter Fehler beim Dating?
Was macht dich eifersüchtig?|Was macht dich in einer Beziehung unsicher?
Was hast du an einem One-Night-Stand bereut?|Was hast du an deiner letzten Beziehung bereut?
Womit hat dich jemand im Bett überrascht?|Womit hat dich jemand beim Date überrascht?
Was war die beste Nachricht, die du nachts verschickt hast?|Was war die schlimmste Nachricht, die du nachts verschickt hast?
Was trägst du, wenn du verführen willst?|Was trägst du, wenn du garantiert keinen Besuch erwartest?
Wo hattest du deinen letzten Kuss?|Wo hättest du gern mal Sex?
Wobei wärst du beim Sex fast erwischt worden?|Wobei wärst du beim Knutschen fast erwischt worden?
Was sollte dein Partner im Bett öfter machen?|Was sollte dein Partner im Alltag öfter machen?
Was findest du heiß, was andere komisch finden?|Was finden andere heiß, was dich kaltlässt?
Was brauchst du, um in Stimmung zu kommen?|Was ruiniert dir sofort die Stimmung?
Was machst du direkt nach dem Sex?|Was machst du direkt nach einem Date?
Wie viele One-Night-Stands hattest du?|Wie viele Freundschaften plus hattest du?
Wie viele Leute hier hast du dir schon mal nackt vorgestellt?|Wie viele Leute hier würdest du küssen?
Wie viele Nacktbilder hast du schon verschickt?|Wie viele Nacktbilder hast du schon bekommen?
Wie viele Leute hast du schon geghostet?|Wie viele Leute haben dich schon geghostet?
Wie viele Dating-Apps hattest du schon?|Wie viele Matches wurden bei dir zu echten Dates?
Wie viele Leute hast du an einem Abend maximal geküsst?|Wie viele Drinks brauchst du, um jemanden anzusprechen?
Wie oft hast du schon einen Orgasmus vorgetäuscht?|Wie oft hast du schon Kopfschmerzen vorgetäuscht?
Wie oft hast du deinem Ex schon betrunken geschrieben?|Wie oft hast du das Profil deines Ex schon gestalkt?
Wie viele Wochen war dein letztes Mal her?|Wie viele Wochen war dein letzter Kuss her?
Wie viele Euro müsste man dir für ein Nacktfoto zahlen?|Wie viele Euro müsste man dir für einen Strip zahlen?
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
Was findest du an anderen am attraktivsten?|Was fällt dir an anderen zuerst auf?
Welches Körperteil findest du am heißesten?|Welches Körperteil magst du an dir am liebsten?
Wo wirst du am liebsten geküsst?|Wo wirst du am liebsten massiert?
Wo würdest du gern mal heimlich Sex haben?|Wo würdest du gern mal heimlich knutschen?
Was war der verrückteste Ort, an dem du Sex hattest?|Was war der verrückteste Ort, an dem du aufgewacht bist?
Was turnt dich im Bett sofort ab?|Was turnt dich beim ersten Date sofort ab?
Was macht dich sofort an?|Was findest du romantisch?
Welcher Promi dürfte sofort in dein Bett?|Welchen Promi würdest du heiraten?
Welchen Promi findest du heimlich heiß?|Welcher Promi war dein erster Schwarm?
Welche Musik hörst du beim Sex?|Welche Musik hörst du beim Aufräumen?
Welcher Song passt zu deinem Liebesleben?|Welcher Song passt zu deinem letzten Date?
Was trägst du im Bett?|Was trägst du beim ersten Date?
Welche Farbe hat deine Unterwäsche gerade?|Welche Farbe findest du bei Unterwäsche am heißesten?
Was sagst du nach dem Sex?|Was sagst du nach einem schlechten Date?
Was willst du beim Sex niemals hören?|Was willst du beim ersten Date niemals hören?
Mit welchem Vornamen könntest du niemanden daten?|Welchen Vornamen findest du sexy?
Was ist dein bester Anmachspruch?|Was ist der schlechteste Anmachspruch, den du kennst?
Welches Wort beschreibt dein Liebesleben?|Welches Wort beschreibt deinen letzten Kuss?
Welches Wort beschreibt dich im Bett?|Welches Wort beschreibt dich morgens?
Welches Tier bist du im Bett?|Welches Tier bist du auf der Tanzfläche?
Welches Essen findest du erotisch?|Welches Essen würdest du beim ersten Date nie bestellen?
Welches Getränk macht dich mutig beim Flirten?|Welches Getränk hat dich schon mal abstürzen lassen?
Welchen Beruf findest du richtig sexy?|Bei welchem Beruf würdest du ein Date absagen?
Welches Kostüm wäre dein Favorit für ein Rollenspiel?|Welches Kostüm trägst du an Karneval?
Welche Uniform findest du am heißesten?|Welche Uniform würde dir am besten stehen?
Welches Sternzeichen findest du am heißesten?|Welches Sternzeichen würdest du nie daten?
Was liegt in deiner Nachttischschublade?|Was versteckst du, wenn deine Eltern zu Besuch kommen?
Welches Spielzeug würdest du gern mal ausprobieren?|Welches Spielzeug hättest du gern sofort geschenkt?
Was ist deine geheime Fantasie?|Was ist dein geheimer Traum?
Was wolltest du im Bett schon immer ausprobieren?|Was wolltest du im Urlaub schon immer ausprobieren?
Was würdest du im Bett niemals machen?|Was würdest du für die Liebe niemals machen?
Was ist deine Lieblingsstellung?|Was ist deine liebste Einschlafposition?
Was war dein schlimmstes Date?|Was war dein schlimmster Kuss?
Wie hast du zuletzt jemanden abserviert?|Wie wurdest du zuletzt abserviert?
Mit welcher Ausrede verschwindest du morgens nach einer Nacht?|Mit welcher Ausrede sagst du ein Date ab?
Was ist das Heißeste, was dir jemand geschrieben hat?|Was ist das Netteste, was dir jemand geschrieben hat?
Was würdest du deinem Ex gern noch sagen?|Was würdest du deinem Schwarm gern sagen?
Was steht in deinem Dating-Profil?|Was sollte ehrlicherweise in deinem Dating-Profil stehen?
Was ist für dich beim Dating ein Warnsignal?|Was wäre für dich ein Trennungsgrund?
Ab wann ist es für dich Fremdgehen?|Ab wann bist du mit jemandem offiziell zusammen?
Um wie viel Uhr hast du am liebsten Sex?|Um wie viel Uhr triffst du dich am liebsten zum Date?
Wie nennst du jemanden im Bett?|Wie nennst du deinen Partner vor den Eltern?
Welchen Film findest du richtig heiß?|Welchen Film schaust du am liebsten beim Kuscheln?
Bei welcher Filmszene mit deinen Eltern wärst du gestorben?|Bei welcher Filmszene hast du rot werden müssen?
Worauf stehst du heimlich?|Worauf bist du heimlich stolz?
Wovon hast du zuletzt Versautes geträumt?|Wovon hast du zuletzt geträumt?
Wer hat dich zuletzt nackt gesehen?|Wer hat dich zuletzt umarmt?
Was ist das Verrückteste, was du für ein Date getan hast?|Was ist das Verrückteste, was du betrunken getan hast?
Wo hast du schon mal jemanden kennengelernt?|Wo würdest du nie jemanden anflirten?
Was wäre dein Name als Pornostar?|Was wäre dein Name als Wrestler?
Was wäre der Titel eines Films über dein Sexleben?|Was wäre der Titel eines Films über dein Leben?
Was stört dich beim Kuscheln?|Was stört dich beim Sex?
Welcher Geruch macht dich an?|Welcher Geruch ruiniert dir jedes Date?
Was war dein peinlichster Moment beim Sex?|Was war dein peinlichster Moment beim Date?
Wobei hast du beim Dating schon mal gelogen?|Wobei hast du nach dem Sex schon mal gelogen?
Wie lange war deine längste Durststrecke?|Wie lange war deine längste Beziehung?
Was darf in deinem Schlafzimmer nicht fehlen?|Was darf in deinem Badezimmer nicht fehlen?
Welche Eigenschaft findest du sexy?|Welche Eigenschaft ist dir in einer Beziehung wichtig?
Was denkst du beim ersten Kuss?|Was denkst du, wenn sich jemand auszieht?
Womit kann man dich verführen?|Womit kann man dich bestechen?` },
].map(k => ({ ...k, woerter: k.woerter.trim().split('\n').map(z => z.split('|')) }));
