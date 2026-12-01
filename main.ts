import*as F from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output',K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,L=s=>[s.charCodeAt(0)-64,+s.slice(1)],E=e=>({e:e}),G=v=>v&&typeof v.e=='string',Y=x=>isFinite(x)?x:E('#NUM!'),N=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const n=v=>typeof v=='number'?v:v==null?0:G(v)?v:typeof v=='boolean'?v?1:0:(m=>m?m[2]?m[1]/100:+m[1]:E('#VALUE!'))(N.exec(v));
const t=v=>typeof v=='string'?v:v==null?'':G(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':v.toPrecision(15)*1+'';
const h=v=>typeof v=='boolean'?v:G(v)?v:v==null?!1:typeof v=='number'?v!==0:(u=>u=='TRUE'?!0:u=='FALSE'?!1:E('#VALUE!'))(v.toUpperCase());
const R=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const C=(x,y)=>{if(x==null)x=typeof y=='number'?0:typeof y=='string'?'':!1;if(y==null)y=typeof x=='number'?0:typeof x=='string'?'':!1;const p=R(x),q=R(y);if(p-q)return p<q?-1:1;if(p==1){x=x.toLowerCase();y=y.toLowerCase()}return x<y?-1:x>y?1:0};
function J(s){const T=[];let m,i=0;K.lastIndex=0;while(K.lastIndex<s.length&&(m=K.exec(s)))T.push(m);const q=v=>T[i]?.[5]===v,B=(e,o)=>()=>{let a=e();while(T[i]&&o.includes(T[i][5]))a=['b',T[i++][5],a,e()];return a},A=()=>{const t=T[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const[p,r=p]=t[3].replaceAll('$','').split(':').map(L);return['g',{c1:Math.min(p[0],r[0]),r1:Math.min(p[1],r[1]),c2:Math.max(p[0],r[0]),r2:Math.max(p[1],r[1])},p===r]}if(t[4]){const w=t[4].toUpperCase();if(!q('('))return w=='TRUE'?['l',!0]:w=='FALSE'?['l',!1]:['w',w];const a=[];for(i++;!q(')');q(',')&&i++)a.push(z());i++;return['f',w,a]}const e=z();i++;return e},U=()=>q('-')||q('+')?['n',T[i++][5],U()]:A(),Y=()=>{let a=U();for(;q('%');i++)a=['p',a];return a},z=B(B(B(B(B(Y,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);return z()}
function W(s){const M=new Map(),w=[];for(const l of s.split('\n')){if(!l)continue;const i=l.indexOf('\t'),r=l.slice(0,i),x=l.slice(i+1),[c,g]=L(r),o={c,r:g};if(x[0]==='=')o.a=J(x.slice(1)),o.f=1,w.push(r);else o.v=x[0]==="'"?x.slice(1):x==='TRUE'?!0:x==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(x)?+x:x;M.set(g*32+c,o)}
const F=[...M.values()].filter(x=>x.f);
const H=(e,a,q)=>{const k=e[0];if(k==='g'){if(e[2])a.push(e[1]);else q.push(e[1])}else if(k==='b'){H(e[2],a,q);H(e[3],a,q)}else if(k==='n')H(e[2],a,q);else if(k==='p')H(e[1],a,q);else if(k==='f')for(const d of e[2])H(d,a,q)};
const u=new Map();
for(const x of F){const a=[],q=[];H(x.a,a,q);const o=new Set();for(const g of a){const y=M.get(g.r1*32+g.c1);if(y&&y.f)o.add(y)}for(const r of q)for(const g of F)if(g.c>=r.c1&&g.c<=r.c2&&g.r>=r.r1&&g.r<=r.r2)o.add(g);u.set(x,[...o])}
const Z=new Set();
for(const x of F){const e=new Set(),d=[...u.get(x)];while(d.length){const y=d.pop();if(y===x){Z.add(x);break}if(!e.has(y)){e.add(y);for(const h of u.get(y))d.push(h)}}}
const v=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(Z.has(x))return E('#CIRC!');if(x.v===undefined){const y=j(x.a);x.v=y==null?0:y}return x.v};
const q=e=>e[0]==='g'?e[1]:null;
const e=(o,w=o.c2)=>{const a=[];for(let r=o.r1;r<=o.r2;r++)for(let c=o.c1;c<=w;c++)a.push(v(c,r));return a};
const y=a=>{const o=[];for(const d of a){const r=q(d);if(r)for(const m of e(r)){if(G(m))return m;typeof m=='number'&&o.push(m)}else{const m=n(j(d));if(G(m))return m;o.push(m)}}return o};
const k=(e,l,m)=>{let d=-1;for(let i=0;i<l.length;i++){const o=l[i];if(o==null||e==null||G(o)||G(e)||R(o)!=R(e))continue;const u=C(o,e);if(!m){if(!u)return i}else if(m===1?u<=0:u>=0)d=i;else break}return d};
const x=e=>G(e)?e:Math.trunc(e);
const z=e=>{let o=0;for(const a of e)o+=a;return o};
const B=(a,l)=>{if(a.length<1||a.length>2)return E('#VALUE!');const o=t(j(a[0]));if(G(o))return o;let m=a.length===2?x(n(j(a[1]))):1;if(G(m))return m;if(m<0)return E('#VALUE!');return l?o.slice(0,m):m===0?'':o.slice(-m)};
const T=(a,k)=>{if(a.length!==1)return E('#VALUE!');let m=n(j(a[0]));if(G(m))return m;m=Math.floor(m);if(m<61||m>2958465)return E('#NUM!');const d=new Date((m-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const A={
SUM:a=>{const e=y(a);return G(e)?e:Y(z(e))},
AVERAGE:a=>{const e=y(a);return G(e)?e:e.length?Y(z(e)/e.length):E('#DIV/0!')},
MIN:a=>{const e=y(a);return G(e)?e:e.reduce((m,i)=>i<m?i:m,e[0]??0)},
MAX:a=>{const e=y(a);return G(e)?e:e.reduce((m,i)=>i>m?i:m,e[0]??0)},
COUNT:a=>{let m=0;for(const i of a){const o=q(i);if(o){for(const u of e(o))typeof u=='number'&&m++;continue}const u=j(i);if(typeof u=='number')m++;else if(typeof u=='boolean')m++;else if(typeof u=='string'&&!G(n(u)))m++}return m},
IF:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const e=h(j(a[0]));if(G(e))return e;return e?j(a[1]):a.length===3?j(a[2]):!1},
VLOOKUP:a=>{if(a.length<3||a.length>4)return E('#VALUE!');const l=j(a[0]);if(G(l))return l;if(l==null)return E('#N/A');const o=q(a[1]);if(!o)return E('#VALUE!');let m=x(n(j(a[2])));if(G(m))return m;const u=a.length===4?h(j(a[3])):!0;if(G(u))return u;if(m<1)return E('#VALUE!');if(m>o.c2-o.c1+1)return E('#REF!');const d=k(l,e(o,o.c1),u?1:0);if(d<0)return E('#N/A');return v(o.c1+m-1,o.r1+d)},
INDEX:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const o=q(a[0]);if(!o)return E('#VALUE!');let m=x(n(j(a[1])));if(G(m))return m;let u=1;if(a.length===3){u=x(n(j(a[2])));if(G(u))return u}else if(o.r1===o.r2&&o.c2>o.c1){u=m;m=1}if(m<1||u<1)return E('#VALUE!');if(m>o.r2-o.r1+1||u>o.c2-o.c1+1)return E('#REF!');return v(o.c1+u-1,o.r1+m-1)},
MATCH:a=>{if(a.length<2||a.length>3)return E('#VALUE!');const l=j(a[0]);if(G(l))return l;if(l==null)return E('#N/A');const o=q(a[1]);if(!o)return E('#VALUE!');let m=1;if(a.length===3){m=x(n(j(a[2])));if(G(m))return m;m=Math.sign(m)}if(o.r1!==o.r2&&o.c1!==o.c2)return E('#N/A');const d=k(l,e(o),m);return d<0?E('#N/A'):d+1},
CONCAT:a=>{let m='';for(const i of a){const o=q(i);for(const u of o?e(o):[j(i)]){const d=t(u);if(G(d))return d;m+=d}}return m},
LEFT:a=>B(a,1),
RIGHT:a=>B(a,0),
LEN:a=>{if(a.length!==1)return E('#VALUE!');const e=t(j(a[0]));return G(e)?e:e.length},
DATE:a=>{if(a.length!==3)return E('#VALUE!');const e=[];for(const i of a){const o=x(n(j(i)));if(G(o))return o;e.push(o)}if(e[0]<1900||e[0]>9999)return E('#NUM!');const s=new Date(0).setUTCFullYear(e[0],e[1]-1,e[2])/864e5+25569;return s>=61&&s<=2958465?s:E('#NUM!')},
YEAR:a=>T(a,0),
MONTH:a=>T(a,1),
DAY:a=>T(a,2)};
function g(o,a,b){if(o==='&'){const s=t(a);if(G(s))return s;const u=t(b);return G(u)?u:s+u}if('<=>'.includes(o[0])){if(G(a))return a;if(G(b))return b;const u=C(a,b);return o==='='?u===0:o==='<>'?u!==0:o==='<'?u<0:o==='>'?u>0:o==='<='?u<=0:u>=0}const s=n(a);if(G(s))return s;const u=n(b);if(G(u))return u;if(o==='/')return u?Y(s/u):E('#DIV/0!');if(o==='^'){if(s===0&&u===0)return E('#NUM!');if(s===0&&u<0)return E('#DIV/0!');const p=Math.pow(s,u);return p!==p?E('#NUM!'):Y(p)}return Y(o==='+'?s+u:o==='-'?s-u:s*u)}
function j(e){const k=e[0];if(k==='l')return e[1];if(k==='w')return E('#NAME?');if(k==='g')return e[2]?v(e[1].c1,e[1].r1):E('#VALUE!');if(k==='n'){if(e[1]==='+')return j(e[2]);const a=n(j(e[2]));return G(a)?a:a===0?0:-a}if(k==='p'){const a=n(j(e[1]));return G(a)?a:a/100}if(k==='f'){const a=A[e[1]];return a?a(e[2]):E('#NAME?')}return g(e[1],j(e[2]),j(e[3]))}
const p=e=>G(e)?e.e:typeof e=='string'?JSON.stringify(e):typeof e=='boolean'?e?'TRUE':'FALSE':e==null?'0':String(e===0?0:e);
return w.map(r=>r+'\t'+p(v(...L(r)))+'\n').join('')}
for(const i of F.readdirSync(I).sort()){F.mkdirSync(O+'/'+i,{recursive:!0});F.writeFileSync(O+'/'+i+'/values.txt',W(F.readFileSync(I+'/'+i+'/workbook.txt','utf8')))}
