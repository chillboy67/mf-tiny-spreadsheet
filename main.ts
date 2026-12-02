import*as fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output';
const[E1,E2,E3,E4,E5,E6,E7]='VALUE!|DIV/0!|REF!|NAME?|N/A|NUM!|CIRC!'.split('|').map(c=>({e:'#'+c}));
const isE=v=>v?.e!==undefined,N=v=>typeof v=='number',S=v=>typeof v=='string',B=v=>typeof v=='boolean';
const RX=/\s*(\d+\.?\d*|"(?:[^"]|"")*"|[A-Za-z]+\d+(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*/^&=<>%(),:])/y;
const P={'=':0,'<>':0,'<':0,'>':0,'<=':0,'>=':0,'&':1,'+':2,'-':2,'*':3,'/':3,'^':4};
let T,p,G;
const pk=()=>T[p],op=o=>{let t=T[p];return t&&t[0]==4&&t[1]==o};
function tk(s){
s=s.replace(/\$/g,'');T=[];RX.lastIndex=0;
let m;
while(m=RX.exec(s)){
let x=m[1],k=4;
if(x[0]=='"')k=1;
else if(/\d/.test(x[0]))k=0;
else if(/^[A-Za-z]+\d+$/.test(x)&&s[RX.lastIndex]!='(')k=3;
else if(/[A-Za-z_]/.test(x[0]))k=2;
T.push([k,x]);
}
p=0;return ex(0);
}
function ex(m){
let l=un();
for(;;){
let t=pk(),q=t?.[0]==4?(P[t[1]]??-1):-1;
if(q<m)break;
let o=t[1];p++;l=[3,o,l,ex(q+1)];
}
return l;
}
function un(){
if(op('-')){p++;return[4,un()]}
if(op('+')){p++;return un()}
let l=pr();
while(op('%')){p++;l=[5,l]}
return l;
}
function rf(t){let u=t[1].toUpperCase();return[u.charCodeAt(0)-65,+u.slice(1)-1]}
function pr(){
let t=T[p++];
if(t[0]==0)return[0,+t[1]];
if(t[0]==1)return[0,t[1].slice(1,-1).replace(/""/g,'"')];
if(t[0]==3){
let[c,r]=rf(t),c2=c,r2=r;
if(op(':')){p++;[c2,r2]=rf(T[p++])}
return[2,Math.min(c,c2),Math.min(r,r2),Math.max(c,c2),Math.max(r,r2)];
}
if(t[0]==2){
let w=t[1].toUpperCase();
if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];
if(op('(')){
p++;
let a=[];
if(!op(')'))for(;;){a.push(ex(0));if(op(',')){p++;continue}break}
p++;
return[6,w,a];
}
return[7,w];
}
let v=ex(0);p++;return v;
}
function tn(v){
if(N(v))return v;
if(v===null)return 0;
if(isE(v))return v;
if(B(v))return v?1:0;
let m=/^ *([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?) *(%?) *$/.exec(v);
return m?+m[1]*(m[3]?0.01:1):E1;
}
function tt(v){
if(S(v))return v;
if(v===null)return'';
if(isE(v))return v;
if(B(v))return v?'TRUE':'FALSE';
return''+(+v.toPrecision(15));
}
function tb(v){
if(B(v))return v;
if(isE(v))return v;
if(v===null)return false;
if(N(v))return v!=0;
v=v.toUpperCase();
return v=='TRUE'?true:v=='FALSE'?false:E1;
}
function cm(a,b){
let x=N(a)?0:S(a)?1:2,y=N(b)?0:S(b)?1:2;
if(x!=y)return x<y?-1:1;
if(x==1)a=a.toLowerCase(),b=b.toLowerCase();
return a<b?-1:a>b?1:0;
}
function cp(a,b,o){
if(a===null)a=N(b)?0:S(b)?'':b===null?null:false;
if(b===null)b=N(a)?0:S(a)?'':a===null?null:false;
if(a===null)return o=='='||o=='<='||o=='>=';
let c=cm(a,b);
return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0;
}
function val(c,r){
let g=G.get(r*32+c),v;
if(!g)return null;
if(!g.f||g.v!==undefined)return g.v;
g.v=g.y?E7:(v=ev(g.a))===null?0:v;
return g.v;
}
function cls(n){
let s=[];
for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)s.push(val(c,r));
return s;
}
function nums(a){
let s=[];
for(let n of a){
if(n[0]==2){for(let v of cls(n)){if(isE(v))return v;if(N(v))s.push(v)}}
else{let v=tn(ev(n));if(isE(v))return v;s.push(v)}
}
return s;
}
function lk(v,L,ty){
let last=-1;
for(let i=0;i<L.length;i++){
let x=L[i];
if(x===null||isE(x)||typeof x!=typeof v)continue;
let c=cm(x,v);
if(!ty){if(!c)return i}
else{if(ty*c>0)break;last=i}
}
return ty?last:-1;
}
function dp(n,f){
let k=n[0];
if(k==2){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)f(r*32+c)}
else if(k==3){dp(n[2],f);dp(n[3],f)}
else if(k==4||k==5)dp(n[1],f);
else if(k==6)for(let a of n[2])dp(a,f);
}
function dep(g){if(g.d)return g.d;let S=new Set();dp(g.a,k=>{if(G.get(k)?.f)S.add(k)});return g.d=S}
function cyc(g){
let seen=new Set([g.k]),st=[g.k];
while(st.length){
let k=st.pop();
for(let d of dep(G.get(k)))if(d==g.k)return true;else if(!seen.has(d)){seen.add(d);st.push(d)}
}
return false;
}
function ev(n){
if(!n)return E1;
let k=n[0];
if(k==0)return n[1];
if(k==2)return n[1]==n[3]&&n[2]==n[4]?val(n[1],n[2]):E1;
if(k==7)return E4;
if(k==4||k==5){let v=tn(ev(n[1]));return isE(v)?v:k==4?-v:v/100}
if(k==3){
let o=n[1],a=ev(n[2]);
if(isE(a))return a;
let b=ev(n[3]);
if(isE(b))return b;
if(P[o]==1)return tt(a)+tt(b);
if(!P[o])return cp(a,b,o);
a=tn(a);if(isE(a))return a;
b=tn(b);if(isE(b))return b;
if(o=='/'&&!b)return E2;
if(o=='^'){if(!a&&!b)return E6;if(!a&&b<0)return E2}
let r=o=='+'?a+b:o=='-'?a-b:o=='*'?a*b:o=='/'?a/b:a**b;
return isFinite(r)?r:E6;
}
return fn(n[1],n[2]);
}
function dm(t){return!t||t[0]!=2?E1:[t[1],t[2],t[4]-t[2]+1,t[3]-t[1]+1]}
function fn(w,a){
if(w=='SUM'||w=='AVERAGE'||w=='MIN'||w=='MAX'){
let s=nums(a);
if(isE(s))return s;
let t=0,mn=1/0,mx=-1/0;
for(let v of s){t+=v;if(v<mn)mn=v;if(v>mx)mx=v}
if(!isFinite(t))return E6;
if(w=='SUM')return t;
if(w=='AVERAGE')return s.length?t/s.length:E2;
if(w=='MIN')return s.length?mn:0;
return s.length?mx:0;
}
if(w=='COUNT'){
let s=0;
for(let n of a){
if(n[0]==2){for(let v of cls(n))if(N(v))s++}
else{let v=ev(n);if(N(v)||B(v))s++;else if(S(v)&&!isE(tn(v)))s++}
}
return s;
}
if(w=='IF'){
let c=tb(ev(a[0]));
if(isE(c))return c;
if(c)return ev(a[1]);
return a.length>2?ev(a[2]):false;
}
if(w=='VLOOKUP'){
let v=ev(a[0]);
if(isE(v))return v;
if(v===null)return E5;
let d=dm(a[1]);
if(isE(d))return d;
let col=tn(ev(a[2]));
if(isE(col))return col;
col=col|0;
let ap=a.length>3?tb(ev(a[3])):true;
if(isE(ap))return ap;
if(col<1)return E1;
if(col>d[3])return E3;
let L=[];
for(let r=0;r<d[2];r++)L.push(val(d[0],d[1]+r));
let i=lk(v,L,ap?1:0);
return i<0?E5:val(d[0]+col-1,d[1]+i);
}
if(w=='INDEX'){
let d=dm(a[0]);
if(isE(d))return d;
let r,c;
if(a.length>2){r=tn(ev(a[1]));c=tn(ev(a[2]))}
else{let v=tn(ev(a[1]));if(d[2]==1&&d[3]>1){r=1;c=v}else{r=v;c=1}}
if(isE(r))return r;
if(isE(c))return c;
r=r|0;c=c|0;
if(r<1||c<1)return E1;
if(r>d[2]||c>d[3])return E3;
return val(d[0]+c-1,d[1]+r-1);
}
if(w=='MATCH'){
let v=ev(a[0]);
if(isE(v))return v;
if(v===null)return E5;
let d=dm(a[1]);
if(isE(d))return d;
let ty=a.length>2?tn(ev(a[2])):1;
if(isE(ty))return ty;
ty=Math.sign(ty|0);
if(d[2]>1&&d[3]>1)return E5;
let i=lk(v,cls(a[1]),ty);
return i<0?E5:i+1;
}
if(w=='CONCAT'){
let s='';
for(let n of a){
if(n[0]==2){for(let v of cls(n)){if(isE(v))return v;s+=tt(v)}}
else{let v=ev(n);if(isE(v))return v;s+=tt(v)}
}
return s;
}
if(w=='LEFT'||w=='RIGHT'){
let v=tt(ev(a[0]));
if(isE(v))return v;
let n=a.length>1?tn(ev(a[1])):1;
if(isE(n))return n;
n=n|0;
if(n<0)return E1;
return w=='LEFT'?v.slice(0,n):n==0?'':v.slice(-n);
}
if(w=='LEN'){
let v=tt(ev(a[0]));
return isE(v)?v:v.length;
}
if(w=='DATE'){
let y=tn(ev(a[0])),m=tn(ev(a[1])),d=tn(ev(a[2]));
if(isE(y))return y;
if(isE(m))return m;
if(isE(d))return d;
y=y|0;m=m|0;d=d|0;
if(y<1900||y>9999)return E6;
let s=Date.UTC(y,m-1,d)/864e5+25569;
return s<61||s>2958465?E6:s;
}
if(w=='YEAR'||w=='MONTH'||w=='DAY'){
let n=tn(ev(a[0]));
if(isE(n))return n;
n=Math.floor(n);
if(n<61||n>2958465)return E6;
let dt=new Date((n-25569)*864e5);
return w=='YEAR'?dt.getUTCFullYear():w=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate();
}
return E4;
}
for(let id of fs.readdirSync(I).sort()){
G=new Map();
let F=[];
for(let ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){
if(!ln)continue;
let i=ln.indexOf('\t'),ref=ln.slice(0,i),ct=ln.slice(i+1),c=ref.charCodeAt(0)-65,r=+ref.slice(1)-1;
let g={c:c,r:r,f:false,v:undefined,w:ref,k:r*32+c,y:0};
if(ct[0]=='='){g.f=true;g.a=tk(ct.slice(1));F.push(g)}
else if(ct[0]=="'")g.v=ct.slice(1);
else if(ct=='TRUE')g.v=true;
else if(ct=='FALSE')g.v=false;
else if(/^-?\d+(\.\d+)?$/.test(ct))g.v=+ct;
else g.v=ct;
G.set(g.k,g);
}
for(let g of F)if(cyc(g))g.y=1;
let out=F.map(g=>{let v=val(g.c,g.r);return g.w+'\t'+(N(v)?''+v:S(v)?JSON.stringify(v):B(v)?v?'TRUE':'FALSE':v?.e||'0')+'\n'}).join('');
fs.mkdirSync(O+'/'+id,{recursive:true});
fs.writeFileSync(O+'/'+id+'/values.txt',out);
}
