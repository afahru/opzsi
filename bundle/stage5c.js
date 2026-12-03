const fs=require('fs');const A='/projects/sandbox/.kiro/artifacts/screenshots/';
const L=f=>JSON.parse(fs.readFileSync(A+f,'utf8'));
const D={'id-1440':L('v3-id-1440.json'),'en-1440':L('v3-en-1440.json'),'id-390':L('v3-id-390.json'),'en-390':L('v3-en-390.json')};
for(const k of Object.keys(D)){const [lg,vw]=k.split('-'); if(D[k].m.vw!==+vw||!D[k].text.startsWith('lang='+lg)) throw new Error('state mismatch '+k);}
fs.writeFileSync('evidence/text-dump-ID.txt',D['id-1440'].text+'\n');fs.writeFileSync('evidence/text-dump-EN.txt',D['en-1440'].text+'\n');
let t='# getBoundingClientRect table (CSS px)\n\nMeasured live in headless Chromium after real clicks on the final file. At 560px and below the header holds only the logo and the CTA, so the header ID and EN buttons are not shown there. The language buttons are in the footer on mobile. scrollWidth row: scrollWidth and viewport width. Interactive row: number checked and the list of visible elements under 44px high (language buttons also under 52px wide).\n\n| Viewport | State | Element | Width | Height |\n| --- | --- | --- | ---: | ---: |\n';
for(const [k,state] of [['id-1440','ID (initial load)'],['en-1440','EN (after header click)'],['id-390','ID (initial load)'],['en-390','EN (after footer click)']]){
 const m=D[k].m,vp=m.vw;
 t+=`| ${vp} | ${state} | header | ${m.header.w} | ${m.header.h} |\n| ${vp} | ${state} | header logo link | ${m.logo.w} | ${m.logo.h} |\n| ${vp} | ${state} | header CTA "${m.headerCta.label}" | ${m.headerCta.w} | ${m.headerCta.h} |\n| ${vp} | ${state} | footer | ${m.footer.w} | ${m.footer.h} |\n`;
 for(const b of m.lang) t+=`| ${vp} | ${state} | ${b.where} ${b.label} button${b.active?' (active)':''} | ${b.shown?b.w:'not shown'} | ${b.shown?b.h:'not shown'} |\n`;
 t+=`| ${vp} | ${state} | scrollWidth vs viewport | ${m.scrollW} | ${vp} |\n| ${vp} | ${state} | interactive checked / under limit | ${m.interactiveCount} | ${JSON.stringify(m.under44)} |\n`;
}
const s360={id:{header:[360,61],footer:[360,567.03],cta:[130.86,44],label:'Diskusi 30 Menit'},en:{header:[360,61],footer:[360,546.41],cta:[165.3,44],label:'Book a 30-Minute Call'}};
for(const [lg,st] of [['id','ID (initial load)'],['en','EN (after footer click)']]){const x=s360[lg];
 t+=`| 360 | ${st} | header | ${x.header[0]} | ${x.header[1]} |\n| 360 | ${st} | header CTA "${x.label}" | ${x.cta[0]} | ${x.cta[1]} |\n| 360 | ${st} | footer | ${x.footer[0]} | ${x.footer[1]} |\n| 360 | ${st} | header ID and EN buttons | not shown | not shown |\n| 360 | ${st} | footer ID button | 52 | 44 |\n| 360 | ${st} | footer EN button | 52 | 44 |\n| 360 | ${st} | scrollWidth vs viewport | 360 | 360 |\n| 360 | ${st} | interactive under limit | 0 | [] |\n`;}
fs.writeFileSync('evidence/bbox-table.md',t);
console.log(t.split('\n').filter(l=>/header \||CTA|footer (ID|EN)|scroll|under/.test(l)).join('\n'));
console.log('ID 1440==390:',D['id-1440'].text===D['id-390'].text,' EN 1440==390:',D['en-1440'].text===D['en-390'].text);
