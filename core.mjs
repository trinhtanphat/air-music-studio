export const scales={pentatonic:[0,2,4,7,9],major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],chromatic:[0,1,2,3,4,5,6,7,8,9,10,11]};
export function notes(root,count,scale){const s=scales[scale]||scales.pentatonic;return Array.from({length:count},(_,i)=>root+s[i%s.length]+12*Math.floor(i/s.length))}
export const hz=n=>440*2**((n-69)/12);
export function name(n){return ['Đô','Đô♯','Rê','Rê♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'][n%12]+' '+(Math.floor(n/12)-1)}
export function geometry(count,w,h){return Array.from({length:count},(_,i)=>{const y=h*(.20+.60*i/Math.max(1,count-1));return {x1:w*.15,y1:y-h*.035,x2:w*.87,y2:y+h*.035}})}
export function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}

export const fingers=[{tip:4,label:'Cái',color:'#ff8e91'},{tip:8,label:'Trỏ',color:'#ffd166'},{tip:12,label:'Giữa',color:'#72edb2'},{tip:16,label:'Áp út',color:'#78caff'},{tip:20,label:'Út',color:'#d5a1ff'}];
export function intersection(a,b,s){if(!a||!b)return null;const rx=b.x-a.x,ry=b.y-a.y,sx=s.x2-s.x1,sy=s.y2-s.y1,dx=s.x1-a.x,dy=s.y1-a.y,den=rx*sy-ry*sx;if(Math.abs(den)<1e-9)return null;const t=(dx*sy-dy*sx)/den,u=(dx*ry-dy*rx)/den;return t>1e-7&&t<=1&&u>=0&&u<=1?t:null}
export function cross(a,b,s){return intersection(a,b,s)!==null}
export function crossings(a,b,strings,finger=-1,matching=false){return strings.flatMap((s,i)=>{if(matching&&finger>=0&&s.finger!==finger)return [];const t=intersection(a,b,s);return t===null?[]:[{i,t}]}).sort((a,b)=>a.t-b.t)}
export function pointSegment(p,s){const dx=s.x2-s.x1,dy=s.y2-s.y1,d=dx*dx+dy*dy;const t=d?Math.max(0,Math.min(1,((p.x-s.x1)*dx+(p.y-s.y1)*dy)/d)):0;return Math.hypot(p.x-s.x1-t*dx,p.y-s.y1-t*dy)}
export function validLayout(a){return Array.isArray(a)&&a.length<=64&&a.every(s=>s&&['x1','y1','x2','y2'].every(k=>Number.isFinite(s[k])&&s[k]>=0&&s[k]<=1)&&Math.hypot(s.x2-s.x1,s.y2-s.y1)>.012&&Number.isInteger(s.note)&&s.note>=36&&s.note<=108&&Number.isInteger(s.finger)&&s.finger>=0&&s.finger<5)}
export function defaultLayout(root,count,scale){return geometry(count,1,1).map((s,i)=>({...s,note:Math.min(108,notes(root,count,scale)[i]),finger:i%5}))}
export function pixels(s,w,h){return {...s,x1:s.x1*w,y1:s.y1*h,x2:s.x2*w,y2:s.y2*h}}
export function cooldown(map,key,now,delay=85){if(now-(map.get(key)??-Infinity)<delay)return false;map.set(key,now);return true}
