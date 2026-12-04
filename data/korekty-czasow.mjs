// Korekty audytu transportu. Wspólne dla wszystkich widoków, bez zmian rezerwacji.
export function applyTimingCorrections(DAYS, STEPX, routes){
 const day=date=>DAYS.find(d=>d.date===date);
 const at=(date,time)=>{const s=day(date).tl.find(s=>s[0]===time);if(!s)throw Error(`Brak kroku ${date} ${time}`);return s;};
 const move=(date,old,time)=>{at(date,old)[0]=time;for(const data of [STEPX,routes])if(data[date]?.[old]){data[date][time]=data[date][old];delete data[date][old];}};
 const routeMove=(date,old,time)=>{routes[date][time]=routes[date][old];delete routes[date][old];};
 const add=(date,after,row)=>day(date).tl.splice(day(date).tl.indexOf(at(date,after))+1,0,row);
 const text=(date,time,title,desc)=>{const s=at(date,time);if(title)s[1]=title;if(desc)s[2]=desc;};
 // Transfery przypięte wcześniej do godziny meldunku dostają własny krok wyjazdu.
 routeMove('2027-04-27','20:45','20:00');
 add('2027-04-27','{{lot.auh.przylot}}',['20:00','Wyjazd: lotnisko → hotel','Godzina orientacyjna, dopiero po kontroli granicznej i zebraniu całej grupy. Dwie taksówki; późniejsze wyjście przesuwa meldunek i kolację.']);
 move('2027-04-27','20:45','21:15');move('2027-04-27','21:30','22:00');day('2027-04-27').brief.end='około 22:00';
 move('2027-04-28','09:30','10:15');move('2027-04-28','18:15','18:30');
 day('2027-04-28').brief.must='Wyjazd z hotelu 17:30; dotarcie do hali odlotów około 18:05-18:30.';
 at('2027-04-28','10:15')[2]='Początek wizyty około 10:15, po dojeździe, dojściu od parkingu i kontroli. Slot wejścia dobierzcie przy rezerwacji; jeśli macie już wcześniejszy, przyspieszcie wyjazd. '+at('2027-04-28','10:15')[2];
 routeMove('2027-04-29','19:30','19:15');
 add('2027-04-29','{{n51.odj}}',['{{n51.przyj}}','Przyjazd: Kyoto Station','Wysiadanie i przejście do wyjścia Hachijō: około 10-15 minut.']);
 add('2027-04-29','{{n51.przyj}}',['19:15','Dojście: wyjście Hachijō → hotel','Około 5-10 minut od wyjścia z dworca. Meldunek planujemy od 19:30.']);
 // Czas jazdy kończy się przyjazdem pociągu; dojście jest w następnym kroku.
 for(const [date,time,note] of [
 ['2027-04-29','{{nex2904.odj}}','Czas od odjazdu NEX do przyjazdu na peron Shinagawy. Kolejny krok obejmuje dojście i przesiadkę; minimum 30 min na całość.'],
 ['2027-04-29','{{n51.odj}}','Czas jazdy do peronu w Kioto. Wyjście z dworca i dojście do hotelu pokazujemy osobno.'],
 ['2027-05-07','{{kodama.odj}}','Czas jazdy do peronu Shinagawy. Przejście do NEX: około 15-20 min w kolejnym kroku; na całą przesiadkę minimum 30 min.']]){routes[date][time][5][1]=[0,0];routes[date][time][5][3]=note;}
 text('2027-04-29','15:25','Przyjazd: Shinagawa; następnie przesiadka',null);
 // Kioto: rano karty IC, lunch bez pośpiechu i pełna sjesta.
 text('2027-04-30','09:30','Wyjście na dworzec i zakup kart IC',null);
 routeMove('2027-04-30','09:30','09:50');
 add('2027-04-30','09:30',['09:50','Wyjazd: Kyoto Station → Fushimi Inari','Start orientacyjny po zakupie kart IC. Jeżeli kolejka wydłuży formalności, skróćcie spacer przy torii.']);
 move('2027-04-30','10:00','10:20');at('2027-04-30','10:20')[2]=at('2027-04-30','10:20')[2].replace('10:00','10:20').replace('75-90','60-70');
 routeMove('2027-04-30','11:30','11:35');move('2027-04-30','11:30','12:00');
 add('2027-04-30','10:20',['11:35','Wyjazd: Inari → dworzec Kioto','Zakończcie spacer około 11:25, dojdźcie do stacji i wróćcie na lunch.']);
 move('2027-04-30','12:30','13:00');day('2027-04-30').brief.must='Odpoczynek 13:00-15:00. Przy kolejce do lunchu prosty posiłek bez czekania; żadna atrakcja nie jest obowiązkiem.';
 move('2027-04-30','16:15','16:30');at('2027-04-30','16:30')[2]=at('2027-04-30','16:30')[2].replace('Około godziny','Około 45 minut').replace('tej samej godziny','tych samych 45 minut');
 move('2027-05-01','10:30','10:45');
 text('2027-05-01','10:45','Dotarcie do parku Nara i początek spaceru',null);
 at('2027-05-01','10:45')[2]='Dotarcie około 10:30-10:45; spacer z jeleniami do około 11:10, potem przejście do Tōdai-ji. '+at('2027-05-01','10:45')[2];
 at('2027-05-02','{{kinkakuji.start}}')[2]='Dotarcie do wejścia około 09:35-10:00; początek zwiedzania około 10:00, po zakupie biletów. Wizyta 40-45 minut, potem dojście do KOTO. '+at('2027-05-02','{{kinkakuji.start}}')[2].replace('Około godziny. ','');
 text('2027-05-02','10:45','Wyjście z Kinkaku-ji i dojście do KOTO',null);
 // Oddzielamy dotarcie do recepcji od dojazdu z dworca.
 move('2027-05-03','13:15','13:20');
 text('2027-05-03','16:00','Wyjście z hotelu do Asakusy',null);
 routes['2027-05-03']['16:00'][0]='MIMARU Tokyo Akasaka';routes['2027-05-03']['16:00'][5][1]=[20,30];routes['2027-05-03']['16:00'][5][3]='Od hotelu do okolic Kaminarimon, łącznie z dojściem do stacji Akasaka. Przy późniejszym dotarciu skróćcie spacer; u organizatora sumo bądźcie o 17:40.';
 move('2027-05-03','17:00','17:10');
 at('2027-05-03','17:10')[2]=at('2027-05-03','17:10')[2].replace('czyli wtedy, gdy dojeżdżacie','czyli przed planowanym dotarciem');
 // Shibuya: kasa i dojście do PARCO nie mieszczą się w samym spacerze z Cat Street.
 move('2027-05-04','14:30','15:00');
 at('2027-05-04','14:00')[2]+=' Około 14:20-14:30 dotarcie do Scramble Square. Do około 14:40 kasa, następnie 15-20 minut pieszo do PARCO. Gdy kasa trwa dłużej, skracamy lub pomijamy Pokémon Center, chroniąc przerwę.';
 at('2027-05-04','15:00')[2]='Krótka wizyta do około 15:30; następnie 10-15 minut dojścia do Miyashita Park. '+at('2027-05-04','15:00')[2];
 // Hakone 6-7 maja pozostaje; godziny nie są potwierdzeniem zakupu usług.
 add('2027-05-06','{{metrohakone.odj}}',['{{metrohakone.przyj}}','Przyjazd: Hakone-Yumoto','Dojście do kolejnego peronu 5-10 minut. Na przesiadkę do planowanego kursu 12:05 zostaje 17 minut; bez zakupów, nadawania bagażu i lunchu.']);
 routes['2027-05-06']['{{metrohakone.odj}}'][5][1]=[0,0];routes['2027-05-06']['{{metrohakone.odj}}'][5][3]='Czas jazdy do Hakone-Yumoto. Przyjazd i dojście do przesiadki są osobnym krokiem. Rozkład na dzień podróży do potwierdzenia.';
 move('2027-05-06','13:20','13:45');
 text('2027-05-06','13:45','Dotarcie do Ōwakudani; krótka wizyta i posiłek','Planowane dotarcie około 13:35-13:55 przy wyjściu z Hakone-Yumoto o 12:05. Widoki i prosty posiłek łącznie około 40-60 minut. Kupcie jedzenie przed wyjazdem z Tokio; nie czekajcie na stolik dla siedmiu osób. Przy kolejkach skracamy postój, aby o 14:40 rozpocząć zjazd. Jeśli zakłócenia są duże, dojazd do hotelu uzgodnijcie z recepcją.');
 routes['2027-05-06']['12:05'][5][0]=[65,65];routes['2027-05-06']['12:05'][5][3]='Przez Gōrę i Sōunzan. Dojścia i oczekiwanie uwzględnione w sumie. Duże kolejki mogą dodać 30-60 min lub więcej; skróćcie postój w Ōwakudani zamiast opóźniać meldunek.';
 routes['2027-05-06']['14:40'][5][0]=[30,30];
 routeMove('2027-05-06','15:30','15:20');
 routes['2027-05-06']['15:20'][6]={departure:'15:20-15:35',arrival:'15:25-15:45'};
 add('2027-05-06','14:40',['15:20','Dotarcie do Tōgendai i dojście do Hanaori','Wyjście ze stacji orientacyjnie 15:20-15:35, następnie 5-10 minut pieszo. To przedział dotarcia, nie sztywna godzina startu spaceru.']);
 move('2027-05-06','15:45','15:55');move('2027-05-06','15:30','15:45');
 at('2027-05-06','15:45')[2]='Dotarcie do recepcji około 15:25-15:45; na meldunek i wejście do pokoju rezerwujemy czas do około 16:00. '+at('2027-05-06','15:45')[2];
 at('2027-05-06','15:55')[2]='Potwierdzenie telefoniczne przed 16:00, jeśli jeszcze jesteście w drodze; nie uzależniajcie go od zakończenia meldunku. '+at('2027-05-06','15:55')[2];
 move('2027-05-06','16:30','17:00');at('2027-05-06','17:00')[2]=at('2027-05-06','17:00')[2].replaceAll('16:30','17:00')+' Godzina 17:00 jest propozycją do rezerwacji, nie potwierdzonym terminem. Przy braku dostępności wybierzcie wolny termin pasujący do kolacji albo wannę w pokoju.';
 day('2027-05-06').brief.end='około 20:30';
 day('2027-05-06').brief.focus='Dotrzeć do Hanaori na meldunek około 15:30-16:00 i odpocząć.';
 day('2027-05-06').brief.must='Nocleg i kolacja w Hanaori; meldunek około 15:30-16:00.';
 day('2027-05-06').tips.push('Orientacyjne czasy jazdy: Hakone-Yumoto → Gōra 40 min, do Sōunzan 10 min, do Ōwakudani 15 min, dalej do Tōgendai 30 min. Do tego dojścia i kolejki. Źródło: <a href="https://www.hakonenavi.jp/international/en/transportation/hakone-ropeway" target="_blank" rel="noopener">Hakone Navi</a>, sprawdzone 3.12.2026.');
 text('2027-05-07','{{kodama.przyj}}','Przyjazd: Shinagawa; dojście i przesiadka na NEX',null);
 add('2027-05-07','{{nex0705.odj}}',['{{nex0705.przyj}}','Przyjazd: stacja Narita Airport Terminal 1','Dojście do hali odlotów około 10-15 minut; dotarcie około 14:07-14:12.']);
 routes['2027-05-07']['{{nex0705.odj}}'][5][1]=[0,0];routes['2027-05-07']['{{nex0705.odj}}'][5][3]='Czas jazdy do stacji Terminalu 1. Dojście do hali odlotów jest w kolejnym kroku, bez ponownego doliczania jazdy.';
 move('2027-05-07','14:00','14:15');text('2027-05-07','14:15','Dotarcie do hali odlotów; formalności przed lotem',null);
 // Spokojne posiłki i zwiedzanie: nie finansujemy transportu czasem odpoczynku.
 at('2027-04-28','17:30')[2]=at('2027-04-28','17:30')[2].replace('około 18:15','około 18:05-18:30');
 move('2027-04-28','08:30','08:00');day('2027-04-28').brief.start='08:00 śniadanie';
 at('2027-04-28','12:00')[2]='Spokojny lunch i powrót do hotelu. W planie podstawowym nie dokładamy Luwru ani pałacu: meczet wystarcza przed nocnym lotem. Ewentualna zamiana programu wymaga osobnego przeliczenia dojazdów i zachowania odpoczynku.';
 day('2027-04-28').chips=['Meczet bez pośpiechu','Lunch i odpoczynek','Lot {{lot.auh.odlot}}'];
 day('2027-04-28').lead='Wielki Meczet, spokojny lunch i odpoczynek przed nocnym lotem. Bez dokładania muzeum do tego samego dnia.';
 move('2027-04-30','13:00','13:15');day('2027-04-30').brief.must='Lunch 12:00-13:00, potem dojście do hotelu i odpoczynek 13:15-15:15. Kiyomizu pozostaje opcją.';
 at('2027-04-30','12:00')[2]+=' Rezerwujemy godzinę na posiłek i około 15 minut na powrót do pokoju. Przy kolejce nie czekamy: wybieramy inny lokal, aby zachować pełną sjestę.';
 at('2027-04-30','18:00')[2]='Krótki spacer przy Yasaka i publicznymi ulicami Gion w stronę restauracji. Bez dodatkowej herbaciarni przed kolacją o 18:30. Uszanujcie zakazy fotografowania i prywatne uliczki; nie zatrzymujcie maiko.';
 // Nara: godzina więcej na miejscu, bez dodatkowych atrakcji.
 move('2027-05-01','11:15','11:40');move('2027-05-01','13:45','14:15');
 move('2027-05-01','15:30','16:35');move('2027-05-01','14:30','15:30');
 at('2027-05-01','10:45')[2]=at('2027-05-01','10:45')[2].replace('do około 11:10','do około 11:25');
 at('2027-05-01','11:40')[2]='Około godziny na dojście przez Nandaimon i obejrzenie Wielkiego Buddy. Zakończcie wizytę około 12:35-12:40; do pasażu Higashimuki jest 20-25 minut pieszo. Przy kolejce skróćcie wnętrze zamiast lunchu. Nigatsu-dō lub Kasuga Taisha tylko zamiast innego punktu i po osobnym uzgodnieniu późniejszego powrotu; nie dokładamy ich do planu podstawowego.';
 at('2027-05-01','{{nara.lunch}}')[2]+=' Spokojny posiłek 13:00-14:15, z zapasem na znalezienie miejsc i płatność.';
 at('2027-05-01','14:15')[2]='Mochi w Nakatanidō tylko bez długiej kolejki. Potem swobodny spacer przy pasażu, toaleta i dojście na stację z zapasem. Nie czekamy na pokaz ubijania mochi; można zamiast niego usiąść przy napoju.';
 at('2027-05-01','15:30')[2]='Orientacyjny pociąg Kintetsu około 15:30, kurs wybieramy według rozkładu. Hotel około 16:20-16:35. Nie jest to kupiony pociąg ani sztywna godzina powrotu.';
 day('2027-05-01').brief.end='około 16:35 w Kioto';day('2027-05-01').brief.cut='Pokaz mochi i kolejki. Nigatsu-dō i Kasuga Taisha poza planem podstawowym; chronimy spokojny lunch.';
 day('2027-05-01').chips=['Start 09:15','Spokojny park i Wielki Budda','Hotel około 16:35'];
 day('2027-05-01').lead='Wycieczka z Kioto: park z jeleniami, Wielki Budda i spokojny lunch przy pasażu. Wracamy po południu do tego samego hotelu; bez dokładania kolejnych świątyń.';
 day('2027-05-01').more=[['Jeśli chcecie Nigatsu-dō lub Kasuga Taisha','Wybierzcie jedno zamiast części programu albo uzgodnijcie późniejszy powrót. Nie skracamy lunchu ani nie traktujemy dodatkowej świątyni jako obowiązku.']];
 at('2027-05-02','12:45')[2]='Lunch na siedząco około 12:45-14:00, w okolicy KOTO. Jeśli wybieracie lokal dalej, doliczcie dojazd i przesuńcie opcjonalne popołudnie. Nie skracamy posiłku dla zakupów.';
 move('2027-05-02','13:45','14:00');
 at('2027-05-03','17:10')[2]='Tylko krótki przystanek przy Kaminarimon i dojście na pokaz, u organizatora o 17:40. Nie próbujemy zwiedzić całego Nakamise i dziedzińca w pół godziny. Przy późniejszym dotarciu idźcie prosto do klubu. Wnętrza Sensō-ji są poza tym programem. Sumo z kolacją pozostaje głównym punktem wieczoru.';
 at('2027-05-03','20:15')[2]='Po pokazie wracamy do hotelu, bez dodatkowego spaceru po świątyni. W hotelu około 21:15-21:30.';
 // Shibuya: PARCO po drodze, kasa Sky dopiero przed wejściem, bez powrotów przez dzielnicę.
 move('2027-05-04','14:00','14:15');move('2027-05-04','15:00','14:45');
 at('2027-05-04','11:00')[2]='Wybierzcie dwa sklepy spośród Supreme, Stüssy, BAPE i Palace w okolicy Cat Street. Dziś bez trzeciego i czwartego sklepu. Przy kolejce ponad 15 minut pomijamy sklep. O 12:45 kończymy zakupy i idziemy do uzgodnionego lokalu; wspólny lunch o 13:00. Rodziny mogą rozdzielić się na zakupy i kawiarnię, z ustaloną zbiórką.';
 at('2027-05-04','13:00')[2]='Spokojny wspólny lunch 13:00-14:15. Zarezerwujcie stolik albo wybierzcie lokal z dużymi stołami; nie czekamy na słynny mały bar. Godzina zakończenia obejmuje płatność i toaletę.';
 text('2027-05-04','14:15','Spacer: Cat Street → Shibuya PARCO','Około 20-30 minut bez zakupowych przystanków. W wariancie bez Café idziemy prosto do Pokémon Center, bez wcześniejszego objazdu przez kasę Sky. Z potwierdzonym Café zamiast sklepu dłuższa przerwa.');
 routes['2027-05-04']['14:15'][1]='Shibuya PARCO';routes['2027-05-04']['14:15'][3]='Jedyna wizyta Pokémon w wariancie bez Café; inaczej czas wolny';routes['2027-05-04']['14:15'][4]=[2,3];routes['2027-05-04']['14:15'][5][3]='Od Cat Street do PARCO, z dojściem na piętro sklepu. Bez kolejki do Pokémon Center.';
 at('2027-05-04','14:45')[2]='45 minut na jedyną wizytę Pokémon, do około 15:30, następnie 10-15 minut do Miyashita Park. Ten punkt tylko bez rezerwacji Pokémon Café na jutro. Jeśli sklep wydaje bilety godzinowe, wybierzcie wejście pozwalające skończyć do 15:30; bez takiej możliwości nie czekamy kosztem odpoczynku. Z rezerwacją Café ten punkt wypada.';
 text('2027-05-04','17:00','Dotarcie do Shibuya Sky i kasa',null);
 at('2027-05-04','17:00')[2]='Po odpoczynku 15:45-16:45 przejdźcie do Scramble Square; cel: 14. piętro około 17:00. Kupcie bilet Martyny i zostawcie czas na toaletę oraz wejście na slot. Bez Hachikō i dodatkowych zakupów. Jeśli kolejka do kasy nie pozwala zdążyć, poproście obsługę o rozwiązanie przed godziną wejścia; nie zakładamy automatycznej zmiany biletu.';
 day('2027-05-04').brief.must='Lunch 13:00-14:15 i odpoczynek 15:45-16:45. Shibuya Sky zgodnie z kupionym slotem.';
 day('2027-05-04').brief.cut='Meiji, dodatkowe sklepy i Hachikō. Pokémon Center tylko w wariancie bez Café, bez kolejki zabierającej odpoczynek.';
 day('2027-05-04').lead='Dwa wybrane sklepy w Harajuku, spokojny lunch, Pokémon Center w wariancie bez Café i panorama Tokio. Godzina odpoczynku jest stałą częścią dnia.';
 day('2027-05-04').chips=['Start 10:15','Tylko dwa sklepy','Lunch 75 min i godzina odpoczynku'];
 // Wariant urodzinowy z teamLab ma późniejszy lunch i powrót.
 at('2027-05-05','12:30')[2]+=' W wariancie teamLab na lunch około 14:00-15:00 zostaje pełna godzina, potem dojazd do hotelu.';
 at('2027-05-05','15:00')[2]='Wariant Café: odpoczynek od około 15:00. Wariant teamLab: po lunchu i dojeździe odpoczynek dopiero około 15:45-16:00. Bez Akihabary i dodatkowego wyjścia przed pakowaniem o 17:00. Kolacja urodzinowa o 18:30 pozostaje stałym punktem.';
 at('2027-05-06','08:00')[2]+=' Przygotujcie też gotowy lunch do zabrania; po drodze nie będzie czasu na szukanie restauracji.';
 at('2027-05-06','{{metrohakone.odj}}')[2]+=' W czasie jazdy zjedzcie przygotowany lunch, jeśli pozwalają zasady i warunki na pokładzie; bez gorących, intensywnie pachnących potraw. Jeśli nie, zjedzcie po przyjeździe w dozwolonym miejscu na siedząco, wybierzcie późniejszą kolej górską i skróćcie postój w Ōwakudani.';
 text('2027-05-06','13:45','Dotarcie do Ōwakudani i spokojne oglądanie widoków','Przyjazd około 13:35-13:55; do rozpoczęcia zjazdu o 14:40 jest około 45-65 minut na widoki, toaletę i ewentualnie małą przekąskę. Główny lunch przygotowany wcześniej jemy podczas dojazdu, jeśli można. Nie szukamy tu restauracji dla siedmiu osób. Przy kolejkach skracamy postój, chroniąc meldunek i odpoczynek w Hanaori.');
 at('2027-05-06','17:00')[2]=at('2027-05-06','17:00')[2].replace('około 17:00 kąpiel kończy się','kąpiel o 17:00 kończy się około 17:40');
 at('2027-05-07','{{kodama.przyj}}')[2]='Na przesiadkę do NEX jest 70 minut: minimum 30 minut zostawiamy na przejście, bramki i toalety. Z pozostałego zapasu kupujemy jedzenie na wynos, bez restauracji z obsługą. Spokojniejszy posiłek na lotnisku po odprawie i kontroli, jeśli zostanie czas przed boardingiem.';

 // Instrukcja dojazdu: te same opisy trafiają na stronę, wydruk i pokaz.
 day('2027-05-06').lead='Jedziemy z Tokio do Hanaori nad jeziorem Ashi. Przy dobrej pogodzie po drodze oglądamy Ōwakudani; przy zmęczeniu wybieramy prostszy dojazd do hotelu.';
 at('2027-05-06','09:15')[2]='Z MIMARU Tokyo Akasaka idziemy na stację Akasaka. Wsiadamy w linię Chiyoda w kierunku Yoyogi-uehara, jedziemy dwie stacje przez Nogizaka do Omotesandō. Całość z dojściami i znalezieniem peronu: około 25-40 minut. Na Omotesandō szukamy oznaczeń zarezerwowanego Metro Hakone i numeru wagonu; docelowo jesteśmy gotowi około 9:50. Nie jedziemy do Shinjuku, chyba że przy zakupie wybierzemy tamtejszy wariant Romancecara. Cała siódemka ma bilety pod ręką; liczymy osoby przed każdą przesiadką.';
 at('2027-05-06','{{metrohakone.przyj}}')[2]='Hakone-Yumoto to dopiero początek części górskiej, nie stacja przy hotelu. Wysiadamy z Romancecara i kierujemy się za oznaczeniami Hakone Tozan Train / Gōra. Dojście między peronami szacujemy na 5-10 minut; numer peronu sprawdzamy na tablicy. Na planowany kurs 12:05 mamy 17 minut: bez zakupów i bez nadawania bagażu. Jeśli nie zdążymy, bierzemy kolejny pociąg i skracamy Ōwakudani. Tutaj można też świadomie wybrać prostszy wariant autobusem T do Tōgendai.';
 at('2027-05-06','12:05')[1]='Trzy etapy pod górę: pociąg → kolejka szynowa → gondola';
 at('2027-05-06','12:05')[2]='1. Hakone-Yumoto → Gōra: pociąg górski Hakone Tozan Train, około 40 minut. 2. W Gōrze przesiadamy się na Hakone Tozan Cable Car do Sōunzan: około 10 minut jazdy. To kolejka szynowa, jeszcze nie gondola. 3. W Sōunzan idziemy do Hakone Ropeway i wsiadamy w gondolę do Ōwakudani: około 15 minut jazdy. Między wyjściem z kolejki szynowej a wejściem na gondole jest około 2 minut pieszo, ale dla siedmiu osób z bagażami zostawiamy dodatkowy zapas. Same przejazdy to około 65 minut; dojścia, oczekiwanie i kolejki zwiększają całość do około 90-110 minut, a przy tłoku dłużej. Przyjazd do Ōwakudani planujemy około 13:35-13:55. Wszystkie bagaże jedziemy z nami, jeśli nie ustalimy wcześniej osobnej usługi przewozu. Nie zostawiamy ich w szafkach w Yumoto, bo nie wracamy tam tego dnia.';
 at('2027-05-06','14:40')[2]='Po zwiedzaniu Ōwakudani wracamy do Hakone Ropeway. Wybieramy kierunek Ubako / Tōgendai, nie powrót do Sōunzan. Przejazd do Tōgendai przez Ubako trwa około 30 minut; sposób przejścia lub pozostania w gondoli wskazuje obsługa. Z oczekiwaniem i wyjściem liczymy około 40-55 minut. Nie wsiadamy na statek: Hanaori jest przy tej stronie jeziora.';
 at('2027-05-06','15:20')[2]='Po wyjściu ze stacji Tōgendai kierujemy się pieszo do głównego wejścia Hakone Ashinoko Hanaori (箱根・芦ノ湖 はなをり). Dla grupy z plecakami zostawiamy 5-10 minut. Nie wybieramy portów Moto-Hakone ani Hakone-machi po drugiej stronie jeziora. W mapie ustawiamy tryb pieszy i hotel jako cel; nie kierunek do rejsu. Dotarcie do recepcji około 15:25-15:45; meldunek i wejście do pokoju do około 16:00. <a href="https://www.google.com/maps/dir/?api=1&origin=Togendai+Station+Hakone&destination=Hakone+Ashinoko+Hanaori&travelmode=walking" target="_blank" rel="noopener">Otwórz ostatni spacer: Tōgendai → Hanaori</a>.';
 day('2027-05-06').brief.check+=' Trasa widokowa: Akasaka → Omotesandō → Hakone-Yumoto → Gōra → Sōunzan → Ōwakudani → Tōgendai → Hanaori. To około 6-7 godzin od wyjścia z hotelu w Tokio do meldunku, razem ze zwiedzaniem i zapasami, nie samej jazdy.';
 day('2027-05-06').tips.unshift('Prostszy dojazd bez części górskiej: po Romancecarze w Hakone-Yumoto wybierzcie autobus Hakone Tozan Bus linii T z tablicą Tōgendai (桃源台). Według operatora jazda trwa około 40-46 minut; do planu przyjmijcie 45-60 minut plus oczekiwanie i możliwe korki, następnie 5-10 minut pieszo do Hanaori. Nie wybierajcie autobusu do Moto-Hakone. Numer stanowiska i rozkład sprawdźcie na miejscu. Wariant dobry przy zmęczeniu lub niedziałającej gondoli, ale tylko przy potwierdzonym kursowaniu autobusów i bezpiecznych drogach. Wcześniejszy przyjazd nie gwarantuje wcześniejszego meldunku. <a href="https://www.hakonenavi.jp/international/en/spot/506" target="_blank" rel="noopener">Dojazd do Tōgendai według operatora</a>.');
 day('2027-05-06').tips.push('Bilety: Metro Hakone wymaga osobnego miejsca/dopłaty za ekspres oraz właściwego biletu na przejazd. Odpowiedni Hakone Free Pass obejmuje lokalny pociąg, kolejkę szynową, gondole i objęte nim autobusy, lecz nie zastępuje dopłaty Romancecar. Wariant przepustki dobierzcie przy zakupie. Godziny 10:18, 11:48 i 12:05 pozostają planem do potwierdzenia w rozkładzie na 2027. <a href="https://www.hakonenavi.jp/international/en/transportation/hakone-ropeway" target="_blank" rel="noopener">Czasy gondoli i przesiadki</a>; <a href="https://ashinoko-hanaori.orixhotelsandresorts.com/access/" target="_blank" rel="noopener">Oficjalny dojazd do hotelu</a>.');
 routes['2027-05-06']['12:05'][3]='Do Ōwakudani przez Gōrę (pociąg) i Sōunzan (kolejka szynowa), potem gondola';
 routes['2027-05-06']['14:40'][3]='Gondola przez Ubako do Tōgendai; bez rejsu';
 routes['2027-05-06']['15:20'][3]='5-10 minut pieszo do recepcji Hanaori, z bagażami';

}
