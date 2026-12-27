import budget from './budget.cjs';
// Druga para: dwoje dorosłych i syn (12 lat w czasie wyjazdu), te same daty i ten sam układ podróży co my.
// CENY: archiwum odczytów Google Flights sprzed zakupu (monitoring zakończony 13.11.2026, zadanie wyłączone).
// Kwoty drugiej rodziny nie są publikowane na stronie; potwierdzenia i rozliczenia są w zahasłowanej zakładce.
export const DP_SZUKAJ = 'https://www.google.com/travel/flights/search?tfs=CBwQAhonEgoyMDI3LTA0LTI3MgJFWWoMCAISCC9tLzA4MW1fcgcIARIDTlJUGicSCjIwMjctMDUtMDcyAkVZagcIARIDTlJUcgwIAhIIL20vMDgxbV9AAUABQAFIAXABggELCP___________wGYAQE&tfu=EgYIABAAGAA&hl=pl&gl=pl&curr=PLN';
export const DP_STOPOVER = 'https://www.etihad.com/en-pl/abu-dhabi/stopover';
// Bilety kupione: monitoring cen zakończony, zadanie wyłączone. Godziny lotów uzupełnić z ich e-biletów.
export const DP_KUPIONE = {date:'2026-11-13', total:11240.28, zl:'11 240,28 zł',
  godziny:'Godziny są takie same jak nasze na wszystkich odcinkach: 27.04 Warszawa 11:50 → Abu Zabi 19:25, noc w Abu Zabi w pakiecie stopover, 28.04 Abu Zabi 21:25 → Narita 29.04 12:45, 7.05 Narita 18:00 → Warszawa 8.05 06:50. Taryfa Economy Basic: bagaż podręczny 7 kg na osobę.'};
export const CENY = [
  {date:'2026-11-13', total:11913, note:'Punkt startowy. Wylot 27.04 11:50, w Naricie 28.04 12:45 (2 h przesiadki w Abu Zabi); powrót 7.05. Google: „ceny są obecnie typowe”.'},
];

export const DP_KOLEJ = {date:'2026-11-13', outboundJPY:budget.OTHER_RAIL[0], returnJPY:budget.OTHER_RAIL[1], totalJPY:budget.total(budget.OTHER_RAIL.slice(0,2)), kodamaJPY:budget.OTHER_RAIL[2], paidTotalJPY:budget.total(budget.OTHER_RAIL), rate:budget.RATE, paid:true};
// Koszty poza lotami na trzy osoby (dane robocze, poza stroną publiczną). Hotele według potwierdzeń Booking, reszta to szacunki.
export const DP_KOSZTY = [
  {category:'hotels', co:'Abu Zabi: nocleg w pakiecie stopover', zl:0, zrodlo:'Nocleg w pakiecie z biletem. Na miejscu opłata hotelowa 15 AED za pokój za noc; przy jednym pokoju dla trzech osób to około 17 zł.'},
  {category:'hotels', co:'Kioto: 4 noce, 29.04-3.05', zl:Math.round(234951*DP_KOLEJ.rate), zrodlo:'Zarezerwowane (Booking): 234 951 JPY. Bezpłatne anulowanie do 21.04.2027 23:59 JST; płatność odroczona 19.04.2027.'},
  {category:'hotels', co:'Tokio: 3 noce, 3-6.05', zl:Math.round(169200*DP_KOLEJ.rate), zrodlo:'Zarezerwowane (Booking): 169 200 JPY. Bezpłatne anulowanie do 25.04.2027 23:59 JST; płatność odroczona 23.04.2027.'},
  {category:'hotels', co:'Hakone: 1 noc z kolacją i śniadaniem, 6-7.05', zl:Math.round(136890*DP_KOLEJ.rate), zrodlo:'Zarezerwowane (Booking): 136 890 JPY + 450 JPY podatku na miejscu. Bezpłatne anulowanie do 2.05.2027 23:59 JST; płatność odroczona 30.04.2027. Kashikiri osobno.'},
  {category:'transport', co:'Shinkansen Shinagawa-Kioto i Kioto-Tokio', zl:DP_KOLEJ.totalJPY*DP_KOLEJ.rate, zrodlo:'Kupione i opłacone 13.11.2026. 29.04 zmienione na Green Car 3.12.2026: 57 720 JPY; 3.05 Ordinary: 43 110 JPY, razem 100 830 JPY po kursie 2,40 zł za 100 JPY. Syn płaci jak dorosły.'},
  {category:'transport', co:'Kodama Odawara-Shinagawa 7.05', zl:DP_KOLEJ.kodamaJPY*DP_KOLEJ.rate, zrodlo:'Kupione i opłacone 24.11.2026: 10 290 JPY, trzy taryfy dorosłe. PLN szacunkowe; rzeczywiste rozliczenie banku do uzupełnienia.'},
  {category:'transport', co:'Pozostała kolej, metro, Hakone, taksówki', zl:2200-budget.HAKONE.other.saving+Math.round(3*730*budget.RATE), zrodlo:'Szacunek: Narita Express w obie strony, bilety odcinkowe w Hakone i Romancecar, Nara z dopłatą za Aoniyoshi (2 190 JPY), metro i karty IC dla trzech dorosłych taryf. Przy powrocie samochodem 7 maja koszt lokalnych przejazdów spada z 18 000 do 9 600 JPY. Cenę transferu do Odawary trzeba potwierdzić.'},
  {category:'food', co:'Itamae Sushi • dopłata za kolację urodzinową', zl:450-187.5, zrodlo:'Plan 450 zł z napojami. Połowa dziennej stawki 375 zł już pokrywa zwykłą kolację.'},
  {category:'food', co:'Jedzenie, 11 dni', zl:4125, zrodlo:'Ta sama stawka co u nas: 125 zł na osobę dziennie.'},
  {category:'attractions', co:'Atrakcje', zl:2300+Math.round((21600-9100)*budget.RATE), zrodlo:'Udział trójki w KOTO z kimonami 21 600 JPY (3/7), cena ikebany dla dwojga do potwierdzenia, sumo z kolacją 48 000 JPY (od 12 lat cena dorosła), Shibuya Sky około 10 200 JPY, świątynie i bilety drobne.'},
  {category:'extras', co:'Ubezpieczenie, internet, pamiątki, rezerwa', zl:2250, zrodlo:'Proporcjonalnie do naszej rezerwy 3 000 zł na cztery osoby.'},
];

