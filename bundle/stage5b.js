const fs=require('fs');const A='/projects/sandbox/.kiro/artifacts/screenshots/';
const L=f=>JSON.parse(fs.readFileSync(A+f,'utf8'));
const D={'id-1440':L('v2-id-1440.json'),'en-1440':L('v2-en-1440.json'),'id-390':L('v2-id-390.json'),'en-390':L('v2-en-390.json')};
for(const k of Object.keys(D)) if(!D[k].m||D[k].m.vw!==+k.split('-')[1]) throw new Error('viewport mismatch '+k+' '+(D[k].m&&D[k].m.vw));
if(!/^lang=id/.test(D['id-1440'].text)||!/^lang=en/.test(D['en-1440'].text)||!/^lang=id/.test(D['id-390'].text)||!/^lang=en/.test(D['en-390'].text)) throw new Error('lang state mismatch');
fs.writeFileSync('evidence/text-dump-ID.txt',D['id-1440'].text+'\n');fs.writeFileSync('evidence/text-dump-EN.txt',D['en-1440'].text+'\n');
let t='# getBoundingClientRect table (CSS px)\n\nMeasured live in headless Chromium after real clicks on the final file. State shown is the language active when measured. scrollWidth row: scrollWidth and viewport width. Interactive row: count checked and list of elements under 44px high (language buttons also under 52px wide).\n\n| Viewport | State | Element | Width | Height |\n| --- | --- | --- | ---: | ---: |\n';
for(const [k,state] of [['id-1440','ID (initial load)'],['en-1440','EN (after header click)'],['id-390','ID (initial load)'],['en-390','EN (after header click)']]){
 const m=D[k].m,vp=m.vw;
 t+=`| ${vp} | ${state} | header | ${m.header.w} | ${m.header.h} |\n| ${vp} | ${state} | footer | ${m.footer.w} | ${m.footer.h} |\n| ${vp} | ${state} | header CTA "${m.headerCta.label}" | ${m.headerCta.w} | ${m.headerCta.h} |\n`;
 for(const b of m.lang) t+=`| ${vp} | ${state} | ${b.where} ${b.label} button${b.active?' (active)':''} | ${b.w} | ${b.h} |\n`;
 t+=`| ${vp} | ${state} | scrollWidth vs viewport | ${m.scrollW} | ${vp} |\n| ${vp} | ${state} | interactive checked / under limit | ${m.interactiveCount} | ${JSON.stringify(m.under44)} |\n`;
}
fs.writeFileSync('evidence/bbox-table.md',t);console.log(t);
console.log('ID 1440==390 text:',D['id-1440'].text===D['id-390'].text,' EN 1440==390 text:',D['en-1440'].text===D['en-390'].text);
