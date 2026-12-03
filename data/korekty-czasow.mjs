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
}