// Decyzje do podjęcia, w kolejności. due = do kiedy decyzja ma sens (strona odlicza dni).
export const DP_DECYZJE = [
  {done:true, due:'2026-11-13', co:'Jedziemy razem: Joanna, Marcin i Tomasz', opis:'Druga rodzina dołączyła do wspólnego planu. Tomasz (12 lat podczas podróży) ma taryfę dorosłą w pociągach. Razem: czworo dorosłych i troje dzieci, siedem osób.'},
  {done:true, due:'2026-11-13', co:'Hotele w Japonii zarezerwowane', opis:'Kioto, Tokio i Hanaori potwierdzone. Terminy płatności i anulowania w prywatnej zakładce.'},
  {done:true, due:'2027-01-25', co:'Loty Etihad kupione 13.11.2026', opis:'Taryfa Economy Basic z nocą w Abu Zabi (stopover), trzy bilety dorosłe: 11 002,80 zł za loty i 237,48 zł opłaty za rezerwację stopoveru, razem 11 240,28 zł. Godziny wszystkich odcinków są takie same jak nasze. W taryfie Basic tylko bagaż podręczny 7 kg na osobę.'},
  {due:'2027-01-08', co:'Stopover: hotel potwierdzony, czekamy na voucher', opis:'Według podsumowania rozmowy z Etihad z 3.12 hotel Grand Millennium Al Wahda został potwierdzony i zlecono ponowną wysyłkę vouchera. Sprawdźcie dokument: właściwy hotel, liczbę pokoi, łóżka dla trzech osób oraz późne wymeldowanie 28.04. Sam zakup lotów ze stopoverem nie potwierdza tych szczegółów.'},
  {done:true, due:'2026-11-13', co:'Shinkanseny kupione: oba przejazdy dla trzech osób', opis:'SmartEX: 29.04 Nozomi 51 z Shinagawy o 16:55 do Kioto i 3.05 Nozomi 6 z Kioto o 10:01 do Tokio. Opłacono 86 220 JPY za oba odcinki, po trzy taryfy dorosłe. Miejsca i ostateczne pociągi zostaną potwierdzone 29.03 i 3.04; wtedy sprawdźcie możliwość miejsc blisko naszej czwórki.'},
  {done:true, due:'2026-11-24', co:'Kodama Odawara-Shinagawa kupiona', opis:'Trzy miejsca opłacone 24.11.2026. Finalny pociąg i miejsca 7.04.2027. Szczegóły w prywatnych rezerwacjach.'},
  {due:'2027-03-31', co:'Atrakcje wspólne • KOTO, sumo, Shibuya Sky', opis:'KOTO przyjęło rezerwację na 2 maja o 11:20, płatność przed wizytą. W marcu sprawdźcie bilety na sumo i potwierdźcie taryfy 12-latków na Shibuya Sky przed kwietniową sprzedażą.'},
  {due:'2027-01-31', co:'Paszporty i ubezpieczenie', opis:'Emiraty wymagają paszportu ważnego co najmniej 6 miesięcy od wjazdu. Paszport dziecięcy ważny jest krócej niż dorosły, więc sprawdźcie datę ważności syna. Ubezpieczenie z ochroną kosztów rezygnacji warto kupić zaraz po biletach.'},
];

// Jedno zestawienie kategorii dla strony, kalkulatora porównawczego i druku.
export const DP_TOTALS = DP_KOSZTY.reduce((totals, item) => {
  totals[item.category] = (totals[item.category] || 0) + item.zl;
  return totals;
}, {flights:DP_KUPIONE.total});
