// Fragenpaare für den Modus „Falsche Frage“. Format pro Zeile: Frage|Ähnliche Frage
// Das Spiel lost aus, welche der beiden der Imposter bekommt. Beide müssen dieselbe Sorte Antwort haben.
// Beginnen beide mit „Wer von euch“, tippt man statt zu schreiben einen Mitspieler an.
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
Welcher Wochentag ist der schlimmste?|Welcher Wochentag ist der beste?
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
  { id: 'f-wer', name: 'Wer von euch?', woerter: `
Wer von euch würde als Erster bei einer Zombie-Apokalypse sterben?|Wer von euch würde am längsten auf einer einsamen Insel überleben?
Wer von euch kommt immer zu spät?|Wer von euch sagt am häufigsten kurzfristig ab?
Wer von euch wird mal reich?|Wer von euch gibt am meisten Geld für Unsinn aus?
Wer von euch könnte berühmt werden?|Wer von euch würde in einer Realityshow mitmachen?
Wer von euch kann am schlechtesten lügen?|Wer von euch kann am schlechtesten ein Geheimnis behalten?
Wer von euch lacht am lautesten?|Wer von euch redet am meisten?
Wer von euch wäre der beste Chef?|Wer von euch wäre der strengste Lehrer?
Wer von euch weint am ehesten bei einem Film?|Wer von euch hat am meisten Angst bei Horrorfilmen?
Wer von euch kocht am besten?|Wer von euch lebt nur von Lieferdienst?
Wer von euch würde aus Versehen etwas in Brand setzen?|Wer von euch würde sich im eigenen Haus aussperren?
Wer von euch landet mal im Gefängnis?|Wer von euch wäre der beste Bankräuber?
Wer von euch ist am Handy süchtig?|Wer von euch antwortet nie auf Nachrichten?
Wer von euch ist der größte Sturkopf?|Wer von euch ist der schlechteste Verlierer?
Wer von euch hat den besten Musikgeschmack?|Wer von euch singt am lautesten im Auto?
Wer von euch gibt die besten Ratschläge?|Wer von euch hört nie auf Ratschläge?
Wer von euch schläft überall ein?|Wer von euch ist morgens unausstehlich?
Wer von euch wandert mal aus?|Wer von euch bleibt für immer in der Heimat?
Wer von euch wäre der beste Superheld?|Wer von euch wäre der beste Bösewicht?
Wer von euch würde einen Marathon schaffen?|Wer von euch würde beim Marathon nach 500 Metern aufgeben?
Wer von euch hat die verrücktesten Ideen?|Wer von euch macht jeden Quatsch mit?
Wer von euch glaubt am ehesten an Geister?|Wer von euch fällt auf jeden Scherz rein?
Wer von euch braucht am längsten im Bad?|Wer von euch hat die meisten Klamotten?
Wer von euch wird die coolste Oma oder der coolste Opa?|Wer von euch benimmt sich jetzt schon wie 80?
Wer von euch würde sich im Wald verlaufen?|Wer von euch hat trotz Navi keine Orientierung?` },
  { id: 'f-zahlen', name: 'Zahlen & Schätzen', woerter: `
Wie viele Paar Schuhe hast du?|Wie viele Jacken hast du?
Wie alt möchtest du werden?|Mit welchem Alter ist man wirklich alt?
Wie viele Liegestütze schaffst du?|Wie viele Kniebeugen schaffst du?
Wie viele Euro ist der perfekte Döner wert?|Wie viele Euro gibst du für einen Kaffee höchstens aus?
Wie viele Stücke Pizza schaffst du?|Wie viele Kugeln Eis schaffst du?
Wie viele Tage hältst du es ohne Handy aus?|Wie viele Tage hältst du es ohne andere Menschen aus?
Wie viele Tassen Kaffee oder Tee trinkst du am Tag?|Wie viele Gläser Wasser trinkst du am Tag?
Wie viele Kissen liegen in deinem Bett?|Wie viele Handtücher besitzt du?
Wie viele enge Freunde braucht man?|Wie viele Leute lädst du zum Geburtstag ein?
Wie viele Länder hast du besucht?|Wie viele Länder willst du noch besuchen?
Wie viele Stunden könntest du am Stück Serien schauen?|Wie viele Stunden hast du am längsten am Stück geschlafen?
Auf einer Skala von 1 bis 10: Wie ordentlich bist du?|Auf einer Skala von 1 bis 10: Wie pünktlich bist du?
Auf einer Skala von 1 bis 10: Wie gut kannst du kochen?|Auf einer Skala von 1 bis 10: Wie gut kannst du tanzen?
Auf einer Skala von 1 bis 10: Wie mutig bist du?|Auf einer Skala von 1 bis 10: Wie schmerzempfindlich bist du?
Auf einer Skala von 1 bis 10: Wie gut kannst du singen?|Auf einer Skala von 1 bis 10: Wie gut fährst du Auto oder Fahrrad?
Wie viele Euro müsste man dir zahlen, damit du dir eine Glatze rasierst?|Wie viele Euro müsste man dir zahlen, damit du eine Spinne isst?
Wie viele Minuten Verspätung sind noch okay?|Wie viele Minuten wartest du in einer Schlange, bevor du gehst?
Wie oft in der Woche bestellst du Essen?|Wie oft in der Woche machst du Sport?
Wie viele Kinder sind perfekt?|Wie viele Haustiere sind perfekt?
Wie viele Wecker stellst du dir?|Wie viele Tabs hast du im Browser offen?
Wie viele Tage kann man dieselbe Jeans tragen?|Wie viele Tage kann man Bettwäsche benutzen?
Wie viele Euro hast du gerade in bar dabei?|Wie viele Euro war dein teuerstes T-Shirt wert?` },
  { id: 'f-essen', name: 'Essen & Trinken', woerter: `
Was ist dein Lieblingsessen?|Was könntest du jeden Tag essen?
Was gehört auf keinen Fall auf eine Pizza?|Was gehört unbedingt auf eine Pizza?
Welches Gemüse ist das schlimmste?|Welches Gemüse ist das beste?
Was isst du nachts um drei?|Was isst du beim Filmabend?
Was kannst du am besten kochen?|Was hast du beim Kochen schon mal verbrannt?
Was bestellst du im Restaurant fast immer?|Was bestellst du nie im Restaurant?
Welches Getränk brauchst du morgens?|Welches Getränk bestellst du abends in der Bar?
Welche Eissorte ist die beste?|Welche Eissorte ist völlig überbewertet?
Was gibt es bei euch an Weihnachten zu essen?|Was gibt es bei deiner Oma immer zu essen?
Welche Süßigkeit ist die beste?|Welche Süßigkeit hast du als Kind geliebt?
Was wäre deine Henkersmahlzeit?|Was würdest du beim ersten Date kochen?
Welche Soße passt zu Pommes?|Welche Soße passt zu allem?
Was hast du heute gefrühstückt?|Was ist das perfekte Frühstück?
Welches Lebensmittel ist immer in deinem Kühlschrank?|Welches Lebensmittel vergammelt bei dir ständig?
Welches Obst wärst du?|Welches Obst nervt beim Essen?
Welches Land hat das beste Essen?|Welches Land hat das merkwürdigste Essen?
Was isst du bei Liebeskummer?|Was isst du, wenn du krank bist?
Welche Chipssorte ist die beste?|Welche Chipssorte sollte verboten werden?
Was gehört auf jede Grillparty?|Was gehört in jedes Picknick?
Welches Essen isst du nur mit den Händen?|Welches Essen macht am meisten Sauerei?` },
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
Welches Spiel habt ihr früher draußen gespielt?|Welches Brettspiel habt ihr früher gespielt?
Welche Ausrede hattest du für fehlende Hausaufgaben?|Welche Ausrede benutzt du, wenn du zu spät kommst?
Wie alt warst du beim ersten Kuss?|Wie alt warst du, als du zum ersten Mal verliebt warst?
Woran hast du als Kind geglaubt?|Was hast du als Kind falsch verstanden?` },
  { id: 'f-reisen', name: 'Reisen & Freizeit', woerter: `
