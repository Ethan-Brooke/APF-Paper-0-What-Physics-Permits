const C={bg:'#f6efdd',ink:'#012a35',muted:'#44535a',teal:'#005f73',cyan:'#087f82',orange:'#b23e0b',line:'#d8ceb5',white:'#fbf8f0'};
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const text=(x,y,s,size=20,color=C.ink,anchor='start',weight=400)=>`<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${esc(s)}</text>`;
const rect=(x,y,w,h,fill=C.white,stroke='none',r=12)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}"/>`;
const line=(x1,y1,x2,y2,color=C.line,dash='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" ${dash?`stroke-dasharray="${dash}"`:''}/>`;
const dot=(x,y,r=7,color=C.teal)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
function canvas(id,w,h,title,desc,body){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-title ${id}-desc"><title id="${id}-title">${esc(title)}</title><desc id="${id}-desc">${esc(desc)}</desc><rect width="${w}" height="${h}" rx="18" fill="${C.bg}"/><g font-family="Segoe UI,Arial,sans-serif">${body}</g></svg>`;}
export const defaults={distinctions:'original','shared-support':4,realization:'unique',relations:1,'regime-r':'regular','time-and-geometry':'euclidean','into-the-corpus':'map'};
export function jointExample(s){return {shared:s,A:s+2,B:s+3,joint:s+5,separate:2*s+5,saved:s};}
export function boatExample(h){return {h,separationSquared:9+4*h*h,limitSquared:25,g:4*h*h-16,holds:h<=2};}
export function minimumExample(mode){if(mode==='open')return {domain:'0 < x < 1',infimum:0,attained:false,minima:[]};const costs=mode==='tie'?[5,2,2,8]:[5,2,4,8];const admitted=costs.map((c,i)=>c<=6?i:-1).filter(i=>i>=0),min=Math.min(...admitted.map(i=>costs[i]));return {costs,budget:6,admitted,min,minima:admitted.filter(i=>costs[i]===min)};}
export function normExample(mode){return mode==='euclidean'?{left:4,right:4,passes:true}:{left:8,right:4,passes:false};}
export function resultText(id,value){
 if(id==='distinctions')return value==='renamed'?'The names changed throughout the presentation. The two-class continuation structure stayed the same.':'Four labels are grouped by two supplied continuation profiles: {a, b} and {c, d}.';
 if(id==='shared-support'){let d=jointExample(+value);return `Shared setup ${d.shared}; A alone ${d.A}; B alone ${d.B}; together ${d.joint}. Adding the two separate bills gives ${d.separate}, counting ${d.saved} units of setup twice.`;}
 if(id==='realization'){let d=minimumExample(value);return value==='open'?'On the supplied open interval 0 < x < 1, E(x) = x has infimum 0 but no minimizing point.':`With numerical budget 6, A, B and C fit; D does not. Minimum cost ${d.min} is attained by ${d.minima.map(i=>'ABCD'[i]).join(' and ')}.`;}
 if(id==='relations'){let d=boatExample(+value);return `At h = ${d.h.toFixed(1)}, squared separation = ${d.separationSquared.toFixed(2)}; L² = 25. ${d.g===0?'The relation is exactly at its boundary.':d.holds?'The relation still holds.':'The supplied positions violate the length relation.'}`;}
 if(id==='regime-r')return {regular:'The four questions must be answered on the same physical domain. This checklist does not certify that domain.',single:'A single candidate leaves no nontrivial comparison: the admissible-variation question changes.',flat:'Equal prices remove the cost differences this example was meant to compare.',unattained:'An infimum can exist while no candidate attains it. Well-posedness needs a separate argument.',changed:'Replacing the candidate class requires a fresh account of the domain and its conditions.'}[value];
 if(id==='time-and-geometry'){let d=normExample(value);return `${value==='euclidean'?'Euclidean':'Taxicab'} supplied length, u = (1,0), v = (0,1): parallelogram left side ${d.left}, right side ${d.right}. ${d.passes?'This example satisfies the identity.':'This example fails the identity, despite defining a length.'}`;}
 return 'Paper 0 gives the commitments and reading map. The technical sources carry their own arguments and conditions.';
}
export function figureSvg(id,value=defaults[id],mobile=false){
 const w=mobile?450:900, fs=mobile?18:21, x=mobile?28:42; let h=mobile?520:460,b='';
 const label=(y,s)=>text(x,y,s,fs,C.muted);
 if(id==='distinctions'){
  b=label(48,'Names are not the whole physical story.');
  for(let i=0;i<2;i++){let bx=mobile?28:42+i*425,by=mobile?100+i*184:130,bw=mobile?394:390;
   b+=rect(bx,by,bw,160)+text(bx+22,by+35,`SUPPLIED PROFILE ${i+1}`,14,C.teal,'start',600);
   const names=value==='renamed'?(i?['r','s']:['p','q']):(i?['c','d']:['a','b']);
   for(let j=0;j<2;j++){let cx=bx+52+j*73;b+=dot(cx,by+82,25,i?C.cyan:C.teal)+text(cx,by+89,names[j],23,C.white,'middle',600);}
   b+=text(bx+22,by+136,`Permitted continuations: {${names.join(', ')}}`,mobile?17:20);
  }
  b+=text(x,mobile?492:376,'New names. Same continuation structure.',mobile?17:22,C.muted);
 }
 else if(id==='shared-support'){
  h=mobile?550:460;let d=jointExample(+value),rows=[['A alone',d.shared,2],['B alone',d.shared,3],['Joint bill',d.shared,5],['Separate bills',2*d.shared,5]],start=mobile?29:215,len=mobile?350:580,unit=len/17;
  b=label(44,'Count the common setup once.');
  rows.forEach(([name,s,p],i)=>{let y=(mobile?105:108)+i*(mobile?94:76);b+=text(mobile?29:42,mobile?y-14:y+23,name,fs,C.ink,'start',i===2?600:400)+rect(start,y,s*unit,34,C.teal,'none',3)+rect(start+s*unit,y,p*unit,34,C.orange,'none',3)+text(start+(s+p)*unit+10,y+24,s+p,19);});
  b+=dot(x,h-40,6,C.teal)+text(x+15,h-34,'Setup',16)+dot(x+130,h-40,6,C.orange)+text(x+145,h-34,'Task-specific support',16);
 }
 else if(id==='realization'){
  b=label(45,value==='open'?'Approaching a value is not attaining it.':'Admissibility first. Minimum second.');
  if(value==='open'){let l=x+35,r=w-65,top=100,bot=370;b+=line(l,bot,r,bot,C.muted)+line(l,bot,l,top,C.muted)+line(l,bot,r,top,C.teal)+`<circle cx="${l}" cy="${bot}" r="8" fill="${C.bg}" stroke="${C.orange}" stroke-width="3"/>`+`<circle cx="${r}" cy="${top}" r="8" fill="${C.bg}" stroke="${C.teal}" stroke-width="3"/>`+text(l-18,bot+29,'0',18)+text(r,bot+29,'1',18)+text((l+r)/2,bot+45,'x in the open interval (0, 1)',17,C.muted,'middle')+text(l+20,top+20,'E(x) = x',23,C.teal)+text(x,h-30,'The endpoint 0 is outside the domain.',17,C.muted);}
  else {let d=minimumExample(value),left=mobile?75:175,width=mobile?300:610,unit=width/9;b+=line(left+6*unit,75,left+6*unit,385,C.orange,'5 5')+text(left+6*unit,66,'budget 6',15,C.orange,'middle');d.costs.forEach((c,i)=>{let y=108+i*75;b+=text(x,y+24,'ABCD'[i],22)+rect(left,y,c*unit,35,i===3?'#cbc4b5':d.minima.includes(i)?C.teal:'#90b6b3','none',4)+text(left+c*unit+10,y+25,c,20);});b+=text(x,mobile?451:435,d.minima.length===1?'One minimum in this supplied list.':'Two minimizers in this supplied list.',mobile?17:21,C.muted);}
 }
 else if(id==='relations'){
  const d=boatExample(+value),scale=mobile?34:43,y0=245,l=mobile?112:290,r=l+3*scale,y1=y0-(+value)*scale,y2=y0+(+value)*scale;
  b=label(45,'Same relation. Different disturbances.');
  for(let yy=100;yy<=400;yy+=50)b+=line(x,yy,w-x,yy,'#e4dbc6');
  b+=line(l,y0,r,y0,C.muted,'3 5')+line(l,y1,r,y2,d.holds?C.teal:C.orange,'7 5');
  for(const [xx,yy,name] of [[l,y1,'boat 1'],[r,y2,'boat 2']])b+=`<path d="M ${xx-24} ${yy+4} h48 l-10 15 h-28 Z" fill="${C.teal}"/>`+line(xx,yy+4,xx,yy-24,C.teal)+text(xx,yy-37,name,17,C.ink,'middle');
  b+=text(w/2,450,`separation² = ${d.separationSquared.toFixed(2)}   |   L² = 25`,mobile?18:23,d.holds?C.teal:C.orange,'middle',600);
  b+=text(w/2,mobile?489:487,'',16);
  h=mobile?505:495;
 }
 else if(id==='regime-r'){
  h=mobile?550:460;const rows=[['01','Variation','More than one candidate'],['02','Resolution','Costs can distinguish variations'],['03','Locality','The stated interface-local account'],['04','Well-posedness','A minimum with controlled structure']];
  const active={single:0,flat:1,unattained:3}[value];
  b=label(44,'Four questions about the same domain.');
  rows.forEach(([n,title,sub],i)=>{let y=mobile?80+i*101:82+i*78;b+=rect(x,y,w-2*x,mobile?87:65,i===active?'#efd8c9':C.white)+text(x+16,y+32,n,15,i===active?C.orange:C.teal)+text(x+55,y+32,title,21,C.ink,'start',600)+text(mobile?x+55:x+265,mobile?y+62:y+32,sub,mobile?16:19,C.muted);});
  b+=text(x,h-24,value==='changed'?'A new candidate class needs a fresh account.':'A checklist is a question, not its answer.',mobile?17:19,C.muted);
 }
 else if(id==='time-and-geometry'){
  const cx=w/2,cy=243,r=125;let d=normExample(value);
  b=label(43,'A length need not come from an inner product.');
  b+=line(cx-r-35,cy,cx+r+35,cy,C.muted)+line(cx,cy+r+20,cx,cy-r-20,C.muted);
  b+=value==='euclidean'?`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#dce8df" stroke="${C.teal}" stroke-width="3"/>`:`<path d="M ${cx} ${cy-r} L ${cx+r} ${cy} L ${cx} ${cy+r} L ${cx-r} ${cy} Z" fill="#efddcc" stroke="${C.orange}" stroke-width="3"/>`;
  b+=line(cx,cy,cx+r,cy,C.teal)+line(cx,cy,cx,cy-r,C.teal)+text(cx+r+14,cy+7,'u',20)+text(cx+12,cy-r-12,'v',20)+text(cx,410,value==='euclidean'?'Euclidean unit circle':'Taxicab unit diamond',22,C.ink,'middle',600)+text(cx,449,`Parallelogram test: ${d.left} ${d.passes?'=':'≠'} ${d.right}`,22,d.passes?C.teal:C.orange,'middle');
 }
 else {
  h=mobile?635:460;const rows=[['Commitments','What is physically assumed?'],['Construction','What follows on those inputs?'],['Representation','What physical object does it describe?'],['Observation','What measured result tests it?']];
  b=label(44,'Keep every handoff visible.');
  rows.forEach(([a,c],i)=>{let y=mobile?85+i*126:94+i*78;b+=rect(x,y,w-2*x,mobile?93:58)+text(x+20,y+29,a,21,C.teal,'start',600)+text(mobile?x+20:x+255,mobile?y+64:y+30,c,mobile?17:20);if(i<3)b+=line(w/2,y+(mobile?96:60),w/2,y+(mobile?120:73),C.teal);});
  b+=text(x,h-24,'A route map preserves questions at every step.',mobile?17:21,C.muted);
 }
 return canvas(id,w,h,id.replaceAll('-',' '),resultText(id,value),b);
}
