// Builds ../questions.js from a.txt, b.txt and first120.js. Run: node build.js
// Line formats under a "#film" heading:
//   level|question|right|wrong|wrong|wrong      am1|role|actor (male), af1|role|actor (female)      s1|quote|speaker
const fs=require('fs');process.chdir(__dirname);
let R=7;const rnd=()=>(R=R*48271%2147483647)/2147483647;
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const out=[],cast=[],says=[];
const tags=('5444566445'+'4455654465'+'4455666464'+'1111123323'+'2123311213'+'2222133122'+'7777777879'+'8778887998'+'7899978987'+'TTRTTGRTTT'+'RTTRTRTTTT'+'TTSTTTRSTT');
new Function(fs.readFileSync('first120.js','utf8')+';return QUESTIONS')().forEach((q,i)=>out.push([tags[i],...q.slice(1)]));
let f;
for(const l of(fs.readFileSync('a.txt','utf8')+'\n'+fs.readFileSync('b.txt','utf8')).split('\n')){
 if(!l.trim())continue;if(l[0]==='#'){f=l[1];continue}
 const p=l.split('|');
 if(/^\d$/.test(p[0])){if(p.length!==6)console.log('BAD',l);out.push([f,+p[0],...p.slice(1),''])}
 else if(p[0][0]==='a')cast.push([f,+p[0][2],p[1],p[2],p[0][1]]);
 else says.push([f,+p[0][1],p[1],p[2]]);
}
for(const[f,l,role,who,g]of cast){
 const same=mix([...new Set(cast.filter(c=>c[4]===g&&c[0]===f&&c[3]!==who).map(c=>c[3]))]);
 const rest=mix([...new Set(cast.filter(c=>c[4]===g&&c[3]!==who).map(c=>c[3]))]).filter(x=>!same.includes(x));
 const v=/^the voice of /.test(role)||/, by voice$/.test(role),r=role.replace(/^the voice of |, by voice$/g,'');
 out.push([f,l,`Who ${v?'voices':'plays'} ${r}?`,who,...[...same,...rest].slice(0,3),'']);
}
const extra={S:["Qi'ra",'Dryden Vos'],9:['Rey']};
for(const[f,l,q,who]of says){
 const o=mix([...new Set([...says.filter(s=>s[0]===f).map(s=>s[3]),...(extra[f]||[])])].filter(x=>x!==who));
 out.push([f,l,`Who says this? “${q}”`,who,...o.slice(0,3),'']);
}
const seen=new Set(),n={};
for(const q of out){
 const k=q[0]+q[2];if(seen.has(k))console.log('DUP',k);seen.add(k);
 if(q.length!==8||new Set(q.slice(3,7)).size<4||q.slice(0,7).some(x=>x===undefined||x===''))console.log('BAD',q);
 (n[q[0]]??=[0,0,0])[q[1]]++;
}
fs.writeFileSync('../questions.js','// Built by source/build.js. [film, level (0 easy, 1 medium, 2 hard), question, right answer, wrong, wrong, wrong, extra fact]\nconst QUESTIONS=[\n'+out.map(q=>JSON.stringify(q)).join(',\n')+'\n];\n');
console.log(out.length,n);
const e={};for(const q of out)(e[q[3]+q[0]]??=[]).push(q[2]);
for(const k in e)if(e[k].length>2)console.log(k,e[k]);
