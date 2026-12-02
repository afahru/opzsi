const fs=require('fs');
const f=process.argv[2];
const h=fs.readFileSync(f,'utf8');
const m=h.match(/const T = (\{[\s\S]*?\n\}\});/);
const T=eval('('+m[1]+')');
const idK=Object.keys(T.id), enK=Object.keys(T.en);
const used=[...h.matchAll(/data-i18n="([^"]+)"/g)].map(x=>x[1]);
const usedSet=new Set(used);
const out=[];
out.push('file: '+f);
out.push('ID keys: '+idK.length+', EN keys: '+enK.length+', distinct data-i18n used in HTML: '+usedSet.size);
out.push('Missing in EN (in ID): '+JSON.stringify(idK.filter(k=>!enK.includes(k))));
out.push('Missing in ID (in EN): '+JSON.stringify(enK.filter(k=>!idK.includes(k))));
out.push('Used in HTML, missing in ID: '+JSON.stringify([...usedSet].filter(k=>!idK.includes(k))));
out.push('Used in HTML, missing in EN: '+JSON.stringify([...usedSet].filter(k=>!enK.includes(k))));
out.push('Orphan dict keys (not used in HTML): '+JSON.stringify(idK.filter(k=>!usedSet.has(k))));
// forbidden
const body=h.replace(/<style[\s\S]*?<\/style>/,'').replace(/<!--[\s\S]*?-->/g,'');
out.push('em dash count: '+(h.match(/\u2014/g)||[]).length);
out.push('en dash count: '+(h.match(/\u2013/g)||[]).length);
// OPZSI in visible text: strip href/url attributes
const vis=body.replace(/href="[^"]*"/g,'').replace(/<script[\s\S]*?<\/script>/,(s)=>s.replace(/mailto:[^'"]*/g,''));
out.push('OPZSI (case-sens) outside hrefs: '+(vis.match(/OPZSI/g)||[]).length);
out.push('opzsi lowercase in visible text (non-url): '+JSON.stringify([...vis.matchAll(/[^\w.@\/]opzsi[^\w.]/gi)].map(x=>x[0])));
out.push('<img/svg/picture/video/canvas/url( : '+JSON.stringify({img:(h.match(/<img/gi)||[]).length,svg:(h.match(/<svg/gi)||[]).length,picture:(h.match(/<picture/gi)||[]).length,cssurl:(h.match(/url\(/gi)||[]).length}));
// hardcoded visible text not in i18n
const noI=[];
const re=/<(a|p|span|h[1-6]|strong|b|li|dt|dd|button|summary)\b([^>]*)>([^<]+)</g;
let x;while((x=re.exec(body))){ if(!/data-i18n/.test(x[2]) && x[3].trim()) noI.push(x[1]+': '+x[3].trim()); }
out.push('Text nodes without data-i18n (candidate hardcoded):\n  '+noI.join('\n  '));
// ID copy containing English leftovers
const en=/\b(discovery|pilot batch|pilot|handover|fixed scope|intro call)\b/gi;
const hits=[];for(const k of idK){const mm=T.id[k].match(en);if(mm)hits.push(k+': '+mm.join(','));}
out.push('English discovery/pilot batch words in ID copy: '+JSON.stringify(hits));
// british spellings in EN
const br=/\b(organis|specialis|anonymis|moderni[sz]ation|licen[cs]e|colour|behaviour|programme|centre|catalogue|favour|analyse)\w*/gi;
const bh=[];for(const k of enK){const mm=T.en[k].match(br);if(mm)bh.push(k+': '+mm.join(','));}
out.push('EN spelling candidates (review): '+JSON.stringify(bh));
// Indonesian in EN
const idw=/\b(yang|dan|untuk|dengan|kami|anda|tidak|bisa|sekarang|atau)\b/gi;
const ih=[];for(const k of enK){const mm=T.en[k].match(idw);if(mm)ih.push(k+': '+mm.join(','));}
out.push('Indonesian words in EN copy: '+JSON.stringify(ih));
console.log(out.join('\n'));
