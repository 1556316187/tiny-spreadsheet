import fs from"node:fs";const q0={e:"#VALUE!"},q1={e:"#NUM!"},q2={e:"#DIV/0!"},q3={e:"#N/A"},q4={e:"#REF!"},q5={e:"#CIRC!"},q6={e:"#NAME?"};const F=v=>v?.e,I=isFinite;
const RC=r=>[r.charCodeAt(0)-65,+r.slice(1)];const RM=(c,r)=>String.fromCharCode(65+c)+r;const CL=w=>/^\$?[A-Z]\$?\d+$/i.test(w)?w.replaceAll("$",""):null;
const TN=v=>{if(typeof v!="string")return+v;let s=v.trim(),p=s.at(-1)=="%";if(p)s=s.slice(0,-1);if(!s||/^[+-]?(0[xXbBoO]|Infinity)/.test(s))return q0;const x=+s;return x!=x?q0:p?x/100:x};
const TT=v=>typeof v=="number"?""+ +v.toPrecision(15):typeof v=="boolean"?v?"TRUE":"FALSE":v||"";
const TB=v=>{if(F(v))return v;if(typeof v!="string")return!!v;const s=v.toLowerCase();return s=="true"||s=="false"?s=="true":q0};
const CV=(x,y)=>typeof x=="number"?Math.sign(x-y):typeof x=="string"?(x=x.toLowerCase(),y=y.toLowerCase(),x<y?-1:x>y?1:0):+x-+y;
const MC=(x,y)=>x??({number:0,string:""})[typeof y]??false;const R=v=>"nsb".indexOf((typeof v)[0]);const BP=o=>("234345"["&+*-/^".indexOf(o)]|0)||1;
let S,V,R0,eg;const D=(v,t,s)=>{for(const w of eg[v]||[]){if(w==t)return 1;if(!s[w]){s[w]=1;if(D(w,t,s))return 1;}}return 0};
const PS=s=>{const T=[];let p=0;while(p<s.length){const c=s[p];if(c<=" "){p++;continue;}if(/[\w$.]/.test(c)){let j=p;while(/[\w$.]/.test(s[j]||""))j++;const w=s.slice(p,j);T.push(/[\d.]/.test(c)?+w:w);p=j;}else if(c=='"'){const n=/^"((?:""|[^"])*)"/.exec(s.slice(p));T.push(["s",n[1].replaceAll('""','"')]);p+=n[0].length;}else if(c==">"||c=="<"){const o="=>".includes(s[p+1])?s.slice(p,p+2):c;T.push(o);p+=o.length;}else{T.push(c);p++;}}let q=0;R0=[];
const E2=m=>{let x;const t=T[q++];
if(typeof t=="number")x=t;else if(Array.isArray(t))x=t[1];
else if(t=="("){x=E2(0);q++;}
else if(t=="-"||t=="+"){x=t=="-"?["u","n",E2(6)]:E2(6);}
else{const c1=CL(t);if(c1){if(T[q]==":"){q++;const c2=CL(T[q++]);const[a,b,c,d]=NR(["g",c1,c2]);for(let r=c;r<=d;r++)for(let y=a;y<=b;y++)R0.push(RM(y,r));x=["g",c1,c2];}else{R0.push(c1);x=["r",c1];}}
else{const u=t?t.toUpperCase():"";if(u=="TRUE"||u=="FALSE")x=u=="TRUE";else if(T[q]=="("){q++;const a=[];while(T[q]!=")"){a.push(E2(0));if(T[q]!=",")break;q++;}q++;x=["f",u,a];}else x=["m",u];}}
for(;;){const o=T[q];if(o=="%"){q++;x=["u","%",x];continue;}if(typeof o!="string"||!"&+*-/^<=>".includes(o[0])||BP(o)<m)break;q++;x=["b",o,x,E2(BP(o)+1)];}return x};
return E2(0);};
const W=r=>{if(r in V)return V[r];const c=S[r];return V[r]=D(r,r,{})?q5:!c?null:c.f?X(c.f):c.v};
const U=a=>{const v=X(a);if(F(v))return v;const x=TN(v);return F(x)?x:x|0;};
const X=n=>{if(!Array.isArray(n))return n;const t=n[0];if(t=="m")return q6;if(t=="r")return W(n[1]);if(t=="g")return q0;if(t=="f")return P(n);
if(t=="u"){const o=n[1],v=X(n[2]);if(F(v))return v;const x=TN(v);if(F(x))return x;const r=o=="n"?-x:x/100;return I(r)?r:q1;}
const o=n[1],a=X(n[2]),b=X(n[3]);if(F(a))return a;if(F(b))return b;
if(o=="&")return TT(a)+TT(b);
if(BP(o)==1){const x=MC(a,b),y=MC(b,a),d=R(x)-R(y),c=d||CV(x,y);return o==="="?c===0:o==="<>"?c!==0:o==="<"?c<0:o===">"?c>0:o==="<="?c<=0:c>=0;}
const x=TN(a);if(F(x))return x;const y=TN(b);if(F(y))return y;const r=o=="^"?x**y:[x+y,x-y,x*y,x/y,x**y]["+-*/^".indexOf(o)];if(o=="/"&&y==0)return q2;if(o=="^"&&x==0)return y==0?q1:y<0?q2:0;return I(r)?r:q1;};
const NR=n=>{if(typeof n!="object"||!/^[rg]/.test(n[0]))return null;const[a,b]=RC(n[1]);if(n[0]=="r")return[a,a,b,b];const[c,d]=RC(n[2]);return[a<c?a:c,a<c?c:a,b<d?b:d,b<d?d:b];};
const TB2=n=>{const q=NR(n);if(!q)return null;const[a,b,c,d]=q;return[d-c+1,b-a+1,(r,e)=>W(RM(a+e,c+r))];};
const LK=(v,n,g,ty)=>{let z=-1;for(let i=0;i<n;i++){const x=g(i);if(x==null||F(x)||typeof x!=typeof v)continue;const c=CV(x,v);if(ty){if(c*ty>0)break;z=i;}else if(!c)return i;}return z;};
const WK=(a,f,s)=>{for(const q of a){const g=NR(q);if(g)for(let r=g[2];r<=g[3];r++)for(let c=g[0];c<=g[1];c++){const z=f(W(RM(c,r)));if(z!=null)return z;}else{const v=X(q);if(F(v)){if(s)continue;return v;}const z=f(v,1);if(z!=null)return z;}}};
const AC={SUM:10,AVERAGE:10,MIN:10,MAX:10,COUNT:10,IF:23,VLOOKUP:34,INDEX:23,MATCH:23,CONCAT:10,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};const Z0=-22091616e5;
const P=n=>{const f=n[1],a=n[2],g=AC[f];if(!g||a.length<(g/10|0)||a.length>(g%10||99))return!g?q6:q0;switch(f){
case"SUM":case"AVERAGE":case"MIN":case"MAX":let s=0,c=0,mn=1/0,mx=-1/0;const r=WK(a,(v,w)=>{if(F(v))return v;const x=w?TN(v):v;if(F(x))return x;if(w&&!I(x))return q1;if(typeof x!="number")return;s+=x;c++;if(x<mn)mn=x;if(x>mx)mx=x;});if(r!=null)return r;return f[0]=="M"?c?(f[2]=="N"?mn:mx):0:f[0]=="S"?I(s)?s:q1:!c?q2:I(s/c)?s/c:q1;
case"COUNT":let k=0;WK(a,(v,w)=>{if(typeof v=="number"||w&&(typeof v=="boolean"||typeof v=="string"&&!F(TN(v))))k++;},1);return k;
case"IF":const b=TB(X(a[0]));if(F(b))return b;return b?X(a[1]):a.length==3?X(a[2]):false;
case"VLOOKUP":case"MATCH":const v=X(a[0]);if(F(v))return v;if(v==null)return q3;const t=TB2(a[1]);if(!t)return q0;if(f=="VLOOKUP"){const ci=U(a[2]);if(F(ci))return ci;const ap=a.length==4?TB(X(a[3])):true;if(F(ap))return ap;if(ci<1)return q0;if(ci>t[1])return q4;const ix=LK(v,t[0],i=>t[2](i,0),+ap);return ix<0?q3:t[2](ix,ci-1);}const z=a.length==3?U(a[2]):1;if(F(z))return z;const ty=Math.sign(z);if(t[0]>1&&t[1]>1)return q3;const ix=LK(v,t[0]*t[1],i=>t[2]((i/t[1])|0,i%t[1]),ty);return ix<0?q3:ix+1;
case"INDEX":const o=TB2(a[0]);if(!o)return q0;const Z=U(a[1]);if(F(Z))return Z;let row=Z,col=1;if(a.length==3){col=U(a[2]);if(F(col))return col;}else if(o[0]==1&&o[1]>1)row=1,col=Z;if(row<1||col<1)return q0;if(row>o[0]||col>o[1])return q4;return o[2](row-1,col-1);
case"CONCAT":let O="";const E=WK(a,v=>{if(F(v))return v;O+=TT(v);});if(E!=null)return E;return O;
case"LEN":case"LEFT":case"RIGHT":const j=X(a[0]);if(F(j))return j;const h=TT(j);if(f=="LEN")return h.length;const n=a.length==2?U(a[1]):1;if(F(n))return n;if(n<0)return q0;return f[2]=="F"?h.slice(0,n):n?h.slice(-n):"";
case"DATE":const p=a.map(U);const e=p.find(F);if(e)return e;const[y,m,dd]=p;if(y<1900||y>9999)return q1;const w=(Date.UTC(y,m-1,dd)-Z0)/864e5;if(!I(w)||w<61||w>2958465)return q1;return w;
case"YEAR":case"MONTH":case"DAY":const G=X(a[0]);if(F(G))return G;const x=TN(G);if(F(x))return x;const u=x-x%1;if(!I(u)||u<61||u>2958465)return q1;const K=new Date(Z0+u*864e5);return f[0]=="Y"?K.getUTCFullYear():f[0]=="M"?K.getUTCMonth()+1:K.getUTCDate();}};
const solve=id=>{S={};V={};
for(const line of fs.readFileSync("/input/"+id+"/workbook.txt","utf8").split("\n"))if(line){const[ref,ct]=line.split("\t");if(ct[0]=="="){S[ref]={f:PS(ct.slice(1)),rs:R0};}
else S[ref]={v:ct[0]=="'"?ct.slice(1):ct=="TRUE"||ct=="FALSE"?ct=="TRUE":ct!=""&&+ct==ct?+ct:ct};}
eg={};for(const ref in S)if(S[ref].f)eg[ref]=S[ref].rs.filter(r=>S[r]?.f);
const out=[],o="/output/"+id+"/";for(const ref in eg){const v=W(ref);out.push(ref+"\t"+(v?.e??(typeof v=="boolean"?(v?"TRUE":"FALSE"):typeof v=="string"?'"'+v+'"':""+(v??0))));}fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+"values.txt",out.join("\n")+"\n");};
for(const id of fs.readdirSync("/input")){try{solve(id);}catch{}}