In welches Land würdest du auswandern?|In welches Land würdest du nie reisen?
Was vergisst du immer beim Kofferpacken?|Was nimmst du auf jede Reise mit?
Was machst du am ersten Urlaubstag?|Was machst du am letzten Urlaubstag?
Welche Stadt ist die schönste?|Welche Stadt ist überbewertet?
Was nervt im Flugzeug am meisten?|Was nervt im Hotel am meisten?
Welches Hobby würdest du gern anfangen?|Welches Hobby hast du schnell wieder aufgegeben?
Was würdest du auf eine einsame Insel mitnehmen?|Was würdest du zum Camping mitnehmen?
Welche Sportart schaust du gern?|Welche Sportart ist todlangweilig?
Was machst du an einem freien Samstag?|Was machst du an einem freien Sonntag?
Welches Tier würdest du gern im Urlaub sehen?|Welchem Tier willst du im Urlaub nie begegnen?
Was bringst du aus dem Urlaub mit?|Was bringst du als Gastgeschenk mit?
Mit welchem Promi würdest du verreisen?|Mit welchem Promi würdest du im Aufzug stecken bleiben?
Was machst du am Strand?|Was machst du am Pool?
Was ist das beste Ziel für einen Kurztrip?|Was ist das beste Ziel für Flitterwochen?
Welche Sprache würdest du gern können?|Welche Sprache klingt am lustigsten?
Was steht auf deiner Bucketlist?|Was hast du dich schon mal getraut, worauf du stolz bist?` },
  { id: 'f-medien', name: 'Filme, Musik & Stars', woerter: `
