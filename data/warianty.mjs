// Wspólne muzeum jest niezależne od wyniku rezerwacji stolika.
const museum=[35.6620,139.7407,'teamLab Borderless • Azabudai Hills, Garden Plaza B, B1'];
const base=[35.66979,139.733125,'MIMARU Tokyo Akasaka'];
export const ITAMAE='TOKYO SUSHI ITAMAE SUSHI Akasaka, 3-10-1 Akasaka, Minato, Tokyo';
const dinner=[35.6764437,139.7366623,'18:30 • Itamae Sushi Akasaka • 3-10-1 • 7 miejsc przy ladzie do potwierdzenia',ITAMAE];
const evening=[dinner,[35.6924,139.7008,'Shinjuku • opcja po kolacji do 20:00 • wschodnie wyjście'],[35.6950,139.7019,'Godzilla Road • opcjonalnie']];
export const POKEMON = {
 state:'boys',
 note:'5 maja Pokémon Café dla czterech chłopaków i teamLab Borderless dla siedmiu osób. Bez stolika zostaje wspólne muzeum.',
 maps:[
  {id:'boys',label:'Chłopaki • przez Pokémon Café',points:[base,[35.680637,139.774437,'Pokémon Café • Nihombashi'],museum,...evening]},
  {id:'girls',label:'Sylwia, Asia i Martyna • do muzeum',points:[base,museum,...evening]}
 ]
};

export function mapModes(date,points){
  if(date==='2027-05-05')return [...POKEMON.maps,...POKEMON.maps.map(m=>({
    id:m.id+'-hotel',label:(m.id==='boys'?'Chłopaki':'Sylwia, Asia i Martyna')+' • po sushi do hotelu',
    points:[...m.points.slice(0,m.points.indexOf(dinner)+1),[...base.slice(0,2),'Powrót do MIMARU Tokyo Akasaka','MIMARU Tokyo Akasaka']]
  }))];
  if(date==='2027-05-06')return [
    {id:'local',label:'Na miejscu w Hakone',points:points.slice(1)},
    {id:'arrival',label:'Dojazd z Tokio',points}
  ];
  if(date==='2027-05-02'){
    const [gold,tea,shop,station]=points;
    const kinse=[34.992381,135.743905,'15:00 • Kinse Ryokan • miejsce do potwierdzenia','Kinse Ryokan Kyoto'];
    const garden=[35.034,135.718,'Ryōan-ji • opcjonalnie'];
    return [
      {id:'flowers',label:'Asia, Marcin i Martyna • ikebana',points:[station,gold,tea,kinse,station]},
      {id:'walk',label:'Pozostała czwórka • opcjonalny spacer',points:[station,gold,tea,shop,garden,station]}
    ];
  }
  if(date==='2027-05-04'){
    const [shrine,harajuku,shops,...common]=points;
    const meet=[35.665145,139.712617,'12:45 • stacja Omotesandō • zbiórka'];
    return [
      {id:'shopping',label:'Marcel z dorosłym • zakupy',points:[harajuku,shops,meet,...common]},
      {id:'meiji',label:'Pozostała piątka • Meiji Jingū',points:[shrine,meet,...common]}
    ];
  }
  return [];
}
