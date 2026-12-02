import fs from"node:fs";const q0="#VALUE!",q1="#NUM!",q2="#DIV/0!",q3="#N/A",q6="#NAME?";const E=e=>({e}),F=v=>v&&typeof v=="object"&&"e"in v;
const RC=r=>{const s=r.replace(/\$/g,"");return[s.charCodeAt(0)-65,+s.slice(1)];};const RM=(c,r)=>String.fromCharCode(65+c)+r;const CL=w=>/^\$?[A-Za-z]\$?\d+$/.test(w)?w.replace(/\$/g,""):null;
const TN=v=>{if(typeof v=="number"||typeof v=="boolean")return+v;if(v===null)return 0;const s=v.trim();if(!/^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?%?$/.test(s))return E(q0);const p=s.endsWith("%"),x=+(p?s.slice(0,-1):s);return p?x/100:x;};const TT=v=>{if(typeof v=="string")return v;if(v===null)return"";if(typeof v=="boolean")return v?"TRUE":"FALSE";return""+(+v.toPrecision(15));};const TB=v=>{if(F(v))return v;if(typeof v!="string")return v===null?false:!!v;const s=v.toLowerCase();return s==="true"?true:s==="false"?false:E(q0);};
const CV=(x,y)=>{if(typeof x=="number")return x<y?-1:x>y?1:0;if(typeof x=="string"){const a=x.toLowerCase(),b=y.toLowerCase();return a<b?-1:a>b?1:0;}return(x?1:0)-(y?1:0);};const MC=(x,y)=>x===null?typeof y=="number"?0:typeof y=="string"?"":false:x;const BP=o=>[2,3,4,3,4,5]["&+*-/^".indexOf(o)]||1;
let R0,S,Y,V;function PS(s){R0=[];let p=0;const L=s.length;const sp=()=>{while(p<L&&(s[p]===" "||s[p]==="\t"))p++;};const wd=()=>{const m=/^[A-Za-z$0-9]+/.exec(s.slice(p));const w=m?m[0]:"";p+=w.length;return w;};
function E2(m){sp();let x;const c=s[p];if(c>="0"&&c<="9"||c==="."){let j=p;while(j<L&&(s[j]>="0"&&s[j]<="9"||s[j]==="."))j++;x=+s.slice(p,j);p=j;}
else if(c==='"'){let j=p+1,o="";while(j<L){if(s[j]==='"'){if(s[j+1]==='"'){o+='"';j+=2;}else{j++;break;}}else o+=s[j++];}x=o;p=j;}
else if(c==="$"||c>="A"&&c<="Z"||c>="a"&&c<="z"){const w=wd(),u=w.toUpperCase(),c1=CL(w);
if(c1){sp();if(s[p]===":"){p++;sp();const c2=CL(wd());if(!c2)throw 0;const q=NR(["g",c1,c2]);for(let r=q[2];r<=q[3];r++)for(let y=q[0];y<=q[1];y++)R0.push(RM(y,r));x=["g",c1,c2];}else{R0.push(c1);x=["r",c1];}}
else if(u==="TRUE")x=true;else if(u==="FALSE")x=false;
else{sp();if(s[p]==="("){p++;const a=[];sp();while(s[p]!==")"){a.push(E2(0));if(s[p]===",")p++;else break;}if(s[p]===")")p++;else throw 0;x=["f",u,a];}else x=["m",u];}}
else if(c==="("){p++;x=E2(0);if(s[p]===")")p++;else throw 0;}else if(c==="-"||c==="+"){p++;x=c==="-"?["u","neg",E2(6)]:E2(6);}else throw 0;
while(1){sp();if(s[p]==="%"){p++;x=["u","%",x];continue;}const q=/^(>=|<=|<>|=|<|>|&|\+|-|\*|\/|\^)/.exec(s.slice(p));if(!q)break;const o=q[1];if(BP(o)<m)break;p+=o.length;x=["b",o,x,E2(BP(o)+1)];}return x;}sp();const y=E2(0);if(p<L)throw 0;return y;}
function W(r){let v=V[r];if(v!==undefined)return v;if(Y[r])v=E("#CIRC!");else{const c=S[r];v=!c?null:c.f?X(c.f):c.v;}V[r]=v;return v;}
const U=a=>{const v=X(a);if(F(v))return v;const x=TN(v);return F(x)?x:x|0;};
function X(n){if(typeof n!="object")return n;const t=n[0];if(t==="m")return E(q6);if(t==="r")return W(n[1]);if(t==="g")return E(q0);if(t==="f")return P(n);
if(t==="u"){const o=n[1],v=X(n[2]);if(F(v))return v;const x=TN(v);if(F(x))return x;const r=o==="neg"?-x:x/100;return isFinite(r)?r:E(q1);}
const o=n[1],a=X(n[2]);if(F(a))return a;const b=X(n[3]);if(F(b))return b;
if(o==="&")return TT(a)+TT(b);
if(BP(o)===1){const x=MC(a,b),y=MC(b,a),c=typeof x===typeof y?CV(x,y):typeof x=="number"||typeof x=="string"&&typeof y=="boolean"?-1:1;return o==="="?c===0:o==="<>"?c!==0:o==="<"?c<0:o===">"?c>0:o==="<="?c<=0:c>=0;}
const x=TN(a);if(F(x))return x;const y=TN(b);if(F(y))return y;const r=o==="+"?x+y:o==="-"?x-y:o==="*"?x*y:o==="/"?x/y:x**y;if(o==="/"&&y===0)return E(q2);if(o==="^"&&x===0)return y===0?E(q1):y<0?E(q2):0;return isFinite(r)?r:E(q1);}
function NR(n){if(typeof n!="object")return null;const A=RC(n[1]);if(n[0]==="r")return[A[0],A[0],A[1],A[1]];if(n[0]==="g"){const B=RC(n[2]);return[Math.min(A[0],B[0]),Math.max(A[0],B[0]),Math.min(A[1],B[1]),Math.max(A[1],B[1])];}return null;}
function TB2(n){const q=NR(n);if(!q)return null;return[q[3]-q[2]+1,q[1]-q[0]+1,(r,c)=>W(RM(q[0]+c,q[2]+r))];}
function LK(v,n,g,ty){let z=-1;const tv=typeof v;for(let i=0;i<n;i++){const x=g(i);if(x===null||F(x)||typeof x!==tv)continue;const c=CV(x,v);if(!ty){if(!c)return i;}else{if(ty>0?c>0:c<0)break;z=i;}}return z;}
function WK(a,f,s){for(const q of a){const g=NR(q);if(g){for(let r=g[2];r<=g[3];r++)for(let c=g[0];c<=g[1];c++){const z=f(W(RM(c,r)));if(z!==undefined)return z;}}else{const v=X(q);if(F(v)){if(s)continue;return v;}const z=f(v,1);if(z!==undefined)return z;}}}
const AC={SUM:199,AVERAGE:199,MIN:199,MAX:199,COUNT:199,IF:203,VLOOKUP:304,INDEX:203,MATCH:203,CONCAT:199,LEFT:102,RIGHT:102,LEN:101,DATE:303,YEAR:101,MONTH:101,DAY:101};const Z0=Date.UTC(1899,11,30);
function P(n){const f=n[1],a=n[2],g=AC[f];if(g&&(a.length<(g/100|0)||a.length>g%100))return E(q0);switch(f){
case"SUM":case"AVERAGE":case"MIN":case"MAX":{let s=0,c=0,mn=1/0,mx=-1/0;const r=WK(a,(v,w)=>{if(F(v))return v;let x=v;if(w){x=TN(v);if(F(x))return x;if(!isFinite(x))return E(q1);}if(typeof x!="number")return;s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x;});if(r!==undefined)return r;return f==="SUM"?isFinite(s)?s:E(q1):f==="AVERAGE"?!c?E(q2):isFinite(s/c)?s/c:E(q1):c?(f==="MIN"?mn:mx):0;}
case"COUNT":{let k=0;WK(a,(v,w)=>{if(typeof v=="number"||w&&(typeof v=="boolean"||typeof v=="string"&&!F(TN(v))))k++;},1);return k;}
case"IF":{const b=TB(X(a[0]));if(F(b))return b;return b?X(a[1]):a.length===3?X(a[2]):false;}
case"VLOOKUP":{const v=X(a[0]);if(F(v))return v;if(v===null)return E(q3);const t=TB2(a[1]);if(!t)return E(q0);const ci=U(a[2]);if(F(ci))return ci;const ap=a.length===4?TB(X(a[3])):true;if(F(ap))return ap;if(ci<1)return E(q0);if(ci>t[1])return E("#REF!");const ix=LK(v,t[0],i=>t[2](i,0),ap?1:0);return ix<0?E(q3):t[2](ix,ci-1);}
case"INDEX":{const t=TB2(a[0]);if(!t)return E(q0);const z=U(a[1]);if(F(z))return z;let row=z,col=1;if(a.length===3){const c0=U(a[2]);if(F(c0))return c0;col=c0;}else if(t[0]===1&&t[1]>1){col=z;row=1;}if(row<1||col<1)return E(q0);if(row>t[0]||col>t[1])return E("#REF!");return t[2](row-1,col-1);}
case"MATCH":{const v=X(a[0]);if(F(v))return v;if(v===null)return E(q3);const t=TB2(a[1]);if(!t)return E(q0);let ty=1;if(a.length===3){const z=U(a[2]);if(F(z))return z;ty=Math.sign(z);}if(t[0]>1&&t[1]>1)return E(q3);const ix=LK(v,t[0]*t[1],i=>t[2]((i/t[1])|0,i%t[1]),ty);return ix<0?E(q3):ix+1;}
case"CONCAT":{let o="";const r=WK(a,v=>{if(F(v))return v;o+=TT(v);});if(r!==undefined)return r;return o;}
case"LEFT":case"RIGHT":{const t=X(a[0]);if(F(t))return t;const s=TT(t);let k=1;if(a.length===2){const z=U(a[1]);if(F(z))return z;k=z;}if(k<0)return E(q0);return f==="LEFT"?s.slice(0,k):k?s.slice(-k):"";}
case"LEN":{const t=X(a[0]);if(F(t))return t;return TT(t).length;}
case"DATE":{const d=[];for(let i=0;i<3;i++){const z=U(a[i]);if(F(z))return z;d.push(z);}const[y,m,dd]=d;if(y<1900||y>9999)return E(q1);const s=(Date.UTC(y,m-1,dd)-Z0)/864e5;if(!isFinite(s)||s<61||s>2958465)return E(q1);return s;}
case"YEAR":case"MONTH":case"DAY":{const v=X(a[0]);if(F(v))return v;const x=TN(v);if(F(x))return x;const s=Math.floor(x);if(s<61||s>2958465)return E(q1);const dt=new Date(Z0+s*864e5);return f==="YEAR"?dt.getUTCFullYear():f==="MONTH"?dt.getUTCMonth()+1:dt.getUTCDate();}
default:return E(q6);}}
function solve(id){const t=fs.readFileSync("/input/"+id+"/workbook.txt","utf8");S={};V={};Y={};
for(const line of t.split("\n")){if(!line)continue;const[ref,ct]=line.split("\t");if(ct[0]==="="){let f,rs;try{f=PS(ct.slice(1));rs=R0;}catch{f=["m","?"];rs=[];}S[ref]={f,rs};}
else S[ref]={v:ct[0]==="'"?ct.slice(1):ct==="TRUE"?true:ct==="FALSE"?false:ct!==""&&+ct==ct?+ct:ct};}
const eg={};for(const ref in S){const c=S[ref];if(!c.f)continue;eg[ref]=c.rs.filter(r=>S[r]&&S[r].f);}
for(const v in eg){const seen={},st=[...eg[v]];while(st.length){const w=st.pop();if(w===v){Y[v]=1;break;}if(seen[w])continue;seen[w]=1;st.push(...eg[w]);}}
const out=[],o="/output/"+id+"/";for(const ref in eg){const v=W(ref);out.push(ref+"\t"+(v===null?"0":typeof v=="number"?""+(v||0):typeof v=="string"?'"'+v+'"':typeof v=="boolean"?v?"TRUE":"FALSE":v.e));}fs.mkdirSync(o,{recursive:true});fs.writeFileSync(o+"values.txt",out.join("\n")+"\n");}
for(const id of fs.readdirSync("/input")){try{solve(id);}catch{}}