Welchen Film kannst du mitsprechen?|Bei welchem Film schläfst du ein?
Welcher Song läuft auf jeder Party?|Welcher Song sollte verboten werden?
Welche Serie hast du zuletzt geschaut?|Welche Serie hast du abgebrochen?
Welcher Promi nervt dich?|Welchen Promi würdest du gern treffen?
Welcher Film hat dich zum Weinen gebracht?|Welcher Film hat dir Angst gemacht?
Welches Lied singst du unter der Dusche?|Welches Lied singst du beim Karaoke?
Welche Filmfigur wärst du gern?|Welche Filmfigur würdest du heiraten?
Welcher Schauspieler soll dich im Film deines Lebens spielen?|Welcher Schauspieler ist überbewertet?
Welche Band würdest du gern live sehen?|Welche Band hören nur komische Leute?
Welches Computerspiel ist das beste?|Bei welchem Computerspiel bist du ausgerastet?
Welcher Disneyfilm ist der beste?|Welcher Disneyfilm ist der traurigste?
Welches Lied ist dein peinlichster Lieblingssong?|Welches Lied erinnert dich an die Schulzeit?
Welcher Superheld ist der coolste?|Welcher Superheld ist der langweiligste?
In welcher Show würdest du mitmachen?|Welche Show schaust du heimlich?
Welches Buch hast du zuletzt gelesen?|Welches Buch musstest du in der Schule lesen?
Welcher Promi wäre ein guter Bundeskanzler?|Welcher Promi wäre ein schrecklicher Mitbewohner?` },
  { id: 'f-waswaere', name: 'Was wäre, wenn …', woerter: `
