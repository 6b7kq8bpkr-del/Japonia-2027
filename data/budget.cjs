// Kwoty potwierdzone w JPY i budżet bazowy. PLN to kurs planistyczny, nie obciążenie karty.
const RATE = 0.024;
const OUR_RAIL = [70040,50290,12000];
const OTHER_RAIL = [57720,43110,10290];
const OUR_HOTELS = [219283,142128,139032];
const total = values => values.reduce((sum,value)=>sum+value,0);
// Lokalny odcinek od Odawary, bez rejsu. Dojazd z Tokio, dopłata za ekspres
// i samochód do Odawary pozostają poza porównaniem. Zaokrąglamy raz na rodzinę.
function hakone(adults, children) {
 const pass = adults*6000 + children*1500;
 const tickets = adults*(1200+2000) + children*(610+700);
 return {pass,tickets,saving:Math.round((pass-tickets)*RATE)};
}
const HAKONE = {ours:hakone(3,1),other:hakone(3,0)};
// Aoniyoshi: dopłata za 3 osoby dorosłe i dziecko. Rezerwa na wycenę auta w Hakone: 367 zł.
const NARA_EXTRA = Math.round((3*730+370)*RATE);
const CALC = {nights:8,nightRate:1501.33,transport:5474-HAKONE.ours.saving+NARA_EXTRA,days:11,foodRate:500,sushiExtra:350,attractions:3800,extras:3000+367};
const TICKET = {family:13643.36,bag:0,total:13643.36,label:'27.04-7.05 ze stopoverem tam; powrót do WAW 8.05 - kupione 8.09.2026'};
const {paymentSplit}=require('../lib/payment-split.cjs');
module.exports = {HAKONE,paymentSplit,RATE,OUR_RAIL,OTHER_RAIL,OUR_HOTELS,total,CALC,TICKET};
