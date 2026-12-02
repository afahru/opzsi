const fs=require('fs');const A='/projects/sandbox/.kiro/artifacts/screenshots/';const E='evidence/text/';
fs.mkdirSync(E,{recursive:true});
const load=f=>{let r=JSON.parse(fs.readFileSync(A+f,'utf8'));return typeof r==='string'?{text:r}:r};
const set={ // name -> file
 'id-1440':'dump-id-1440.txt','en-1440-header':'dump-en-1440-header.json','en-1440-footer':'dump-en-1440-footer.json','id-1440-return-header':'dump-id-1440-return-header.json','id-1440-return-footer':'dump-id-1440-return-footer.json',
 'id-390':'dump-id-390.json','en-390-header':'dump-en-390-header.json','en-390-footer':'dump-en-390-footer.json','id-390-return-header':'dump-id-390-return-header.json','id-390-return-footer':'dump-id-390-return-footer.json'};
const D={};for(const[k,f]of Object.entries(set)){D[k]=load(f);fs.writeFileSync(E+k+'.txt',D[k].text+'\n');}
const eq=(a,b)=>D[a].text===D[b].text;
const out=[];
out.push('# Stage 5 comparisons');
out.push('EN via header 1440 == EN via footer 1440: '+eq('en-1440-header','en-1440-footer'));
out.push('EN via header 390 == EN via footer 390: '+eq('en-390-header','en-390-footer'));
out.push('EN 1440 == EN 390 (text): '+eq('en-1440-header','en-390-header'));
out.push('ID 1440 initial == ID after return via header: '+eq('id-1440','id-1440-return-header'));
out.push('ID 1440 initial == ID after return via footer: '+eq('id-1440','id-1440-return-footer'));
out.push('ID 390 initial == ID after return via header: '+eq('id-390','id-390-return-header'));
out.push('ID 390 initial == ID after return via footer: '+eq('id-390','id-390-return-footer'));
out.push('ID 1440 == ID 390 (text): '+eq('id-1440','id-390'));
const id=D['id-1440'].text, en=D['en-1440-header'].text;
const cnt=(t,re)=>(t.match(re)||[]).length;
for(const [n,t] of [['ID',id],['EN',en]]){
 out.push('\n## '+n+' dump scans');
 out.push('em dash: '+cnt(t,/\u2014/g)+', en dash: '+cnt(t,/\u2013/g)+', OPZSI (uppercase): '+cnt(t,/OPZSI/g)+', emoji-range chars: '+cnt(t,/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu));
}
out.push('\n## ID leftovers (English words in ID dump)');
for(const w of ['discovery','pilot batch','pilot','handover','intro call','fixed scope','proof of concept','What we','Book a','See the','We ']) out.push(w+': '+cnt(id,new RegExp(w,'gi')));
out.push('\n## EN leftovers (Indonesian words in EN dump)');
const idw=['yang','dan','untuk','dengan','kami','Anda','tidak','bisa','sekarang','atau','Layanan','Kontak','Tentang','Hak cipta','Lewati','pemetaan','batch uji coba','Diskusi'];
for(const w of idw) out.push(w+': '+cnt(en,new RegExp('\\b'+w+'\\b','g')));
out.push('\n## EN british spelling candidates');
out.push(JSON.stringify(en.match(/\b\w*(isation|ise\b|ised\b|ising\b|our\b|centre|programme|licence|catalogue)\w*/gi)||[]));
out.push('\n## Lines identical in ID and EN (allowed: names, tools, locked tagline)');
const il=id.split('\n').slice(3),el=en.split('\n').slice(3);
out.push([...new Set(il.filter(l=>el.includes(l)))].join(' || '));
fs.writeFileSync('evidence/stage5-comparisons.md',out.join('\n')+'\n');
console.log(out.join('\n'));
// bbox table
const rows=[];
for(const [state,k] of [['EN (clicked via header)','en-1440-header'],['ID (after return)','id-1440-return-header'],['EN (clicked via header)','en-390-header'],['ID (after return)','id-390-return-header']]){
 const m=D[k].m;const vp=m.vw;
 rows.push([vp,state,'header',m.header.w,m.header.h]);rows.push([vp,state,'footer',m.footer.w,m.footer.h]);
 rows.push([vp,state,'header CTA "'+m.headerCta.label+'"',m.headerCta.w,m.headerCta.h]);
 for(const b of m.lang) rows.push([vp,state,b.where+' '+b.label+' button'+(b.active?' (active)':''),b.w,b.h]);
 rows.push([vp,state,'scrollWidth vs viewport',m.scrollW,vp]);
 if(m.interactiveCount!==undefined) rows.push([vp,state,'interactive elements; under 44px high or lang under 52px wide',m.interactiveCount,JSON.stringify(m.under44)]);
}
let t='# getBoundingClientRect table (CSS px)\n\nMeasured live in headless Chromium after real clicks. For the scrollWidth row the two numbers are scrollWidth and viewport width. For the interactive row they are the count and the list of offenders.\n\n| Viewport | State | Element | Width | Height |\n| --- | --- | --- | ---: | ---: |\n';
for(const r of rows) t+='| '+r.join(' | ')+' |\n';
// also ID initial 390 numbers
const i390=D['id-390'].m; t+='\n## Initial ID load at 390 (before any click)\n';
t+='header '+i390.header.w+' x '+i390.header.h+', footer '+i390.footer.w+' x '+i390.footer.h+', header CTA '+i390.headerCta.w+' x '+i390.headerCta.h+', lang buttons: '+i390.lang.map(b=>b.where+' '+b.label+' '+b.w+'x'+b.h).join('; ')+'\n';
fs.writeFileSync('evidence/bbox-table.md',t);
console.log(t);
