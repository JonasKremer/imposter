// Fragenpaare für den Modus „Falsche Frage“. Format pro Zeile: Frage|Ähnliche Frage
// Das Spiel lost aus, welche der beiden der Imposter bekommt. Beide brauchen dieselbe Sorte Antwort,
// Unterschiedlich genug, dass meist etwas anderes herauskommt, aber nah genug, dass die Antwort nicht sofort auffällt.
// Jede Frage spricht den Spieler direkt an (über sich selbst oder die eigene Meinung), und zwar so, dass man mit einer Zahl oder freiem Text antwortet (keine Entweder-oder-Fragen).
const FRAGEN = [
  { id: 'f-alltag', name: 'Alltag', woerter: `
Wie viele Minuten brauchst du morgens im Bad?|Wie viele Minuten bleibst du nach dem Wecker noch liegen?
Um wie viel Uhr gehst du normalerweise ins Bett?|Um wie viel Uhr isst du zu Abend?
Wie erklärst du Gästen das Chaos in deiner Wohnung?|Wie erklärst du deinem Chef oder Lehrer, dass du zu spät bist?
Was hast du immer in der Tasche dabei?|Was verlierst du ständig?
Bei welcher App wäre dir deine Bildschirmzeit peinlich?|Welche App würdest du jedem Rentner aufs Handy laden?
Was ist morgens dein erster Gedanke?|Was ist dein erster Gedanke, wenn dein Chef oder Lehrer anruft?
Was kaufst du ständig, obwohl du genug davon hast?|Was würdest du kaufen, wenn dich keiner dafür auslacht?
Welches Geräusch macht dich aggressiv?|Welches Geräusch machst du beim Aufstehen vom Sofa?
Was würde die Polizei unter deinem Bett finden?|Was würdest du aus deiner brennenden Wohnung zuerst retten?
Womit verschwendest du die meiste Zeit?|Worin wärst du Weltmeister, wenn es eine Sportart wäre?
An welchem Wochentag bist du am faulsten?|An welchem Wochentag gehst du am liebsten feiern?
Wie viele Stunden Schlaf brauchst du?|Wie viele Stunden am Tag bist du am Handy?
Was trägst du nur heimlich zu Hause?|Was trägst du, wenn du krank im Bett liegst?
Was tust du, wenn du Nachbarn im Treppenhaus hörst?|Was tust du, wenn du nachts ein Geräusch hörst?
Worüber regst du dich im Straßenverkehr auf?|Worüber regst du dich im Supermarkt auf?
Was schiebst du seit Monaten auf?|Was würdest du nie wieder tun, wenn du einen Butler hättest?
Welches Wort sagst du viel zu oft?|Welches Wort kannst du nicht leiden?
Welchen Gegenstand würdest du aus deiner brennenden Wohnung retten?|Welchen Gegenstand in deiner Wohnung benutzt du nie?
Was in deiner Wohnung darf kein Besuch sehen?|Was in deiner Wohnung fasst du nur ungern an?
Welchen Geruch liebst du, obwohl das komisch ist?|Welcher Geruch verrät, dass du gekocht hast?
Wie riechst du nach einem langen Tag?|Wie riecht dein Kühlschrank?
Welche Angewohnheit von dir macht andere wahnsinnig?|Welche Angewohnheit hast du nur, wenn du allein bist?
Wie viele ungelesene Nachrichten hast du gerade?|Wie viele Selfies machst du, bis dir eins gefällt?
Worüber denkst du unter der Dusche nach?|Worüber denkst du nach, wenn dir jemand etwas Langweiliges erzählt?
Was steht seit Jahren unbenutzt bei dir herum?|Was würdest du deinem Nachbarn gern heimlich klauen?
Woran denkst du nachts um drei?|Woran denkst du beim Zahnarzt auf dem Stuhl?
Was wissen deine Nachbarn leider über dich?|Was weiß dein Handy leider über dich?
Was war heute deine größte Leistung?|Was hast du heute schon bereut?
Welches Emoji benutzt du am häufigsten?|Welches Emoji findest du schrecklich?
Wessen Anruf drückst du einfach weg?|Wessen Anruf würdest du sogar auf dem Klo annehmen?
Welches Gerät hast du schon mal angeschrien?|Welches Gerät könntest du blind bedienen?
Womit belohnst du dich, obwohl du nichts geleistet hast?|Womit überredest du Freunde, dir beim Umzug zu helfen?
Was müsste ein Butler jeden Tag für dich tun?|Was würdest du niemals jemand anderem überlassen?
Was ist auf deinem peinlichsten Foto zu sehen?|Was hast du zuletzt fotografiert?
Was machst du allein im Aufzug?|Was machst du, wenn dein Lieblingslied im Supermarkt läuft?
Wie wirst du eine Spinne im Zimmer los?|Wie wirst du Gäste los, die nicht gehen wollen?
Was sagst du zu einem fremden Hund auf der Straße?|Was sagst du zu einem Baby im Kinderwagen?
Was machst du, wenn es unerwartet an deiner Tür klingelt?|Was machst du, wenn dich eine unbekannte Nummer anruft?
Was hilft dir gegen Schluckauf?|Was hilft dir gegen Liebeskummer?
Was sagst du, wenn der Friseur deine Haare ruiniert hat?|Was sagst du, wenn dir das Essen im Restaurant nicht schmeckt?
Worüber redest du beim Friseur?|Worüber redest du mit Haustieren oder Zimmerpflanzen?` },
  { id: 'f-ich', name: 'Ganz persönlich', woerter: `
Wovor hast du Angst, obwohl es harmlos ist?|Wovor müsste man deinen nächsten Mitbewohner warnen?
Worauf bist du stolz, obwohl es albern ist?|Wofür solltest du dich eigentlich schämen?
Was hast du schon bereut, während du es getan hast?|Was hast du nur getan, um jemanden zu beeindrucken?
Was ist deine größte Schwäche?|Welche Schwäche nennst du im Vorstellungsgespräch?
Bei welcher Kleinigkeit rastest du aus?|Bei welcher Kleinigkeit musst du fast weinen?
Womit kann man dich sofort bestechen?|Womit kann man dich nachts um drei wecken?
Wen rufst du an, wenn du eine Leiche im Keller hast?|Wen rufst du an, wenn du dich ausgesperrt hast?
Was würdest du an dir reparieren lassen, wenn du Garantie hättest?|Was an dir gehört ins Museum?
Was denken Fremde in den ersten fünf Sekunden über dich?|Was sagt deine Familie hinter deinem Rücken über dich?
Welches Kompliment hast du noch nie bekommen?|Welches Kompliment würdest du dir selbst machen?
Welche Geschichte erzählst du auf jeder Party?|Welche Geschichte über dich erzählt deine Familie viel zu oft?
Welchen Moment deines Lebens sollte man verfilmen?|Welchen Moment deines Lebens würdest du gern löschen?
Was war deine schlechteste Entscheidung?|Was war deine schnellste Entscheidung?
Worum beneidest du Katzen?|Worum beneidest du Rentner?
Was willst du in fünf Jahren erreicht haben?|Was nimmst du dir jedes Silvester vor und machst es nie?
Wer dürfte niemals dein Handy durchsuchen?|Wer dürfte für einen Tag dein Leben übernehmen?
Was muss man tun, damit du nie wieder mit jemandem redest?|Was muss man tun, damit du jemandem sofort dein Auto leihst?
Worüber könntest du sofort einen Vortrag halten?|Wovon hast du keine Ahnung, redest aber trotzdem mit?
Wofür gibst du zu viel Geld aus?|Wofür würdest du nie Geld ausgeben?
Welche Lüge erzählst du oft über dich?|Welche Wahrheit über dich glaubt keiner?
Worum ging dein dümmster Streit?|Worüber hast du dich zuletzt grundlos aufgeregt?
Wie alt fühlst du dich?|Welches Alter war bisher dein bestes?
Wie viele Leute kennen dich wirklich gut?|Wie viele Leute gehen dir richtig auf die Nerven?
Wie oft hast du dieses Jahr geweint?|Wie oft hast du dieses Jahr richtig Sport gemacht?
Wie oft am Tag schaust du in den Spiegel?|Wie oft am Tag denkst du ans Essen?
Auf einer Skala von 1 bis 10: Wie gut hast du dein Leben im Griff?|Auf einer Skala von 1 bis 10: Wie gut kannst du dir Namen merken?
Auf einer Skala von 1 bis 10: Wie ehrlich bist du?|Auf einer Skala von 1 bis 10: Wie stur bist du?
Auf einer Skala von 1 bis 10: Wie gut siehst du aus?|Auf einer Skala von 1 bis 10: Wie schlau bist du?
Auf einer Skala von 1 bis 10: Wie erwachsen fühlst du dich?|Auf einer Skala von 1 bis 10: Wie faul bist du sonntags?
Auf einer Skala von 1 bis 10: Wie überzeugend redest du, wenn du keine Ahnung hast?|Auf einer Skala von 1 bis 10: Wie nervös bist du, wenn du irgendwo anrufen musst?
Auf einer Skala von 1 bis 10: Wie nachtragend bist du?|Auf einer Skala von 1 bis 10: Wie gut kannst du beim Spielen verlieren?
Wie viele Euro hast du mal für völligen Unsinn ausgegeben?|Wie viele Euro hast du mal für ein Date ausgegeben?
Wofür bist du dankbar?|Was vermisst du nach einer Woche Camping?
Was war dieses Jahr dein größter Fehlkauf?|Was hast du dieses Jahr gekauft und allen davon erzählt?
Welchen Rat gibst du anderen und hältst dich selbst nie daran?|Welchen Rat gibst du einem Außerirdischen für die Erde?
Was hast du leider von deinen Eltern geerbt?|Was hast du zum Glück nicht von deinen Eltern geerbt?
Wer bringt dich immer zum Lachen?|Wer bringt dich immer zur Weißglut?
Was gibt dir Energie?|Was hält dich nachts wach?
Mit welchem Wort würdest du dich beschreiben?|Mit welchem Wort würde dich dein Ex beschreiben?
Was wolltest du schon immer lernen?|Was hast du gelernt und nie wieder gebraucht?
Welche Regel brichst du ständig?|Welche Regel gilt für Gäste in deiner Wohnung?
Wofür würdest du nachts um vier aufstehen?|Wofür würdest du drei Stunden im Regen anstehen?
Wie würde dein Haustier dich beschreiben?|Wie würde dein Nachbar dich beschreiben?
Wofür bräuchtest du dringend eine Bedienungsanleitung?|Wofür bräuchtest du dringend einen Assistenten?` },
  { id: 'f-zahlen', name: 'Zahlen & Schätzen', woerter: `
Wie viele Paar Schuhe hast du?|Wie viele Pflanzen hast du?
Wie alt möchtest du werden?|Ab welchem Alter findest du jemanden alt?
Wie viele Liegestütze schaffst du?|Wie viele Minuten kannst du ohne Pause joggen?
Wie viele Euro zahlst du höchstens für einen Döner?|Wie viele Euro zahlst du höchstens für einen Kaffee?
Wie viele Stücke Pizza schaffst du?|Wie viele Kugeln Eis schaffst du?
Wie viele Tage hältst du es ohne Handy aus?|Wie viele Tage hältst du es ohne andere Menschen aus?
Wie viele Gläser Wasser trinkst du am Tag?|Wie viele Süßigkeiten isst du am Tag?
Wie viele Kissen liegen in deinem Bett?|Wie viele Kuscheltiere besitzt du noch?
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
Wie viele Pullover besitzt du?|Wie viele einzelne Socken ohne Partner besitzt du?
Wie viele Stunden warst du am längsten am Stück wach?|Wie viele Stunden hast du am längsten auf einen Zug oder Flug gewartet?
Wie viele Apps hast du auf dem Handy?|Wie viele Telefonnummern kannst du auswendig?
Wie viele Kilometer läufst du höchstens zu Fuß, bevor du ein Taxi nimmst?|Wie viele Kilometer würdest du für ein gutes Konzert fahren?
Wie viele Euro würdest du einem Freund leihen?|Wie viele Euro zahlst du höchstens für einen Haarschnitt?
Wie viele Bücher hast du dieses Jahr gelesen?|Wie viele Serien hast du dieses Jahr geschaut?
Wie viele Sprachen möchtest du sprechen können?|Wie viele Sprachen kannst du gut genug zum Fluchen?
Auf einer Skala von 1 bis 10: Wie gern gehst du auf Partys?|Auf einer Skala von 1 bis 10: Wie gern stehst du früh auf?
Auf einer Skala von 1 bis 10: Wie geduldig bist du, wenn du Hunger hast?|Auf einer Skala von 1 bis 10: Wie geduldig erklärst du deinen Eltern den Computer?
Auf einer Skala von 1 bis 10: Wie gern magst du Kinder?|Auf einer Skala von 1 bis 10: Wie gern magst du Katzen?
Wie viele Enten könntest du gleichzeitig tragen?|Wie viele Einkaufstüten könntest du gleichzeitig tragen?
Gegen wie viele Fünftklässler würdest du im Kampf gewinnen?|Gegen wie viele Gänse würdest du im Kampf gewinnen?
Wie viele Minuten könntest du über Käse reden?|Wie viele Minuten könntest du über Fußball reden?
Wie viele Tage würdest du im Dschungelcamp durchhalten?|Wie viele Tage würdest du im Kloster durchhalten?
Auf einer Skala von 1 bis 10: Wie süchtig bist du nach deinem Handy?|Auf einer Skala von 1 bis 10: Wie süchtig bist du nach Süßem?
Auf einer Skala von 1 bis 10: Wie peinlich sind deine alten Fotos?|Auf einer Skala von 1 bis 10: Wie peinlich ist dein Musikgeschmack?
Auf einer Skala von 1 bis 10: Wie gut siehst du direkt nach dem Aufwachen aus?|Auf einer Skala von 1 bis 10: Wie gut gelaunt bist du direkt nach dem Aufwachen?
Auf einer Skala von 1 bis 10: Wie gut würdest du eine Zombie-Apokalypse überstehen?|Auf einer Skala von 1 bis 10: Wie gut kämst du allein auf einer Insel klar?
Auf einer Skala von 1 bis 10: Wie tollpatschig bist du?|Auf einer Skala von 1 bis 10: Wie gut kannst du einparken?
Auf einer Skala von 1 bis 10: Wie gut kannst du Witze erzählen?|Auf einer Skala von 1 bis 10: Wie gut kannst du Geschenke einpacken?
Wie viele Lieder brauchst du, bis du tanzt?|Wie viele Lieder kannst du komplett mitsingen?
Wie viele Minuten brauchst du, um einen Koffer zu packen?|Wie viele Minuten brauchst du, um ein Geschenk auszusuchen?
Wie viele Nachrichten schreibst du am Tag?|Wie viele Fotos machst du in einer Woche?
Wie viele Selfies hast du auf dem Handy?|Wie viele Screenshots hast du auf dem Handy?` },
  { id: 'f-essen', name: 'Essen & Trinken', woerter: `
Welches Essen könntest du jeden Tag essen?|Welches Essen kannst du nicht mehr sehen, weil du zu viel davon hattest?
Was muss unbedingt auf deine Pizza?|Was muss unbedingt in deinen Döner?
Welches Gemüse kannst du nicht ausstehen?|Welches Gemüse würdest du als Waffe benutzen?
Was isst du nachts um drei?|Was isst du vor dem Fernseher?
Was kannst du am besten kochen?|Was hast du beim Kochen schon mal verbrannt?
Was bestellst du, wenn du Eindruck machen willst?|Was bestellst du, wenn dir alles egal ist?
Welches Getränk brauchst du morgens?|Welches Getränk ist für dich eine Strafe?
Welche Eissorte nimmst du immer?|Welche Eissorte findest du völlig überbewertet?
Was isst du an Weihnachten?|Was isst du an einem heißen Sommertag?
Bei welcher Süßigkeit kannst du nicht aufhören?|Welche Süßigkeit lässt du immer liegen?
Was wäre deine Henkersmahlzeit?|Was bestellst du, wenn jemand anderes bezahlt?
Welche Soße nimmst du zu Pommes?|Welche Soße kannst du nicht ausstehen?
Was hast du heute gefrühstückt?|Was hast du gestern Abend gegessen?
Welches Lebensmittel ist immer in deinem Kühlschrank?|Welches Lebensmittel vergammelt bei dir ständig?
Welches Obst wärst du?|Welches Obst nervt dich beim Essen?
Aus welchem Land magst du das Essen am liebsten?|Aus welchem Land findest du das Essen merkwürdig?
Was isst du bei Liebeskummer?|Was isst du, wenn du dich gesund ernähren willst?
Welche Chipssorte kaufst du am liebsten?|Welche Chipssorte würdest du verbieten?
Was bringst du zur Grillparty mit, wenn du pleite bist?|Was kochst du, wenn deine Schwiegereltern kommen?
Welches Essen isst du nur mit den Händen?|Welches Essen würdest du nie im Bus essen?
Was isst du, wenn du keine Lust zum Kochen hast?|Was kochst du, wenn du jemanden beeindrucken willst?
Welches Fast Food magst du am liebsten?|Welches Fast Food würdest du nie wieder essen?
Was trinkst du auf einer Party?|Was trinkst du, wenn du krank bist?
Welches Gewürz benutzt du ständig?|Welches Gewürz schmeckt für dich nach Seife?
Was klaust du anderen vom Teller?|Was lässt du auf dem Teller liegen?
Was kommt bei dir aufs Brot, wenn keiner zusieht?|Was kommt bei dir an die Nudeln, wenn der Kühlschrank leer ist?
Welches Gericht kocht keiner so gut wie du?|Mit welchem Gericht hast du schon mal jemanden enttäuscht?
Welchen Kuchen wünschst du dir zum Geburtstag?|Welchen Kuchen würdest du jemandem ins Gesicht werfen?
Was isst du direkt aus der Packung?|Was isst du nur mit Messer und Gabel?
Was kaufst du im Supermarkt, obwohl du nur Milch wolltest?|Was kaufst du nachts an der Tankstelle?` },
  { id: 'f-frueher', name: 'Kindheit & Schule', woerter: `
Was wolltest du als Kind werden?|Welchen Beruf würdest du keine Stunde durchhalten?
Welches Schulfach war dein liebstes?|In welchem Schulfach hast du am meisten geschlafen?
Wovor hattest du als Kind Angst?|Was mochtest du als Kind überhaupt nicht?
Was hast du als Kind überallhin mitgeschleppt?|Was hast du als Kind im Laden schreiend verlangt?
Welche Serie hast du als Kind geschaut?|Welche Serie hast du als Erwachsener am schnellsten durchgeschaut?
Wofür hast du als Kind Ärger bekommen?|Wofür würdest du dein eigenes Kind ausschimpfen?
Was haben deine Eltern immer zu dir gesagt?|Was haben deine Lehrer immer zu dir gesagt?
Was hast du auf dem Pausenhof gemacht?|Was hast du im Unterricht heimlich gemacht?
Wie alt warst du bei deinem ersten Handy?|Wie alt warst du, als du das erste Mal allein zu Hause warst?
Welcher Star hing bei dir als Poster an der Wand?|Welcher Star hätte dich als Mitschüler nur genervt?
Wie lautete dein Spitzname?|Wie lautete dein erster Benutzername im Internet?
Was war das beste Geschenk deiner Kindheit?|Was hast du dir als Kind gewünscht und nie bekommen?
Welche Mode aus deiner Jugend ist heute peinlich?|Welche Mode aus deiner Jugend sollte zurückkommen?
Was hast du als Kind gesammelt?|Was hast du als Kind kaputt gemacht?
Welches Spiel hast du früher draußen gespielt?|Welches Brettspiel hast du früher gespielt?
Welche Ausrede hattest du für fehlende Hausaufgaben?|Welche Ausrede benutzt du, wenn du zu spät kommst?
Wie alt warst du beim ersten Kuss?|Wie alt warst du, als du zum ersten Mal verliebt warst?
Woran hast du als Kind geglaubt?|Was hast du als Kind falsch verstanden?
Wie würde dein alter Lehrer dich beschreiben?|Wie würdest du deinen schlimmsten Lehrer beschreiben?
Was hattest du in deinem Kinderzimmer?|Was hattest du in deinem Schulranzen?
Was hast du mit deinem Taschengeld gekauft?|Was hast du von deinem ersten Gehalt gekauft?
Was musstest du zu Hause immer helfen?|Was durftest du zu Hause nie?
Wohin seid ihr mit deiner Familie in den Urlaub gefahren?|Wohin ging deine schönste Klassenfahrt?
Als was hast du dich an Karneval verkleidet?|Als was würdest du dich heute verkleiden?
Was hast du als Kind heimlich gemacht?|Was hast du dich als Kind nie getraut?
Was war dein größter Unfall als Kind?|Was war dein größter Erfolg als Kind?
Welches Haustier hattest du als Kind?|Welches Tier hat dich schon mal gebissen?
Welches Essen hast du als Kind heimlich verschwinden lassen?|Welches Essen isst du bis heute mit den Fingern?
Was hast du dir als Kind in den Mund gesteckt?|Was hast du als Kind im Garten vergraben?
Womit hast du als Kind andere genervt?|Womit hast du als Kind angegeben?` },
  { id: 'f-reisen', name: 'Reisen & Freizeit', woerter: `
In welches Land würdest du auswandern?|In welches Land würdest du nie reisen?
Was vergisst du immer beim Kofferpacken?|Was packst du für den Urlaub ein und benutzt es nie?
Was machst du am ersten Urlaubstag?|Was machst du, wenn dein Flug sechs Stunden Verspätung hat?
In welcher Stadt würdest du gern leben?|In welcher Stadt würdest du dich sofort verlaufen?
Was nervt dich im Flugzeug am meisten?|Was nervt dich im Hotel am meisten?
Welches Hobby würdest du gern anfangen?|Welches Hobby hast du schnell wieder aufgegeben?
Was würdest du auf eine einsame Insel mitnehmen?|Was würdest du auf ein Festival mitnehmen?
Welche Sportart schaust du gern?|Bei welcher Sportart würdest du dich sofort verletzen?
Was machst du an einem freien Samstag?|Was erzählst du montags über dein Wochenende, obwohl es nicht stimmt?
Welches Tier würdest du gern im Urlaub sehen?|Welchem Tier willst du im Urlaub nie begegnen?
Was bringst du aus dem Urlaub mit?|Was schenkst du deiner Mutter zum Geburtstag?
Mit welchem Promi würdest du verreisen?|Mit welchem Promi würdest du im Aufzug stecken bleiben?
Was machst du am Strand?|Was machst du, wenn du dich im Wald verlaufen hast?
Wohin würdest du spontan übers Wochenende fahren?|Wohin würdest du in die Flitterwochen fahren?
Welche Sprache würdest du gern können?|Welche Sprache klingt für dich am lustigsten?
Was willst du im Leben unbedingt noch machen?|Was würdest du nur machen, wenn dich jemand schubst?
Was ging in deinem schlimmsten Urlaub schief?|Was ging auf deiner letzten Familienfeier schief?
Was bestellst du an der Strandbar?|Was bestellst du an der Skihütte?
Welche Sehenswürdigkeit willst du unbedingt sehen?|Welche Sehenswürdigkeit hat dich enttäuscht?
Mit wem würdest du nie wieder verreisen?|Mit wem würdest du sofort eine Weltreise machen?
Was machst du als Erstes im Hotelzimmer?|Was machst du als Erstes, wenn du bei Fremden zu Besuch bist?
Was hast du auf einer Reise mal verloren?|Was hast du auf einer Reise zu viel bezahlt?
Welchen Sport würdest du gern beherrschen?|Bei welchem Sport hast du dich blamiert?
Welches Souvenir steht bei dir zu Hause?|Was steht bei dir zu Hause nur herum?
Worüber meckerst du im Sommer?|Worüber meckerst du im Urlaub?
Was machst du im Schwimmbad als Erstes?|Was machst du im Freizeitpark als Erstes?` },
  { id: 'f-medien', name: 'Filme, Musik & Stars', woerter: `
Welchen Film kannst du mitsprechen?|Bei welchem Film schläfst du ein?
Bei welchem Song tanzt du sofort los?|Welchen Song kannst du nicht mehr hören?
Welche Serie hast du zuletzt geschaut?|Welche Serie würdest du einem Feind empfehlen?
Welcher Promi nervt dich?|Welcher Promi wäre dein peinlichster Onkel?
Welcher Film hat dich zum Weinen gebracht?|Welcher Film hat dir Angst gemacht?
Welches Lied singst du unter der Dusche?|Welches Lied soll auf deiner Beerdigung laufen?
Welche Filmfigur wärst du gern?|Welche Filmfigur würdest du heiraten?
Wer soll dich im Film deines Lebens spielen?|Wer soll im Film deines Lebens deinen größten Feind spielen?
Welche Band würdest du gern live sehen?|Welche Band hörst du nur heimlich?
Welches Computerspiel hast du am längsten gespielt?|Bei welchem Computerspiel bist du ausgerastet?
Welchen Disneyfilm magst du am liebsten?|Bei welchem Disneyfilm hast du geheult?
Welches Lied ist dein peinlichster Lieblingssong?|Welches Lied macht dich traurig?
Welchen Superhelden findest du am coolsten?|Welchen Superhelden würdest du im Armdrücken besiegen?
In welcher Show würdest du mitmachen?|Welche Show schaust du heimlich?
Welches Buch hast du zuletzt gelesen?|Von welchem Buch behauptest du nur, dass du es gelesen hast?
Welchen Promi würdest du zum Bundeskanzler wählen?|Welchen Promi hättest du gern als Mitbewohner?
Welche Serie könntest du immer wieder schauen?|Welche Serie finden alle toll, nur du nicht?
Welches Lied war dein letzter Ohrwurm?|Welches Lied hörst du, wenn du wütend bist?
Welcher Film hat dich als Kind verstört?|Welchen Film hast du im Kino gesehen und bereut?
Welchem Promi folgst du auf Social Media?|Welchem Promi würdest du gern mal die Meinung sagen?
Welches Konzert war dein bestes?|Zu welchem Konzert würdest du nur für Geld gehen?
In welchem Film würdest du gern leben?|In welchem Film würdest du als Erster sterben?
Welche Zeichentrickfigur ähnelt dir?|Welche Zeichentrickfigur hat dich als Kind genervt?
Mit welcher Serienfigur wärst du gern befreundet?|Welche Serienfigur könntest du ohrfeigen?
Worüber würdest du einen Podcast machen?|Worüber hast du zuletzt ein Video geschaut?
Welches Instrument würdest du gern spielen?|Welches Instrument kannst du nicht mehr hören?` },
  { id: 'f-waswaere', name: 'Was wäre, wenn …', woerter: `
Was würdest du mit einer Million Euro machen?|Was würdest du mit 1000 Euro machen?
Welche Superkraft hättest du gern?|Welche Superkraft könntest du überhaupt nicht gebrauchen?
Was würdest du an deinem letzten Tag auf der Erde tun?|Was würdest du an einem Tag tun, an dem alles kostenlos ist?
Welches Tier wärst du?|Welches Tier hättest du gern als Haustier?
Welches Gesetz würdest du als Kanzler einführen?|Welches Gesetz würdest du abschaffen?
In welcher Zeit würdest du gern leben?|In welcher Zeit hättest du keinen Tag überlebt?
Mit wem würdest du für einen Tag tauschen?|Mit wem würdest du gern zu Abend essen?
Was würdest du deinem jüngeren Ich sagen?|Was würdest du deinem besten Freund bei Liebeskummer sagen?
Was würdest du bei Stromausfall machen?|Was würdest du machen, wenn du morgen frei hättest?
Welche Waffe nimmst du in der Zombie-Apokalypse?|Welchen Haushaltsgegenstand nimmst du gegen einen Einbrecher?
Wie würde deine eigene Kneipe heißen?|Wie würde deine eigene Band heißen?
Was würdest du klauen, wenn es straffrei wäre?|Was würdest du nie weggeben, egal für wie viel Geld?
Was würdest du dir von einer Fee wünschen, außer Geld?|Was würdest du mit einem Zauberstab sofort verschwinden lassen?
Welcher Name würde besser zu dir passen?|Wie würdest du dein Kind nennen?
Was würde auf deinem Grabstein stehen?|Was würde in deinem Dating-Profil stehen?
Welchen Beruf könntest du nie machen?|Welchen Beruf würdest du für einen Tag ausprobieren?
Was würdest du tun, wenn du morgen berühmt aufwachst?|Was würdest du tun, wenn du morgen dein ganzes Geld verlierst?
Was würdest du tun, wenn du die Zeit anhalten könntest?|Was würdest du tun, wenn du fliegen könntest?
Welchen Laden würdest du eröffnen?|In welchem Laden würdest du dich einschließen lassen?
Wofür würdest du ins Gefängnis kommen?|Wofür würdest du einen Preis gewinnen?
Was würdest du auf eine riesige Plakatwand schreiben?|Was würdest du in eine Flaschenpost schreiben?
Was würdest du in deinem Traumhaus einbauen?|Was würdest du in deinen Bunker mitnehmen?
Welche Schlagzeile würde über dich in der Zeitung stehen?|Welcher Satz würde in deinem Glückskeks stehen?
Was würdest du fragen, wenn du einem Außerirdischen begegnest?|Was würdest du fragen, wenn dein Haustier sprechen könnte?
Was würdest du als König als Erstes verbieten?|Was müsste dein Volk jeden Tag tun, wenn du König wärst?
Was würdest du machen, wenn du nie wieder arbeiten müsstest?|Was würdest du machen, wenn dich einen Tag lang niemand erkennt?
Welche Olympiadisziplin würdest du gewinnen?|Welche Quizkategorie würdest du verlieren?
Womit würdest du bei „Das Supertalent“ auftreten?|Womit würdest du bei „Wetten, dass ..?“ scheitern?
Was würdest du tun, wenn eine Ente in deiner Badewanne sitzt?|Was würdest du tun, wenn ein Fremder auf deinem Sofa sitzt?
Was würdest du tun, wenn du morgen als Katze aufwachst?|Was würdest du tun, wenn du morgen als dein Chef oder Lehrer aufwachst?
Was würdest du tun, wenn du einen Tag lang unsichtbar wärst?|Was würdest du tun, wenn du einen Tag lang Bürgermeister wärst?
Wie würdest du dein Boot nennen?|Wie würdest du deinen Hamster nennen?
Wofür würde man dir ein Denkmal bauen?|Wofür würde man dir Hausverbot geben?
Was wäre dein Kampfname als Wrestler?|Was wäre dein Name als Zauberer?
Was gibt es auf deiner Beerdigung zu essen?|Was gibt es auf deiner Hochzeit zu essen?
Welchen Satz würdest du einem Papagei beibringen?|Welchen Satz würdest du auf deine Fußmatte drucken?` },
  { id: 'f-peinlich', name: 'Peinliche Wahrheiten', woerter: `
Was ist dir zuletzt peinlich gewesen?|Worüber hast du zuletzt laut gelacht?
Wobei wurdest du schon mal erwischt?|Wobei hast du dich schon mal verletzt?
Worüber hast du zuletzt gelogen?|Worüber hast du zuletzt mit dir selbst geredet?
Was machst du nur, wenn niemand zusieht?|Was machst du im Auto, wenn du allein fährst?
Was kannst du erschreckend schlecht?|Was würdest du deinem Kind niemals beibringen?
Was hast du schon mal heimlich gegessen?|Was hast du schon mal gegessen und es sofort bereut?
Wen hast du schon mal aus Versehen angerufen?|Wen hast du schon mal absichtlich ignoriert?
Was googelst du heimlich?|Was fragst du dich nachts vor dem Einschlafen?
Wobei hast du zuletzt geweint?|Wobei hast du zuletzt gelacht, obwohl es unpassend war?
Welches Kleidungsstück ist dir peinlich, aber du behältst es?|In welchem Kleidungsstück willst du beerdigt werden?
Was war dein peinlichstes Erlebnis in der Schule?|Was war dein peinlichstes Erlebnis auf einer Party?
Wie viele Tage hast du mal nicht geduscht?|Wie viele Tage hast du mal kein Wort mit jemandem geredet?
Welche schlechte Angewohnheit hast du im Bad?|Welche schlechte Angewohnheit hast du beim Essen?
Womit könnte man dich erpressen?|Womit ziehen dich deine Freunde immer auf?
Wovor ekelst du dich?|Was finden andere eklig, du aber nicht?
Welche Frisur bereust du?|Welchen Kauf bereust du?
Was hast du schon mal kaputt gemacht und nicht zugegeben?|Was hast du schon mal gefunden und behalten?
Was war deine peinlichste Phase?|Was war dein peinlichstes Hobby?
Was hast du schon mal in der Öffentlichkeit laut gesagt und bereut?|Was wolltest du schon mal sagen und hast dich nicht getraut?
Bei wem hast du dich schon mal blamiert?|Bei wem hast du dich schon mal heimlich beschwert?
Was tust du so, als ob du es verstehst?|Was tust du so, als ob es dir gefällt?
Was sollte niemand auf deinem Handy finden?|Was sollte niemand unter deinem Bett finden?
Was hast du schon mal nachts bestellt und bereut?|Was hast du schon mal vor Wut weggeworfen?
Welche Nachricht hast du zu spät beantwortet?|Welche Nachricht hättest du lieber nie geschickt?
Welches Geschenk hast du heimlich weiterverschenkt?|Welches Geschenk hast du in letzter Minute gekauft?
Wovor drückst du dich immer?|Worin übertreibst du immer?
Was machst du, wenn du im vollen Aufzug pupsen musst?|Was machst du, wenn im vollen Aufzug dein Magen knurrt?
Wem gibst du die Schuld, wenn du gepupst hast?|Wem gibst du die Schuld, wenn du zu spät kommst?
Was machst du auf dem Klo?|Was machst du im Wartezimmer?
Was rufst du, wenn du auf einen Legostein trittst?|Was rufst du, wenn dein Team ein Tor schießt?
Was sagst du, wenn du ein Baby hässlich findest?|Was sagst du, wenn du ein Geschenk hässlich findest?
Was machst du, wenn du jemandem winkst, der dich gar nicht meint?|Was machst du, wenn du den Namen von jemandem vergessen hast?
Was hast du schon mal mit Klebeband repariert?|Was hast du schon mal mit Spucke sauber gemacht?
Wie viele Tage trägst du im Notfall dieselbe Unterhose?|Wie viele Tage hältst du es im Notfall ohne Zähneputzen aus?
Wie viele Sekunden darf Essen am Boden liegen, bis du es nicht mehr isst?|Wie viele Sekunden hältst du es unter der kalten Dusche aus?` },
  { id: 'f-klappe', name: 'Große Klappe', woerter: `
Wie viele Minuten würdest du in einem Boxring überleben?|Wie viele Minuten würdest du ein Gespräch über Steuern überleben?
Wie viele Stunden würdest du allein nachts im Wald durchhalten?|Wie viele Stunden würdest du samstags im Möbelhaus durchhalten?
Wie viele Hamster könntest du gleichzeitig hüten?|Wie viele Kleinkinder könntest du gleichzeitig hüten?
Wie viele hart gekochte Eier schaffst du am Stück?|Wie viele Chicken Nuggets schaffst du am Stück?
Wie viele Sekunden könntest du einer Kuh in die Augen starren?|Wie viele Sekunden könntest du einem Fremden in die Augen starren?
Wie viele Minuten könntest du dich als Arzt ausgeben, bis es auffliegt?|Wie viele Minuten könntest du dich tot stellen, bis es auffliegt?
Wie viele Hauptstädte könntest du aus dem Kopf aufzählen?|Wie viele Pokémon könntest du aus dem Kopf aufzählen?
Wie viele Stockwerke steigst du, bis du keuchst?|Wie viele Stockwerke würdest du eine Waschmaschine hochtragen?
Wie viele Stunden könntest du am Stück schweigen?|Wie viele Stunden könntest du am Stück reden?
Wie viele Leute müssten dich festhalten, wenn du wütend bist?|Wie viele Leute müssten dich tragen, wenn du ohnmächtig bist?
Wie viele Leute würden dir beim Umzug helfen?|Wie viele Leute würden dir helfen, eine Leiche zu verstecken?
Wie viele Tage würdest du als Bundeskanzler durchhalten?|Wie viele Tage würdest du als Clown auf Kindergeburtstagen durchhalten?
Wie viele Runden Karussell schaffst du, bis dir schlecht wird?|Wie viele Stücke Torte schaffst du, bis dir schlecht wird?
Wie viele Sekunden könntest du dich auf einem wilden Pferd halten?|Wie viele Sekunden könntest du auf einem Bein stehen?
Wie viele Minuten würdest du im Verhör schweigen, bis du alles verrätst?|Wie viele Minuten würdest du in einem Schrank stillhalten, ohne zu kichern?
Wie viele Kilo könntest du einen Kilometer weit tragen?|Wie viele Kilo Pommes könntest du in einer Woche essen?
Wie viele von zehn Elfmetern würdest du gegen einen Profi treffen?|Wie viele von zehn Dosen würdest du beim Dosenwerfen treffen?
Wie viele Tage könntest du heimlich im Kaufhaus wohnen?|Wie viele Tage könntest du blaumachen, bis es jemand merkt?
Wie viele Meter rennst du vor einem Bären weg, bis er dich hat?|Wie viele Meter schwimmst du, bis dir die Puste ausgeht?
Wie viele Wochen überlebt eine Pflanze bei dir?|Wie viele Wochen hält bei dir ein guter Vorsatz?
Wie viele Stunden kannst du ein Geheimnis für dich behalten?|Wie viele Stunden kannst du beleidigt sein?
Auf einer Skala von 1 bis 10: Wie gut wärst du als Bankräuber?|Auf einer Skala von 1 bis 10: Wie gut wärst du als Babysitter?
Auf einer Skala von 1 bis 10: Wie gut kämst du im Gefängnis klar?|Auf einer Skala von 1 bis 10: Wie gut kämst du auf einem Kreuzfahrtschiff klar?
Auf einer Skala von 1 bis 10: Wie gut kannst du lügen?|Auf einer Skala von 1 bis 10: Wie gut kannst du rückwärts einparken?
Auf einer Skala von 1 bis 10: Wie gut könntest du ein Flugzeug landen?|Auf einer Skala von 1 bis 10: Wie gut könntest du eine Kuh melken?
Auf einer Skala von 1 bis 10: Wie bedrohlich wirkst du nachts auf Fremde?|Auf einer Skala von 1 bis 10: Wie vertrauenswürdig wirkst du auf alte Damen?
Auf einer Skala von 1 bis 10: Wie gut kannst du mit Kritik umgehen?|Auf einer Skala von 1 bis 10: Wie gut kannst du mit einer Kettensäge umgehen?` },
  { id: 'f-preis', name: 'Jeder hat seinen Preis', woerter: `
Für wie viele Euro würdest du deinen Vornamen in Gurke ändern?|Für wie viele Euro würdest du dir eine Gurke auf den Arm tätowieren lassen?
Für wie viele Euro würdest du ein Jahr lang auf Käse verzichten?|Für wie viele Euro würdest du ein Jahr lang auf Musik verzichten?
Für wie viele Euro würdest du deinem Chef oder Lehrer die Meinung sagen?|Für wie viele Euro würdest du deinem Chef oder Lehrer die Füße massieren?
Für wie viele Euro würdest du dein Handy einen Monat lang abgeben?|Für wie viele Euro würdest du dein Handy entsperrt deiner Mutter geben?
Für wie viele Euro würdest du auf einer fremden Hochzeit eine Rede halten?|Für wie viele Euro würdest du auf einer Beerdigung laut pupsen?
Für wie viele Euro würdest du ein Jahr lang nur Crocs tragen?|Für wie viele Euro würdest du ein Jahr lang nur elegante Abendmode tragen?
Für wie viele Euro würdest du mit deinem Ex in den Urlaub fahren?|Für wie viele Euro würdest du mit deinem Chef oder Lehrer in die Sauna gehen?
Für wie viele Euro würdest du deinen besten Freund einen Monat lang ignorieren?|Für wie viele Euro würdest du deinen besten Freund einen Monat lang beherbergen?
Für wie viele Euro würdest du eine Stunde in einem Zimmer voller Tauben sitzen?|Für wie viele Euro würdest du eine Stunde in einem Zimmer voller Babys sitzen?
Für wie viele Euro würdest du dir die Augenbrauen abrasieren?|Für wie viele Euro würdest du ein Jahr lang nicht zum Friseur gehen?
Für wie viele Euro würdest du auf einer Familienfeier deinen Suchverlauf vorlesen?|Für wie viele Euro würdest du auf einer Familienfeier ein Liebesgedicht vortragen?
Wie viele Euro würdest du zahlen, um nie wieder putzen zu müssen?|Wie viele Euro würdest du zahlen, um nie wieder schlafen zu müssen?
Wie viele Euro gibst du einem guten Straßenmusiker?|Wie viele Euro gibst du einem schlechten Straßenmusiker, damit er aufhört?
Wie viele Euro gibst du für ein Hochzeitsgeschenk aus?|Wie viele Euro würdest du zahlen, um eine Hochzeit zu schwänzen?
Wie viele Euro würdest du für einen Sitzplatz im vollen Zug zahlen?|Wie viele Euro würdest du für ein sauberes Klo auf einem Festival zahlen?
Wie viele Cent müssen auf dem Boden liegen, damit du dich bückst?|Wie viele Cent Trinkgeld gibst du für einen Kaffee?
Wie viele Euro dürfte deine Beerdigung kosten?|Wie viele Euro dürfte deine Hochzeit kosten?
Wie viele Euro gibst du bei einem ersten Date aus?|Wie viele Euro gibst du zum Muttertag für deine Mutter aus?` },
  { id: 'f-suenden', name: 'Kleine Sünden', woerter: `
Auf einer Skala von 1 bis 10: Wie schlimm findest du Socken in Sandalen?|Auf einer Skala von 1 bis 10: Wie schlimm findest du Schuhe im Bett?
Auf einer Skala von 1 bis 10: Wie schlimm findest du Nudeln mit Ketchup?|Auf einer Skala von 1 bis 10: Wie schlimm findest du Pizza mit Ananas?
Auf einer Skala von 1 bis 10: Wie schlimm findest du Schwarzfahren?|Auf einer Skala von 1 bis 10: Wie schlimm findest du Vordrängeln?
Auf einer Skala von 1 bis 10: Wie schlimm findest du warme Cola?|Auf einer Skala von 1 bis 10: Wie schlimm findest du kalte Pommes?
Auf einer Skala von 1 bis 10: Wie schlimm findest du Sprachnachrichten über fünf Minuten?|Auf einer Skala von 1 bis 10: Wie schlimm findest du Anrufe ohne Vorwarnung?
Auf einer Skala von 1 bis 10: Wie schlimm findest du Klatschen nach der Landung?|Auf einer Skala von 1 bis 10: Wie schlimm findest du Singen im vollen Bus?
Auf einer Skala von 1 bis 10: Wie schlimm findest du einen vergessenen Geburtstag?|Auf einer Skala von 1 bis 10: Wie schlimm findest du eine ungespülte Pfanne?
Auf einer Skala von 1 bis 10: Wie schlimm findest du Spoiler zu deiner Serie?|Auf einer Skala von 1 bis 10: Wie schlimm findest du Lügen aus Höflichkeit?
Auf einer Skala von 1 bis 10: Wie schlimm findest du fremde Haare im Abfluss?|Auf einer Skala von 1 bis 10: Wie schlimm findest du Krümel im Bett?
Auf einer Skala von 1 bis 10: Wie schuldig fühlst du dich beim Blaumachen?|Auf einer Skala von 1 bis 10: Wie schuldig fühlst du dich beim letzten Stück Kuchen?
Auf einer Skala von 1 bis 10: Wie leicht bist du zu bestechen?|Auf einer Skala von 1 bis 10: Wie leicht bist du zu erschrecken?
Auf einer Skala von 1 bis 10: Wie streng urteilst du über fremde Einkaufswagen?|Auf einer Skala von 1 bis 10: Wie streng urteilst du über fremde Kindernamen?
Auf einer Skala von 1 bis 10: Wie gern lästerst du?|Auf einer Skala von 1 bis 10: Wie gern entschuldigst du dich?
Wie oft im Monat schreibst du „Bin gleich da“ und liegst noch im Bett?|Wie oft im Monat isst du im Bett?
Wie viele Tage lässt du einen Teller stehen, bis du ihn spülst?|Wie viele Tage lässt du eine Nachricht liegen, bis du antwortest?
Wie viele Wochen benutzt du dasselbe Handtuch?|Wie viele Wochen benutzt du dieselbe Zahnbürste?
Wie oft drückst du morgens auf Schlummern?|Wie oft trägst du ein T-Shirt, bis du es wäschst?
Wie viele Abos zahlst du, ohne sie zu nutzen?|Wie viele Streaming-Konten von anderen nutzt du mit?
Wie viele Notlügen erzählst du pro Woche?|Wie viele Komplimente machst du pro Woche?
Wie viele Blatt Klopapier nimmst du auf einmal?|Wie viele Taschentücher verbrauchst du bei Schnupfen am Tag?
Wie viele Chats hast du stummgeschaltet?|Wie viele Leute hast du blockiert?
Wie viele Minuten sitzt du noch auf dem Klo, obwohl du fertig bist?|Wie viele Minuten starrst du am Tag in den Kühlschrank?
Wie viele Tage alte Pizza würdest du noch essen?|Wie viele Tage alte Socken würdest du noch anziehen?
Wie viele Tüten hast du in deiner Tüte voller Tüten?|Wie viele Ladekabel hast du in deiner Kramschublade?
Wie viele verschiedene Passwörter benutzt du?|Wie viele Leute kennen deinen Handycode?
Was hast du schon mal aus einem Hotel mitgenommen?|Was hast du schon mal in einem Hotel vergessen?
Was versteckst du, bevor Besuch kommt?|Was zeigst du jedem Besuch als Erstes?` },
  { id: 'f-worte', name: 'Sprüche & Ausreden', woerter: `
Was sagst du, wenn nachts ein Einbrecher in deiner Küche steht?|Was sagst du, wenn nachts dein Mitbewohner in deiner Küche steht?
Was sagst du, wenn die Polizei dich anhält?|Was sagst du, wenn ein Zauberer dich auf die Bühne holt?
Was sagst du, wenn du nach 100 Jahren Schlaf aufwachst?|Was sagst du, wenn morgens dein Wecker klingelt?
Was antwortest du dem Zahnarzt auf die Frage nach der Zahnseide?|Was antwortest du dem Arzt auf die Frage nach dem Alkohol?
Was sagst du bei einem Heiratsantrag, den du nicht willst?|Was sagst du einem Vertreter, der dir einen Staubsauger verkaufen will?
Was antwortest du auf „Wir müssen reden“?|Was antwortest du auf „Hast du am Samstag Zeit“?
Was antwortest du auf „Ich liebe dich“, wenn es dir zu früh ist?|Was antwortest du auf „Ich hab für dich gekocht“, wenn es verbrannt riecht?
Was flüsterst du einem nervösen Pferd ins Ohr?|Was flüsterst du einem weinenden Freund ins Ohr?
Was sagst du, wenn du im Meeting oder Unterricht eingeschlafen bist?|Was sagst du, wenn du auf einer Beerdigung lachen musst?
Was würdest du vor dem Altar statt „Ja“ sagen?|Was würdest du vor Gericht zu deiner Verteidigung sagen?
Was schreibst du in deine Kündigung?|Was schreibst du in eine Beileidskarte?
Was schreibst du auf einen Zettel an deine lauten Nachbarn?|Was schreibst du auf einen Zettel an das Auto, das du gerammt hast?
Was sagst du zu einem Kind, das nicht ins Bett will?|Was sagst du zu einem Drucker, der nicht drucken will?
Was ist dein Schlachtruf vor einem Kampf?|Was ist dein letzter Satz vor dem Einschlafen?
Was sagst du, wenn man dich beim Nasebohren erwischt?|Was sagst du, wenn man dich beim Naschen im Supermarkt erwischt?
Wie begrüßt du den König von England?|Wie begrüßt du deinen Ex, wenn du ihn zufällig triffst?
Wie verabschiedest du dich von einem toten Goldfisch?|Wie verabschiedest du dich von einem furchtbaren Date?
Was würdest du als Pilot bei starken Turbulenzen durchsagen?|Was würdest du als Zahnarzt kurz vor dem Bohren sagen?
Was rufst du, wenn es nachts im Wald hinter dir knackt?|Was rufst du, wenn der Kellner dich nicht sieht?
Mit welchem Satz von dir fängt jede Katastrophe an?|Mit welchem Satz kündigst du an, dass du nach Hause willst?
Womit lockst du eine fremde Katze an?|Womit lockst du deine Freunde auf deine Party?
Was sagst du dir selbst vor einer Prüfung?|Was sagst du dir selbst vor einem ersten Date?
Was sagst du, wenn deine Oma dir heimlich Geld zusteckt?|Was sagst du, wenn ein Fremder dir heimlich Geld zusteckt?
Was sagst du deiner Pflanze, damit sie wächst?|Was sagst du deinem Team in der Halbzeit, wenn es 0 zu 5 steht?` },
  { id: 'f-spicy', name: 'Spicy', ab18: true, woerter: `
Wen hier findest du am attraktivsten?|Wen hier würdest du beim ersten Date sitzen lassen?
Wen hier würdest du küssen?|Mit wem hier hältst du es keine Woche in einer WG aus?
Was war dein heißester Kuss?|Was war deine wildeste Partynacht?
Was war dein bestes Date?|Was war dein teuerstes Date?
Was hat dich beim letzten Flirt schwach gemacht?|Was hat dich an deinem letzten Schwarm gestört?
Was war das Mutigste, was du beim Flirten getan hast?|Was war das Mutigste, was du auf einer Party getan hast?
Was hast du schon mal nackt gemacht?|Was hast du schon mal betrunken gemacht?
Bei welchem Kompliment wirst du schwach?|Bei welchem Kompliment ergreifst du die Flucht?
Welches Geheimnis kennt dein Ex von dir?|Welches Geheimnis kennst du von deinem Ex?
Warum ging deine letzte Beziehung zu Ende?|Warum hast du mal eine Freundschaft beendet?
In wen warst du verliebt, obwohl es nicht ging?|Wen hast du mal gedatet, obwohl du nicht verliebt warst?
Was ist dein größter Fehler in Beziehungen?|Was ist dein größter Fehler im Job oder in der Schule?
Was macht dich eifersüchtig?|Was macht dich nervös?
Was hast du an einem One-Night-Stand bereut?|Was hast du an deiner letzten Party bereut?
Womit hat dich jemand im Bett überrascht?|Womit hat dich jemand an deinem Geburtstag überrascht?
Was war die beste Nachricht, die du nachts verschickt hast?|Was war die schlimmste Nachricht, die du nachts verschickt hast?
Was trägst du, wenn du verführen willst?|Was trägst du auf einer Hochzeit?
Wo hattest du deinen letzten Kuss?|Wo hast du zuletzt getanzt?
Wobei wärst du beim Sex fast erwischt worden?|Wobei musstest du beim Sex schon mal lachen?
Was sollte dein Partner im Bett öfter machen?|Was sollte dein Partner im Urlaub öfter machen?
Was findest du heiß, was andere komisch finden?|Was finden andere heiß, was dich kaltlässt?
Was brauchst du, um in Stimmung zu kommen?|Was brauchst du für einen perfekten Feierabend?
Was machst du direkt nach dem Sex?|Was machst du direkt nach dem Sport?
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
Auf einer Skala von 1 bis 10: Wie laut bist du im Bett?|Auf einer Skala von 1 bis 10: Wie laut bist du auf Partys?
Auf einer Skala von 1 bis 10: Wie gern würdest du einen Dreier haben?|Auf einer Skala von 1 bis 10: Wie gern würdest du nackt baden gehen?
Auf einer Skala von 1 bis 10: Wie gut war dein letztes Mal?|Auf einer Skala von 1 bis 10: Wie gut war dein letztes Date?
Auf einer Skala von 1 bis 10: Wie sehr stehst du auf Dirty Talk?|Auf einer Skala von 1 bis 10: Wie sehr stehst du auf Kuscheln?
Auf einer Skala von 1 bis 10: Wie leicht bist du zu verführen?|Auf einer Skala von 1 bis 10: Wie leicht verliebst du dich?
Auf einer Skala von 1 bis 10: Wie sehr hängst du noch am Ex?|Auf einer Skala von 1 bis 10: Wie sehr nervt dich dein Ex?
Mit wie vielen Leuten hast du schon geknutscht?|Mit wie vielen Leuten hast du schon zusammengewohnt?
Mit wie vielen Leuten hast du geschlafen?|Mit wie vielen Leuten hattest du schon ein Date?
Wie viele Dates wartest du bis zum ersten Mal?|Wie viele Dates wartest du bis zum ersten Kuss?
Wie viele Körbe hast du schon bekommen?|Wie viele Körbe hast du schon verteilt?
Wie viele Beziehungen hattest du?|Wie oft warst du richtig verliebt?
Wie oft in der Woche hättest du am liebsten Sex?|Wie oft in der Woche denkst du an Sex?
Wie viele Minuten Sex sind für dich ideal?|Wie viele Minuten Mittagsschlaf sind für dich ideal?
Wie viele Tage hältst du es höchstens ohne Sex aus?|Wie viele Tage hältst du es höchstens ohne Süßigkeiten aus?
Wie viele Ex-Partner hast du noch in den Kontakten?|Wie viele Ex-Partner würdest du noch mal küssen?
Wie viele Jahre Altersunterschied sind für dich okay?|Wie viele Jahre älter war dein ältestes Date?
Auf einer Skala von 1 bis 10: Wie gut küsst du?|Auf einer Skala von 1 bis 10: Wie gut flirtest du?
Auf einer Skala von 1 bis 10: Wie gut bist du im Bett?|Auf einer Skala von 1 bis 10: Wie gut kannst du massieren?
Auf einer Skala von 1 bis 10: Wie experimentierfreudig bist du?|Auf einer Skala von 1 bis 10: Wie romantisch bist du?
Auf einer Skala von 1 bis 10: Wie eifersüchtig bist du?|Auf einer Skala von 1 bis 10: Wie treu bist du?
Auf einer Skala von 1 bis 10: Wie versaut bist du?|Auf einer Skala von 1 bis 10: Wie verklemmt bist du?
Auf einer Skala von 1 bis 10: Wie gern magst du es, wenn man dich beißt?|Auf einer Skala von 1 bis 10: Wie kitzelig bist du?
Was findest du an anderen am attraktivsten?|Was findest du an anderen total unsexy?
Welches Körperteil findest du am heißesten?|Welches Körperteil lässt du dir am liebsten massieren?
Wo wirst du am liebsten geküsst?|Wo würdest du dir ein Tattoo stechen lassen?
Wo würdest du gern mal heimlich Sex haben?|Wo würdest du dich gern mal nachts einschließen lassen?
Was war der verrückteste Ort, an dem du Sex hattest?|Was war der verrückteste Ort, an dem du eingeschlafen bist?
Was turnt dich im Bett sofort ab?|Was stört dich, wenn jemand bei dir übernachtet?
Was macht dich sofort an?|Was entspannt dich sofort?
Welcher Promi dürfte sofort in dein Bett?|Welchen Promi hättest du gern als Trainer im Fitnessstudio?
Welchen Promi findest du heimlich heiß?|Mit welchem Promi würdest du gern feiern gehen?
Welche Musik hörst du beim Sex?|Welche Musik hörst du nachts beim Autofahren?
Welcher Song passt zu deinem Liebesleben?|Welcher Song passt zu deinem Montagmorgen?
Was trägst du im Bett?|Was trägst du an einem faulen Sonntag?
Welche Farbe hat deine Unterwäsche gerade?|Welche Farbe findest du bei Unterwäsche am heißesten?
Was sagst du nach dem Sex?|Was sagst du nach einem richtig guten Essen?
Was willst du beim Sex niemals hören?|Was willst du bei einer Massage niemals hören?
Mit welchem Vornamen könntest du niemanden daten?|Welchen Vornamen würdest du deinem Kind nie geben?
Was ist dein bester Anmachspruch?|Mit welchem Satz sprichst du Fremde auf einer Party an?
Welches Wort beschreibt dein Liebesleben?|Welches Wort beschreibt deinen Alltag?
Welches Wort beschreibt dich im Bett?|Welches Wort beschreibt dich auf der Tanzfläche?
Welches Tier bist du im Bett?|Welches Tier bist du, wenn du betrunken bist?
Welches Essen findest du erotisch?|Welches Essen findest du richtig edel?
Welches Getränk macht dich mutig beim Flirten?|Welches Getränk hat dir den schlimmsten Kater beschert?
Welchen Beruf findest du richtig sexy?|Vor welchem Beruf hast du am meisten Respekt?
Welches Kostüm wäre dein Favorit für ein Rollenspiel?|Welches Kostüm würdest du an Halloween tragen?
Welche Uniform findest du am heißesten?|Welche Uniform findest du total abtörnend?
Welches Sternzeichen findest du am heißesten?|Welches Sternzeichen würdest du nie daten?
Was liegt in deiner Nachttischschublade?|Was liegt in deiner Kramschublade?
Welches Spielzeug würdest du gern mal ausprobieren?|Welches Massagegerät oder Sportgerät hättest du gern zu Hause?
Was ist deine geheime Fantasie?|Was würdest du tun, wenn es garantiert niemand erfährt?
Was wolltest du im Bett schon immer ausprobieren?|Was wolltest du mit deinem Partner schon immer mal machen?
Was würdest du im Bett niemals machen?|Was würdest du beim ersten Date niemals machen?
Was ist deine Lieblingsstellung?|In welcher Position schläfst du am besten ein?
Was war dein schlimmstes Date?|Was war dein schlimmster Kuss?
Wie hast du zuletzt jemanden abserviert?|Wie wurdest du zuletzt abserviert?
Mit welcher Ausrede verschwindest du morgens nach einer Nacht?|Mit welcher Ausrede verlässt du eine langweilige Party?
Was ist das Heißeste, was dir jemand geschrieben hat?|Was ist das Netteste, was dir mal ein Fremder gesagt hat?
Was würdest du deinem Ex gern noch sagen?|Was würdest du deinem Chef oder Lehrer gern mal sagen?
Was steht in deinem Dating-Profil?|Was steht in deiner letzten Nachricht an deinen Schwarm?
Was ist für dich beim Dating ein Warnsignal?|Was ist für dich bei einem neuen Mitbewohner ein Warnsignal?
Ab wann ist es für dich Fremdgehen?|Ab wann bist du mit jemandem offiziell zusammen?
Um wie viel Uhr hast du am liebsten Sex?|Um wie viel Uhr triffst du dich am liebsten zum Date?
Wie nennst du jemanden im Bett?|Wie nennst du deinen besten Freund oder deine beste Freundin?
Welchen Film findest du richtig heiß?|Welchen Film schaust du am liebsten beim Kuscheln?
Bei welcher Filmszene mit deinen Eltern wärst du gestorben?|Welche Filmszene findest du richtig romantisch?
Worauf stehst du heimlich?|Was ist dein heimliches Laster?
Wovon hast du zuletzt Versautes geträumt?|Wovon träumst du tagsüber?
Wer hat dich zuletzt nackt gesehen?|Wer hat dich zuletzt umarmt?
Was ist das Verrückteste, was du für ein Date getan hast?|Was ist das Verrückteste, was du betrunken getan hast?
Wo hast du schon mal jemanden kennengelernt?|Wo würdest du nie jemanden anflirten?
Was wäre dein Name als Pornostar?|Was wäre dein Name als Schlagerstar?
Was wäre der Titel eines Films über dein Sexleben?|Was wäre der Titel eines Films über dein Berufsleben oder deine Schulzeit?
Was stört dich beim Kuscheln?|Was stört dich beim Camping im Zelt zu zweit?
Welcher Geruch macht dich an?|Welcher Geruch erinnert dich an den Sommer?
Was war dein peinlichster Moment beim Sex?|Was war dein peinlichster Moment in der Umkleide?
Wobei hast du beim Dating schon mal gelogen?|Wobei warst du beim Dating zu ehrlich?
Wie lange war deine längste Durststrecke?|Wie lange war deine längste Beziehung?
Was darf in deinem Schlafzimmer nicht fehlen?|Was darf in deinem Hotelzimmer nicht fehlen?
Welche Eigenschaft findest du sexy?|Welche Eigenschaft brauchst du bei einem Mitbewohner?
Was denkst du beim ersten Kuss?|Was denkst du kurz vor einer Achterbahnfahrt?
Womit kann man dich verführen?|Womit kann man dich nach einem Streit versöhnen?
Was hat dich zuletzt so richtig heiß gemacht?|Was hat dich zuletzt ins Schwitzen gebracht?
Was flüsterst du jemandem ins Ohr?|Was schreibst du jemandem nachts um zwei?
Was ist dein Trick, um jemanden rumzukriegen?|Was ist dein Trick, um beim Streit zu gewinnen?
Was ziehst du beim Strip-Poker als Erstes aus?|Was ziehst du als Erstes aus, wenn du nach Hause kommst?
Welches Date würdest du gern wiederholen?|Welches Date würdest du gern vergessen?
Was machst du beim Vorspiel am liebsten?|Was machst du beim Kuscheln am liebsten?
Womit könnte dich jemand im Schlafzimmer überraschen?|Womit könnte dich jemand am Sonntagmorgen überraschen?
Wie viele Tage nach der Trennung hattest du wieder ein Date?|Wie viele Tage war deine kürzeste Beziehung lang?
Wie viele Leute hier hast du schon mal geküsst?|Wie viele Leute hier wissen von deinem letzten Date?
Auf einer Skala von 1 bis 10: Wie abenteuerlustig bist du im Bett?|Auf einer Skala von 1 bis 10: Wie nervös bist du vor dem ersten Mal mit jemandem?
Welches Wort beschreibt deinen letzten Kuss?|Welches Wort beschreibt deinen letzten Urlaub?
Was rufst du, wenn es im Bett richtig gut ist?|Was rufst du, wenn du in der Achterbahn sitzt?
Wie viele Leute hast du schon nackt gesehen?|Wie viele Leute hast du schon weinen gesehen?
Was liebst du an einer heißen Nacht?|Was liebst du an einem Sommerabend?
Was denkst du, wenn du jemanden zum ersten Mal nackt siehst?|Was denkst du, wenn du ein Baby zum ersten Mal siehst?
Was sagst du, wenn du zum ersten Mal nackt vor jemandem stehst?|Was sagst du, wenn du in die falsche Umkleide läufst?
Was macht für dich einen guten Liebhaber aus?|Was macht für dich einen guten Kellner aus?
Worauf achtest du beim Sex am meisten?|Worauf achtest du beim Tanzen am meisten?
Was ist für dich das Beste am Sex?|Was ist für dich das Beste am Sport?
Was brauchst du nach einer wilden Nacht?|Was brauchst du nach einem Umzug?
Was machst du, wenn es im Bett nicht klappt?|Was machst du, wenn die Technik nicht klappt?
Was flüsterst du beim Sex?|Was flüsterst du im Kino?
Was ist dein Markenzeichen im Bett?|Was ist dein Markenzeichen beim Karaoke?
Was sagst du, wenn es im Bett zu schnell vorbei war?|Was sagst du, wenn der Urlaub zu schnell vorbei war?
Welche Schulnote gibst du deinem letzten Mal und warum?|Welche Schulnote gibst du deinem letzten Friseurbesuch und warum?
Was war dein teuerster Fehler beim Dating?|Was war dein teuerster Fehler beim Online-Shopping?
Womit würdest du auf einer Dating-App für dich werben?|Womit würdest du im Vorstellungsgespräch für dich werben?
Was hat dich mal mitten beim Sex abgelenkt?|Was hat dich mal mitten in einer Prüfung abgelenkt?
Was sagst du, wenn du beim Sex den falschen Namen rufst?|Was sagst du, wenn du den Geburtstag deiner Mutter vergisst?
Was würde dein Bett über dich erzählen?|Was würde dein Kühlschrank über dich erzählen?
Welche Online-Bewertung würde dein Ex über dich schreiben?|Welche Online-Bewertung würde dein Vermieter über dich schreiben?
Was war das Absurdeste, was du beim Sex gehört hast?|Was war das Absurdeste, was du im Zug gehört hast?
Was muss dein Traumpartner unbedingt können?|Was muss dein Trauzeuge unbedingt können?
Wobei tust du im Bett nur so, als ob?|Wobei tust du bei der Arbeit oder in der Schule nur so, als ob?
Was machst du, wenn beim Sex plötzlich deine Eltern anrufen?|Was machst du, wenn im Kino plötzlich dein Handy klingelt?
Wie viele Minuten dauert bei dir ein gutes Vorspiel?|Wie viele Minuten dauert bei dir ein gutes Frühstück?
Wie viele Minuten brauchst du, um jemanden rumzukriegen?|Wie viele Minuten brauchst du, um ein Regal aufzubauen?
Wie viele Leute haben deinen nackten Hintern schon gesehen?|Wie viele Leute haben deine Wohnung schon gesehen?
Auf einer Skala von 1 bis 10: Wie gut siehst du von hinten aus?|Auf einer Skala von 1 bis 10: Wie gut siehst du morgens um sechs aus?
Auf einer Skala von 1 bis 10: Wie gut öffnest du einen BH?|Auf einer Skala von 1 bis 10: Wie gut öffnest du ein Gurkenglas?
Auf einer Skala von 1 bis 10: Wie gern hast du beim Sex das Licht an?|Auf einer Skala von 1 bis 10: Wie gern hast du nachts Socken an?` },
].map(k => ({ ...k, woerter: k.woerter.trim().split('\n').map(z => z.split('|')) }));
