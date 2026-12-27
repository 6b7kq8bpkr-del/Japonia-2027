import {TRIP} from './statusy.mjs';
// Agenda: dni (DAYS), punkty na mapie dnia (GEO), plan na deszcz (DAYRAIN) i uwagi o tłoku (DAYCROWD).
// Statusy kroków: lot, zarezerwowane, rezerwacja (do potwierdzenia), opcja, bufor.
// Krok osi czasu: [godzina, tytuł, opis „na miejscu”, status, „przed wyjazdem”]. Piąty element jest opcjonalny:
// to, co trzeba załatwić wcześniej (rezerwacje, terminy, ceny). Na stronie dnia zwija się pod opisem.
// STEPX: dodatki do kroku według daty i godziny wpisanej w osi czasu (także jako token):
// map = zapytanie do Google Maps, taxi = kartka dla kierowcy [po japońsku, dopisek po japońsku, po polsku].
const HOTEL_KIOTO = ['京都市南区東九条東山王町15-1','MIMARU京都STATION（京都駅 八条口）','Hotel MIMARU Kyoto Station, południowa strona dworca (Hachijō)'];
export const STEPX = {
  '2027-04-27':{'08:50':{map:'Lotnisko Chopina Warszawa, odloty'},'20:45':{map:'Grand Millennium Al Wahda, Abu Dhabi'}},
  '2027-04-28':{'09:30':{map:'Sheikh Zayed Grand Mosque, Abu Dhabi'},'17:30':{map:'Zayed International Airport, Abu Dhabi'}},
  '2027-04-29':{'{{nex2904.odj}}':{map:'Narita Airport Terminal 1 Station'},'15:25':{map:'Shinagawa Station Shinkansen'},'19:30':{map:'MIMARU Kyoto Station'}},
  '2027-04-30':{'09:30':{map:'Kyoto Station JR Central Gate'},'10:00':{map:'Fushimi Inari Taisha Romon Gate'},'11:30':{map:'Kyoto Ramen Koji'},
    '14:45':{map:'Gojozaka, Kyoto',taxi:['清水寺','五条坂','Kiyomizu-dera, podjazd od strony Gojōzaka']},
    '15:30':{map:'Kiyomizu-dera'},'16:30':{map:'Sannenzaka, Kyoto'},'17:30':{map:'Yasaka Shrine, Kyoto'},
    '20:00':{map:'MIMARU Kyoto Station',taxi:HOTEL_KIOTO}},
  '2027-05-01':{'09:15':{map:'Kintetsu Kyoto Station'},'10:30':{map:'Nara Park'},'11:15':{map:'Todai-ji Daibutsuden'},'{{nara.lunch}}':{map:'Higashimuki Shopping Street, Nara'},'13:45':{map:'Nakatanidou, Nara'},'14:30':{map:'Kintetsu-Nara Station'}},
  '2027-05-02':{'08:15':{map:'Kinkaku-ji',taxi:['金閣寺','鹿苑寺','Kinkaku-ji, Złoty Pawilon']},'{{kinkakuji.start}}':{map:'Kinkaku-ji'},'{{koto.start}}':{map:'Tea Ceremony Koto, Kyoto'},
    '15:00':{map:'Kinse Ryokan Kyoto'},'17:00':{map:'MIMARU Kyoto Station',taxi:HOTEL_KIOTO}},
  '2027-05-03':{'09:15':{map:'Kyoto Station Shinkansen Hachijo Gate'},'12:30':{map:'Akasaka Station, Chiyoda Line'},'13:15':{map:'MIMARU Tokyo Akasaka'},'17:00':{map:'Kaminarimon Gate, Asakusa'},'{{sumo.start}}':{map:'Asakusa Sumo Club'}},
  '2027-05-04':{'09:15':{map:'Meiji Jingu'},'11:00':{map:'Supreme Harajuku'},'14:00':{map:'Shibuya Scramble Square'},'14:30':{map:'Pokemon Center Shibuya'},'15:45':{map:'Miyashita Park'},'17:00':{map:'Shibuya Sky'}},
  '2027-05-05':{'11:15':{map:'Pokemon Center TOKYO DX'},'12:30':{map:'Pokemon Cafe Nihombashi Tokyo'},'15:00':{map:'teamLab Borderless Azabudai Hills'},'15:30':{map:'teamLab Borderless Azabudai Hills'}},
  '2027-05-06':{'{{metrohakone.odj}}':{map:'Omotesando Station, Chiyoda Line'},'12:05':{map:'Hakone-Yumoto Station'},'13:20':{map:'Owakudani Station'},'14:40':{map:'Togendai Station'},'15:30':{map:'Hakone Ashinoko Hanaori'}},
  '2027-05-07':{'09:00':{map:'Odawara Station',taxi:['小田原駅','西口（新幹線側）','Dworzec Odawara, wyjście zachodnie, od strony shinkansena']},'{{odawara.przyj}}':{map:'Odawara Station Shinkansen'},'{{kodama.przyj}}':{map:'Shinagawa Station'},'14:00':{map:'Narita Airport Terminal 1 Departures'}},
};
export const DAYRAIN = {
  '2027-04-27':'Przy opóźnionym locie uprzedźcie hotel. Po dotarciu tylko jedzenie i odpoczynek.',
  '2027-04-28':'Przy upale albo złym samopoczuciu skróćcie zwiedzanie do meczetu. Zachowajcie przerwę przed nocnym lotem.',
  '2027-04-29':'Sprawdzajcie informacje JR po wylądowaniu. Przy ryzyku spóźnienia właściciel konta SmartEX zmienia zagrożone rezerwacje przed odjazdem; poinformujcie hotel o późnym meldunku.',
  '2027-04-30':'Lekki deszcz: krótka dolna pętla Fushimi. Silny deszcz: zamiast Kiyomizu pałac Ninomaru w zamku Nijō (pod dachem) albo Nishiki i pasaż Teramachi; sjesta zostaje.',
  '2027-05-01':'Jelenie są w parku także w deszczu. Z parasolami skróćcie spacer i wejdźcie do Tōdai-ji, które jest pod dachem. Przy ulewie wróćcie wcześniej albo zamieńcie dzień na Nishiki i kryte pasaże w Kioto.',
  '2027-05-02':'Złoty Pawilon ogląda się z zewnątrz, więc przy ulewie skróćcie go do widoku znad stawu; KOTO jest pod dachem. Dojazdy taksówką. Po lunchu trójka jedzie na ikebanę, reszta może wrócić do hotelu.',
  '2027-05-03':'Krótka Asakusa z parasolem. Jeśli sumo jest zarezerwowane, zachowajcie dojazd na sesję i ograniczcie spacer.',
  '2027-05-04':'Sklepy i kawiarnia pozostają. Status dachu Shibuya Sky sprawdźcie u operatora; sama rezerwacja nie gwarantuje wejścia na otwarty taras. Nie kupujcie w ciemno drugiego punktu widokowego.',
  '2027-05-05':'Café i Borderless są pod dachem. W deszczu zrezygnujcie ze spaceru i wyjedźcie wcześniej na wspólną zbiórkę.',
  '2027-05-06':'Sprawdźcie kolejkę, statki i autobusy oddzielnie. Wiatr może zatrzymać także rejsy. Przy działających drogach jedźcie do hotelu autobusem według wskazówek recepcji; przy poważnych ostrzeżeniach potwierdźcie bezpieczny dojazd i wyjazd 7.05 z recepcją. Po terminie 2.05 o 23:59 JST rezygnacja może kosztować pełną cenę; nie anulujcie w założeniu darmowego zwrotu.',
  '2027-05-07':'Sprawdźcie drogi już 5.05, przed wjazdem 6.05, po południu 6.05 i rano 7.05. Przy poważnym ryzyku utraty dojazdu do lotniska rozważcie bezpieczny nocleg poza górami 6/7.05 z możliwą utratą opłaty Hanaori. Taksówka nie omija zamkniętej drogi. Chronimy lot, pomijamy zakupy i lunch.',
};
export const DAYCROWD = {
  '2027-04-29':'Dzień Shōwa i początek Golden Week. Miejscówki na shinkansen są kluczowe; zostawcie zapas na formalności na lotnisku.',
  '2027-04-30':'Kioto już w okresie Golden Week. Późniejszy start oznacza więcej ludzi, ale chroni sen po podróży; wybierajcie krótszą trasę.',
  '2027-05-01':'Sobota Golden Week. Park jest rozległy, ale okolice Tōdai-ji i pasaż przy stacji zapełniają się przed południem. Lokale są najpełniejsze między 12:30 a 13:30: wybierzcie ten z wolnymi stołami i nie stójcie w kolejce.',
  '2027-05-02':'Niedziela Golden Week. Przy Złotym Pawilonie tłum rośnie od około 10:00, dlatego wchodzimy wcześniej. Po herbacie najwyżej jedno miejsce; nie dokładamy Ryōan-ji tylko dlatego, że jest blisko.',
  '2027-05-03':'Święto Konstytucji. Pociąg i ewentualne sumo rezerwujcie z wyprzedzeniem. Obecność na miejscu nie gwarantuje biletu.',
  '2027-05-04':'Dzień Zieleni. To długi, intensywny dzień nawet z przerwą. Rano dwa wybrane sklepy streetwear wokół Cat Street, dwa kolejne tylko opcjonalnie, po południu bez kolejnych zakupów poza Pokémon Center w wariancie bez Café. Przy zmęczeniu skróćcie spacer, nie przerwę.',
  '2027-05-05':'Dzień Dziecka. Przy kolejce w TOKYO DX pomińcie sklep. Obie grupy spotykają się przy wejściu do Borderless o 15:00.',
  '2027-05-06':'Po głównych świętach nadal możliwe kolejki. Jeśli się przeciągają, skróćcie Ōwakudani zamiast spóźniać się do ryokanu.',
  '2027-05-07':'Miejscówki i kolejny realny pociąg są ważniejsze niż spacer po dworcu. Zaplanujcie dotarcie na lotnisko przed 14:30.',
};