Was würdest du mit einer Million Euro machen?|Was würdest du mit 1000 Euro machen?
Welche Superkraft hättest du gern?|Welche Superkraft wäre total nutzlos?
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
Wer von euch küsst am besten?|Wer von euch flirtet am besten?
Wer von euch hatte die meisten Dates?|Wer von euch bricht die meisten Herzen?
Wer von euch hat die wildeste Vergangenheit?|Wer von euch hat die meisten Geheimnisse?
Wer von euch würde fremdgehen?|Wer von euch würde am schnellsten heiraten?
Wer von euch würde den Ex zurücknehmen?|Wer von euch schreibt betrunken dem Ex?
Wer von euch würde Nacktbilder verschicken?|Wer von euch würde aus Versehen ein Nacktbild in die Familiengruppe schicken?
Wer von euch würde nackt baden gehen?|Wer von euch würde in die gemischte Sauna gehen?
Wer von euch hat das heißeste Lächeln?|Wer von euch hat die schönsten Augen?
Wer von euch hatte schon was mit jemandem aus dem Freundeskreis?|Wer von euch stand schon mal heimlich auf jemanden hier?
Wer von euch würde einen Dreier mitmachen?|Wer von euch würde in einen Swingerclub gehen?
Wer von euch ist im Bett am lautesten?|Wer von euch ist im Bett am faulsten?
Wer von euch hat Handschellen im Nachttisch?|Wer von euch besitzt die gewagteste Unterwäsche?
Wer von euch würde beim ersten Date mit nach Hause gehen?|Wer von euch würde beim ersten Date weglaufen?
Wer von euch könnte strippen?|Wer von euch könnte als Unterwäschemodel arbeiten?
Wer von euch hat die meisten One-Night-Stands?|Wer von euch hat die meisten Dating-App-Matches?
Wer von euch würde etwas mit dem Chef anfangen?|Wer von euch würde etwas mit dem besten Freund des Ex anfangen?
Wer von euch ist am eifersüchtigsten?|Wer von euch kontrolliert heimlich das Handy vom Partner?
Wer von euch hatte Sex am ungewöhnlichsten Ort?|Wer von euch wurde schon mal dabei erwischt?
Wer von euch würde bei „Temptation Island“ schwach werden?|Wer von euch würde beim Bachelor die letzte Rose bekommen?
Wer von euch hat den schlechtesten Männer- oder Frauengeschmack?|Wer von euch hat die höchsten Ansprüche?
Wer von euch täuscht am besten einen Orgasmus vor?|Wer von euch könnte am besten Telefonsex?
Wer von euch zieht beim Strip-Poker als Erster blank?|Wer von euch würde beim Strip-Poker schummeln?
Wer von euch hat die schmutzigste Fantasie?|Wer von euch macht aus allem etwas Zweideutiges?
Wer von euch hält es am längsten ohne Sex aus?|Wer von euch hält es am längsten ohne Partner aus?
Wer von euch würde für Geld Fußbilder verkaufen?|Wer von euch hätte heimlich einen OnlyFans-Account?
Mit wie vielen Leuten hast du schon geknutscht?|Wie viele Dates hattest du schon?
Mit wie vielen Leuten hast du geschlafen?|Wie viele Leute hast du schon nackt gesehen?
Wie viele Dates wartest du bis zum ersten Mal?|Wie viele Dates wartest du bis zum ersten Kuss?
Wie viele Körbe hast du schon bekommen?|Wie viele Körbe hast du schon verteilt?
Wie viele Beziehungen hattest du?|Wie oft warst du richtig verliebt?
Wie oft in der Woche ist Sex ideal?|Wie oft in der Woche denkst du an Sex?
Wie viele Minuten dauert guter Sex?|Wie viele Minuten dauert ein gutes Vorspiel?
Wie viele Tage hältst du es höchstens ohne Sex aus?|Wie viele Tage wartest du nach einem Date mit der Nachricht?
Wie viele Ex-Partner hast du noch in den Kontakten?|Wie viele Ex-Partner würdest du noch mal küssen?
Wie viele Jahre Altersunterschied sind okay?|Wie viele Jahre älter war dein ältestes Date?
Auf einer Skala von 1 bis 10: Wie gut küsst du?|Auf einer Skala von 1 bis 10: Wie gut flirtest du?
Auf einer Skala von 1 bis 10: Wie gut bist du im Bett?|Auf einer Skala von 1 bis 10: Wie wichtig ist dir Sex?
Auf einer Skala von 1 bis 10: Wie experimentierfreudig bist du?|Auf einer Skala von 1 bis 10: Wie romantisch bist du?
Auf einer Skala von 1 bis 10: Wie eifersüchtig bist du?|Auf einer Skala von 1 bis 10: Wie treu bist du?
Auf einer Skala von 1 bis 10: Wie versaut bist du?|Auf einer Skala von 1 bis 10: Wie verklemmt bist du?
Auf einer Skala von 1 bis 10: Wie gern magst du es, wenn man dich beißt?|Auf einer Skala von 1 bis 10: Wie kitzelig bist du?
Was findest du an anderen am attraktivsten?|Was fällt dir an anderen zuerst auf?
Welches Körperteil findest du am heißesten?|Welches Körperteil magst du an dir am liebsten?
Wo wirst du am liebsten geküsst?|Wo wirst du am liebsten massiert?
Welcher Ort wäre perfekt für heimlichen Sex?|Welcher Ort wäre perfekt zum Knutschen?
Was war der verrückteste Ort, an dem du Sex hattest?|Was war der verrückteste Ort, an dem du aufgewacht bist?
Was ist ein absoluter Abturner im Bett?|Was ist ein absoluter Abturner beim ersten Date?
Was macht dich sofort an?|Was findest du romantisch?
Welcher Promi dürfte sofort in dein Bett?|Welchen Promi würdest du heiraten?
Welcher Promi ist heiß, obwohl man es nicht zugibt?|Welcher Promi war dein erster Schwarm?
Welche Musik läuft beim Sex?|Welche Musik läuft beim Aufräumen?
Welcher Song passt zu deinem Liebesleben?|Welcher Song passt zu deinem letzten Date?
Was trägst du im Bett?|Was trägst du beim ersten Date?
Welche Farbe hat deine Unterwäsche gerade?|Welche Farbe hat die heißeste Unterwäsche?
Was sagst du nach dem Sex?|Was sagst du nach einem schlechten Date?
Was sollte man beim Sex niemals sagen?|Was sollte man beim ersten Date niemals sagen?
Welcher Name wäre beim Sex am unpassendsten zu rufen?|Welchen Namen würdest du nie daten?
Was ist dein bester Anmachspruch?|Was ist der schlechteste Anmachspruch, den du kennst?
Welches Wort beschreibt dein Liebesleben?|Welches Wort beschreibt deinen letzten Kuss?
Welches Wort beschreibt dich im Bett?|Welches Wort beschreibt dich morgens?
Welches Tier bist du im Bett?|Welches Tier bist du auf der Tanzfläche?
Welches Essen gehört ins Schlafzimmer?|Welches Essen ist beim ersten Date verboten?
Welches Getränk macht dich mutig beim Flirten?|Welches Getränk hat dich schon mal abstürzen lassen?
Welcher Beruf ist richtig sexy?|Welcher Beruf wäre beim Date ein Warnsignal?
Welches Kostüm wäre dein Favorit für ein Rollenspiel?|Welches Kostüm trägst du an Karneval?
Welche Uniform findest du am heißesten?|Welche Uniform würde dir am besten stehen?
Welches Sternzeichen ist im Bett am besten?|Welches Sternzeichen würdest du nie daten?
Was liegt in deiner Nachttischschublade?|Was sollte in keinem Nachttisch fehlen?
Welches Spielzeug würdest du gern mal ausprobieren?|Welches Spielzeug hättest du gern sofort geschenkt?
Was ist deine geheime Fantasie?|Was ist dein geheimer Traum?
Was wolltest du im Bett schon immer ausprobieren?|Was wolltest du im Urlaub schon immer ausprobieren?
Was würdest du im Bett niemals machen?|Was würdest du für die Liebe niemals machen?
Was ist deine Lieblingsstellung?|Was ist deine liebste Einschlafposition?
Was war dein schlimmstes Date?|Was war dein schlimmster Kuss?
Wie hast du zuletzt jemanden abserviert?|Wie wurdest du zuletzt abserviert?
Was ist die beste Ausrede, um morgens schnell zu verschwinden?|Was ist die beste Ausrede, um ein Date abzusagen?
Was ist das Heißeste, was dir jemand geschrieben hat?|Was ist das Netteste, was dir jemand geschrieben hat?
Was würdest du deinem Ex gern noch sagen?|Was würdest du deinem Schwarm gern sagen?
Was steht in deinem Dating-Profil?|Was sollte ehrlicherweise in deinem Dating-Profil stehen?
Was ist beim Dating ein Warnsignal?|Was ist in einer Beziehung ein Trennungsgrund?
Ab wann ist es Fremdgehen?|Ab wann ist man offiziell zusammen?
Um wie viel Uhr hast du am liebsten Sex?|Um wie viel Uhr ist ein Date perfekt?
Beim Sex: Licht an oder aus?|Beim Einschlafen: Licht an oder aus?
Beim Sex: oben oder unten?|Im Etagenbett: oben oder unten?
Sex: morgens oder abends?|Duschen: morgens oder abends?
Im Bett: romantisch oder wild?|Beim ersten Date: romantisch oder wild?
Wie nennst du jemanden im Bett?|Wie nennst du deinen Partner vor den Eltern?
Welcher Film hat die heißeste Szene?|Welcher Film ist perfekt zum Kuscheln?
Bei welcher Filmszene mit deinen Eltern wärst du gestorben?|Bei welcher Filmszene hast du rot werden müssen?
Worauf stehst du heimlich?|Worauf bist du heimlich stolz?
Wovon hast du zuletzt Versautes geträumt?|Wovon hast du zuletzt geträumt?
Wer hat dich zuletzt nackt gesehen?|Wer hat dich zuletzt umarmt?
Was ist das Verrückteste, was du für ein Date getan hast?|Was ist das Verrückteste, was du betrunken getan hast?
Wo hast du schon mal jemanden kennengelernt?|Wo würdest du nie jemanden anflirten?
Was wäre dein Name als Pornostar?|Was wäre dein Name als Wrestler?
Was wäre der Titel eines Films über dein Sexleben?|Was wäre der Titel eines Films über dein Leben?
Was stört dich beim Kuscheln?|Was stört dich beim Sex?
Welcher Geruch macht dich an?|Welcher Geruch macht jedes Date kaputt?
Was ist der peinlichste Moment beim Sex?|Was ist der peinlichste Moment beim Date?
Welche Lüge erzählt man beim Dating?|Welche Lüge erzählt man nach dem Sex?
Wie lange war deine längste Durststrecke?|Wie lange war deine längste Beziehung?
Was darf in deinem Schlafzimmer nicht fehlen?|Was darf in deinem Badezimmer nicht fehlen?
Welche Eigenschaft ist sexy?|Welche Eigenschaft ist in einer Beziehung wichtig?
Was denkst du beim ersten Kuss?|Was denkst du, wenn sich jemand auszieht?
Womit kann man dich verführen?|Womit kann man dich bestechen?` },
].map(k => ({ ...k, woerter: k.woerter.trim().split('\n').map(z => z.split('|')) }));
