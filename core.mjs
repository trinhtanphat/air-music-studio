export const scales={pentatonic:[0,2,4,7,9],major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],chromatic:[0,1,2,3,4,5,6,7,8,9,10,11]};
export function notes(root,count,scale){const s=scales[scale]||scales.pentatonic;return Array.from({length:count},(_,i)=>root+s[i%s.length]+12*Math.floor(i/s.length))}
export const hz=n=>440*2**((n-69)/12);
export function name(n){return ['Đô','Đô♯','Rê','Rê♯','Mi','Fa','Fa♯','Sol','Sol♯','La','La♯','Si'][n%12]+' '+(Math.floor(n/12)-1)}
export function geometry(count,w,h){return Array.from({length:count},(_,i)=>{const y=h*(.20+.60*i/Math.max(1,count-1));return {x1:w*.15,y1:y-h*.035,x2:w*.87,y2:y+h*.035}})}
export function cross(a,b,s){if(!a||!b)return false;const dx=s.x2-s.x1,dy=s.y2-s.y1;const side=p=>dx*(p.y-s.y1)-dy*(p.x-s.x1);const u=side(a),v=side(b);if((u<=0&&v<=0)||(u>=0&&v>=0)||u===v)return false;const t=u/(u-v),x=a.x+(b.x-a.x)*t;return x>=s.x1&&x<=s.x2}
export function distance(a,b){return Math.hypot(a.x-b.x,a.y-b.y)}