export const GEO = {
  '2027-04-27':[[52.1657,20.9671,'Lotnisko Chopina (wylot {{lot.waw.odlot}})'],[24.4330,54.6511,'Lotnisko Abu Zabi ({{lot.auh.przylot}})'],[24.47121,54.37382,'Grand Millennium Al Wahda']],
  '2027-04-28':[[24.4128,54.4750,'Wielki Meczet Szejka Zajida'],[24.5333,54.3981,'Luwr Abu Zabi - opcja zamiast pałacu'],[24.47121,54.37382,'Grand Millennium Al Wahda'],[24.4330,54.6511,'Lotnisko (wylot {{lot.auh.odlot}})']],
  '2027-04-29':[[35.772,140.393,'Narita (przylot {{lot.nrt.przylot}})'],[35.6285,139.7388,'Shinagawa (NEX → shinkansen)'],[34.9858,135.7588,'Kyoto Station - hotel po stronie południowej']],
  '2027-04-30':[[34.9671,135.7727,'Fushimi Inari - krótka pętla'],[34.9858,135.7588,'Kyoto Station - ramen i odpoczynek w hotelu'],[34.9949,135.7850,'Kiyomizu-dera - opcjonalnie po sjeście'],[34.9983,135.7808,'Sannenzaka i Ninenzaka - zejście pieszo'],[35.0037,135.7785,'Yasaka i Gion - wieczorny spacer']],
  '2027-05-01':[[34.9858,135.7588,'Kyoto Station - wyjazd i powrót'],[34.6842,135.8275,'Kintetsu-Nara - stacja'],[34.6851,135.8430,'Park Nara i jelenie'],[34.6890,135.8398,'Tōdai-ji - Wielki Budda'],[34.6826,135.8292,'Pasaż Higashimuki - lunch i mochi']],
  '2027-05-02':[[35.0394,135.7292,'Kinkaku-ji - Złoty Pawilon'],[35.0394,135.7312,'11:20 • KOTO • przebieranie w kimona'],[35.032420,135.720016,'Kinugasa - sklep przy Ryōan-ji, opcja po herbacie'],[34.9858,135.7588,'Kyoto Station - hotel i pakowanie; pranie tylko dla chętnych']],
  '2027-05-03':[[34.9858,135.7588,'Kyoto Station'],[35.681,139.767,'Tokyo Station'],[35.66979,139.733125,'MIMARU Tokyo Akasaka'],[35.7148,139.7967,'Asakusa / Sensō-ji'],[35.7124,139.7929,'Asakusa Sumo Club - pokaz o {{sumo.start}}, do rezerwacji']],
  '2027-05-04':[[35.6764,139.6993,'Meiji Jingū - dla chętnych'],[35.6702,139.7026,'Harajuku'],[35.6688,139.7068,'Cat Street - Supreme, Stüssy, BAPE, Palace'],[35.6619,139.6987,'Shibuya PARCO / Pokémon Center - wariant bez Café'],[35.6595,139.7005,'Shibuya Sky - po zdobyciu biletu']],
  '2027-05-05':[[35.6745,139.7395,'Hie-jinja - krótki spacer, opcja'],[35.6817,139.7740,'Pokémon Center TOKYO DX; Café tylko z rezerwacją'],[35.7022,139.7741,'Akihabara - opcja na 60-90 minut']],
  '2027-05-06':[[35.6652,139.7123,'Omotesandō - Romancecar Metro Hakone'],[35.2332,139.1036,'Hakone-Yumoto - przesiadka'],[35.2503,139.0503,'Gōra'],[35.2445,139.0197,'Ōwakudani - jeśli kolejka działa'],[35.237861,138.994583,'Tōgendai • stacja'],[35.237761,138.997506,'Hakone Ashinoko Hanaori']],
  '2027-05-07':[[35.237761,138.997506,'Hakone Ashinoko Hanaori - wyjazd około 09:00'],[35.2564,139.1553,'Odawara - cel około 10:30'],[35.6285,139.7388,'Shinagawa - przesiadka na NEX'],[35.772,140.393,'Narita - cel przed 14:30, wylot {{lot.nrt.odlot}}']],
};
export const A = (id,label)=>({id,label}); // attraction link helper

