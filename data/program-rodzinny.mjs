// Po korektach czasu podróży ujednolicamy program, mapy, wydruki i prezentację.
import {ITAMAE} from './warianty.mjs';
export function programRodzinny({DAYS,STEPX,GEO,DAYRAIN,DAYCROWD},routes){
 const day=date=>DAYS.find(d=>d.date===date);
 const pins=(d,items)=>{for(const [time,map] of Object.entries(items))STEPX[d.date][time]={map}};
 const ky=day('2027-04-30'),n=day('2027-05-01'),k=day('2027-05-02'),a=day('2027-05-03'),s=day('2027-05-04'),b=day('2027-05-05');
 const at=(d,time)=>d.tl.find(x=>x[0]===time);
 const swap=(obj,from,to)=>{obj[to]=obj[from];delete obj[from]};
 const kr=routes[ky.date],kp=STEPX[ky.date];
 ky.title='Kiyomizu-dera, Fushimi Inari i spacer do Gion';
 ky.level='r';
 ky.lead='Rano taras Kiyomizu-dera i czerwone bramy Fushimi Inari. Po ramenie i odpoczynku spacer przez Sannenzakę i Ninenzakę do pagody Yasaka i Gion.';
 ky.chips=['Wyjazd 07:15','Dwie świątynie','Spacer od 16:00'];
 ky.brief={start:'07:15 z hotelu',end:'około 20:30',focus:'Kiyomizu-dera i Fushimi Inari przed południem.',must:'Taras świątyni, bramy torii, pagoda Yasaka i kolacja w Gion.',cut:'Dłuższy spacer w górę Fushimi i zakupy.',check:'Okamoto Yasaka Jinja • rezerwacja dla siedmiu osób 30.04 o 15:00 pozostaje aktywna. Dopiero po opłaceniu KOTO anulujcie ją e-mailem i zachowajcie potwierdzenie. Spacer jest planem po anulowaniu.'};
 ky.tl=[
 ['07:15','Dwie taksówki pod Kiyomizu-dera','Po śniadaniu jedziemy do Gojōzaka. Ostatni odcinek prowadzi pieszo pod górę.'],
 ['08:00','Kiyomizu-dera','Wejście do głównego pawilonu, drewniany taras i widok od strony Okuno-in. O 08:45 ruszamy w dół do taksówek.'],
 ['09:00','Powrót na Kyoto Station','Jedziemy po karty IC i na pociąg JR. Przy kolejce do kasy kupujemy bilety jednorazowe.'],
 ...ky.tl.slice(0,5),
 ['13:15','Odpoczynek w hotelu','Do 15:30 mamy czas na odpoczynek po porannym zwiedzaniu.','bufor'],
 ['15:30','Przejazd do Higashiyamy','Dwie taksówki z hotelu w okolice Gojōzaka. Ostatni odcinek przechodzimy pieszo. Przy korkach skracamy zakupy.'],
 ['16:00','Sannenzaka i Ninenzaka','Schodzimy zabytkowymi uliczkami w stronę pagody. Zatrzymujemy się na zdjęcia i przekąskę. Przy tłoku spotykamy się u dołu schodów.'],
 ['17:00','Pagoda Yasaka i spacer do Gion','Oglądamy pagodę Hōkan-ji z ulicy, potem idziemy w kierunku Yasaka Jinja.'],
 ...ky.tl.slice(-3)];
 at(ky,'09:30')[1]='Zakup kart IC na Kyoto Station';
 at(ky,'10:20')[2]=at(ky,'10:20')[2].replace(' bez pobudki o świcie','');
 ky.facts[0][0]='Dużo chodzenia i podejście do świątyni';
 DAYCROWD[ky.date]='Pierwszy poranek po locie. Przy opóźnieniu skróćcie pętlę pod bramami Fushimi Inari, żeby zachować odpoczynek przed spacerem.';
 ky.tips=ky.tips.filter((_,i)=>[0,4,5].includes(i));
 DAYRAIN[ky.date]='Przy lekkim deszczu skracamy spacer i omijamy śliskie schody. Przy ulewie zamiast spaceru po schodach wybieramy kryte pasaże.';
 swap(kp,'15:30','07:15');swap(kp,'16:30','08:00');delete kp['17:15'];
 pins(ky,{'09:00':'Kyoto Station','15:30':'Gojozaka Kyoto','16:00':'Sannenzaka Kyoto','17:00':'Hokanji Yasaka Pagoda Kyoto'});
 delete kr['15:30'];delete kr['17:15'];
 const kg=GEO[ky.date];GEO[ky.date]=[[...kg[2].slice(0,2),'Kiyomizu-dera • poranny taras'],kg[1],kg[0],kg[1],[34.9971,135.7814,'16:00 • Sannenzaka','Sannenzaka Kyoto'],[34.9981,135.78084,'Ninenzaka','Ninenzaka Kyoto'],[34.99855,135.77925,'17:00 • Pagoda Yasaka','Hokanji Yasaka Pagoda Kyoto'],kg[4]];
 kr['09:50'][4]=[1,2];kr['11:35'][4]=[2,1];kr['20:00'][4]=[7,1];
 n.title='Aoniyoshi do Nary, jelenie i Wielki Budda';
 n.lead='Do Nary jedziemy pociągiem turystycznym. Po spacerze wśród jeleni wchodzimy do pawilonu Wielkiego Buddy. Wracamy zwykłym ekspresem Kintetsu.';
 n.chips=['10:15 z hotelu','Aoniyoshi • cel 10:55','Tōdai-ji'];
 n.brief={start:'10:15 z hotelu',end:'około 16:35',focus:'Aoniyoshi i Wielki Budda w Tōdai-ji.',must:'Bilety na przejazd, spacer przez park i wejście do pawilonu.',cut:'Mochi i dodatkowe postoje przy jeleniach.',check:'10:55–11:31 według obecnego rozkładu sobotniego. Zakup 1 kwietnia o 03:30 PL (10:30 JST). Potwierdźcie rozkład na 1 maja 2027. W razie braku biletów zwykły ekspres około 10:30.'};
 n.tl=[['10:15','Na perony Kintetsu w Kioto','Wychodzimy z MIMARU. Przy bramkach sprawdzamy bilety obu rodzin.'],
 ['10:55','Aoniyoshi • Kioto → Kintetsu-Nara','Planowany przyjazd o 11:31. Do przejazdu potrzebne są opłata podstawowa i miejscówki z dopłatą.','rezerwacja','<a href="https://www.kintetsu.co.jp/foreign/english/aoniyoshi/">Rozkład i rezerwacje Kintetsu</a>. 1 kwietnia o 03:30 PL wybierzcie salon dla 3 osób i dwie pary miejsc Twin (3+2+2).'],
 ['11:45','Park Nara i jelenie','Idziemy przez park do bramy Nandaimon. Na zdjęcia zatrzymujemy się po drodze.'],
 ['12:30','Tōdai-ji i Wielki Budda','Wchodzimy do Daibutsuden. Na zwiedzanie przeznaczamy 50 minut. O 13:20 ruszamy w stronę Higashimuki.'],
 ['13:50','Lunch przy pasażu Higashimuki','Wybieramy lokal bez kolejki blisko stacji. W razie potrzeby zajmujemy dwa stoliki.'],
 ['14:50','Mochi w Nakatanidō','Tylko bez kolejki. O 15:05 idziemy na pociąg.','opcja'],...n.tl.slice(-2)];
 n.tips=n.tips.slice(1);n.more=[];DAYCROWD[n.date]='Golden Week. Idziemy prosto do Tōdai-ji, jeśli park jest zatłoczony.';
 DAYRAIN[n.date]='W deszczu skracamy pobyt w parku i kierujemy się do krytego pawilonu Wielkiego Buddy.';
 const nr=routes[n.date];swap(nr,'09:15','10:15');delete nr['09:35'];
 nr['10:55']=['Kintetsu Kyoto Station','Kintetsu-Nara Station','Aoniyoshi','Przejazd z rezerwacją',[0,1],[[36,36],[0,0],[0,0],'Czas od odjazdu do przyjazdu według obecnego rozkładu sobotniego.']];
 STEPX[n.date]={};pins(n,{'10:15':'Kintetsu Kyoto Station','11:45':'Nara Park','12:30':'Todai-ji Daibutsuden','13:50':'Higashimuki Nara','14:50':'Nakatanidou','15:30':'Kintetsu-Nara Station'});
 k.title='Złoty Pawilon, kimona w KOTO i ikebana';
 k.lead='O 11:20 cała siódemka ma być w KOTO na przebieranie. Po ceremonii i lunchu dzielimy się na dwie grupy.';
 k.chips=['Start 08:15','KOTO • przybycie 11:20','Kinse • czekamy na odpowiedź'];
 Object.assign(k.brief,{must:'KOTO o 11:20. Po ceremonii przebranie, lunch i wyjazd trójki o 14:00, jeśli Kinse potwierdzi zajęcia.',cut:'Przy opóźnieniu skracamy przerwę przy pawilonie i rezygnujemy z dodatkowych zakupów.',check:'KOTO przyjęło rezerwację dla 7 osób. Do opłacenia kartą z góry. Kinse • zapytanie wysłane. O 23:59 JST mija termin bezpłatnego anulowania Hanaori.'});
 pins(k,{'11:20':'Tea Ceremony Koto Kyoto'});
 at(k,'14:00')[2]='Asia, Marcin i Martyna jadą taksówką na ikebanę. Pozostała czwórka może przejść do Kinugasy i obejrzeć ogród skalny Ryōan-ji około 15:00. Powrót taksówką około 16:00.';
 k.tips.push('Czwórka bez warsztatów może też wrócić prosto do hotelu. Spotkanie wszystkich przed kolacją.');
 a.title='Do Tokio, Sensō-ji i pokaz sumo';
 a.lead='Po przyjeździe zostawiamy bagaże w Akasace. Po lunchu ruszamy do Asakusy, żeby zdążyć do głównego pawilonu przed zamknięciem.';
 a.chips=['Nozomi {{n6.odj}}','Sensō-ji o 16:00','Sumo o {{sumo.start}}'];
 Object.assign(a.brief,{focus:'Sensō-ji z wejściem do głównego pawilonu i wieczór sumo.',must:'O 14:30 wyjście z hotelu. Wejście do świątyni przed 17:00. W klubie o 17:40.',cut:'Zakupy na Nakamise. Przy opóźnieniu najpierw pawilon.',check:'Potwierdźcie z MIMARU możliwość przechowania walizek i późniejszego meldunku. Sprawdźcie godzinę zamknięcia głównego pawilonu.'});
 a.tl=[...a.tl.slice(0,5),['14:30','Metro do Asakusy','Meldunek po powrocie z sumo. Zostawiamy do 70 minut na dojazd.'],
 ['15:40','Kaminarimon i Nakamise','Przechodzimy pod czerwonym lampionem i idziemy aleją do bramy Hōzōmon. Zakupy dopiero po świątyni.'],
 ['16:00','Sensō-ji • główny pawilon i dziedziniec','Najpierw główny pawilon, potem kadzielnica i widok na pagodę. Pawilon obecnie zamyka się o 17:00.'],
 ['16:55','Nakamise i dojście do klubu sumo','Krótka przerwa na przekąski, jeśli czas pozwoli. W klubie spotykamy się najpóźniej o 17:40.'],...a.tl.slice(-2)];
 at(a,'20:15')[2]='Powrót do MIMARU Tokyo Akasaka, odbiór bagaży i meldunek.';
 a.tips=a.tips.filter(t=>!t.includes('zamkniętego wnętrza'));
 DAYRAIN[a.date]='Najpierw główny pawilon, później krótki spacer pod zadaszeniami i dojście do klubu sumo.';
 DAYCROWD[a.date]='W świątecznym tłumie trzymamy się razem. Przy opóźnieniu omijamy stragany na Nakamise.';
 swap(routes[a.date],'16:00','14:30');swap(STEPX[a.date],'17:10','15:40');pins(a,{'16:00':'Senso-ji Main Hall','16:55':'Asakusa Sumo Club'});
 s.title='Harajuku i Shibuya Sky dla wszystkich';
 s.lead='Marcel z dorosłym na zakupach, pozostała piątka w Meiji Jingū. O 12:45 spotykamy się przy stacji Omotesandō. Po lunchu mamy czas wolny w Shibui.';
 s.chips=['Dwie trasy rano','Czas wolny w Shibui','Shibuya Sky × 7'];
 s.brief={start:'09:50 Marcel z dorosłym, 10:15 pozostali',end:'około 20:30',focus:'Shibuya Crossing, Hachikō i panorama dla wszystkich.',must:'Lunch obowiązkowy, restauracja dowolna. Wyjście do 14:30. Przy kasie Shibuya Sky o 17:00.',cut:'Najpierw KINTAN i dodatkowe sklepy. Lunch zostaje.',check:'Godzina tarasu według kupionych biletów.'};
 s.tl=[
 ['09:50','Marcel z dorosłym • metro do Harajuku','Jedziemy prosto do Harajuku. Przed rozdzieleniem grup ustalamy wyjście ze stacji Omotesandō na spotkanie o 12:45.'],
 ['10:15','Pozostała piątka • Meiji Jingū','Metro do Harajuku, spacer pod torii i dziedziniec. W drodze na spotkanie odpoczynek przy Mori no Terrace.'],
 ['10:30','WEGO, Supreme, Stüssy i BAPE','Marcel wybiera dwa priorytety. WEGO o 10:30, Supreme od 11:00, potem Stüssy i BAPE, jeśli czas pozwoli. Maksymalnie 15 minut w kolejce.'],
 ['12:45','Spotkanie przy stacji Omotesandō','Uzgadniamy wspólne wyjście ze stacji. Jeśli któraś grupa jest opóźniona, od razu idziemy na prosty lunch w kierunku Shibuyi.'],
 ['13:00','Lunch • KINTAN tylko bez kolizji','Omotesando Yakiniku KINTAN wyłącznie przy dostępnym stoliku dla siedmiu, bez czekania i z wyjściem do 14:30. Jeśli trzeba czekać, wybieramy inny lokal po drodze do Shibuyi.','opcja'],
 ['14:30','Spacer do Shibuyi','Idziemy z Omotesandō w stronę Shibuya Center Gai. Na spacer mamy około 30 minut.'],
 ['15:00','Czas wolny i odpoczynek w Shibui','Do 16:15 mamy czas na spokojny spacer, napoje i odpoczynek. Przed rozejściem się ustalamy wspólne miejsce zbiórki przy Center Gai.','bufor'],

 ['16:15','Spacer w stronę stacji Shibuya','Do skrzyżowania kierujemy się od strony Center Gai.'],
 ['16:30','Shibuya Crossing i pomnik Hachikō','Przechodzimy przez słynne skrzyżowanie w kierunku stacji. Zdjęcie przy Hachikō, potem przejście do Shibuya Scramble Square.'],
 ['17:00','Zbiórka na 14. piętrze Shibuya Scramble Square','Wszyscy razem. Sprawdźcie bilet dziecięcy, dostęp do dachu i przygotujcie się do wejścia.'],
 ...s.tl.slice(-2)];
 s.tips=s.tips.filter(t=>!t.startsWith('Zostajemy przy dwóch'));
 s.links=s.links.filter(l=>l.id!=='pokemon-shibuya');

 DAYCROWD[s.date]='Dzień Zieleni. Rezygnujemy z KINTAN, jeśli zabiera czas potrzebny na Shibuyę.';
 const sg=GEO[s.date];GEO[s.date]=[sg[0],sg[1],sg[2],[35.6595,139.7005,'Shibuya Crossing'],[35.6591,139.7006,'Hachikō'],[35.6585,139.7022,'Shibuya Sky']];
 STEPX[s.date]={};pins(s,{'09:50':'Harajuku Station','10:15':'Meiji Jingu','12:45':'Omotesando Station','13:00':'Omotesando Yakiniku KINTAN','16:15':'Shibuya Scramble Crossing','16:30':'Hachiko Statue Shibuya','17:00':'Shibuya Sky'});
 routes[s.date]={'14:30':['Omotesando Station Tokyo','Shibuya Center Gai Tokyo','Pieszo','Czas wolny w Shibui',[],[[0,0],[20,30],[0,0],'Przy większym tłoku skracamy czas wolny.']]};
 b.title='Urodziny Marcela • Pokémon Café, teamLab Borderless i opcjonalnie Shinjuku';
 b.lead+=' O 18:30 planujemy sushi w Itamae Akasaka. Jeśli skończymy kolację do 20:00, możemy pojechać do Shinjuku.';
 b.brief.end='około 20:00 lub 22:00 z Shinjuku';b.brief.cut+=' Jeśli kolacja się przedłuży, pomijamy Shinjuku i wracamy do hotelu.';
 at(b,'17:30')[2]='Po wyjściu z teamLab jedziemy do Itamae Sushi Akasaka przy stacji Akasaka-mitsuke. Cel na 18:15 • Taisuikan Bldg 1F, Akasaka 3-10-1.';
 at(b,'18:30')[1]='Kolacja urodzinowa Marcela • Itamae Sushi Akasaka';
 at(b,'18:30')[2]='Chcemy zamawiać nigiri z karty. Siedem miejsc obok siebie przy ladzie, z widokiem na pracę szefa, wymaga potwierdzenia. Budżet z napojami dla siódemki około 1 050 zł. Planujemy około 90 minut, do 20:00. Jeśli kolacja się przedłuży, pomijamy Shinjuku i wracamy do hotelu.';
 at(b,'18:30')[4]='Status 27.12.2026 • termin majowy jeszcze niedostępny w kalendarzu. Lokal podaje, że rezerwacje wymagają zestawu. Tabelog dla innej daty udostępniał same miejsca. Przed rezerwacją potwierdźcie zamawianie z karty i 7 sąsiednich miejsc przy ladzie. <a href="tel:+81366597288">+81 3 6659 7288</a> · <a href="https://itamae.co.jp/shop/akasaka/">Restauracja</a> · <a href="https://tabelog.com/en/tokyo/A1308/A130801/13269600/">Tabelog</a> · <a href="https://itamae.co.jp/menu/nigiri_teiban/">Nigiri ze zdjęciami</a>.';
 b.tips=b.tips.map(t=>t.replace('Dopuszczamy stoliki 4+3.', 'Na urodziny prosimy o siedem miejsc obok siebie.'));
 b.tips.push('<a href="https://www.hotpepper.jp/strJ004633511/course/">Hot Pepper • rezerwacja bez zestawu (席のみ予約)</a>. Wybór samych miejsc nie gwarantuje miejsc obok siebie przy ladzie. Potwierdźcie je bezpośrednio z lokalem.');
 b.tips.push('Pytanie do obsługi • 2027年5月5日（水・祝）18時30分に、大人4名と子ども3名で、職人さんが握る様子が見えるカウンター席を7名横並びで予約できますか？息子の13歳の誕生日です。コースではなく、当日お好みで注文したいです。予約はいつから可能でしょうか？');
 b.tl.push(['20:00','Opcjonalnie • metro z Akasaka-mitsuke do Shinjuku','Kierujemy się na wschodnią stronę stacji JR Shinjuku.'],
 ['20:40','Shinjuku nocą • kot 3D, neony i Godzilla','Zaczynamy od ekranu Cross Shinjuku Vision. Następnie spacer do Godzilla Road i zdjęcie głowy Godzilli z ulicy. Zostajemy razem na głównych ulicach.'],
 ['21:20','Powrót do Akasaki','Powrót metrem do hotelu około 22:00. Bagaże na jutro przygotowaliśmy rano.']);
 pins(b,{'17:30':ITAMAE,'18:30':ITAMAE,'20:00':'Shinjuku Station East Exit','20:40':'Cross Shinjuku Vision','21:20':'Shinjuku Station'});
 b.facts[0][0]='Muzeum i wieczorny spacer';
 b.tips.push('<a href="https://www.google.com/maps/dir/?api=1&origin=Cross+Shinjuku+Vision&destination=Godzilla+Head+Shinjuku&travelmode=walking">Trasa piesza od ekranu z kotem do Godzilli</a>. Jeśli kolacja się przedłuży, pomińcie Shinjuku.');
 const h=day('2027-05-06');
 h.tl.splice(1,0,['09:00','Bento i przekąski na drogę','Kupujemy lunch przed wyjściem na stację.']);
 at(h,'13:45')[1]='Ōwakudani • widoki i czarne jajka';
 at(h,'13:45')[2]+=' Czarne jajka tylko przy kolejce do 10 minut.';
}
