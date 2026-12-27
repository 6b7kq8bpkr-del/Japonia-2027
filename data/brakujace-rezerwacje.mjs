// Terminy organizacyjne nie gwarantują dostępności; dane bez numerów rezerwacji.
export const MISSING_BOOKINGS = [
  {
    id:'koto-book-now',sequence:7,taskId:'koto-pay-v1',taskIds:['koto-pay-v1'],
    date:'2026-12-29',label:'Priorytet • kontrola 29 grudnia',
    title:'Opłacić KOTO kartą • rezerwacja przyjęta',
    text:'2 maja o 11:20 w KOTO, 7 osób. Sprawdźcie kwotę 50 400 JPY za ceremonię ze strojami i opłaćcie przez link z maila. Zachowajcie potwierdzenie. Dopiero wtedy anulujcie Okamoto. Data kontroli jest organizacyjna.',
    href:'decyzje.html#koto-mail',alarms:['-P1D']
  },
  {
    id:'kinse-reply',taskId:'kinse-reply-v2',taskIds:['kinse-reply-v2'],date:'2027-01-08',label:'Kontrola 8 stycznia',
    title:'Ikebana • czekamy na odpowiedź Kinse',
    text:'Zapytanie wysłane dla Asi, Marcina i Martyny na 2 maja, 15:00–17:00. Sprawdźcie odpowiedź, cenę z kwiatami i podatkami, warunki anulowania i miejsce spotkania. Jeśli nie ma odpowiedzi, przypomnijcie się w tym samym wątku.',
    href:'days/2027-05-02.html'
  },
  {
    id:'hanaori-price',taskId:'hanaori-price-v1',taskIds:['hanaori-price-v1'],date:'2027-01-12',label:'Wycena • 12 stycznia',
    title:'Hanaori • uzyskać cenę transferu do Odawary',
    text:'7 maja o 09:00 dla siedmiu osób z bagażem. Poproście o cenę vana i dwóch taksówek z opłatami oraz zasady odwołania. Po wycenie sprawdźcie rezerwę w budżecie.',
    href:'days/2027-05-07.html'
  },
  {
    id:'sky-school',taskId:'sky-school-v1',taskIds:['sky-school-v1'],date:'2027-03-15',label:'Kontrola 15 marca',
    title:'Shibuya Sky • potwierdzić taryfę Marcela i Tomasza',
    text:'4 maja obaj mają 12 lat. Sprawdźcie u operatora, czy uzna polską szkołę podstawową, jaki dokument okazać i jak zapewnić dzieciom wejście na tę samą godzinę co dorosłym. Dziecięce bilety są obecnie dostępne w kasie w dniu wizyty.',
    href:'atrakcje.html#shibuya-sky'
  },
  {
    "id": "stopover-voucher-check",
    "sequence": 7,
    "taskId": "stopover-voucher-v2",
    "taskIds": [
      "stopover-voucher-v2"
    ],
    "date": "2027-01-08",
    "label": "Kontrola 8 stycznia",
    "title": "Stopover drugiej rodziny: odebrać voucher",
    "text": "Według podsumowania rozmowy z Etihad z 3.12 hotel Grand Millennium Al Wahda został potwierdzony, a ponowna wysyłka vouchera zlecona. Nadal potrzebny voucher na 27-28.04 oraz potwierdzenie liczby pokoi i łóżek dla trzech osób. Nie tworzyć drugiej rezerwacji. Jeśli dokumentu brak 7.12, ponowić kontakt.",
    "href": "rezerwacje.html",
    "alarms": [
      "-P1D",
      "-PT1H"
    ]
  },
  {
    "id": "sumo-booking-target",
    "taskId": "sumo-v3",
    "taskIds": [
      "sumo-v3"
    ],
    "date": "2027-02-28",
    "label": "Kupować po otwarciu; cel do 28.02",
    "title": "Sumo: kupić 7 biletów na 3.05 o 18:00",
    "text": "Pokaz z kolacją 18:00-20:00; dotarcie około 17:40. Sprawdzić sprzedaż maja, cenę i taryfę Martyny. 28.02 to zalecany cel, 31.03 kontrola awaryjna; żaden termin nie gwarantuje dostępności.",
    "href": "rezerwacje.html",
    "alarms": [
      "-P1D",
      "-PT1H"
    ]
  },
  {
    "id": "itamae-check",
    "sequence": 7,
    "taskId": "itamae-7-v1",
    "taskIds": ["itamae-7-v1"],
    "date": "2027-03-01",
    "label": "Kontrola 1 marca • termin orientacyjny",
    "title": "Itamae Sushi Akasaka • 7 miejsc przy ladzie",
    "text": "5 maja 2027 o 18:30 w Tokio • urodziny Marcela. Sprawdzić Tabelog i Hot Pepper (https://www.hotpepper.jp/strJ004633511/course/), a potem potwierdzić z lokalem (+81 3 6659 7288) siedem sąsiednich miejsc przy ladzie bez obowiązkowego zestawu. Jeśli kalendarz jest zamknięty, uzgodnić datę otwarcia. Pytanie po japońsku w planie 5 maja.",
    "href": "days/2027-05-05.html",
    "alarms": ["-P1D"]
  },
  {
    "id": "dinners-selection",
    "sequence": 6,
    "taskId": "restauracje-7-v1",
    "taskIds": [
      "restauracje-7-v1"
    ],
    "date": "2027-02-28",
    "label": "Wybrać do 28.02; rezerwować po otwarciu",
    "title": "Kolacje: wybrać lokale dla 7 osób",
    "text": "Gion 30.04 o 18:30 • dopuszczamy stoliki 4+3 tylko w Kioto. Urodziny w Itamae Sushi Akasaka mają osobne zadanie.",
    "href": "rezerwacje.html",
    "alarms": [
      "-P1D",
      "-PT1H"
    ]
  },
  {
    "id": "birthday-backup",
    "taskId": "birthday-borderless-v2",
    "taskIds": [
      "birthday-borderless-v2"
    ],
    "date": "2027-04-05",
    "label": "Od marca, kontrola 5.04",
    "title": "teamLab Borderless dla 7 osób • 5 maja",
    "text": "Sprawdzać sprzedaż na https://www.teamlab.art/e/tokyo/ i kupić siedem biletów do Azabudai Hills na 15:30. Zakup niezależny od stolika w Pokémon Café dla czterech osób. 5 kwietnia to termin kontroli.",
    "href": "atrakcje.html#borderless",
    "alarms": [
      "-P1D",
      "-PT1H"
    ]
  },
  {
    "id": "auh-late-checkout",
    "taskId": "auh-checkout-v1",
    "taskIds": [
      "auh-checkout-v1"
    ],
    "date": "2027-04-20",
    "label": "Uzgodnić do 20.04",
    "title": "Abu Zabi: potwierdzić późne wymeldowanie obu rodzin",
    "text": "Pisemnie uzgodnić korzystanie z pokoi 28.04 do około 17:30, opłaty i warunki. Sam voucher nie gwarantuje późnego wymeldowania. Przy braku zgody ustalić przechowanie bagażu i zmienić plan odpoczynku.",
    "href": "rezerwacje.html",
    "alarms": [
      "-P1D",
      "-PT1H"
    ]
  },
  {
    "id": "hakone-pass-ready",
    "sequence": 6,
    "taskId": "hakone-segments-v2",
    "taskIds": [
      "hakone-segments-v2"
    ],
    "date": "2027-05-05",
    "label": "Przygotować do 5.05 przed kolacją",
    "title": "Hakone • przygotować bilety odcinkowe dla 7 osób",
    "text": "Sprawdźcie zakres biletu z Tokio oraz dopłatę Romancecar. Przygotujcie przejazd przez Gōrę do Sōunzan. Na gondolę kupcie jeden bilet do Tōgendai z postojem w Ōwakudani. Bez rejsu, powrót autem 7 maja. Jeśli zmieni się powrót, porównajcie taryfy ponownie.",
    "href": "rezerwacje.html",
    "alarms": [
      "-P1D",
      "-PT1H"
    ]
  }
];
