// Wspólne muzeum jest niezależne od wyniku rezerwacji stolika.
const museum=[35.6620,139.7407,'teamLab Borderless • Azabudai Hills, Garden Plaza B, B1'];
const base=[35.6723,139.7367,'Akasaka • hotel'];
const evening=[[35.6924,139.7008,'Shinjuku • wschodnie wyjście'],[35.6950,139.7019,'Godzilla Road • widok z ulicy']];
export const POKEMON = {
 state:'boys',
 note:'5 maja Pokémon Café dla czterech chłopaków i teamLab Borderless dla siedmiu osób. Bez stolika zostaje wspólne muzeum.',
 maps:[
  {id:'boys',label:'Chłopaki • przez Pokémon Café',points:[base,[35.6817,139.7740,'Pokémon Café • Nihombashi'],museum,...evening]},
  {id:'girls',label:'Sylwia, Asia i Martyna • do muzeum',points:[base,museum,...evening]}
 ]
};
