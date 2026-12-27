const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const {F}=require('./lib/facts.cjs'),{railRows}=require('./lib/rail.cjs'),B=require('./data/budget.cjs');
(async()=>{
 const {DAYS,BOOKINGS,DEADLINES}=await import('./data/index.mjs');
 assert.equal(B.total(B.OUR_RAIL),132330);assert.equal(B.total(B.OTHER_RAIL),111120);
 assert.equal(B.total(B.OUR_HOTELS),500443);
 assert.deepEqual(B.HAKONE.ours,{pass:19500,tickets:10910,saving:206});
 assert.deepEqual(B.HAKONE.other,{pass:18000,tickets:9600,saving:202});
 assert.equal(B.CALC.transport,5329);
 assert.equal(B.CALC.sushiExtra,350);
 const {POKEMON,ITAMAE}=await import('./data/warianty.mjs');
 for(const m of POKEMON.maps)assert.equal(m.points.filter(p=>p[3]===ITAMAE && p[2].includes('18:30')).length,1);
 assert(BOOKINGS.some(x=>x.id==='itamae-7-v1' && x.due==='2027-03-01'));
 const {DP_KOSZTY}=await import('./data/druga-para.mjs');
 assert.equal(DP_KOSZTY.find(x=>x.co.startsWith('Pozostała kolej')).zl,2051);
 assert(BOOKINGS.some(x=>x.id==='hakone-segments-v2' && x.due==='2027-05-05'));
 const c=B.CALC;
 assert.equal(Math.round(B.TICKET.total+c.nights*c.nightRate+c.days*c.foodRate+c.sushiExtra+c.transport+c.attractions+c.extras),44000);
 const {mapModes}=await import('./data/warianty.mjs');
 const returns=mapModes('2027-05-05').filter(m=>m.id.endsWith('-hotel'));
 assert.equal(returns.length,2);
 for(const m of returns){assert.equal(m.points.at(-2)[3],ITAMAE);assert.match(m.points.at(-1)[2],/MIMARU/);assert(!JSON.stringify(m).includes('Shinjuku'));}
 assert(BOOKINGS.some(x=>x.id==='okamoto-cancel-after-payment'&&!x.done&&!x.due));
 assert(BOOKINGS.some(x=>x.id==='koto-pay-v1'&&!x.done));
 assert(DAYS.find(d=>d.date==='2027-05-02').tl.some(x=>x[0]==='11:20'&&x[3]==='zarezerwowane'));
 assert(DAYS.find(d=>d.date==='2027-04-30').tl.some(x=>x[0]==='16:00'&&x[1].includes('Ninenzaka')));
 const pairs=[['29.04','n51.odj','n51.przyj'],['3.05','n6.odj','n6.przyj'],['7.05','kodama.odj','kodama.przyj']];
 for(const [date,start,end] of pairs){const row=railRows.find(r=>r[0]===date&&/Nozomi|Kodama/.test(r[2]));assert(row[2].includes(F[start])&&row[2].includes(F[end]));assert.equal(row[3],'done');}
 assert(railRows.find(r=>r[0]==='1.05'&&r[1]==='Kintetsu-Nara → Kioto')[5].includes('16:35'));
 assert(BOOKINGS.find(b=>b.id==='hanaori-transfer-v5').when.includes('20.04'));
 assert(DEADLINES.some(d=>d.id==='hanaori-transfer-reconfirm'&&d.utc==='2027-05-06T07:00:00Z'));
 for(const d of DAYS){for(const file of ['days/'+d.date+'.html','druk.html','druk-skrot.html','pokaz.html']){
  const html=fs.readFileSync(file,'utf8');assert(html.includes(d.brief.start),file+' start '+d.date);
  if(d.date==='2027-05-02')assert(html.includes('Ikebana • Asia, Marcin i Martyna'),file+' ikebana');
  if(d.date==='2027-05-04')assert(html.includes('Shibuya Sky • cała siódemka'),file+' Sky');
  if(d.date==='2027-05-05'){
    assert(html.includes('Pokémon Café • Urban, Marcin, Marcel i Tomasz'),file+' Café');
    assert(html.includes('teamLab Borderless • cała siódemka'),file+' Borderless');
    assert(!html.includes('Wariant Pokémon jeszcze nierozstrzygnięty'),file+' obsolete');
  }
 }}
 const step=(date,name)=>DAYS.find(d=>d.date===date).tl.find(r=>r[1].includes(name));
 for(const [date,name] of [['2027-04-30','Kiyomizu-dera'],['2027-05-01','Wielki Budda'],['2027-05-03','Sensō-ji'],['2027-05-04','Hachikō'],['2027-05-05','Shinjuku nocą']]){
   const item=step(date,name); assert(item,name); assert.notEqual(item[3],'opcja',name);
 }
 assert.equal(step('2027-05-01','Aoniyoshi')[3],'rezerwacja');
 assert.equal(step('2027-05-04','Nintendo'),undefined);
 assert.equal(step('2027-05-04','Czas wolny')[3],'bufor');
 assert.equal(step('2027-05-04','KINTAN')[3],'opcja');
 // Execute the real service worker against isolated in-memory caches, never production.
 const root='https://local.test/';const key=r=>new URL(typeof r==='string'?r:r.url,root).href;
 let stores=new Map(),handlers={},deleted=[],failInstall=false,serverDown=false;
 const cache=name=>{if(!stores.has(name))stores.set(name,new Map());const data=stores.get(name);return {
  add:async r=>{if(failInstall&&r==='index.html')throw Error('offline');data.set(key(r),new Response('saved '+r));},
  match:async r=>data.get(key(r))?.clone(),put:async(r,v)=>data.set(key(r),v.clone())};};
 const caches={open:async n=>cache(n),keys:async()=>[...stores.keys()],delete:async n=>{deleted.push(n);return stores.delete(n)},match:async r=>{for(const n of stores.keys()){const v=await cache(n).match(r);if(v)return v;}}};
 const self={skipWaiting(){},clients:{claim:async()=>{}},addEventListener:(type,fn)=>handlers[type]=fn};
 vm.runInNewContext(fs.readFileSync('sw.js','utf8'),{self,caches,Response,URL,AbortController,setTimeout,clearTimeout,location:{origin:'https://local.test'},fetch:async()=>new Response('server error',{status:serverDown?503:200})});
 const event=async(type,extra={})=>{let work;handlers[type]({...extra,waitUntil:p=>work=p});await work;};
 failInstall=true;await event('install');let metadata=await (await caches.match('/offline-status.json')).json();assert.equal(metadata.ready,false);
 failInstall=false;await event('install');metadata=await (await caches.match('/offline-status.json')).json();assert.equal(metadata.ready,true);
 cache('unrelated-site');cache('jp2027-old');await event('activate');assert(!deleted.includes('unrelated-site'));assert(deleted.includes('jp2027-old'));
 serverDown=true;let response;handlers.fetch({request:{method:'GET',url:root+'index.html',mode:'navigate',destination:'document'},respondWith:p=>response=p});assert.equal(await (await response).text(),'saved index.html');
 let intercepted=false;handlers.fetch({request:{method:'GET',url:root+'api/rezerwacje',mode:'navigate'},respondWith:()=>intercepted=true});assert.equal(intercepted,false);
 handlers.fetch({request:{method:'GET',url:root+'rezerwacje.html',mode:'navigate'},respondWith:()=>intercepted=true});assert.equal(intercepted,false);
 console.log('PASS: wspólne godziny i kwoty, 4 wersje agendy, terminy, cache offline i awaria HTTP 503');
})();
