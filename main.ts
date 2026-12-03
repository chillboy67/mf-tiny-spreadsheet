import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[E1,E2,E3,E4,E5,E6,E7]='VALUE!|DIV/0!|REF!|NAME?|N/A|NUM!|CIRC!'.split('|').map(c=>({e:'#'+c}));
const isE=v=>v&&v.e,N=v=>v===+v,S=v=>v+''===v,B=v=>v===!0||v===!1,R=v=>N(v)?0:S(v)?1:2,X=v=>{if(isE(v))throw v;return v};
const RX=/\s*(\d+\.?\d*|"(?:[^"]|"")*"|[a-z]+\d+(?![\w.(])|[a-z_][\w.]*|<>|<=|>=|[-+*/^&=<>%(),:])/yi;
const P={'=':0,'<':0,'>':0,'&':1,'+':2,'-':2,'*':3,'/':3,'^':4};
let T,p,G;const op=o=>T[p]&&T[p][0]==4&&T[p][1]==o;
function tk(s){s=s.replace(/\$/g,'');T=[];RX.lastIndex=0;let m;while(m=RX.exec(s)){let x=m[1],k=4;if(x[0]=='"')k=1;else if(/\d/.test(x[0]))k=0;else if(/^[a-z]+\d+$/i.test(x)&&s[RX.lastIndex]!='(')k=3;else if(/[a-z_]/i.test(x[0]))k=2;T.push([k,k>1?x.toUpperCase():x])}p=0;return ex(0)}
function ex(m){let l=un();for(;;){let t=T[p],q=t&&t[0]==4?P[t[1][0]]??-1:-1;if(q<m)break;p++;l=[3,t[1],l,ex(q+1)]}return l}
function un(){if(op('-')){p++;return[4,un()]}if(op('+')){p++;return un()}let l=pr();while(op('%')){p++;l=[5,l]}return l}
function rf(t){let u=t[1];return[u.charCodeAt(0)-65,u.slice(1)-1]}
function pr(){let t=T[p++];if(t[0]==0)return[0,+t[1]];if(t[0]==1)return[0,t[1].slice(1,-1).replace(/""/g,'"')];if(t[0]==3){let[c,r]=rf(t),c2=c,r2=r;if(op(':')){p++;[c2,r2]=rf(T[p++])}return[2,c<c2?c:c2,r<r2?r:r2,c>c2?c:c2,r>r2?r:r2]}if(t[0]==2){let w=t[1];if(w=='TRUE'||w=='FALSE')return[0,w=='TRUE'];if(op('(')){p++;let a=[];if(!op(')'))do{a.push(ex(0))}while(op(',')&&p++);p++;return[6,w,a]}return[7,w]}let v=ex(0);return p++,v}
function tn(v){if(N(v))return v;if(v===null)return 0;if(isE(v))return v;if(B(v))return v?1:0;let m=/^ *([+-]?(?:\d+\.?\d*|\.\d+)(e[+-]?\d+)?) *(%?) *$/i.exec(v);return m?+m[1]*(m[3]?.01:1):E1}
function tt(v){if(S(v))return v;if(v===null)return'';if(isE(v))return v;if(B(v))return v?'TRUE':'FALSE';return+v.toPrecision(15)+''}
function tb(v){if(B(v))return v;if(isE(v))return v;if(v===null)return false;if(N(v))return!!v;v=v.toUpperCase();return{TRUE:true,FALSE:false}[v]??E1}
function cm(a,b){let x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)}
function cp(a,b,o){let d=(x,y)=>x===null?N(y)?0:S(y)?'':y===null?null:false:x;a=d(a,b);b=d(b,a);if(a===null)return o=='='||o=='<='||o=='>=';let c=cm(a,b);return o=='='?c==0:o=='<>'?c!=0:o=='<'?c<0:o=='>'?c>0:o=='<='?c<=0:c>=0}
function val(c,r){let g=G[r*32+c];if(!g)return null;if(!g.f||'v'in g)return g.v;return g.v=g.y?E7:ev(g.a)??0}
function RC(n,f){for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)f(c,r)}
function cls(n){let s=[];RC(n,(c,r)=>s.push(val(c,r)));return s}
function nums(a){let s=[];for(let n of a){if(n[0]==2){for(let v of cls(n)){X(v);if(N(v))s.push(v)}}else s.push(X(tn(ev(n))))}return s}
function lk(v,L,ty){let last=-1,i=-1;for(let x of L){i++;if(x===null||isE(x)||typeof x!=typeof v)continue;let c=cm(x,v);if(!ty){if(!c)return i}else if(ty*c>0)break;else last=i}return ty?last:-1}
function dp(n,f){let k=n[0];if(k==2)RC(n,(c,r)=>f(r*32+c));else if(k==3)dp(n[2],f),dp(n[3],f);else if(k==4||k==5)dp(n[1],f);else if(k==6)for(let a of n[2])dp(a,f)}
function dep(g){if(g.d)return g.d;let s=new Set;dp(g.a,k=>{if(G[k]?.f)s.add(k)});return g.d=s}
function cyc(g){let s=new Set([g.k]),q=[g.k];while(q.length){let k=q.pop();for(let d of dep(G[k])){if(d==g.k)return 1;if(!s.has(d))s.add(d),q.push(d)}}return 0}
function ev(n){try{if(!n)return E1;let k=n[0];if(k==0)return n[1];if(k==2)return n[1]==n[3]&n[2]==n[4]?val(n[1],n[2]):E1;if(k==7)return E4;if(k==4||k==5){let v=X(tn(ev(n[1])));return k==4?-v:v/100}if(k==3){let o=n[1],a=X(ev(n[2])),b=X(ev(n[3]));if(o=='&')return tt(a)+tt(b);if(!P[o[0]])return cp(a,b,o);a=X(tn(a));b=X(tn(b));if(o=='/'&!b)return E2;if(o=='^'){if(!a&!b)return E6;if(!a&b<0)return E2}let r={'+':a+b,'-':a-b,'*':a*b,'/':a/b,'^':a**b}[o];return isFinite(r)?r:E6}return fn(n[1],n[2])}catch(e){return e}}
function dm(t){if(!t||t[0]!=2)throw E1;return[t[1],t[2],t[4]-t[2]+1,t[3]-t[1]+1]}
function fn(w,a){let e=i=>ev(a[i]),u=i=>tn(e(i));
if('SUM|AVERAGE|MIN|MAX'.includes(w)){let s=X(nums(a)),t=0,mn=1/0,mx=-1/0;for(let v of s){t+=v;if(v<mn)mn=v;if(v>mx)mx=v}if(!isFinite(t))return E6;if(w=='SUM')return t;if(w=='AVERAGE')return s.length?t/s.length:E2;if(w=='MIN')return s.length?mn:0;return s.length?mx:0}
if(w=='COUNT'){let s=0;for(let n of a){if(n[0]==2){for(let v of cls(n))if(N(v))s++}else{let v=ev(n);if(N(v)||B(v)||S(v)&&tn(v)!==E1)s++}}return s}
if(w=='IF'){let c=X(tb(e(0)));return c?e(1):a[2]?e(2):false}
if(w=='VLOOKUP'){let v=X(e(0));if(v===null)return E5;let d=dm(a[1]),col=X(u(2))|0,ap=a[3]?X(tb(e(3))):true;if(col<1)return E1;if(col>d[3])return E3;let L=[];for(let r=0;r<d[2];r++)L.push(val(d[0],d[1]+r));let i=lk(v,L,ap?1:0);return i<0?E5:val(d[0]+col-1,d[1]+i)}
if(w=='INDEX'){let d=dm(a[0]),r,c;if(a[2]){r=X(u(1));c=X(u(2))}else{let v=X(u(1));if(d[2]==1&d[3]>1){r=1;c=v}else{r=v;c=1}}r=r|0;c=c|0;if(r<1|c<1)return E1;if(r>d[2]|c>d[3])return E3;return val(d[0]+c-1,d[1]+r-1)}
if(w=='MATCH'){let v=X(e(0));if(v===null)return E5;let d=dm(a[1]),ty=a[2]?X(u(2)):1;ty=Math.sign(ty|0);if(d[2]>1&d[3]>1)return E5;let i=lk(v,cls(a[1]),ty);return i<0?E5:i+1}
if(w=='CONCAT'){let s='';for(let n of a){if(n[0]==2){for(let v of cls(n))s+=tt(X(v))}else s+=tt(X(ev(n)))}return s}
if(w=='LEFT'||w=='RIGHT'){let v=X(tt(e(0))),n=a[1]?X(u(1)):1;n=n|0;if(n<0)return E1;return w=='LEFT'?v.slice(0,n):n==0?'':v.slice(-n)}
if(w=='LEN')return X(tt(e(0))).length;
if(w=='DATE'){let y=X(u(0)),m=X(u(1)),d=X(u(2));y=y|0;m=m|0;d=d|0;if(y<1900|y>9999)return E6;let s=Date.UTC(y,m-1,d)/864e5+25569;return s<61|s>2958465?E6:s}
if('YEAR|MONTH|DAY'.includes(w)){let n=X(u(0));n=Math.floor(n);if(n<61|n>2958465)return E6;let dt=new Date((n-25569)*864e5);return w=='YEAR'?dt.getUTCFullYear():w=='MONTH'?dt.getUTCMonth()+1:dt.getUTCDate()}
return E4}
for(let id of fs.readdirSync(I)){G=[];let F=[],v;for(let ln of fs.readFileSync(I+'/'+id+'/workbook.txt','utf8').split('\n')){if(!ln)continue;let i=ln.indexOf('\t'),ref=ln.slice(0,i),ct=ln.slice(i+1),c=ref.charCodeAt(0)-65,r=ref.slice(1)-1;let g={c,r,w:ref,k:r*32+c};if(ct[0]=='='){g.f=true;g.a=tk(ct.slice(1));F.push(g)}else if(ct[0]=="'")g.v=ct.slice(1);else if(ct=='TRUE'||ct=='FALSE')g.v=ct=='TRUE';else if(/^-?\d*\.?\d+$/.test(ct))g.v=+ct;else g.v=ct;G[g.k]=g}F.forEach(g=>g.y=cyc(g));fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',F.map(g=>(v=val(g.c,g.r),g.w+'\t'+(N(v)?v:S(v)?JSON.stringify(v):B(v)?v?'TRUE':'FALSE':v.e)+'\n')).join(''))}