export const DAYS = [
{date:'2027-04-27',dow:'wtorek',dd:'27 kwietnia',city:'abudhabi',title:'Wylot i noc w Abu Zabi',level:'g',stay:'auh',
 lead:'Pierwszy lot w siódemkę: dwie rodziny, te same samoloty, osobne rezerwacje. Hotel z pakietu stopover i sen; zwiedzanie Abu Zabi zostawiamy na jutro.',
 chips:['Lot {{lot.waw.odlot}}','7 osób, dwie rezerwacje','Hotel ze stopoveru'],
 brief:{start:'08:50 na WAW',end:'około 21:30',focus:'Dotrzeć do hotelu i wyspać się. Mało zwiedzania, ale możliwe zmęczenie podróżą.',must:'Lot {{lot.waw.odlot}} i nocleg z vouchera.',cut:'Zakupy i wieczorne wyjście po zameldowaniu.',check:'Przy meldowaniu potwierdźcie godzinę wymeldowania 28.04, powołując się na zapis vouchera o całodobowym zameldowaniu i wymeldowaniu. Do zapłaty 30 AED za dwa pokoje naszej czwórki; opłata drugiej rodziny zależy od jej vouchera. Śniadanie nie jest w pakiecie.'},
 tl:[
  ['08:50','Lotnisko Chopina','Cel: trzy godziny przed odlotem. Dwie rodziny mają osobne rezerwacje: odprawiacie się osobno, a spotykacie przy stanowiskach Etihad.','bufor','Dojazd z domu zaplanujcie osobno. Odprawa online od 30 h przed lotem; sprawdźcie przydział miejsc dla całej rodziny. Miejsca blisko siebie wybierzcie przy odprawie online w obu rezerwacjach.'],
  ['{{lot.waw.odlot}}','WAW → Abu Zabi','Godzina z e-biletu.','lot','Przed wyjazdem sprawdźcie powiadomienia Etihada.'],
  ['{{lot.auh.przylot}}','Lądowanie w Abu Zabi','Godzina z e-biletów. Czas lokalny: dwie godziny później niż w Polsce. Po kontroli granicznej zbiórka przy wyjściu z hali przylotów. Zwykła taksówka zabiera cztery osoby, a duże auta z aplikacji (UberXL, Careem) najwyżej sześć, więc siedem osób to dwa samochody z oficjalnego postoju. Taksówki rodzinne na lotnisku są tylko dla kobiet i dzieci do 10 lat.','lot','Przed wylotem sprawdźcie godzinę lądowania jeszcze raz w Manage Booking.'],
  ['20:45','Grand Millennium Al Wahda','Orientacyjny meldunek po formalnościach i transferze. Voucher offline; dwa pokoje, rodzic z dzieckiem w każdym. Hotelowi płaci się opłatę 15 AED za pokój za noc, czyli 30 AED. Voucher mówi o całodobowym zameldowaniu i wymeldowaniu „z zastrzeżeniem warunków”: na tej podstawie uzgodnijcie korzystanie z pokojów jutro do 17:00.','bufor','Druga rodzina kupiła stopover, ale przed wyjazdem trzeba potwierdzić jej voucher: hotel, liczbę pokoi i zakwaterowanie trzech osób. Nie zakładamy wspólnego hotelu ani późnego wymeldowania bez potwierdzenia.'],
  ['21:30','Lekka kolacja i sen','Jedno miejsce dla siedmiu osób, najprościej w hotelu. Jeśli lot lub dojazd się opóźni, tylko posiłek i odpoczynek.'],
 ],
 facts:[['Niewiele','Chodzenie'],['Lot + taksówka','Transport']],
 tips:['Notatka o miejscach rodzinnych nie jest przydziałem foteli. Przy odprawie sprawdźcie, czy młodsze dziecko siedzi bezpośrednio obok rodzica. Druga rodzina ma osobną rezerwację, więc miejsca obok nas wybiera sama.','Do hotelu jedźcie oficjalną taksówką z lotniska. Przewidywany czas transferu nie obejmuje kontroli granicznej.'],
 links:[A('stopover','Pakiet stopover Etihad')],more:[]},

{date:'2027-04-28',dow:'środa',dd:'28 kwietnia',city:'abudhabi',title:'Abu Zabi, odpoczynek i nocny lot',level:'y',
 lead:'Wielki Meczet rano, lunch i odpoczynek przed lotem do Japonii. Muzeum lub pałac tylko przy rzeczywistym zapasie czasu i energii.',
 chips:['Meczet rano','Luwr albo pałac','Lot {{lot.auh.odlot}}'],
 brief:{start:'08:30 śniadanie',end:'{{lot.auh.odlot}} wylot',focus:'Zobaczyć meczet i zachować energię na nocny lot.',must:'Wyjazd z hotelu 17:30; cel na lotnisku 18:15.',cut:'Luwr lub Qasr Al Watan, jeśli upał albo zmęczenie daje się we znaki.',check:'Voucher przewiduje całodobowe zameldowanie i wymeldowanie z zastrzeżeniem warunków, ale konkretna godzina nie jest potwierdzona: pokój po południu zależy od ustaleń z recepcją. W razie wcześniejszego wymeldowania zostawcie bagaż w hotelu.'},
 tl:[
  ['08:30','Śniadanie','Płatne osobno. W hotelu albo w otwartej kawiarni w okolicy.'],
  ['09:00','Dwie taksówki do Wielkiego Meczetu','Siedem osób to dwa samochody: duże auta w aplikacjach Careem i Uber mieszczą najwyżej sześć osób. Jedźcie razem, z zapasem na kontrolę i dojście do wejścia.'],
  ['09:30','Wielki Meczet Szejka Zajida','Wejście według rezerwacji online, cała siódemka o tej samej godzinie. Obowiązują zakrywające ubrania: długie rękawy i nogawki, dla kobiet również chusta na włosy. Dotyczy to obu mam; chustę i długie rękawy miejcie też dla Martyny.',,'Zarezerwujcie wejście online: jedna wspólna rezerwacja (mieści do 10 osób) albo po jednej na rodzinę, na tę samą godzinę. Goście z zagranicy płacą obecnie 10 AED od osoby; kwotę pokaże formularz. Według prasy z września 2026 wejście rezerwuje się najwcześniej miesiąc przed wizytą. Spakujcie własne zakrywające ubrania i nie opierajcie planu na dostępności abai na miejscu. Zasady dla dziewczynki w wieku Martyny sprawdźcie na stronie meczetu.'],
  ['12:00','Lunch i powrót do hotelu','Wariant podstawowy: spokojny posiłek i odpoczynek. Luwr lub Qasr Al Watan tylko dla chętnych jako krótka, wcześniej uzgodniona alternatywa, jeśli dojazdy i wizyta pozwalają wrócić do 14:30. Nie kupujcie biletu kosztem przerwy przed lotem.'],
  ['14:30','Odpoczynek w hotelu','Prysznic i drzemka, jeśli recepcja potwierdziła pokój do późnego popołudnia. W innym przypadku odpoczynek w klimatyzowanej części hotelu i odbiór bagażu. Każda rodzina ustala późne wymeldowanie osobno, według własnego vouchera.','bufor'],
  ['17:30','Transfer na lotnisko','Dwa samochody, wyjazd razem. Cel: być w terminalu około 18:15. Przy większym ruchu wyjedźcie wcześniej.','bufor'],
  ['18:15','Formalności i spokojna kolacja','Sprawdźcie bramkę oraz godzinę boardingu na karcie pokładowej.','bufor'],
  ['{{lot.auh.odlot}}','Abu Zabi → Narita','Nocny lot. Japonia jest pięć godzin przed Abu Zabi.','lot'],
 ],
 facts:[['Mało spacerów w upale','Chodzenie'],['Taksówki + nocny lot','Transport']],
 tips:['Woda, cień i przerwy w klimatyzacji. Temperatura w planie jest opisem sezonu, a nie prognozą na ten dzień.','Zasady ubioru i aktualne wejścia: <a href="https://www.szgmc.gov.ae/en/individual-booking" target="_blank" rel="noopener">oficjalna strona meczetu</a>.'],
 links:[A('mosque','Wielki Meczet'),A('louvread','Luwr Abu Zabi')],more:[]},

{date:'2027-04-29',dow:'czwartek',dd:'29 kwietnia',city:'kioto',title:'Narita → Kioto. Tylko podróż i odpoczynek',level:'r',stay:'kioto',
 lead:'Po nocnym locie czeka jeszcze przejazd do Kioto. Dzisiejszym planem jest sprawne dotarcie do hotelu, kolacja i sen.',
 chips:['Przylot {{lot.nrt.przylot}}','Golden Week','Bez wieczornego zwiedzania'],
 brief:{start:'{{lot.nrt.przylot}} przylot',end:'około 20:00 w hotelu',focus:'Dotrzeć do Kioto bez pośpiechu na przesiadkach.',must:'Lot, zarezerwowany shinkansen Nozomi 51 (z Shinagawy o {{n51.odj}}) i nocleg w Kioto.',cut:'Wszystkie atrakcje po przyjeździe.',check:'NEX rezerwujemy od 29.03 o 03:00 PL; po kontroli granicznej w razie potrzeby zmieniamy kurs, z przyjazdem na Shinagawę najpóźniej o 16:25. Obie rezerwacje (4+3) są na jednym koncie SmartEX. Jeśli grozi spóźnienie, właściciel konta zmienia każdą zagrożoną rezerwację przed {{n51.odj}}; po odjeździe pociągu zmiana w aplikacji nie jest już możliwa.'},
 tl:[
  ['{{lot.nrt.przylot}}','Lądowanie na Naricie','Kody Visit Japan Web każdej osoby miejcie zapisane offline. Kontrola graniczna może potrwać dłużej niż zwykle. Siedem osób przechodzi kontrolę w różnym tempie: zbiórka po odprawie celnej przy wyjściu z hali przylotów, przed odbiorem biletów sprawdźcie, czy trzeba zmienić miejscówki NEX. Jedziemy razem, jeśli zdążymy na NEX o 15:14 lub wcześniejszy. Gdy jedna rodzina utknie, druga może jechać po uzgodnieniu podziału i sprawdzeniu biletów. Spóźniona rodzina od razu kontaktuje się z właścicielem wspólnego konta SmartEX. Tylko on zmienia jej rezerwację przed {{n51.odj}} i przesyła potwierdzenie.','lot','Visit Japan Web wypełnijcie przed wylotem i zapiszcie kody każdej osoby offline. Internet przygotujcie przed podróżą; na lotnisku tylko uruchomienie pakietu zgodnie z instrukcją operatora. Zakup brakujących kart IC zostawiamy na Kioto 30.04, żeby nie ryzykować przesiadki dla kolejki do kasy.'],
  ['{{nex2904.odj}}','Narita Express do Shinagawy','Wysiadacie na Shinagawie, za Tokyo Station. Dla siedmiu osób planujcie co najmniej 30 minut na przesiadkę; toalety i zakup jedzenia wymagają dodatkowego zapasu. Według obecnego rozkładu z Terminalu 1 odjeżdżają pociągi {{nex2904.odj}} (Shinagawa 15:25) i 14:45 (15:53). Ostatni, który jeszcze daje przesiadkę, to 15:14 (16:25). Zarezerwujcie pociąg od 29.03 o 03:00 PL; rozkład na 2027 potwierdźcie przy zakupie. Po formalnościach sprawdźcie, czy zdążycie na wybrany kurs, i w razie potrzeby zmieńcie miejscówki. Priorytetem jest ten sam pociąg dla siedmiu osób. Jeden wagon jest pożądany, lecz nie jest warunkiem przejazdu; każda rodzina pilnuje swoich biletów.','rezerwacja'],
  ['15:25','Shinagawa: przesiadka i jedzenie','Najpierw znajdźcie bramkę i peron shinkansena. Minimum 30 minut zostawiamy na samą przesiadkę; ekiben, czyli pudełko z posiłkiem na podróż, kupujemy tylko z dodatkowego zapasu. Każda rodzina wybiera jedzenie dla siebie, jemy na siedząco w pociągu. Bez objazdu przez Tokyo Station dla polecanego sklepu. Po przyjeździe NEX dopiero o 16:25 zakupy pomijamy.','bufor'],
  ['{{n51.odj}}','Shinkansen Nozomi 51 do Kioto','Wsiadacie na Shinagawie: odjazd {{n51.odj}}, Kioto {{n51.przyj}}, Green Car dla obu rodzin (zmiana potwierdzona 3.12.2026). W Golden Week może zabraknąć miejsc. Gdy spóźnia się cała siódemka, właściciel konta SmartEX zmienia obie rezerwacje osobno przed odjazdem i sprawdza oba potwierdzenia.','zarezerwowane','Rezerwacja w SmartEX z 18.09.2026, zmieniona 12.11.2026 na odcinek z Shinagawy: 3 taryfy dorosłe i 1 dziecięca. Druga rodzina ma kupione trzy bilety dorosłe na ten pociąg (13.11.2026). Numer pociągu i miejsca są wstępne; ostateczne przyjdą mailem 29.03 po 8:00 JST (1:00 w Polsce). Tego samego dnia od 10:00 JST (3:00 w Polsce) w obu rezerwacjach można zmienić miejsca na mapie, żeby usiąść w jednym wagonie, o ile są wolne.'],
  ['19:30','MIMARU Kyoto Station','Pociąg jest w Kioto planowo o {{n51.przyj}}; hotel stoi kilka minut od wyjścia Hachijō. Przy dużym opóźnieniu uprzedźcie recepcję.'],
  ['20:00','Kolacja dla siedmiu przy dworcu','Po całym dniu podróży domyślnie jedzenie na wynos z hali spożywczej w budynku dworca albo z konbini i kolacja w apartamentach; oba mają kuchnię. Wspólna restauracja z dużymi stołami tylko przy siłach, bez czekania w kolejce. Potem sen.'],
 ],
 facts:[['Niewiele, ale z bagażem','Chodzenie'],['NEX + shinkansen','Transport']],
 tips:['Dwa oddzielne systemy: NEX rezerwujecie w JR East, shinkansen w SmartEX.','29 kwietnia jest świętem. Shinkansen jest zarezerwowany, ale numer pociągu i miejsca potwierdzi dopiero mail z 29.03; po marcowej zmianie rozkładu godzina może przesunąć się o kilka minut.','Przy odwołaniu dalszej kolei skontaktujcie się z obsługą JR i hotelem; nie jedźcie w ciemno do innego miasta.'],
 links:[A('nex','Narita Express'),A('smartex','SmartEX'),A('vjw','Visit Japan Web')],more:[]},

{date:'2027-04-30',dow:'piątek',dd:'30 kwietnia',city:'kioto',title:'Bramy Fushimi, sjesta i zejście z Kiyomizu do Gion',level:'y',stay:'kioto',
 lead:'Pierwszy pełny dzień Japonii ma dwie części: czerwone torii rano i stare Kioto po odpoczynku. Popołudniowa świątynia jest opcją; zakres spaceru zależy od snu po podróży.',
 chips:['Start po śniadaniu','Dwie godziny odpoczynku','Kiyomizu dla chętnych'],
 brief:{start:'09:30 z hotelu',end:'około 20:00',focus:'Fushimi Inari, odpoczynek i wieczorny Gion.',must:'Odpoczynek 12:30-14:30. Żadna atrakcja nie jest obowiązkiem.',cut:'Kiyomizu przy zmęczeniu; wtedy jedziecie prosto do Gion.',check:'Kiyomizu-dera jest obecnie otwarta do 18:00; godziny na 2027 potwierdźcie. W Golden Week po południu nadal będzie tam tłoczno. Przy opóźnieniu odpuśćcie świątynię, nie sjestę.'},
 tl:[
  ['09:30','Karty IC i pociąg do Inari','Czworo dorosłych używa Suiki przygotowanej na swoich iPhone’ach. Na dworcu Kioto kupujemy fizyczne ICOCA z taryfą dorosłą dla Marcela i Tomka, a dla dorosłych tylko gdy mobilna karta nie działa. Dziecięcą kartę dla Martyny wydaje kasa JR po okazaniu paszportu; przy długiej kolejce Martyna jedzie dziś na papierowym bilecie dziecięcym, a kartę kupicie innego dnia. Potem dojście do peronu i kilka minut jazdy JR Nara Line do stacji Inari.',,'Czworo dorosłych przygotowuje Suicę w Portfelu Apple przed wyjazdem. Marcel i Martyna także mają iPhone’y, lecz planujemy dla nich karty fizyczne z powodu wieku i taryfy; Tomek nie ma iPhone’a. Sprzedaż kart IC i zasady karty dziecięcej potwierdźcie przed wyjazdem.'],
  ['10:00','Fushimi Inari','Dolna część torii przez około godzinę, maksymalnie 90 minut kosztem wyboru lunchu, nie sjesty. Nie planujemy szczytu ani długiej wspinaczki. Nie wstajemy o świcie tylko dla pustego zdjęcia; przy zatkanej ścieżce zawracamy wcześniej. W Golden Week tłum jest normalny także rano. W tłumie łatwo się rozdzielić: umówcie punkt zbiórki przy głównej bramie Rōmon i godzinę powrotu do niego.'],
  ['11:30','Ramen Koji na dworcu Kioto','Poziom 10F, przy południowej stronie wielkich schodów, nie 9F. Kilka ramenowni do wyboru; jeśli kolejki są długie, zjedzcie gdzie indziej przy hotelu. Potem sjesta. Dopuszczamy dwa stoliki lub miejsca przy ladzie w układzie 4+3; nie czekamy na siedem sąsiadujących miejsc. Jeśli lokal ma automat do zamawiania, wybierzcie i opłaćcie danie przed zajęciem miejsca, a kupon przekażcie obsłudze. Po 15 minutach oczekiwania wybieramy inny lokal.'],
  ['12:30','Odpoczynek w pokoju','Dwie godziny przerwy. Zostają w planie nawet przy późniejszym starcie.','bufor'],
  ['14:45','Dwie taksówki pod Kiyomizu albo dłuższy odpoczynek','Siedem osób to dwa samochody do okolic Gojōzaka (minivan taksówkowy zabiera najwyżej sześć); dalej kilkanaście minut pod górę uliczką ze sklepikami. Tu łatwo się rozdzielić: chętni jadą na Kiyomizu, pozostali odpoczywają dłużej i dołączają przy chramie Yasaka o 17:30.'],
  ['15:30','Kiyomizu-dera','Około godziny: drewniany taras nad zboczem. Przy swobodnym przejściu idźcie dalej do Okuno-in, skąd widać główny pawilon i miasto, następnie kierujcie się do wyjścia. Całość w ramach tej samej godziny; bez dodatkowej dwugodzinnej pętli i czekania przy wodospadzie. Przy zmęczeniu lub tłoku wystarczy taras. Są schody i podejście.','opcja'],
  ['16:30','Zejście uliczkami Sannenzaka i Ninenzaka','Pieszo w dół, 30-40 minut z przystankami, prosto do chramu Yasaka. Kamienne schody bywają śliskie po deszczu.'],
  ['17:30','Yasaka i Gion','Spacer publicznymi ulicami z przerwą na herbatę lub coś słodkiego. Uszanujcie zakazy fotografowania i prywatne uliczki; nie zatrzymujcie maiko.'],
  ['18:30','Kolacja dla siedmiu w Gion','Stolik według rezerwacji. Po kolacji krótki spacer przy Shirakawa lub nad Kamo, jeśli macie siłę. Powrót około 20:00; przy zmęczeniu kolacja pod hotelem. Plan B bez rezerwacji: piętra restauracyjne domów towarowych przy Shijō-Kawaramachi, gdzie łatwiej o stół dla siedmiu i jedzenie dla dzieci.','rezerwacja','Do zarezerwowania wcześniej: wiele restauracji w centrum Kioto wymaga rezerwacji, a stół dla siedmiu bez niej trudno dostać. Z dziećmi wybierzcie lokal nieformalny i sprawdźcie na stronie rezerwacji, czy przyjmuje grupę siedmioosobową.'],
  ['20:00','Powrót do hotelu','Dwie taksówki z postoju przy Shijō-dōri; umówcie wcześniej, kto jedzie którym samochodem. Przy długiej kolejce autobus 206 z przystanku Gion do dworca Kioto.','bufor'],
 ],
 facts:[['Sporo z Kiyomizu; umiarkowanie bez','Chodzenie'],['JR + taksówka + pieszo','Transport']],
 tips:['Dla chętnych: jeden goshuin (kaligrafia i pieczęć) przy odwiedzanym chramie lub świątyni, jeśli punkt jest czynny i nie ma kolejki. Nie przesuwamy dla niego lunchu ani sjesty. To pamiątka wizyty religijnej; zwykłe stemple turystyczne zbieramy w innym notesie.','Bez Kiyomizu wyjdźcie z hotelu około 16:45 i jedźcie prosto do Gion.','Pałac Ninomaru w zamku Nijō zostaje w katalogu jako zamiennik pod dachem, na przykład przy deszczu. Nie łączcie go z Kiyomizu tego samego popołudnia.'],
 links:[A('fushimi','Fushimi Inari'),A('ramen-koji','Ramen Koji - 10F'),A('kiyomizu','Kiyomizu-dera - opcja'),A('gion','Gion'),A('nijo','Nijō - zamiennik pod dachem')],more:[]},

{date:'2027-05-01',dow:'sobota',dd:'1 maja',city:'nara',title:'Nara: jelenie, Wielki Budda i wolne popołudnie',level:'y',stay:'kioto',
 lead:'Krótka wycieczka z Kioto jednym pociągiem: park z jeleniami, największy w Japonii posąg Buddy z brązu i lunch przy pasażu. Wracamy wczesnym popołudniem do tego samego hotelu; kto chce zobaczyć jeszcze Kasuga Taisha, wraca godzinę później.',
 chips:['Start 09:15','Jeden pociąg, około 45 min','W hotelu około 15:30'],
 brief:{start:'09:15 z hotelu',end:'około 15:30 w Kioto',focus:'Jelenie i Tōdai-ji bez pośpiechu.',must:'Spokojny spacer po parku i wolne popołudnie po powrocie.',cut:'Pokaz mochi; przy długiej kolejce także wnętrze Tōdai-ji. Kasuga Taisha jest poza planem podstawowym.',check:'Rozkład Kintetsu na 2027 do potwierdzenia. W sobotę Golden Week park zapełnia się przed południem; im wcześniej, tym spokojniej.'},
 tl:[
  ['09:15','Wyjście na dworzec Kintetsu w Kioto','Perony Kintetsu są po południowej stronie dworca, tej samej co hotel. Jedziecie do stacji Kintetsu-Nara, która leży bliżej parku niż stacja JR.'],
  ['09:35','Pociąg Kintetsu do Nary','Ekspres jedzie około 45 minut bez przesiadki; pociąg z miejscówkami około 35 minut za dopłatą. Konkretny kurs wybierzcie na miejscu. Dla siedmiu osób najprościej zwykły ekspres bez miejscówek, z kartą IC; siedem miejsc w jednym wagonie pociągu z dopłatą bywa w Golden Week trudne.'],
  ['10:30','Park Nara i jelenie','Od stacji kilka minut pieszo. Podajemy tylko shika senbei, specjalne krakersy ze stoisk w parku, żadnych własnych przekąsek. Nie drażnimy jedzeniem i nie gonimy ani nie głaszczemy zwierząt. Jelenie bywają natarczywe: gdy krakersy się skończą, pokażcie puste dłonie i nie unoście jedzenia nad głową. Przy trojgu dzieci umówcie, że każde ma przypisanego dorosłego; punkt zbiórki przy bramie Nandaimon.'],
  ['11:15','Tōdai-ji i Wielki Budda','Około 45 minut z dojściem przez bramę Nandaimon. Wyjdźcie najpóźniej o 12:05: do pasażu na lunch jest około 1,5 km, czyli 20-25 minut spokojnym krokiem. Przy kolejce skróćcie wizytę. W jednym z filarów jest otwór, przez który dzieci mogą się przecisnąć. Przy długiej kolejce do kasy obejrzyjcie pawilon z zewnątrz.','opcja'],
  ['{{nara.lunch}}','Lunch przy pasażu Higashimuki','Kryty pasaż przy stacji Kintetsu-Nara, wiele prostych lokali. Bez szukania jednej konkretnej restauracji. W siódemkę wybierzcie lokal z dużymi stołami albo dwa sąsiednie; nie czekajcie w kolejce do małego baru.'],
  ['13:45','Mochi w Nakatanidō i spacer do stacji','Sklep jest obok pasażu; pokaz ubijania mochi odbywa się nieregularnie. Kasuga Taisha z aleją kamiennych lampionów leży po drugiej stronie parku, dlatego jest poza planem podstawowym: tylko zamiast Tōdai-ji albo ze świadomie późniejszym powrotem, pociągiem około 15:30 i w hotelu około 16:30. Rodziny mogą się tu rozdzielić.','opcja'],
  ['14:30','Powrót do Kioto','Pociąg Kintetsu z tej samej stacji, kilka minut od sklepu z mochi. W hotelu około 15:30.','bufor'],
  ['15:30','Wolne popołudnie','Odpoczynek w pokoju. Wieczorem kolacja blisko hotelu.','bufor'],
 ],
 facts:[['Sporo, ale po płaskim','Chodzenie'],['Jeden pociąg w każdą stronę','Transport']],
 tips:['Na Kintetsu płaci się kartą IC albo biletem z automatu; rezerwacja jest potrzebna tylko na pociąg z miejscówkami.','Jelenie są dzikie. Młodsze dziecko niech karmi je razem z dorosłym, a mapy i bilety schowajcie do plecaka, bo jelenie potrafią je zjeść.','Osaka pozostaje wariantem na ten dzień, nie dodatkową wycieczką.'],
 links:[A('nara-park','Park Nara i jelenie'),A('todaiji','Tōdai-ji'),A('kasuga','Kasuga Taisha - poza planem podstawowym'),A('mochi','Nakatanidō - mochi'),A('osaka-variant','Osaka - wariant zamiast Nary')],more:[]},

{date:'2027-05-02',dow:'niedziela',dd:'2 maja',city:'kioto',title:'Złoty Pawilon, KOTO i ikebana',level:'y',stay:'kioto',
 lead:'Po Złotym Pawilonie, herbacie KOTO i wspólnym lunchu Asia, Marcin i Martyna układają kwiaty. Pozostała czwórka ma wolne do kolacji.',
 chips:['Start 08:15','KOTO o {{koto.start}}','Ikebana dla trzech osób'],
 brief:{start:'08:15 z hotelu',end:'około 19:00',focus:'Kinkaku-ji i KOTO dla wszystkich. Ikebana dla Asi, Marcina i Martyny.',must:'KOTO i ikebana po potwierdzeniu godzin. Pakowanie przed zmianą miasta.',cut:'Kinugasa i Nishiki. Nie dodajemy Ryōan-ji ani kaligrafii.',check:'Kinkaku-ji jest otwarty od 9:00; w niedzielę Golden Week tłum rośnie od około 10:00. KOTO prowadzi wspólne sesje o {{koto.sesje}}; celujemy w pierwszą. O 23:59 mija bezpłatne odwołanie Hanaori.'},
 tl:[
  ['08:15','Dwie taksówki do Kinkaku-ji','Siedem osób to dwa samochody, około pół godziny jazdy. Jedno auto dla wszystkich to tylko dziewięcioosobowy van Yasaka Taxi zamówiony wcześniej, około 40% droższy za kilometr niż zwykła taksówka. Tańsza alternatywa to autobus 205 z dworca, około 40 minut, w święto zatłoczony.'],
  ['{{kinkakuji.start}}','Kinkaku-ji: Złoty Pawilon','Około godziny. Trasa jest jednokierunkowa, wokół stawu i przez ogród; do wnętrza pawilonu się nie wchodzi. Obecnie 500 JPY dorosły i 300 JPY uczeń.'],
  ['10:15','Wyjście z Kinkaku-ji i dojście do KOTO','Krótki spacer do herbaciarni, przerwa na napój i toaletę. Spotkanie przed wejściem o 11:10, w środku o 11:20. Załóżcie czyste skarpetki i buty łatwe do zdjęcia.','bufor'],
  ['11:20','KOTO • przebieranie w kimona','Potwierdzona godzina przybycia dla siedmiu osób. Organizator dobierze kimona lub yukaty na miejscu. Nie potrzebuje wcześniej wymiarów.','zarezerwowane','Do opłacenia z góry kartą przez link z wiadomości KOTO. Po zaksięgowaniu wpłaty anulujcie Okamoto.'],
  ['{{koto.start}}','KOTO • prywatna ceremonia w kimonach','Planowany początek o {{koto.start}}. Około 45 minut po angielsku, następnie zmiana strojów. Godzina zakończenia do potwierdzenia.','zarezerwowane','Plan nr 4 dla 7 osób, rozliczenie według minimum 8 dorosłych. Ceremonia 26 400 JPY i stroje 24 000 JPY, razem 50 400 JPY. Płatność z góry do wykonania.'],
  ['13:00','Lunch i spokojna przerwa','Lunch w okolicy KOTO. Jeśli przebieranie się przedłuży, wybierzcie szybki posiłek blisko postoju taksówek.','bufor'],
  ['14:00','Podział grupy po lunchu','Asia, Marcin i Martyna jadą taksówką na ikebanę. Adres sprawdźcie w potwierdzeniu. Pozostała czwórka może odpocząć w hotelu albo zajrzeć do Kinugasy.'],
  ['15:00','Ikebana • Asia, Marcin i Martyna','Kinse Ryokan • zapytanie wysłane. Czekamy na potwierdzenie godziny, miejsca i ceny prywatnych zajęć po angielsku. Planowane zakończenie o 17:00.','rezerwacja','Dwie kompozycje na osobę. W styczniu sprawdźcie odpowiedź, cenę z materiałami i zasady płatności. Bez potwierdzenia zostaje wolne popołudnie.'],
  ['17:00','Powrót z warsztatów','Po zajęciach wracamy do MIMARU Kyoto Station. Wszyscy spotykamy się w hotelu przed kolacją.','bufor'],
  ['18:30','Kolacja i pakowanie','Blisko hotelu. Jutro zmiana miasta. Przed snem sprawdźcie prognozę dla Hakone na 6-7.05: do 23:59 można jeszcze bezpłatnie odwołać Hanaori.'],
 ],
 facts:[['Umiarkowanie; bez górskich podejść','Chodzenie'],['Taksówka / autobus + pieszo','Transport']],
 tips:['Przed wyjazdem na warsztaty sprawdźcie adres z odpowiedzi organizatora. Jeśli termin będzie niedostępny, zachowujemy czas na odpoczynek.'],
 links:[A('kinkakuji','Kinkaku-ji'),A('tea-koto','Tea Ceremony KOTO'),A('ikebana','Ikebana w Kioto'),A('kinugasa','Kinugasa dla chętnych')],more:[]},

{date:'2027-05-03',dow:'poniedziałek',dd:'3 maja',city:'tokio',title:'Do Tokio, Asakusa i pokaz sumo',level:'r',stay:'tokio1',
 lead:'Zmiana miasta, lunch i godzina w pokoju. Wieczorem krótka Asakusa z zewnątrz, bo świątynię zamykają o 17:00, i pokaz sumo z kolacją, do rezerwacji.',
 chips:['Nozomi 6 o {{n6.odj}}','Odpoczynek po meldunku','Sumo o {{sumo.start}}, do rezerwacji'],
 brief:{start:'08:15 śniadanie',end:'około 21:30',focus:'Spokojnie zmienić bazę i zobaczyć pokaz sumo.',must:'Zarezerwowany shinkansen Nozomi 6 o {{n6.odj}}, meldunek od 15:00 i godzina odpoczynku.',cut:'Spacer po Asakusie. Bez biletu na sumo zostaje zwykła kolacja i powrót około 20:00.',check:'Numer pociągu i miejsca potwierdzi mail 3.04; sesja sumo wymaga rezerwacji. Z hotelu do Asakusy liczcie około 45-60 minut z dojściami.'},
 tl:[
  ['08:15','Śniadanie','Zjedzcie przed wymeldowaniem. Bagaże spakowane poprzedniego wieczoru.'],
  ['09:15','Wymeldowanie i wyjście na dworzec','Cel: właściwy peron o 09:35, z zapasem na bramki, toalety i znalezienie wagonu.','bufor'],
  ['{{n6.odj}}','Shinkansen Nozomi 6 Kioto → Tokio','Kioto {{n6.odj}}, Tokio {{n6.przyj}}, wagon zwykły. Siedem osób jedzie w dwóch rezerwacjach; przy zmianie pociągu trzeba obsłużyć obie.','zarezerwowane','Zarezerwowany 18.09.2026 w SmartEX: 3 taryfy dorosłe i 1 dziecięca. Druga rodzina ma kupione trzy bilety dorosłe na ten pociąg (13.11.2026). Numer pociągu i miejsca są wstępne; ostateczne przyjdą mailem 3.04 po 8:00 JST (1:00 w Polsce). Tego samego dnia od 10:00 JST (3:00 w Polsce) w obu rezerwacjach można zmienić miejsca na mapie, żeby usiąść w jednym wagonie, o ile są wolne.'],
  ['12:30','Dojazd do Akasaki','Pociąg jest na Tokyo Station planowo o {{n6.przyj}}. Dla siedmiu osób z plecakami metro jest prostsze niż dwie taksówki. Sam czas jazdy metrem nie jest czasem od drzwi do drzwi. Zapiszcie wyjście prowadzące do hotelu, nie tylko nazwę stacji. Przed bramkami zbierzcie całą grupę; każde dziecko przechodzi przy dorosłym.'],
  ['13:15','Bagaże w recepcji i lunch','Pokój zwykle dostępny od 15:00. Zostawienie bagażu uzgodnijcie w hotelu.'],
  ['15:00','Meldunek i przerwa','Godzina na meldunek, prysznic i odpoczynek. Jeśli pokoje będą gotowe później, skracamy Asakusę, nie przerwę.','bufor'],
  ['16:00','Do Asakusy','Ze stacji Akasaka linią Chiyoda z przesiadką na Ginza Line; z dojściami 45-60 minut.'],
  ['17:00','Krótka Asakusa','Opcja tylko przy zapasie czasu; po późniejszym dojeździe idźcie prosto na pokaz. Wnętrza Sensō-ji w tym planie nie zobaczycie: pawilon główny zamykają o 17:00, czyli wtedy, gdy dojeżdżacie. Zostaje to, co widać z zewnątrz: brama Kaminarimon, uliczka Nakamise i dziedziniec, a po pokazie podświetlona świątynia. Bez zwiedzania całej dzielnicy: o 17:40 bądźcie u organizatora pokazu. Punkt zbiórki: brama Kaminarimon z wielkim czerwonym lampionem.'],
  ['{{sumo.start}}','Pokaz sumo z kolacją','Siedem miejsc w jednej sesji. Około dwóch godzin, w cenie chanko-nabe, które zastępuje kolację. Udział publiczności na ringu zależy od prowadzącego. Tylko gdyby biletów nie udało się kupić: zwykła kolacja w Asakusie i powrót około 20:00.','rezerwacja','Do rezerwacji: siedem biletów w jednej sesji. Dostępność sprawdźcie w formularzu na konkretny termin; historyczna liczba wolnych miejsc nie jest gwarancją. Jedna rezerwacja mieści do 20 osób. Bilet dziecięcy jest dla dzieci poniżej 12 lat, więc za grupę to obecnie 6 × 16 000 + 12 000 JPY, czyli 108 000 JPY. Formularz online nie ma opcji dziecka: cenę biletu Martyny potwierdźcie mailem.'],
  ['20:15','Powrót do hotelu','Podświetlona Sensō-ji tylko po drodze, bez kolejnego spaceru. W hotelu około 21:15-21:30.','bufor'],
 ],
 facts:[['Umiarkowanie','Chodzenie'],['Shinkansen + metro','Transport']],
 tips:['Po sumo wracacie późno: jutro domyślnie wychodzicie około 10:15 i pomijacie Meiji.','Dziecko 13-letnie ma w JR zwykle taryfę dorosłą; dziecięca karta IC jest dla młodszego dziecka.'],
 links:[A('sensoji','Sensō-ji'),A('sumo-show','Pokaz sumo'),A('smartex','SmartEX')],more:[]},

{date:'2027-05-04',dow:'wtorek',dd:'4 maja',city:'tokio',title:'Harajuku i Shibuya Sky dla wszystkich',level:'r',stay:'tokio1',
 lead:'Las Meiji dla chętnych, dwa wybrane sklepy streetwear w Harajuku, dwa kolejne tylko przy zapasie czasu i widok z Shibuya Sky. Jeśli nie będzie stolika w Pokémon Café, po południu dochodzi Pokémon Center Shibuya. Godzina odpoczynku zostaje.',
 chips:['Start 10:15','Dwa sklepy + dwa opcjonalne','Shibuya Sky po zakupie biletu'],
 brief:{start:'10:15 wspólne wyjście; Meiji osobno dla chętnych',end:'około 20:30',focus:'Harajuku i Shibuya w jednym rejonie miasta.',must:'Godzina odpoczynku; Shibuya Sky dopiero po zakupie konkretnego slotu.',cut:'Meiji i Takeshita przy zmęczeniu lub kolejkach. Po 13:00 nie dodawajcie sklepów z ubraniami; czego nie zdążycie, zostaje na Shibuyę przy zapasie.',check:'Slot {{sky.slot}} to cel. Przy zamkniętym dachu zasady zmiany lub zwrotu zależą od biletu; sprawdźcie je przed zakupem.'},
 tl:[
  ['09:15','Opcja: Meiji Jingū przed zakupami','Poza wspólnym programem, tylko dla wypoczętnych chętnych. Dołączcie do grupy w Harajuku o 11:00; nie przyspieszamy pobudki pozostałym. Chiyoda Line z Akasaki; około godziny w lesie i przy chramie, bez dodatkowego muzeum.','opcja'],
  ['10:15','Wyjście do Harajuku','Domyślny początek dnia. Chiyoda Line z Akasaki do Meiji-jingūmae, kilka minut jazdy plus dojścia.'],
  ['11:00','Harajuku: dwa priorytety i dwa sklepy opcjonalne','Marcel chce zobaczyć Supreme, Stüssy, BAPE i Palace. Rano wybierzcie dwa najważniejsze; pozostałe tylko bez kolejek i jeśli starczy czasu do lunchu. Sklepy leżą blisko Cat Street, ale w święto dwie godziny nie gwarantują wizyty we wszystkich czterech. Kolejność: o 11:00 Supreme (Jingūmae 4-32-7, 2. piętro), potem Stüssy (4-28-2) i BAPE (4-21-5), a po 12:00 Palace (5-9-20, po drugiej stronie Omotesandō; w dni powszednie otwiera o 12:00, godziny w święto sprawdźcie przed wyjazdem). Chłopcy idą z jednym dorosłym, reszta na Cat Street, do kawiarni albo do muzeum Ōta. Zasada szybkiej rundy: przy kolejce dłuższej niż 15 minut idźcie do następnego sklepu; Supreme i BAPE mają drugie sklepy w Shibuyi przy PARCO, po drodze po południu. Zbiórka o 13:00 przy lokalu z rezerwacją lunchu; jego adres wyślijcie wcześniej na wspólny czat.'],
  ['13:00','Wspólny lunch','Zbiórka całej grupy. Dla siedmiu osób zarezerwujcie stolik albo wybierzcie lokal z dużymi stołami; w święto kolejki w Harajuku są długie.'],
  ['14:00','Spacer w stronę Shibuyi','Oglądanie witryn po drodze, bez kolejnych zakupowych przystanków; runda po sklepach skończyła się przed lunchem. Po drodze wejdźcie na 14. piętro Shibuya Scramble Square i kupcie w kasie bilet Martyny na wybrany slot: bilet dziecięcy jest tylko w kasie w dniu wizyty, z dzieckiem i dorosłym z biletem; kasa sprzedaje go także wtedy, gdy w internecie biletów już nie ma, ale wcześniej łatwiej o ten sam slot.'],
  ['14:30','Pokémon Center Shibuya','Tylko jeśli nie macie rezerwacji w Pokémon Café na jutro: wtedy to jedyna wizyta u Pokémonów. Sklep jest w Shibuya PARCO, na 6. piętrze. Jeśli wydaje bilety na godzinę wejścia, weźcie termin kończący się przed 16:30; gdy takiego nie ma, odpuśćcie. Z rezerwacją Café ten punkt wypada, a przerwa zaczyna się wcześniej.','opcja'],
  ['15:45','Miyashita Park lub kawiarnia','Godzina siedzenia, napoje i toaleta. W deszczu wybierzcie wnętrze.','bufor'],
  ['17:00','Wejście do Shibuya Sky; Hachikō tylko przy zapasie','Cel: 14. piętro około 17:00, czas na dziecięcy bilet, toalety i kolejkę przed slotem. Godziny wejścia przestrzegajcie zgodnie z biletem; nie przesuwamy jej dla sklepów. Miejcie przy sobie paszporty.',,'Siedem biletów na ten sam slot: sześć online (jeden zakup mieści do 8 biletów) i jeden dziecięcy dla Martyny w kasie. Bilet dziecięcy obejmuje też 12-latków ze szkoły podstawowej, więc Marcel i Tomasz mogą się kwalifikować, ale nie wiadomo, czy kasa uzna polską szkołę; bezpieczniej kupić im bilety online razem z dorosłymi.'],
  ['{{sky.start}}','Shibuya Sky • cała siódemka','Sloty są 20-minutowe; celem jest {{sky.slot}}, czyli widoki przed zachodem ({{sky.zachod}}) i po nim. Zależne od zakupionego slotu i pogody.','rezerwacja'],
  ['19:15','Kolacja dla siedmiu i powrót','Sushi albo yakiniku z rezerwacją; bez niej w Shibui czeka się długo. Bez dodatkowych zakupów po kolacji.'],
 ],
 facts:[['Umiarkowanie; dużo przy wszystkich opcjach','Chodzenie'],['Metro + pieszo','Transport']],
 tips:['Aktualne okno sprzedaży i zasady dziecięcego biletu sprawdźcie na oficjalnej stronie Shibuya Sky przed zakupem.','Zakupy tax-free w 2027 działają w nowym systemie zwrotu. Zachowujcie dokumenty i towary do kontroli wywozu; szczegóły w Niezbędniku.'],
 links:[A('meiji','Meiji Jingū - opcja'),A('streetwear','Streetwear'),A('pokemon-shibuya','Pokémon Center Shibuya - wariant bez Café'),A('shibuya-sky','Shibuya Sky')],more:[]},

{date:'2027-05-05',dow:'środa',dd:'5 maja',city:'tokio',title:'Urodziny Marcela • Pokémon Café i teamLab Borderless',level:'r',stay:'tokio1',
 lead:'Marcel kończy 13 lat. Urban, Marcin, Marcel i Tomasz idą do Pokémon Café. Sylwia, Asia i Martyna mają własny lunch. Po południu cała siódemka zwiedza teamLab Borderless i świętuje przy kolacji.',
 chips:['13. urodziny Marcela','Pokémon Café × 4','teamLab Borderless × 7'],
 brief:{start:'09:30 śniadanie',end:'około 20:00',focus:'Pokémon Café dla chłopaków i teamLab Borderless dla całej siódemki.',must:'Spotkanie o 15:00 przy wejściu do Borderless w Azabudai Hills i kolacja o 18:30.',cut:'Zakupy w TOKYO DX. Bez stolika w Café chłopaki jedzą zwykły lunch.',check:'Stolik dla czterech i siedem wejść do muzeum wymagają osobnych rezerwacji. Godziny są planowane.'},
 tl:[
  ['09:30','Śniadanie i pakowanie przed Hakone','Ważymy bagaże, sprawdzamy bilety do Hakone i ustalamy miejsce spotkania w Azabudai Hills.'],
  ['10:30','Chłopaki ruszają do Nihombashi','Urban, Marcin, Marcel i Tomasz jadą do Takashimaya S.C. East. Sylwia, Asia i Martyna mają czas dla siebie i lunch w okolicy Azabudai Hills.'],
  ['11:15','Pokémon Center TOKYO DX','Sklep na 5. piętrze obok kawiarni. Jeśli jest kolejka, zostawcie czas na dotarcie do stolika 15 minut przed rezerwacją.','opcja'],
  ['12:30','Pokémon Café • Urban, Marcin, Marcel i Tomasz','Jeden stolik dla czterech osób. Planujemy 90 minut, do 14:00. Bez rezerwacji wybieramy inny lunch, a do muzeum idziemy zgodnie z planem.','rezerwacja','Wybierzcie godzinę, która pozwoli wyjść do 14:00.'],
  ['14:00','Dojazd do Azabudai Hills','Chłopaki jadą z Nihombashi prosto do muzeum. Sylwia, Asia i Martyna dochodzą po lunchu. Obie grupy kierują się do Garden Plaza B, B1.'],
  ['15:00','Zbiórka całej siódemki przy wejściu do Borderless','Sprawdzamy bilety i zostawiamy czas na szafki i toalety.','bufor'],
  ['15:30','teamLab Borderless • cała siódemka','Dwie godziny na wspólne odkrywanie sal ze światłem i projekcjami w Azabudai Hills. Spotkanie przy wyjściu o 17:30.','rezerwacja','Kupcie siedem biletów na tę samą godzinę. Wybierzcie Borderless w Azabudai Hills.'],
  ['17:30','Wyjście z muzeum i przejazd na kolację','Godzina na zebranie grupy i spokojny dojazd do restauracji.','bufor'],
  ['18:30','Kolacja urodzinowa Marcela w siódemkę','Itamae Sushi Akasaka • siedem miejsc przy ladzie do potwierdzenia.','rezerwacja','Potwierdźcie możliwość zamawiania z karty dla siedmiu osób w Dzień Dziecka.'],
 ],
 facts:[['Około dwóch godzin w muzeum','Chodzenie'],['Metro i spacer','Transport']],
 tips:['W dniu wizyty Marcel kończy 13 lat. Przy wyborze biletów uwzględnijcie wiek w dniu wejścia.'],
 links:[A('pokemon','Pokémon Café'),A('borderless','teamLab Borderless')],more:[]},

{date:'2027-05-06',dow:'czwartek',dd:'6 maja',city:'hakone',title:'Hakone i odpoczynek nad jeziorem',level:'y',stay:'hakone',
 lead:'Kolejki i Ōwakudani przy dobrej pogodzie, a od popołudnia ryokan, kolacja i onsen. Najważniejszy jest spokojny pobyt w Hanaori.',
 chips:['Metro Hakone po rezerwacji','Meldunek od 15:00','Bez porannej kąpieli jutro'],
 brief:{start:'09:15 z hotelu',end:'od 15:30 w ryokanie',focus:'Dotrzeć nad jezioro i odpocząć.',must:'Nocleg i kolacja w Hanaori. Cel meldunku 15:00-16:00.',cut:'Rejs, Hakone-jinja i dodatkowe muzeum. Kolejka tylko gdy działa i są dobre warunki.',check:'Bilety odcinkowe na 6 maja, bez rejsu. Na 7 maja potwierdźcie samochód do Odawary. Rano sprawdźcie transport. Prywatna wanna w pokoju Deluxe nie ma wody termalnej. Hotel potwierdził prywatne kąpiele 6 maja o 17:30 i 18:00. Kolacja dla siedmiu osób o 19:45.'},
 tl:[
  ['08:00','Śniadanie i kontrola pogody','Bagaże spakowane wczoraj. Sprawdźcie status Hakone Navi; przy ostrzeżeniach o poważnych zakłóceniach uzgodnijcie dojazd z hotelem.'],
  ['09:15','Wyjście na stację Akasaka','Linia Chiyoda, dwie stacje do Omotesandō. Wychodzimy z zapasem na dojście, metro i znalezienie miejsca oczekiwania na ekspres; na peronie bądźcie około 9:50.'],
  ['{{metrohakone.odj}}','Romancecar „Metro Hakone” z Omotesandō','Bezpośredni pociąg do Hakone-Yumoto, przyjazd {{metrohakone.przyj}}, bez przesiadki na dworcu Shinjuku. Miejsca według rezerwacji; dzieci siedzą przy dorosłych.','rezerwacja','Godzina z obecnego rozkładu dni roboczych; rozkład na 2027, miejsca i sposób zakupu biletu do potwierdzenia. Kupcie bilet podstawowy i dopłatę za Romancecar. Odawara to granica kalkulacji ceny, jedziemy bez przesiadki do Hakone-Yumoto. Jeśli tego kursu nie będzie w rozkładzie 2027 albo zabraknie miejsc, już przy rezerwacji wybierzcie Romancecar z Shinjuku o 10:00, z wyjściem z hotelu o 9:00. To wariant wybierany wcześniej, nie ratunek po spóźnieniu. Rezerwację miejsc dla całej siódemki koordynuje jedna osoba: w aplikacji EMot jeden zakup mieści do ośmiu miejsc, wybieranych na mapie, ze sprzedażą od 10:00 JST miesiąc przed jazdą. Priorytetem jest ten sam pociąg i miejsca dzieci przy dorosłych; wspólny wagon w miarę dostępności. Sprawdźcie, który odcinek pokrywa bilet podstawowy. Przygotujcie dalszy przejazd do Gōry przed przesiadką o 12:05.'],
  ['12:05','Kolej górska do Gōry','Następnie kolejka do Sōunzan i linowa do Ōwakudani. Bufory na przesiadki i kolejki; w razie opóźnień skróćcie pobyt na górze. Przyjazd 11:48 daje tylko 17 minut. 12:05 wybieramy wyłącznie bez dodatkowych formalności; zakup biletów lub nadanie bagażu wymaga 15-30 minut i następnego pociągu. Wtedy skracamy Ōwakudani, chroniąc meldunek do 16:00.'],
  ['13:20','Ōwakudani i lunch','Tylko gdy rejon i kolejka są otwarte. Przy kolejce do restauracji wybierzcie prosty posiłek i krótszy postój; miejcie przekąski kupione przed wyjazdem. Priorytetem jest dotarcie do hotelu, nie pełny lunch na górze. Widok na Fudżi zależy od warunków. Czarne jajka to ciekawostka, nie obowiązkowy przystanek.'],
  ['14:40','Zjazd do Tōgendai','Kolejką linową nad jezioro, następnie pieszo do Hanaori.'],
  ['15:30','Meldunek i odpoczynek','Pokój Deluxe ma prywatną wannę na świeżym powietrzu, lecz woda nie jest termalna. Możecie z niej korzystać bez dopłaty. Na dziś wybieramy wyłącznie kąpiele prywatne, bez publicznych łaźni z dziećmi. Hotel potwierdził prywatne kąpiele 6 maja o 17:30 i 18:00. Kolacja dla siedmiu osób o 19:45. '+TRIP.hotels.hakone.text+' Typ pokoju i szczegóły są w prywatnych potwierdzeniach.'],
  ['15:45','Potwierdzenie wcześniej zamówionego transferu','Dziś potwierdźcie w recepcji vana albo dwa samochody na jutro o 09:00: siedem miejsc pasażerskich plus kierowca, przestrzeń na bagaże, cena i stan dróg. Przy opóźnionym dojeździe zadzwońcie przed 16:00, nie czekając na meldunek.','bufor','Transfer zamówcie wcześniej i uzgodnijcie warunki zdalnie do 20.04; ponownie potwierdzić 6.05 przed 16:00. Według maila hotelu anulowanie taxi zwykle do 16:00 dnia poprzedniego bez opłaty; potwierdźcie warunki konkretnego zamówienia.'],
  ['17:30','Prywatny onsen • Urban, Sylwia, Marcel i Martyna','Do 18:10. Cena za rodzinną łaźnię wynosi {{hanaori.bath}}. Spóźnienie skraca czas kąpieli.','zarezerwowane'],
  ['18:00','Prywatny onsen • Asia, Marcin i Tomasz','Do 18:40 w osobnej łaźni. Cena za sesję wynosi {{hanaori.bath}}.','zarezerwowane'],
  ['19:45','Wspólna kolacja w Hanaori','Hotel potwierdził stolik dla siedmiu osób. Bufet w cenie pobytu.','zarezerwowane'],
  ['21:15','Spokojny wieczór w pokoju','Odpoczynek lub prywatna wanna przy pokoju. Publicznych łaźni z dziećmi nie planujemy; rano już bez kąpieli.','opcja'],
 ],
 facts:[['Umiarkowanie, kilka przesiadek','Chodzenie'],['Romancecar + kolejki','Transport']],
 tips:['Przy wietrze rejs nie jest pewnym planem B: statki również mogą stanąć.','Gdy nie działa kolejka linowa, jedźcie z Hakone-Yumoto autobusem w stronę Tōgendai tylko po potwierdzeniu kursowania. Alternatywę przez Gōrę uzgodnijcie z recepcją; nie dodawajcie muzeum kosztem dojazdu i meldunku.','Status transportu: <a href="https://www.hakonenavi.jp/international/en/status_information" target="_blank" rel="noopener">Hakone Navi</a>. Brak kolejki nie oznacza anulowania Hanaori. Bezpłatną rezygnację rozważamy do 2.05 o 23:59 JST; 5-6.05 przy poważnych ostrzeżeniach uzgadniamy bezpieczeństwo dojazdu i wyjazdu na lot 7.05, a ewentualne zwolnienie z opłaty potwierdzamy z hotelem i Booking.'],
 links:[A('hakone-pass','Bilety odcinkowe i Romancecar'),A('owakudani','Ōwakudani'),A('ashi','Jezioro Ashi')],
 more:[['Co przy niedziałającej kolejce?','Celem pozostaje hotel, nie zamknięcie pętli turystycznej. Sprawdźcie autobusy i drogi z Hakone-Yumoto do Tōgendai. Przy poważnych zakłóceniach skontaktujcie się z recepcją przed wjazdem w góry.']]},

{date:'2027-05-07',dow:'piątek',dd:'7 maja',city:'hakone',title:'Z Hakone na lotnisko z zapasem',level:'r',
 lead:'To dzień podróży. Śniadanie, wczesny wyjazd z gór i lot z Narity o {{lot.nrt.odlot}}. Lunch i sklepy na dworcu tylko z rzeczywistego zapasu czasu.',
 chips:['Wyjazd około 09:00','Narita około 14:00','Powrót 8.05 rano'],
 brief:{start:'08:00 śniadanie',end:'8.05 o {{lot.waw.przylot}} w WAW',focus:'Dotrzeć na Naritę co najmniej trzy godziny przed lotem.',must:'Wyjazd z Tōgendai około 09:00; lot NRT {{lot.nrt.odlot}}.',cut:'Sklepy na dworcu. Przy opóźnieniu lunch kupcie na wynos.',check:'Zamówcie transfer z wyprzedzeniem; nie jest jeszcze zarezerwowany. Dzień wcześniej potwierdźcie kierowcę, cenę i drogi. Przy spodziewanych utrudnieniach uzgodnijcie wcześniejszy wyjazd do Odawary, np. 07:00-08:00, oraz wcześniejsze wymeldowanie. Autobus T to alternatywa do wybrania przed wyjazdem, nie powód do szukania taksówki dopiero po spóźnieniu.'},
 tl:[
  ['08:00','Śniadanie i wymeldowanie','Bez porannej kąpieli. Wszystko spakowane przed wyjściem.'],
  ['08:45','Recepcja Hanaori i bagaże','Bądźcie gotowi przed przyjazdem wcześniej zamówionego samochodu. Sprawdźcie drogę z recepcją.','bufor'],
  ['09:00','Van albo dwa samochody do Odawary','Około godziny jazdy, cel na dworcu {{odawara.przyj}} z zapasem na ruch. Przy przewidywanych utrudnieniach wyjazd wcześniej, np. 07:00-08:00, po uzgodnieniu transportu z recepcją dzień wcześniej. Wtedy również śniadanie, wymeldowanie i zbiórkę przesuwamy wcześniej. Można zachować Kodamę o {{kodama.odj}} i poczekać w Odawarze; wcześniejszy pociąg wymaga zmiany obu rezerwacji i dostępnych miejsc. Dla siedmiu osób z bagażem potrzebne są dwa auta albo dziewięcioosobowy van; zwykły minivan mieści najwyżej sześć osób. Taksówki czekają tylko przy przystanku Tōgendai, a gdy ich nie ma, hotel lub Hakone Mobility Service zamawia je telefonicznie. Hotelowy shuttle jeździ do Gōry, nie do Odawary.','rezerwacja','Rekomendowany wariant, do zamówienia wcześniej. Szacunek hotelu z 26.09.2026 dla jednego auta: około {{hanaori.taxi}}, możliwe {{hanaori.van}} za wybór typu auta.'],
  ['{{odawara.przyj}}','Odawara: przejście na shinkansen','Docelowa godzina przyjazdu, nie gwarancja. Do pociągu o {{kodama.odj}} zostaje około 45 minut na dojście, bramki i zapas przy opóźnieniu. W razie problemów sprawdźcie następne połączenie; zakupy pomijamy.','bufor'],
  ['{{kodama.odj}}','Shinkansen Kodama do Shinagawy','Odawara {{kodama.odj}}, Shinagawa {{kodama.przyj}}; według obecnego rozkładu to Kodama 808. Przy spóźnieniu: wcześniejszy pociąg odjeżdża o 10:45, późniejszy o 11:44; zmianę zróbcie w SmartEX przed odjazdem, w obu rezerwacjach. Każda rodzina może jechać osobno w obrębie tego samego składu.','zarezerwowane','Kupione i opłacone 24.11.2026 dla obu rodzin: dwie rezerwacje SmartEX, łącznie siedem miejsc. Finalny pociąg i miejsca: 7.04.2027 po 08:00 JST (1:00 w Polsce). Wspólny wagon w miarę dostępności.'],
  ['{{kodama.przyj}}','Shinagawa: przesiadka i szybki lunch','Dla grupy planujcie minimum 30 minut na zmianę peronu, bramki i toalety. Jedzenie na wynos lub szybki posiłek tylko przy dodatkowym zapasie; nie skracajcie bufora na NEX.','bufor'],
  ['{{nex0705.odj}}','Narita Express','Obecny rozkład: Shinagawa {{nex0705.odj}}, Terminal 1 o {{nex0705.przyj}}. Wcześniejszy 12:24 (na lotnisku 13:26), późniejszy 13:24 (14:31). Siedem miejsc na ten sam pociąg; każda rodzina ma swoje bilety.','rezerwacja','Rozkład na 2027 potwierdźcie przy zakupie. Zakup koordynuje jedna osoba; wspólny wagon w miarę dostępności.'],
  ['14:00','Narita: formalności przed lotem','Etihad odprawia w Terminalu 1. Sprawdźcie stanowiska i procedurę wywozu zakupów tax-free: towary pokazuje się celnikom przed oddaniem bagażu.','bufor'],
  ['15:00','Odprawa, kontrola i bramka','Odprawa online nie wyklucza sprawdzenia dokumentów przy stanowisku. Przestrzegajcie godzin z karty pokładowej.'],
  ['{{lot.nrt.odlot}}','Narita → Abu Zabi → Warszawa','Godzina pierwszego lotu z e-biletu. W Abu Zabi pozostajecie w tranzycie, bez drugiego stopoveru hotelowego.','lot'],
  ['8.05 {{lot.waw.przylot}}','Lądowanie w Warszawie','Sobota 8 maja. Powrót do domu i spokojny weekend po podróży.','lot'],
 ],
 facts:[['Mało, ale długi dzień podróży','Chodzenie'],['Transfer + 2 pociągi + 2 loty','Transport']],
 tips:['Transfer nie jest jeszcze zarezerwowany. Autobus T jest tańszą alternatywą, ale nie gwarantuje wejścia całej siódemki do konkretnego kursu: według obecnego rozkładu około 65 minut, kurs i dojście potwierdźcie przed wyborem tej opcji. Nie czekajcie na nieudany autobus, żeby dopiero szukać auta. Taksówka także nie rozwiązuje zamknięcia drogi.','Przy problemach z NEX poproście obsługę JR o aktualną alternatywę. Nie jedźcie samodzielnie na inne lotnisko ani nie zakładajcie, że każda trasa będzie działać.','Towary tax-free i dokumenty miejcie dostępne do kontroli. Zapasu na lotnisku nie przeznaczamy z góry na zakupy.'],
 links:[A('nex','Narita Express'),A('smartex','SmartEX')],
 more:[['Dlaczego wcześniejszy wyjazd?','Przed lotem są trzy niezależne odcinki transportu. Godzina dodatkowego zapasu jest tu bardziej wartościowa niż kolejny sklep. Zmiana połączenia lub taksówka może kosztować więcej; rezerwa budżetowa służy właśnie takim sytuacjom.']]},
];

