/* t157: one-week schedule slide keeps order, Mon/Wed/Fri, and stays out of Station Zero and blackout windows; Gold untouched */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();let f=0;const ok=(c,m)=>{if(!c){f++;console.log('FAIL',m)}};
await p.addInitScript(()=>{try{localStorage.setItem('lunaSleep.denAck','1');localStorage.setItem('lunaSleep.cheevoInit','1')}catch(e){}});
await p.goto('file://'+process.cwd()+'/index.html');await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const T=CAT.tracks,g=i=>T.find(x=>x.id===i).date;const ng=T.filter(x=>x.pillar!=='Gold'&&x.date>='2026-11-16');
const dow=s=>new Date(s+'T12:00:00Z').getUTCDay();const bad=[],win=[];
const inSZ=s=>(s>='2026-12-20'&&s<='2027-01-01')||(s>='2027-12-20'&&s<='2028-01-01')||(s>='2028-12-20'&&s<='2029-01-01');
const bl=s=>[[4,20],[5,3],[8,24],[10,2]].some(([m,d])=>{const y=+s.slice(0,4);return Math.abs((new Date(s+'T12:00:00Z')-Date.UTC(y,m-1,d,12))/864e5)<=3});
ng.forEach(x=>{if(![1,3,5].includes(dow(x.date)))bad.push(x.id);if(inSZ(x.date)||bl(x.date))win.push(x.id)});
const sorted=[...ng].sort((a,b)=>a.date<b.date?-1:1);
return{ro:g('RO-01'),a:g('A-01'),w:g('W-01'),s1:g('S-01'),a3:g('A-03'),s3:g('S-03'),p1:g('P-01'),sz1:g('SZ-01'),sz13:g('SZ-13'),ug1:g('UG-01'),ug13:g('UG-13'),first:ng.map(x=>x.date).sort()[0],last:g('S-M3'),r01:g('R-01'),bad,win,dup:new Set(ng.map(x=>x.date)).size!==ng.length,hist:(ALLR.find(x=>x.id==='whats-new-history')||{}).body||''}});
ok(r.first==='2027-01-04'&&r.ro==='2027-01-04'&&r.a==='2027-01-06'&&r.w==='2027-01-08'&&r.s1==='2027-01-11','nothing before Jan 4, 2027; RO-01, A-01, W-01 are Mon, Wed, Fri '+JSON.stringify(r));
ok(r.a3==='2027-02-08','later tracks follow the same order '+r.a3);
ok(r.last==='2028-07-28','last regular track '+r.last);
ok(r.sz1==='2027-12-20'&&r.sz13==='2028-01-01','Station Zero moved to Dec 2027');
ok(r.ug1==='2028-12-20'&&r.ug13==='2029-01-01','Untitled Gold moved to Dec 2028');
ok(r.r01==='2026-11-06','released tracks unchanged');
ok(!r.bad.length,'Mon/Wed/Fri kept '+r.bad);ok(!r.win.length,'no release in a protected window '+r.win);ok(!r.dup,'no two releases on one day');
ok(/paused until Monday, January 4, 2027/.test(r.hist),'What\'s new notes the pause');
await b.close();console.log(f?'t157 FAILED':'t157 ok');process.exit(f?1:0)})()
