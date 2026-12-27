import {programRodzinny} from './program-rodzinny.mjs';
import {applyTimingCorrections} from './korekty-czasow.mjs';
import {ODCINKI as RAW_ROUTES} from './odcinki.mjs';
import {POKEMON} from './warianty.mjs';
// Jedno wejście do danych: wczytuje pliki i podstawia fakty z fakty.mjs w miejsce {{kluczy}}.
import {F} from './fakty.mjs';
import * as dni from './dni.mjs';
import * as sprawy from './sprawy.mjs';
import * as hotele from './hotele.mjs';
export const uzyte = new Set();
export const fill = s => s.replace(/\{\{([a-z0-9.]+)(\|h)?\}\}/g, (m,k,h) => {
  if(!(k in F)) throw new Error('Nieznany fakt '+m+' — dopisz go w data/fakty.mjs');
  uzyte.add(k); return h ? F[k].replace(/^0/,'') : F[k];
});
const deep = v => typeof v==='string' ? fill(v) : Array.isArray(v) ? v.map(deep)
  : (v && typeof v==='object') ? Object.fromEntries(Object.entries(v).map(([k,x])=>[k,deep(x)])) : v;
applyTimingCorrections(dni.DAYS, dni.STEPX, RAW_ROUTES);
programRodzinny(dni, RAW_ROUTES);
// Mapa podstawowego dnia nie prowadzi do muzeum usuniętego z agendy.
dni.GEO['2027-04-28'].splice(1,1);
for(const r of Object.values(RAW_ROUTES['2027-04-28']))r[4]=r[4].map(i=>i>1?i-1:i);
export const DAYS = deep(dni.DAYS).map(d=>['2027-05-04','2027-05-05'].includes(d.date)?{...d,brief:{...d.brief,check:POKEMON.note+' '+d.brief.check}}:d);
export const GEO = deep(dni.GEO), DAYRAIN = deep(dni.DAYRAIN), DAYCROWD = deep(dni.DAYCROWD);
GEO['2027-05-05'] = POKEMON.maps.find(v=>v.id===POKEMON.state).points;
// Zachowaj kolejność przejazdów w mapie i indeksach odcinków.
const abu=GEO['2027-04-28'];
GEO['2027-04-28']=[abu[1],abu[0],abu[1],abu[2]];
RAW_ROUTES['2027-04-28']['09:00'][4]=[0,1];
RAW_ROUTES['2027-04-28']['17:30'][4]=[2,3];
RAW_ROUTES['2027-05-06']['15:20'][4]=[4,5];
export const STEPX = Object.fromEntries(Object.entries(dni.STEPX).map(([d,o])=>[d,Object.fromEntries(Object.entries(o).map(([k,v])=>[fill(k),v]))]));
export const BOOKINGS = deep(sprawy.BOOKINGS).map(b=>({...b,owner:b.owner||(/paszport|ubezpieczenie|płatności|internet|IC|kalendarz/i.test(b.what)?'Każda rodzina':'Koordynator wspólnych rezerwacji')})), DEADLINES = deep(sprawy.DEADLINES).sort((a,b)=>a.date.localeCompare(b.date));
export const HOTELS = deep(hotele.HOTELS);
export {F};

export const ODCINKI = Object.fromEntries(Object.entries(RAW_ROUTES).map(([d,o])=>[d,Object.fromEntries(Object.entries(o).map(([k,v])=>[fill(k),deep(v)]))]));