// Korekty tempa dla siedmiu osób, wspólne dla strony, wydruku i prezentacji.
const april30 = DAYS.find(d=>d.date==='2027-04-30');
const timeChanges = {'14:45':'15:30','15:30':'16:15','16:30':'17:15','17:30':'18:00'};
april30.tl.forEach(s=>{s[0]=timeChanges[s[0]]||s[0];s[2]=s[2].replace('Yasaka o 17:30','Yasaka o 18:00');});
STEPX['2027-04-30']=Object.fromEntries(Object.entries(STEPX['2027-04-30']).map(([k,v])=>[timeChanges[k]||k,v]));
april30.tl.find(s=>s[1]==='Fushimi Inari')[2]='Start około 10:00 bez pobudki o świcie. Nie zatrzymujcie całej wizyty przy pierwszym tunelu torii: jeśli macie siłę, przejdźcie dalej i nieco wyżej, gdzie może być spokojniej. Limit 75-90 minut, bez obowiązku wejścia na szczyt. Dodatkowe schody są opcjonalne; przy zmęczeniu zostaje dolna pętla. Punkt zbiórki: brama Rōmon. Sjesta pozostaje bez zmian.';
april30.tips.push('Późniejsze Kiyomizu nie gwarantuje pustek. Potwierdźcie godzinę zamknięcia na 2027; obecnie 18:00. Po zejściu sklepy nie są priorytetem. Bez Kiyomizu spotkanie przy Yasaka o 18:00.');
const nara=DAYS.find(d=>d.date==='2027-05-01');
nara.tl.find(s=>s[0]==='11:15')[2]+=' Wariant Nigatsu-dō: po Wielkim Buddzie przejdźcie w stronę pawilonu, zamiast wracać od razu na lunch. Około 12:05-12:45 spacer z podejściem i schodami; lunch około 13:30, bez pokazu mochi, powrót pociągiem około 15:30 i hotel około 16:30. To wariant zamiast podstawowego popołudnia, nie dodatkowy punkt. Rodziny mogą wybrać różne wersje.';
nara.brief.cut='Pokaz mochi i kolejki. Nigatsu-dō opcjonalnie zamiast mochi, z późniejszym lunchem i powrotem; nie łączymy go z Kasuga Taisha.';
nara.more.push(['Spokojniejszy wariant: Nigatsu-dō','Po Tōdai-ji spacer do Nigatsu-dō zamiast pokazu mochi. Są schody i dodatkowe chodzenie. Lunch około 13:30, pociąg około 15:30, hotel około 16:30. <a href="https://www.visitnara.jp/venues/A01059/" target="_blank" rel="noopener">Oficjalny opis i lokalizacja</a>.']);
DAYS.find(d=>d.date==='2027-05-04').tips.push('Zostajemy przy dwóch wybranych sklepach i Cat Street. Bez dokładania Takeshita Street. Jeśli zachód nie jest priorytetem, przy zakupie Shibuya Sky rozważcie wcześniejszy dostępny slot i dopasujcie resztę dnia. Nie zmieniajcie już kupionych biletów bez sprawdzenia warunków.');
for(const d of DAYS.filter(d=>d.date>='2027-04-30'&&d.date<='2027-05-06')) d.tips.push('Bez rezerwacji czekamy na jedzenie najwyżej 15-20 minut, potem wybieramy inny lokal. Dopuszczamy stoliki 4+3. Przed rozdzieleniem ustalamy punkt i godzinę spotkania; każdy dorosły wie, za które dziecko odpowiada.');
const crowdLink='<a class="btn" href="https://global.kyoto.travel/en/comfort/" target="_blank" rel="noopener">Sprawdź tłumy w Kioto ↗</a>';
for(const date of ['2027-04-30','2027-05-02']) {
 DAYCROWD[date]+=' '+crowdLink+' Oficjalne prognozy i kamery sprawdźcie przed wyjściem oraz po sjeście. To odnośnik do bieżących danych, nie gwarancja pustych atrakcji.';
 DAYS.find(d=>d.date===date).tips.push(crowdLink+' Sprawdźcie aktualny obraz przed wyjściem.');
}
DAYCROWD['2027-04-30']+=' 30 kwietnia jest dniem roboczym, ale pomiędzy świętem a weekendem: nadal spodziewamy się turystów.';
DAYCROWD['2027-05-06']+=' 6 maja jest dniem roboczym po świętach; nie oznacza to braku kolejek.';
// Wskazówki z mapy „Poznaj Japonię” (poznajjaponie.pl/mapa); pełna lista w Niezbędniku, sekcja #poznaj-japonie.
{const t=(d,s)=>DAYS.find(x=>x.date===d).tips.push(s+' (mapa „Poznaj Japonię”; więcej w Niezbędniku)');
t('2027-04-30','Ninenzaka i widok na pagodę Yasaka są puste dopiero po zmroku: po kolacji można przejść tamtędy jeszcze raz. W dzień od tłumu ucieka się cichą uliczką Ishibe Kōji, gdzie nie robi się zdjęć.');
t('2027-05-01','Przy kolejkach w lokalach: sushi w liściu persymony z Kakinoha Sushi Tanaka na wynos przy pasażu. Bezpłatny ogród Yoshikien leży między Tōdai-ji a stacją.');
t('2027-05-02','Lody z płatkiem złota przy sklepie Kinkaku-ji (około 700 ¥) to drobna atrakcja dla dzieci.');
t('2027-05-03','Zamiast zamkniętego wnętrza Sensō-ji: bezpłatny taras na 8. piętrze centrum informacji naprzeciw Kaminarimon, z widokiem na Nakamise i Skytree. Na przekąskę melonpan z Asakusa Kagetsudō.');
t('2027-05-04','Gdy Shibuya Sky przepadnie: taras MAGNET by SHIBUYA109 nad skrzyżowaniem, bez rezerwacji, około 1600 ¥ z napojem. Nie kupujcie obu.');
t('2027-05-07','Pokémon Store w Terminalu 1 Narity jest na 4. piętrze, w skrzydle południowym, przed kontrolą bezpieczeństwa.');}
