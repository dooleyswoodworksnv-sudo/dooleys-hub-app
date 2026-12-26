import{f as pt,w as Xn,a as Kn,b as ve,d as qe,i as ce,p as je,r as Je,c as ft,e as Zn,g as Qn,s as gt,h as es,j as ts,k as ns,l as Ve,m as ut,n as wt,o as mt,q as xt,t as yt,u as ss,v as is,x as V,y as os,z as as,A as rs,B as ls,C as _s}from"./plan-editor-C-PZMmlM.js";import"./three-webgl-BIv9uqZm.js";import{p as xe,y as ds,fg as hs}from"./three-core-BgsLHkUh.js";const dt={L:"Light",S:"Switch",R:"Receptacle",A:"Appliance power",B:"Panel",FAN:"Ceiling fan",SD:"Smoke alarm",CO:"CO alarm",EX:"Exhaust",V:"Air grille",EL:"Exterior light",NET:"Network",TV:"Television",CAM:"Camera",DB:"Doorbell",GEN:"Generator",PV:"Solar",EV:"EV charger",AH:"Air handler",FU:"Furnace",HP:"Heat pump",AC:"Condenser",SA:"Supply register",RA:"Return grille",TS:"Thermostat",EF:"Bath exhaust",RH:"Range hood exhaust",DV:"Dryer vent",OD:"Outdoor termination",JT:"Duct junction",WH:"Water heater",HB:"Hose bib",SV:"Shutoff",VT:"Vent",GM:"Gas meter",GA:"Gas appliance",ST:"Stack",CW:"Cold inlet",HW:"Hot branch",KS:"Kitchen sink",DW:"Dishwasher",WC:"Toilet",SH:"Shower",VS:"Vanity",TB:"Tub",WM:"Washer",FD:"Floor drain",J:"Branch reference"},cs=e=>["L","S","R","A","B","FAN","SD","CO","EX","V","EL","NET","TV","CAM","DB","GEN","PV","EV"].includes(e)?"E":["AH","FU","HP","AC","SA","RA","TS","EF","RH","DV","OD","JT"].includes(e)?"M":"P",ht=e=>Math.abs(e.slice(1).reduce((d,[s,t],_)=>d+e[_][0]*t-e[_][1]*s,0))/2;function fe(e,d){let s=!1;for(const t of d)for(let _=1;_<t.length;_++){const[g,a]=t[_-1],[c,l]=t[_];a>e.y!=l>e.y&&e.x<g+(c-g)*(e.y-a)/(l-a)&&(s=!s)}return s}function ps(e,d){const s={x:(d.left+d.right)/2,y:(d.top+d.bottom)/2};if(fe(s,e))return s;const t=[...new Set(e.flat().map(a=>a[1]))].sort((a,c)=>a-c);let _=-1,g=s;for(let a=1;a<t.length;a++){const c=(t[a-1]+t[a])/2,l=[];for(const h of e)for(let o=1;o<h.length;o++){const[w,b]=h[o-1],[I,v]=h[o];b>c!=v>c&&l.push(w+(I-w)*(c-b)/(v-b))}l.sort((h,o)=>h-o);for(let h=1;h<l.length;h+=2){const o=(l[h]-l[h-1])*(t[a]-t[a-1]);o>_&&(_=o,g={x:(l[h]+l[h-1])/2,y:c})}}return g}function fs(e){const d=(ht(e[0])-e.slice(1).reduce((g,a)=>g+ht(a),0))/144,s=qe(e[0].map(([g,a])=>({x:g,y:a}))),t=ps(e,s),_=Math.abs((s.right-s.left)*(s.bottom-s.top)-d*144)<.01;return{polygon:e,bounds:s,center:t,rectangular:_,area:d}}const De=[["Living room",6,6,213.8,189.8],["Dining",218.3,6,357.8,189.8],["Entry / utility",362.3,6,450,189.8],["Bedroom 1",6,194.3,141.8,333.8],["Hall",146.3,194.3,213.8,474],["Kitchen",218.3,194.3,357.8,357.8],["Bath",362.3,194.3,450,285.8],["Laundry",362.3,290.3,450,357.8],["Bedroom 2",6,338.3,141.8,474],["Flex / office",218.3,362.3,450,474]];function gs(e,d,s){if(d!==0||!s||e.length!==De.length)return[];const t=(a,c)=>Math.abs(s.right-s.left-a)<.1&&Math.abs(s.bottom-s.top-c)<.1;if(!t(456,480)&&!t(462,486))return[];const _=t(456,480)?De:De.map(([a,c,l,h,o])=>[a,c===6?6:c+3.2,l===6?6:l+3.2,h===450?456:h+3.2,o===474?480:o+3.2]),g=e.map(({bounds:a,rectangular:c})=>{var l;return c?(l=_.find(([,h,o,w,b])=>Math.abs(a.left-s.left-h)<.1&&Math.abs(a.top-s.top-o)<.1&&Math.abs(a.right-s.left-w)<.1&&Math.abs(a.bottom-s.top-b)<.1))==null?void 0:l[0]:void 0});return g.every(Boolean)&&new Set(g).size===e.length?g:[]}function Ms(e,d,s){const t=Object.fromEntries(Object.entries((e==null?void 0:e.names)??{}).filter(([,_])=>_.floor!==d.floor||!fe(_.anchor,d.polygon)));return s&&(t[d.id]={name:s,anchor:d.center,floor:d.floor}),{...e,names:t}}function Ue(e,d,s){var w;if(!d.walls.length)return[];const t=ce.union(d.walls.map(b=>je(b.outline))),_=t.flatMap(b=>b.slice(1).map(I=>[I]));if(!_.length)return[];const g=(e.planVoids??[]).filter(b=>(b.floorIndex??0)===d.index&&b.w>0&&b.h>0&&[b.x,b.y,b.w,b.h].every(Number.isFinite)).map(b=>je(Je(b.x,b.y,b.w,b.h))),a=ce.difference(ce.union(_),t,...g),c=Object.values(((w=e.drawingEdits)==null?void 0:w.names)??{}).filter(b=>b.floor===d.index),l=(e.assets??[]).filter(b=>(b.floorIndex??0)===d.index),h=a.flatMap(b=>{const I=fs(b);if(I.area<1)return[];const{center:v}=I,m=c.filter(r=>fe(r.anchor,b)),i=m.length===1?m[0].name.trim():"",f=[d.index,v.x,v.y].join(":");return[{floor:d.index,id:f,name:i,...I}]}).sort((b,I)=>b.bounds.top-I.bounds.top||b.bounds.left-I.bounds.left),o=gs(h,d.index,s);return h.map((b,I)=>{const v=l.filter(i=>fe(i,b.polygon)),m=v.some(i=>i.category==="bathroom")?"Bath":v.some(i=>i.category==="kitchen")?"Kitchen":"";return{...b,name:b.name||o[I]||m||"Room "+(I+1)}})}const us={"kitchen-sink":"KS",dishwasher:"DW",toilet:"WC",shower:"SH","vanity-sink":"VS",bathtub:"TB",tub:"TB",washer:"WM","washing-machine":"WM"},ws=["refrigerator","dishwasher","stove","cab-range-hood","washer","washing-machine","dryer","oven","microwave"];function ms(e,d,s,t){const _=[];if(t==="E")for(const g of s){const{left:a,top:c,right:l,bottom:h}=g.bounds,o="L"+g.id;_.push({...g.center,id:o,code:"L"});const w=d.openings.filter(i=>i.mark.kind==="Door").filter(({mark:{position:i}})=>i.x>=a-9&&i.x<=l+9&&i.y>=c-9&&i.y<=h+9).sort((i,f)=>i.offset-f.offset)[0],b=[];for(const i of[.22,.5,.78]){const f=a+(l-a)*i,r=c+(h-c)*i;b.push({x:a+11,y:r},{x:l-11,y:r},{x:f,y:c+11},{x:f,y:h-11})}const I=(i,f)=>Math.hypot(i.x-f.x,i.y-f.y),v=b.filter(i=>fe(i,g.polygon)&&I(i,g.center)>24&&!d.openings.some(f=>I(f.mark.position,i)<f.mark.width/2+10)&&!(e.assets??[]).some(f=>(f.floorIndex??0)===d.index&&I(f,i)<24));w&&v.sort((i,f)=>I(w.mark.position,i)-I(w.mark.position,f)),v[0]&&_.push({...v[0],code:"S",id:"S"+g.id,link:o});const m=v.find(i=>I(i,v[0])>34);m&&_.push({...m,code:"R",id:"R"+g.id})}for(const[g,a]of(e.assets??[]).entries()){if((a.floorIndex??0)!==d.index||!Number.isFinite(a.x)||!Number.isFinite(a.y))continue;const c=t==="P"?us[a.type]:ws.includes(a.type)?"A":void 0;if(!c)continue;const l=_.find(h=>h.code===c&&Math.hypot(h.x-a.x,h.y-a.y)<18);if(l){l.source=[l.source,a.name].filter(Boolean).join(" / ");continue}_.push({code:c,x:a.x,y:a.y,id:t+":"+(a.id??g),source:a.name})}if(t==="P"&&_.length>1){const g=_.map(h=>h.x),a=_.map(h=>h.y),c={id:"branch",code:"J",x:(Math.min(...g)+Math.max(...g))/2,y:Math.max(...a)+28};s.find(h=>fe(c,h.polygon))||(c.y=(Math.min(...a)+Math.max(...a))/2),_.every(h=>Math.hypot(h.x-c.x,h.y-c.y)>20)&&(_.forEach(h=>{h.link=c.id}),_.push(c))}return _}function Ls(e,d,s){var a,c;const t=pt(e),_=[],g=[];for(const l of d){const h=s.find(m=>m.index===l.floor);if(!h){_.push(l);continue}const o=h.index,w=o+1,b=Ue(e,h,l.overall),I=h.walls.map((m,i)=>{var j;const f=Xn(e,m,t[o]),r=h.openings.filter(x=>x.wall===m),k=[.5,.25,.75,.15,.85].map(x=>x*m.length).find(x=>r.every(p=>Math.abs(p.offset+p.mark.width/2-x)>p.mark.width/2+9))??m.length/2;return{tag:"F"+(i+1),frameKey:m.frameKey,span:m.length,height:f.top-f.base,depth:m.thickness,exterior:!!m.exterior,position:Kn(m,k),openings:r,finish:m.exterior?((j=e.wallFinishes)==null?void 0:j[m.id??-1])??"unspecified":e.interiorFinish??"unspecified"}});g.push({floor:o,rooms:b,walls:I,plan:l}),_.push({...l,rooms:b});const v={floor:o,bounds:l.bounds,enclosedBays:[],openings:[],paths:l.paths.filter(m=>!["CUT","SECTION","SWING","OVERHEAD"].includes(m.layer))};_.push({...v,number:"S"+(301+o),title:"Wall framing · Floor "+w,paths:v.paths.filter(m=>m.layer!=="FIXTURE"),wallTags:I.map(({tag:m,position:i})=>({tag:m,position:i})),notes:[`F tags identify wall runs on S${401+o}. See A501 for assembly diagrams.`,`Stud face ${ve(e.studThickness)} at ${ve(e.studSpacing)} on center. Top plates: ${e.topPlates}. Bottom plates: ${e.bottomPlates}.`,`Headers: ${e.headerType}, ${ve(e.headerHeight)} deep. Verify spans, bearing and supports.`],legend:{title:"WALL RUNS    /    MODEL",rows:I.map(m=>`${m.tag}    ${m.exterior?"EXT":"INT"}    ${ve(m.span)}    H ${ve(m.height)}`)}});for(const m of["E","P"]){const i=m+(101+o),f=m==="E",r=(c=(a=e.drawingEdits)==null?void 0:a.points)==null?void 0:c[i],y=(r??ms(e,h,b,m)).filter(p=>Number.isFinite(p.x)&&Number.isFinite(p.y)&&Object.hasOwn(dt,p.code)&&cs(p.code)===m),k=[...new Set(y.map(p=>p.code))].map(p=>`${p}    ${dt[p]}    (${y.filter(u=>u.code===p).length})`),j=f?["Dashed links show switching intent.","A = appliance connection location."]:["KS, VS, SH, TB, WM = hot / cold + waste","WC = cold + waste. FD = drain.","DW = supply + waste. Check appliance.","Dashed links show fixture groups."],x=y.flatMap(p=>p.via?[p,p.via]:[p]);_.push({...v,number:i,services:y,placementBounds:l.overall&&{left:l.overall.left-40,right:l.overall.right+40,top:l.overall.top-40,bottom:l.overall.bottom+40},bounds:qe([...x,{x:l.bounds.left,y:l.bounds.top},{x:l.bounds.right,y:l.bounds.bottom}]),title:(f?"Electrical":"Plumbing")+" layout · Floor "+w,notes:[r?"Edited coordination layout. Recheck after model changes.":"Proposed locations for review. Edit in Rooms and utilities.",...y.length?[]:["No connections identified. Place symbols before issuing."],f?"Confirm devices, circuits, loads and wiring with the electrical designer.":"Confirm supply, drains, vents and equipment with the plumbing designer.","Links are schematic. No routing or sizing is specified."],legend:{title:"SYMBOLS    /    PROPOSED",rows:[...k,...j,...y.filter(p=>p.source).map(p=>p.code+"    "+p.source)]}})}}return{plans:_,groups:g}}function Ye(e,d){const s=[],t=e.id;if(e.profile&&!e.customCorners)return Zn(e,d).map(({type:m,pts:i})=>({type:m,pts:i,shellId:t,id:t+"-"+m,plane:ct(i)}));const _=e.rotation===0?e.lengthFt*12:e.spanFt*12,g=e.rotation===0?e.spanFt*12:e.lengthFt*12,a=e.x-_/2,c=e.y-g/2,l=d,h=e.overhangIn??12,o=h*(e.pitch/12),w=e.fasciaIn??6,b=e.spanFt*12/2*(e.pitch/12),I=e.roofStyle||"gable",v=e.ridgeRatio!==void 0?e.ridgeRatio/100:.5;if(I==="hip"){const m=_+2*h,i=g+2*h,f=a-h,r=c-h,y=l-o,k=y+w,j=l+b+w,x=[f,k,r],p=[f+m,k,r],u=[f,k,r+i],z=[f+m,k,r+i],$=e.rotation===0?i:m,W=e.rotation===0?m:i,R=Math.min(W/2,$*v,$*(1-v)),C=e.edgeOverrides||{},F=Y=>!Y||Y==="auto"?"hip":Y;let G,P;if(e.rotation===0){const Y=F(C.west),ie=F(C.east),_e=r+i*v,ye=Y==="hip"||Y==="valley"?f+R:f,be=ie==="hip"||ie==="valley"?f+m-R:f+m;if(G=[ye,j,_e],P=[be,j,_e],s.push({id:`${t}-slope-front`,shellId:t,type:"slope-front",pts:[x,p,P,G],plane:{nx:0,ny:1,nz:0,d:0}}),s.push({id:`${t}-slope-back`,shellId:t,type:"slope-back",pts:[z,u,G,P],plane:{nx:0,ny:1,nz:0,d:0}}),Y==="hip"||Y==="valley")s.push({id:`${t}-hip-left`,shellId:t,type:"hip-left",pts:[x,G,u],plane:{nx:0,ny:1,nz:0,d:0}});else if(Y==="gable"){const he=[f,j,_e];s.push({id:`${t}-end-left`,shellId:t,type:"end-left",pts:[x,he,u],plane:{nx:-1,ny:0,nz:0,d:f}})}if(ie==="hip"||ie==="valley")s.push({id:`${t}-hip-right`,shellId:t,type:"hip-right",pts:[p,z,P],plane:{nx:0,ny:1,nz:0,d:0}});else if(ie==="gable"){const he=[f+m,j,_e];s.push({id:`${t}-end-right`,shellId:t,type:"end-right",pts:[p,z,he],plane:{nx:1,ny:0,nz:0,d:-(f+m)}})}}else{const Y=F(C.north),ie=F(C.south),_e=f+m*v,ye=Y==="hip"||Y==="valley"?r+R:r,be=ie==="hip"||ie==="valley"?r+i-R:r+i;if(G=[_e,j,ye],P=[_e,j,be],s.push({id:`${t}-slope-left`,shellId:t,type:"slope-left",pts:[x,u,P,G],plane:{nx:0,ny:1,nz:0,d:0}}),s.push({id:`${t}-slope-right`,shellId:t,type:"slope-right",pts:[z,p,G,P],plane:{nx:0,ny:1,nz:0,d:0}}),Y==="hip"||Y==="valley")s.push({id:`${t}-hip-front`,shellId:t,type:"hip-front",pts:[x,G,p],plane:{nx:0,ny:1,nz:0,d:0}});else if(Y==="gable"){const he=[_e,j,r];s.push({id:`${t}-end-front`,shellId:t,type:"end-front",pts:[x,he,p],plane:{nx:0,ny:0,nz:-1,d:r}})}if(ie==="hip"||ie==="valley")s.push({id:`${t}-hip-back`,shellId:t,type:"hip-back",pts:[u,z,P],plane:{nx:0,ny:1,nz:0,d:0}});else if(ie==="gable"){const he=[_e,j,r+i];s.push({id:`${t}-end-back`,shellId:t,type:"end-back",pts:[u,z,he],plane:{nx:0,ny:0,nz:1,d:-(r+i)}})}}const X=[f,y,r],H=[f+m,y,r],q=[f,y,r+i],te=[f+m,y,r+i];w>0?(s.push({id:`${t}-fascia-front`,shellId:t,type:"fascia-front",pts:[H,X,x,p],plane:{nx:0,ny:0,nz:-1,d:r}}),s.push({id:`${t}-fascia-back`,shellId:t,type:"fascia-back",pts:[q,te,z,u],plane:{nx:0,ny:0,nz:1,d:-(r+i)}}),s.push({id:`${t}-fascia-left`,shellId:t,type:"fascia-left",pts:[X,q,u,x],plane:{nx:-1,ny:0,nz:0,d:f}}),s.push({id:`${t}-fascia-right`,shellId:t,type:"fascia-right",pts:[te,H,p,z],plane:{nx:1,ny:0,nz:0,d:-(f+m)}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[X,H,te,q],plane:{nx:0,ny:-1,nz:0,d:y}})):s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[x,p,z,u],plane:{nx:0,ny:-1,nz:0,d:k}})}else if(I==="gable"){const m=_+2*h,i=g+2*h,f=a-h,r=c-h,y=l-o,k=y+w,j=l+b+w,x=[f,k,r],p=[f+m,k,r],u=[f,k,r+i],z=[f+m,k,r+i],$=[f,y,r],W=[f+m,y,r],R=[f,y,r+i],C=[f+m,y,r+i];if(e.rotation===0){const F=r+i*v,G=[f,j,F],P=[f+m,j,F];s.push({id:`${t}-slope-front`,shellId:t,type:"slope-front",pts:[x,p,P,G],plane:{nx:0,ny:1,nz:0,d:0}}),s.push({id:`${t}-slope-back`,shellId:t,type:"slope-back",pts:[z,u,G,P],plane:{nx:0,ny:1,nz:0,d:0}}),w>0?(s.push({id:`${t}-end-left`,shellId:t,type:"end-left",pts:[$,x,G,u,R],plane:{nx:-1,ny:0,nz:0,d:f}}),s.push({id:`${t}-end-right`,shellId:t,type:"end-right",pts:[W,C,z,P,p],plane:{nx:1,ny:0,nz:0,d:-(f+m)}}),s.push({id:`${t}-fascia-front`,shellId:t,type:"fascia-front",pts:[W,$,x,p],plane:{nx:0,ny:0,nz:-1,d:r}}),s.push({id:`${t}-fascia-back`,shellId:t,type:"fascia-back",pts:[R,C,z,u],plane:{nx:0,ny:0,nz:1,d:-(r+i)}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[$,W,C,R],plane:{nx:0,ny:-1,nz:0,d:y}})):(s.push({id:`${t}-end-left`,shellId:t,type:"end-left",pts:[x,G,u],plane:{nx:-1,ny:0,nz:0,d:f}}),s.push({id:`${t}-end-right`,shellId:t,type:"end-right",pts:[p,z,P],plane:{nx:1,ny:0,nz:0,d:-(f+m)}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[x,p,z,u],plane:{nx:0,ny:-1,nz:0,d:k}}))}else{const F=f+m*v,G=[F,j,r],P=[F,j,r+i];s.push({id:`${t}-slope-left`,shellId:t,type:"slope-left",pts:[x,u,P,G],plane:{nx:0,ny:1,nz:0,d:0}}),s.push({id:`${t}-slope-right`,shellId:t,type:"slope-right",pts:[z,p,G,P],plane:{nx:0,ny:1,nz:0,d:0}}),w>0?(s.push({id:`${t}-end-front`,shellId:t,type:"end-front",pts:[$,W,p,G,x],plane:{nx:0,ny:0,nz:-1,d:r}}),s.push({id:`${t}-end-back`,shellId:t,type:"end-back",pts:[R,u,P,z,C],plane:{nx:0,ny:0,nz:1,d:-(r+i)}}),s.push({id:`${t}-fascia-left`,shellId:t,type:"fascia-left",pts:[$,R,u,x],plane:{nx:-1,ny:0,nz:0,d:f}}),s.push({id:`${t}-fascia-right`,shellId:t,type:"fascia-right",pts:[C,W,p,z],plane:{nx:1,ny:0,nz:0,d:-(f+m)}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[$,W,C,R],plane:{nx:0,ny:-1,nz:0,d:y}})):(s.push({id:`${t}-end-front`,shellId:t,type:"end-front",pts:[x,G,p],plane:{nx:0,ny:0,nz:-1,d:r}}),s.push({id:`${t}-end-back`,shellId:t,type:"end-back",pts:[u,z,P],plane:{nx:0,ny:0,nz:1,d:-(r+i)}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[x,p,z,u],plane:{nx:0,ny:-1,nz:0,d:k}}))}}else if(I==="shed"){const m=e.spanFt*12*(e.pitch/12),i=_+2*h,f=g+2*h,r=a-h,y=c-h,k=l-o,j=k+w,x=k+m+2*o+w;if(e.rotation===0){const p=[r,x,y],u=[r+i,x,y],z=[r,j,y+f],$=[r+i,j,y+f],W=[r,k,y],R=[r+i,k,y],C=[r,k,y+f],F=[r+i,k,y+f];s.push({id:`${t}-slope`,shellId:t,type:"slope",pts:[p,u,$,z],plane:{nx:0,ny:1,nz:0,d:0}}),w>0?(s.push({id:`${t}-end-left`,shellId:t,type:"end-left",pts:[W,p,z,C],plane:{nx:-1,ny:0,nz:0,d:r}}),s.push({id:`${t}-end-right`,shellId:t,type:"end-right",pts:[R,F,$,u],plane:{nx:1,ny:0,nz:0,d:-(r+i)}}),s.push({id:`${t}-end-high`,shellId:t,type:"end-high",pts:[R,W,p,u],plane:{nx:0,ny:0,nz:-1,d:y}}),s.push({id:`${t}-end-low`,shellId:t,type:"end-low",pts:[C,F,$,z],plane:{nx:0,ny:0,nz:1,d:-(y+f)}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[W,R,F,C],plane:{nx:0,ny:-1,nz:0,d:k}})):(s.push({id:`${t}-end-left`,shellId:t,type:"end-left",pts:[p,z,[r,k,y]],plane:{nx:-1,ny:0,nz:0,d:r}}),s.push({id:`${t}-end-right`,shellId:t,type:"end-right",pts:[u,[r+i,k,y],$],plane:{nx:1,ny:0,nz:0,d:-(r+i)}}),s.push({id:`${t}-end-high`,shellId:t,type:"end-high",pts:[[r+i,k,y],[r,k,y],p,u],plane:{nx:0,ny:0,nz:-1,d:y}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[p,u,$,z],plane:{nx:0,ny:-1,nz:0,d:j}}))}else{const p=[r,x,y],u=[r,x,y+f],z=[r+i,j,y],$=[r+i,j,y+f],W=[r,k,y],R=[r,k,y+f],C=[r+i,k,y],F=[r+i,k,y+f];s.push({id:`${t}-slope`,shellId:t,type:"slope",pts:[p,u,$,z],plane:{nx:0,ny:1,nz:0,d:0}}),w>0?(s.push({id:`${t}-end-front`,shellId:t,type:"end-front",pts:[W,C,z,p],plane:{nx:0,ny:0,nz:-1,d:y}}),s.push({id:`${t}-end-back`,shellId:t,type:"end-back",pts:[R,u,$,F],plane:{nx:0,ny:0,nz:1,d:-(y+f)}}),s.push({id:`${t}-end-high`,shellId:t,type:"end-high",pts:[W,R,u,p],plane:{nx:-1,ny:0,nz:0,d:r}}),s.push({id:`${t}-end-low`,shellId:t,type:"end-low",pts:[C,F,$,z],plane:{nx:1,ny:0,nz:0,d:-(r+i)}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[W,C,F,R],plane:{nx:0,ny:-1,nz:0,d:k}})):(s.push({id:`${t}-end-front`,shellId:t,type:"end-front",pts:[p,z,[r,k,y]],plane:{nx:0,ny:0,nz:-1,d:y}}),s.push({id:`${t}-end-back`,shellId:t,type:"end-back",pts:[u,[r,k,y+f],$],plane:{nx:0,ny:0,nz:1,d:-(y+f)}}),s.push({id:`${t}-end-high`,shellId:t,type:"end-high",pts:[[r,k,y],[r,k,y+f],u,p],plane:{nx:-1,ny:0,nz:0,d:r}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[p,u,$,z],plane:{nx:0,ny:-1,nz:0,d:j}}))}}else if(I==="flat"){const m=_+2*h,i=g+2*h,f=a-h,r=c-h,y=w>0?w:6,k=l+2,j=k+y,x=[f,j,r],p=[f+m,j,r],u=[f,j,r+i],z=[f+m,j,r+i],$=[f,k,r],W=[f+m,k,r],R=[f,k,r+i],C=[f+m,k,r+i];s.push({id:`${t}-top`,shellId:t,type:"top",pts:[x,p,z,u],plane:{nx:0,ny:1,nz:0,d:-j}}),s.push({id:`${t}-underside`,shellId:t,type:"underside",pts:[R,C,W,$],plane:{nx:0,ny:-1,nz:0,d:k}}),s.push({id:`${t}-side-front`,shellId:t,type:"side-front",pts:[$,W,p,x],plane:{nx:0,ny:0,nz:-1,d:r}}),s.push({id:`${t}-side-back`,shellId:t,type:"side-back",pts:[C,R,u,z],plane:{nx:0,ny:0,nz:1,d:-(r+i)}}),s.push({id:`${t}-side-left`,shellId:t,type:"side-left",pts:[R,$,x,u],plane:{nx:-1,ny:0,nz:0,d:f}}),s.push({id:`${t}-side-right`,shellId:t,type:"side-right",pts:[W,C,z,p],plane:{nx:1,ny:0,nz:0,d:-(f+m)}})}return s.forEach(m=>{m.plane=ct(m.pts)}),s}function ct(e){const d=new xe(...e[0]),s=new xe(...e[1]),t=new xe(...e[2]),_=new xe().subVectors(s,d),g=new xe().subVectors(t,d),a=new xe().crossVectors(_,g).normalize(),c=-(a.x*d.x+a.y*d.y+a.z*d.z);return{nx:a.x,ny:a.y,nz:a.z,d:c}}function bt(e,d,s){if(Math.abs(e.plane.ny)<.001)return[e.pts];let _=[[e.pts.map(c=>[c[0],c[2]])]];const g=[];d.forEach(c=>{g.push(...Ye(c,s))});for(const c of g){if(Math.abs(c.plane.ny)<.001)continue;const{nx:l,ny:h,nz:o,d:w}=e.plane,b=([i,f,r])=>{const y=f+(l*i+o*r+w)/h;return Math.abs(y)<1e-7?0:y},I=c.pts.map(b);if(!(I.every(i=>i===0)&&c.shellId<e.shellId)&&!I.some(i=>i>0))continue;const m=[];for(let i=0;i<c.pts.length;i++){const f=(i+1)%c.pts.length,[r,,y]=c.pts[i],[k,,j]=c.pts[f];if(I[i]>=0&&m.push([r,y]),I[i]*I[f]<0){const x=I[i]/(I[i]-I[f]);m.push([r+x*(k-r),y+x*(j-y)])}}if(m.length>=3&&(_=ce.difference(_,[m])),!_.length)return[]}const a=[];for(const c of _)for(const l of c){const h=[];for(const o of l){const w=o[0],b=o[1],I=(-e.plane.nx*w-e.plane.nz*b-e.plane.d)/e.plane.ny;h.push([w,I,b])}h.length>1&&Math.abs(h[0][0]-h[h.length-1][0])<.001&&Math.abs(h[0][2]-h[h.length-1][2])<.001&&h.pop(),h.length>=3&&a.push(h)}return a}function Gs(e,d,s){var j;const t=[],_=e.lengthFt*12,g=e.spanFt*12;if(_<=0||g<=0)return t;const a=e.pitch/12,c=e.overhangIn??12,l=c*a,h=1.5,o=(x,p,u)=>e.rotation===0?[e.x-_/2+x,d+u,e.y-g/2+p]:[e.x-g/2+p,d+u,e.y-_/2+x],w=(x,p,u)=>{t.push({a:o(x[0],x[1],x[2]),b:o(p[0],p[1],p[2]),thick:u})},b=e.edgeOverrides||{},I=(e.roofStyle||"gable")==="hip"?"hip":"gable",v=x=>!x||x==="auto"?I:x,[m,i]=e.rotation===0?[b.west,b.east]:[b.north,b.south],f=x=>x==="hip"||x==="valley",r=f(v(m))?Math.min(g/2,_/2):0,y=f(v(i))?Math.min(g/2,_-r):0,k=s??((j=ft({...e,type:"Solid Shell",framingMode:"trusses",spacingIn:e.spacingIn||24}))==null?void 0:j.members)??[];for(const x of k)if(x.kind==="Jack truss"){const p=x.reverse?-1:1,u=x.low+x.height/2,z=x.start+(x.reverse?x.width:0),$=z+p*x.width;w([z,u,0],[$,u,0],x.height),w([z-p*c,u,-l],[$,u,x.width*a],x.height)}else{const p=x.start+x.width/2,u=x.low,z=x.height,$=z*a/2;w([p,u,0],[p,u+z,0],x.width),w([p,u-c,-l],[p,u+z/2,$],x.width),w([p,u+z+c,-l],[p,u+z/2,$],x.width),w([p,u+z/2,0],[p,u+z/2,$],x.width),w([p,u+z/2,0],[p,u+z/4,$/2],x.width),w([p,u+z/2,0],[p,u+3*z/4,$/2],x.width)}for(const[x,p]of[[r,!0],[y,!1]]){if(x<=0)continue;const u=p?0:_,z=p?1:-1,$=[u+z*x,g/2,x*a];w([u-z*c,-c,-l],$,h),w([u-z*c,g+c,-l],$,h)}return t}function zt(e){const d=[0,0,0];for(let t=1;t+1<e.length;t++){const _=e[t].map((a,c)=>a-e[0][c]),g=e[t+1].map((a,c)=>a-e[0][c]);d[0]+=_[1]*g[2]-_[2]*g[1],d[1]+=_[2]*g[0]-_[0]*g[2],d[2]+=_[0]*g[1]-_[1]*g[0]}const s=Math.hypot(...d)/288;return Number.isFinite(s)?s:0}function Be(e){return/^(truss-shell-|roof-)/.test(e)&&/-(slope(?:-[a-z]+)?|hip-[a-z]+|top)$/.test(e)}function xs(e,d,s){const t={};return e.forEach((_,g)=>{if(_.type!=="Solid Shell"||_.framingMode==="trusses"&&!_.customCorners&&!_.hasPlywood)return;const a=_.bearingHeightIn??s,c=(o,w)=>{const b=`truss-shell-${_.id}-${o}`;t[b]={areaSqFt:w.reduce((I,v)=>I+zt(v),0),covering:Be(b),label:`${_.roofSectionLabel||`Roof section ${g+1}`} · ${o.replaceAll("-"," ")}`}};if(_.customCorners){const o=(_.rotation===0?_.lengthFt:_.spanFt)*12,w=(_.rotation===0?_.spanFt:_.lengthFt)*12,b=_.x-o/2,I=_.y-w/2,v=_.customCorners,m=_.overhangIn??12,i=m*_.pitch/12,f=_.spanFt*_.pitch/2,r=(_.ridgeRatio??50)/100,y=[b+v.nw.dx,I+v.nw.dy],k=[b+o+v.ne.dx,I+v.ne.dy],j=[b+v.sw.dx,I+w+v.sw.dy],x=[b+o+v.se.dx,I+w+v.se.dy],p=[y[0]-m,a-i,y[1]-m],u=[k[0]+m,a-i,k[1]-m],z=[j[0]-m,a-i,j[1]+m],$=[x[0]+m,a-i,x[1]+m],W=[y[0]+(j[0]-y[0])*r,a+f,y[1]+(j[1]-y[1])*r],R=[k[0]+(x[0]-k[0])*r,a+f,k[1]+(x[1]-k[1])*r];c("slope-left",[[p,W,R,u]]),c("slope-right",[[z,$,R,W]]),Math.abs(p[2]-z[2])>1&&c("end-front",[[p,z,W]]),Math.abs(u[2]-$[2])>1&&c("end-back",[[u,$,R]]),c("underside",[[p,u,$,z]]);return}const l=d.find(o=>o.id===_.groupId),h=l!=null&&l.autoIntersect?e.filter(o=>o.id!==_.id&&o.type==="Solid Shell"&&l.shellIds.includes(o.id)&&(o.bearingHeightIn??s)===a):[];for(const o of Ye(_,a))c(o.type,h.length?bt(o,h,a):[o.pts])}),t}const Ee={"asphalt-3tab":{costKey:"asphalt3Tab",name:"Asphalt Shingles 3-Tab"},"architectural-shingles":{costKey:"architecturalShingles",name:"Architectural Shingles"},"metal-standing-seam":{costKey:"metalStandingSeam",name:"Metal Roofing (Standing Seam)"},"clay-tile":{costKey:"clayTile",name:"Clay Tile"},slate:{costKey:"slateTile",name:"Slate"},"wood-shakes":{costKey:"woodShakes",name:"Cedar Shingles / Wood Shakes"},"tpo-membrane":{costKey:"tpoMembrane",name:"TPO / Flat Membrane"},"roof-paint":{costKey:"roofPaint",name:"Roof Paint (Elastomeric)"}};function ys(e,d=""){const s=ts(e);if(s)return s.finishType;let t=e.toLowerCase();try{t=decodeURIComponent(t).toLowerCase()}catch{}if(Be(d)){if(/cedar|shake|wood.*shingle|shingle.*wood/.test(t))return"wood-shakes";if(/architectural|laminated/.test(t))return"architectural-shingles";if(/asphalt|3.?tab|shingle/.test(t))return"asphalt-3tab";if(/metal|steel|corrugated|standing.?seam/.test(t))return"metal-standing-seam";if(/slate/.test(t))return"slate";if(/tile|terra.?cotta/.test(t))return"clay-tile";if(/tpo|membrane/.test(t))return"tpo-membrane";if(/paint|coat/.test(t))return"roof-paint"}return/brick/.test(t)?"brick":/stucco|plaster/.test(t)?"stucco":/vinyl/.test(t)?"vinyl-siding":/hardie|fiber.?cement|cement.?board/.test(t)?"hardie-board":/wood|siding|cedar|plank|clapboard|shingle|shake|decking|timber|lumber|lap/.test(t)?"wood-siding":/metal|steel|corrugated|standing.?seam/.test(t)?"metal-standing-seam":/stone|slate|limestone|granite|fieldstone/.test(t)?"stone-veneer":/tile|ceramic|porcelain|terra.?cotta/.test(t)?"tile":/paint|coat/.test(t)?"paint":/concrete|cmu|block/.test(t)?"concrete":"custom-texture"}function bs(e,d,s=0){const t=xs(e.trussRuns||[],e.roofGroups||[],e.wallHeightFt*12+e.wallHeightInches),_={},g={},a=(h,o)=>{Ee[h]&&o>0&&(g[h]=(g[h]||0)+o)};let c=0;for(const[h,o]of Object.entries(e.paintedSurfaces||{})){const w=t[h];if(h.startsWith("truss-shell-")&&!w)continue;const b=(w==null?void 0:w.areaSqFt)??(Number.isFinite(o.areaSqFt)?Math.max(0,o.areaSqFt):0),I=Be(h)?ys(o.url,h):o.finishType,v=Ee[I]?I:o.finishType;_[h]={...o,areaSqFt:b,finishType:v},Be(h)&&(a(v,b),w||(c+=b))}for(const[h,o]of Object.entries(t))o.covering&&!_[h]&&a(e.roofFinish,o.areaSqFt);a(e.roofFinish,Math.max(0,s-c));const l=Object.entries(g).map(([h,o])=>{const{costKey:w,name:b}=Ee[h],I=Math.ceil(o-1e-8),v=d[w];return{finish:h,costKey:w,category:"Surface Finishes",name:b,quantity:I,unit:"sqft",unitCost:v,totalCost:I*v}});return{surfaces:t,paintedSurfaces:_,items:l}}function Cs(e,d){var c;let s=0,t=0;const _=e.trussSpacing>0?e.trussSpacing:24;if(e.roofParts.length){const l=e.roofOverhangIn/6;t=(e.widthFt+l)*(e.lengthFt+l)*Math.hypot(1,e.roofPitch/12),s=Math.ceil(e.lengthFt*12/_)+1}for(const l of e.trussRuns){if(!(l.lengthFt>0&&l.spanFt>0))continue;const h=l.spacingIn>0?l.spacingIn:_,o=((c=e.framingEdits)==null?void 0:c[Qn(l)])&&ft(l,e.framingEdits);if(l.type==="Solid Shell"&&l.framingMode==="trusses"){const w=gt(l);if(o)s+=o.members.reduce((b,I)=>b+(I.kind==="Girder truss"?2:1),0);else if(w)for(const b of es(w,h))s+=b.kind==="girder"?2:1}else{if(l.type==="Solid Shell"&&l.profile)continue;if(l.type==="Solid Shell")s+=Math.ceil(l.lengthFt*12/h)+1;else if(s+=((o==null?void 0:o.members.length)??Math.floor(l.lengthFt*12/h)+1)*Math.max(1,l.plies||1),l.hasPlywood){const w=(l.overhangIn??0)/6;t+=(l.spanFt+w)*(l.lengthFt+w)*Math.hypot(1,l.pitch/12)}}}const g=bs(e,d,t),a=Object.values(g.surfaces).reduce((l,h)=>l+(h.covering?h.areaSqFt:0),t);return{finishes:g,trusses:s,sheets:Math.ceil(a/32-1e-9),rolls:Math.ceil(a/400-1e-9)}}function zs(e){if(!ns(e))return{count:0,maxCount:0,parts:[]};const d=Ve(e.type).cabinet,{w:s,d:t,h:_,bottom:g}=ut(e),a=e.scale||1,{kick:c,drawerH:l}=wt(e),h=_-c,o=Math.min(.75*a,s/8,t/8,h/8),w=g+c+o;let b=g+_-Math.max(o,l);if(d.sinkBase){const u=mt({...e,sinkBowl:!0}).parts.find(z=>z.name==="Sink Bowl Bottom");u&&(b=Math.min(b,u.z-.25*a))}const I=Math.max(0,b-w),v=Math.min(a,_/8),m=Math.max(0,Math.min(12,Math.floor((I-v)/(o+v)))),i=Number.isFinite(e.cabinetShelfCount)?Math.max(0,Math.min(m,Math.floor(e.cabinetShelfCount))):0,f=-s/2+o,r=s/2-o,y=-t/2+o,k=t/2-Math.min(a,t/8),j=d.corner?xt(s-2*o,t-2*o):[{x:f,y},{x:r,y},{x:r,y:k},{x:f,y:k}],x=(I-i*o)/(i+1),p=Array.from({length:i},(u,z)=>({name:`Cabinet Shelf ${z+1}`,bottom:w+x+z*(o+x),thickness:o,footprint:j}));return{count:i,maxCount:m,parts:p}}const Is={flat:"Flat",vault:"Vaulted",shed:"Sloped",tray:"Tray",coffer:"Coffered"};function Ps(e,d){return{floor:e.floor,anchor:e.center,kind:"flat",base:d,rise:12,axis:"x",reverse:!1,ridge:50,inset:12,rows:3,columns:3,color:"#f3eee5"}}function Hs(e,d){var g;const{plans:s,floors:t}=yt(e),_=t.find(a=>a.index===d);return _?Ue(e,_,(g=s.find(a=>a.floor===d))==null?void 0:g.overall):[]}function It(e,d){return(e.ceilings??[]).filter(s=>s.floor===d.floor&&fe(s.anchor,d.polygon))}function Os(e,d,s){const t=It(e,d),_=(e.ceilings??[]).filter(g=>!t.includes(g));return s?[..._,{...s,floor:d.floor,anchor:d.center}]:_}function kt(e,d){const s=e.map(_=>_.slice(0,-1).map(([g,a])=>new ds(g,a))),t=s.flat();return hs.triangulateShape(s[0],s.slice(1)).map(_=>_.map(g=>{const{x:a,y:c}=t[g];return[a,d(a,c),c]}))}function ks(e,d){const{left:s,right:t,top:_,bottom:g}=e.bounds,a=t-s,c=g-_,{base:l,rise:h,kind:o}=d,w=o==="flat"?l:l+h,b=[],I=[],v=(f="")=>({faces:b,lines:I,high:w,error:f,area:b.reduce((r,y)=>r+zt(y),0)});if(!(l>0&&w<=600&&(o==="flat"||h>0)))return v("Enter positive heights up to 600 inches total.");const m=(f,r)=>b.push(...kt(f,r));function i(f,r){const y=[f[0],l,f[1]],k=[r[0],l,r[1]],j=[r[0],w,r[1]],x=[f[0],w,f[1]];b.push([y,k,j],[y,j,x])}if(o==="flat")m(e.polygon,()=>l);else if(o==="tray"||o==="coffer"){const f=o==="tray"?1:d.rows,r=o==="tray"?1:d.columns;if(![f,r].every(p=>Number.isInteger(p)&&p>=1&&p<=10))return v("Use 1 to 10 rows and columns.");const y=d.inset,k=(a-y)/r,j=(c-y)/f;if(!(y>0&&k>y+1&&j>y+1))return v("Reduce the border width or number of panels to fit this room.");const x=[];for(let p=0;p<r;p++)for(let u=0;u<f;u++){const z=je(Je(s+y+p*k,_+y+u*j,k-y,j-y));x.push(...ce.intersection(e.polygon,z))}if(!x.length)return v("No panels fit inside this room.");for(const p of x){m(p,()=>w);for(const u of p){I.push(u.map(([z,$])=>({x:z,y:$})));for(let z=1;z<u.length;z++)i(u[z-1],u[z])}}for(const p of ce.difference(e.polygon,...x))m(p,()=>l)}else{const f=d.axis==="x",r=f?a:c,y=(j,x)=>f?j-s:x-_,k=r*d.ridge/100;if(o==="shed")m(e.polygon,(j,x)=>l+h*(d.reverse?1-y(j,x)/r:y(j,x)/r));else{if(!(d.ridge>=5&&d.ridge<=95))return v("Place the ridge between 5% and 95% of the span.");const j=je(Je(s,_,f?k:a,f?c:k));for(const x of ce.intersection(e.polygon,j)){m(x,(p,u)=>l+h*y(p,u)/k);for(const p of x)for(let u=1;u<p.length;u++){const z=p.slice(u-1,u+1);z.every(([$,W])=>Math.abs(y($,W)-k)<.001)&&I.push(z.map(([$,W])=>({x:$,y:W})))}}for(const x of ce.difference(e.polygon,j))m(x,(p,u)=>l+h*(r-y(p,u))/(r-k))}}return v()}function vs(e,d){const s=It(e,d);if(s.length!==1)return;const t=s[0],_=ks(d,t);if(_.error)return;const g=d.floor===0?e.wallHeightFt*12+e.wallHeightInches:e.upperFloorWallHeightFt*12+e.upperFloorWallHeightIn;return _.high>g&&_.faces.push(...js(_.faces,g)),{..._,config:t,room:d}}function js(e,d){const s=new Map;for(const _ of e)for(let g=0;g<_.length;g++){const a=_[g],c=_[(g+1)%_.length],l=[a,c].map(h=>h.map(o=>o.toFixed(5)).join(",")).sort().join("/");s.has(l)?s.delete(l):s.set(l,[a,c])}const t=[];for(const _ of s.values()){const[g,a]=_.sort((h,o)=>h[1]-o[1]);if(a[1]<=d||Math.hypot(g[0]-a[0],g[2]-a[2])<.001)continue;const c=g[1]<d?(d-g[1])/(a[1]-g[1]):0,l=[g[0]+c*(a[0]-g[0]),d,g[2]+c*(a[2]-g[2])];t.push([l,a,[a[0],d,a[2]]]),g[1]>d&&t.push([l,g,a])}return t}function Ss(e,d){var t;if(!((t=e.ceilings)!=null&&t.length))return[];const s=pt(e);return(d??yt(e).floors).flatMap(_=>Ue(e,_).flatMap(g=>{const a=vs(e,g);return a?[{...a,datum:s[_.index].height}]:[]}))}function Ds(e){return Is[e.kind]+" "+e.base+(e.kind==="flat"?"":"–"+Number((e.base+e.rise).toFixed(2)))+" in"}function Es(e,d){return!d.length||e.length<3?[e]:ce.difference(je(e.map(([s,,t])=>({x:s,y:t}))),...d.map(s=>s.polygon)).flatMap(s=>kt(s,()=>e[0][1]))}function vt(e){var a,c;const d=[],s=e.trussRuns??[],t=s.filter(l=>l.type==="Solid Shell"&&!l.customCorners&&(l.rotation===0||l.rotation===90)&&[l.x,l.y,l.pitch,l.spanFt,l.lengthFt,l.overhangIn??12].every(Number.isFinite)&&l.spanFt>0&&l.lengthFt>0&&(l.overhangIn??12)>=0);t.length!==s.length&&d.push("Custom-corner roofs and standalone trusses require separate detailing."),((a=e.dormers)!=null&&a.length||(c=e.roofParts)!=null&&c.length)&&d.push("Dormers and individual roof parts require separate detailing.");const _=l=>l.bearingHeightIn??is(e.wallHeightFt,e.wallHeightInches);return{roofs:t.map(l=>{const h=(e.roofGroups??[]).find(I=>I.autoIntersect&&I.id===l.groupId),o=t.filter(I=>I.id!==l.id&&(h==null?void 0:h.shellIds.includes(I.id))&&_(I)===_(l)),w=_(l),b=Ye(l,w).flatMap(I=>(o.length?bt(I,o,w):[I.pts]).filter(m=>m.length>2&&m.every(i=>i.every(Number.isFinite))).map(m=>({type:I.type,points:m})));return{run:l,faces:b}}),warnings:d}}function As(e,d=vt(e)){const{roofs:s,warnings:t}=d,_=[],g=[];for(const{run:a,faces:c}of s){const l=c.filter(w=>/^(top|slope|hip)/.test(w.type)).map(w=>w.points.map(([b,,I])=>({x:b,y:I})));for(const w of l)_.push({layer:"ROOF",points:w,closed:!0});if(!l.length)continue;const h=gt(a);if(!h)continue;const o=ss([h],[]);for(const w of o.annotations.filter(b=>b.type==="pitch"))g.push({position:w.pos,text:w.text});for(const w of o.lines.filter(b=>b.type==="slope-arrow")){const{p1:b,p2:I}=w,v=Math.atan2(I.y-b.y,I.x-b.x),m=i=>({x:I.x-6*Math.cos(v+i),y:I.y-6*Math.sin(v+i)});_.push({layer:"ROOF",points:[b,I]},{layer:"ROOF",points:[m(.5),I,m(-.5)]})}}return _.length?{warnings:t,drawing:{number:"A201",title:"Roof plan",paths:_,openings:[],annotations:g,bounds:qe(_.flatMap(({points:a})=>a))}}:{warnings:t}}const Xe={doorCasing:!1,doorCasingIn:2.5,windowCasing:!1,windowCasingIn:2.5,exteriorTrim:!1,exteriorTrimIn:3.5,baseboard:!1,baseboardIn:3.25,crown:!1,crownIn:3.25,color:"#f5f4ef"},de=.75,Ae=.5625,Ne=.75;function $s(e){const{shape:d,widthIn:s,lengthIn:t,thicknessIn:_,lRightDepthIn:g,lBackWidthIn:a,uWallsIn:c,hLeftBarWidthIn:l,hRightBarWidthIn:h,hMiddleBarHeightIn:o,hMiddleBarOffsetIn:w,tTopWidthIn:b,tTopLengthIn:I,tStemWidthIn:v,tStemLengthIn:m}=e,i=_,f=[],r=(y,k,j,x,p,u,z)=>f.push({id:y,x:k,y:j,w:x,h:p,isHorizontal:u,thick:i,isExterior:!0,exteriorSide:z});if(d==="rectangle")r(1,0,0,s,i,!0,-1),r(3,0,t-i,s,i,!0,1),r(4,0,i,i,t-2*i,!1,-1),r(2,s-i,i,i,t-2*i,!1,1);else if(d==="l-shape")r(1,0,0,s,i,!0,-1),r(2,s-i,i,i,g-i,!1,1),r(3,a-i,g-i,s-a,i,!0,1),r(4,a-i,g,i,t-g-i,!1,1),r(5,0,t-i,a,i,!0,1),r(6,0,i,i,t-2*i,!1,-1);else if(d==="u-shape")r(1,0,0,c.w1,i,!0,-1),r(2,c.w1-i,i,i,c.w2-i,!1,1),r(3,c.w1-c.w3,c.w2-i,c.w3-i,i,!0,1),r(4,c.w1-c.w3,c.w2-c.w4,i,c.w4-i,!1,-1),r(5,c.w7-i,c.w2-c.w4-i,c.w5+2*i,i,!0,1),r(6,c.w7-i,c.w8-c.w6,i,c.w6-i,!1,1),r(7,0,c.w8-i,c.w7,i,!0,1),r(8,0,i,i,c.w8-2*i,!1,-1);else if(d==="h-shape")r(1,0,0,l,i,!0,-1),r(2,l-i,i,i,w-i,!1,1),r(3,l-i,w+o,i,t-(w+o)-i,!1,1),r(4,0,t-i,l,i,!0,1),r(5,0,i,i,t-2*i,!1,-1),r(6,l,w,s-l-h,i,!0,-1),r(7,l,w+o-i,s-l-h,i,!0,1),r(8,s-h,0,h,i,!0,-1),r(9,s-h,i,i,w-i,!1,-1),r(10,s-h,w+o,i,t-(w+o)-i,!1,-1),r(11,s-h,t-i,h,i,!0,1),r(12,s-i,i,i,t-2*i,!1,1);else if(d==="t-shape"){const y=(b-v)/2;r(1,0,0,b,i,!0,-1),r(2,b-i,i,i,I-2*i,!1,1),r(3,y+v,I-i,b-(y+v),i,!0,1),r(4,0,I-i,y,i,!0,1),r(5,0,i,i,I-2*i,!1,-1),r(6,y,I,i,m-i,!1,-1),r(7,y+v-i,I,i,m-i,!1,1),r(8,y,I+m-i,v,i,!0,1)}return f}function Ts(e,d){const s=$s(e);return e.exteriorWalls.filter(t=>(t.floorIndex||0)===d).forEach(t=>{const _=t.xFt*12+t.xInches,g=t.yFt*12+t.yInches,a=t.lengthFt*12+t.lengthInches,c=t.orientation==="horizontal";let l=c?a:t.thicknessIn,h=c?t.thicknessIn:a,o=_,w=g;l<0&&(o+=l,l=Math.abs(l)),h<0&&(w+=h,h=Math.abs(h)),c?t.exteriorSide===1&&(w-=t.thicknessIn):t.exteriorSide===1&&(o-=t.thicknessIn),s.push({id:t.id,x:o,y:w,w:l,h,isHorizontal:c,thick:t.thicknessIn,isExterior:!0,exteriorSide:t.exteriorSide,heightOffsetIn:t.heightOffsetIn,wallHeightOverrideIn:t.wallHeightOverrideIn})}),e.interiorWalls.filter(t=>(t.floorIndex||0)===d).forEach(t=>{const _=t.xFt*12+t.xInches,g=t.yFt*12+t.yInches,a=t.lengthFt*12+t.lengthInches,c=t.thicknessIn||4.5,l=t.orientation==="horizontal";let h=l?a:c,o=l?c:a,w=_,b=g;h<0&&(w+=h,h=Math.abs(h)),o<0&&(b+=o,o=Math.abs(o)),s.push({id:t.id,x:w,y:b,w:h,h:o,isHorizontal:l,thick:c,isExterior:!1})}),s}function Fe(e){return Math.max(e.w,e.d,e.h)}function Ws(e){const d=[],{trim:s}=e,t=s.doorCasing||s.windowCasing||s.exteriorTrim||s.baseboard||s.crown,_={casing:0,doorCasing:0,windowCasing:0,extTrim:0,baseboard:0,crown:0};if(!t)return{pieces:d,lf:_};const g=(a,c)=>{for(let l=a;l<d.length;l++)d[l].kind==="casing"&&(d[l].casingFor=c?"window":"door")};for(const a of e.stories){const c=Ts(e,a.floorIndex),l=e.doors.filter(o=>(o.floorIndex||0)===a.floorIndex),h=e.windows.filter(o=>(o.floorIndex||0)===a.floorIndex);for(const o of c){const w=o.isHorizontal?o.w:o.h;if(w<=0)continue;const b=o.x+o.w/2,I=o.y+o.h/2;let v=a.floorIndex===0&&e.localBase?e.localBase(b,I,a):a.baseZ;v+=o.heightOffsetIn||0;const m=o.wallHeightOverrideIn&&o.wallHeightOverrideIn>0?o.wallHeightOverrideIn:a.wallHeightIn,i=l.filter(r=>r.wall===o.id),f=h.filter(r=>r.wall===o.id);for(const r of[-1,1]){const y=o.isExterior&&o.exteriorSide===r,k=(p,u,z,$,W,R)=>{if(o.isHorizontal){const F=r===1?o.y+o.h:o.y-W;return{x:o.x+p,y:F,z,w:u-p,d:W,h:$,kind:R}}return{x:r===1?o.x+o.w:o.x-W,y:o.y+p,z,w:W,d:u-p,h:$,kind:R}},j=(p,u,z,$,W,R,C)=>{const F=d.length;d.push(k(p-C,p,z,$,de,R)),d.push(k(u,u+C,z,$,de,R)),d.push(k(p-C,u+C,z+$,C,de,R)),W&&d.push(k(p-C,u+C,z-C,C,de,R)),g(F,W)},x=y&&s.exteriorTrim?"extTrim":null;if(i.forEach(p=>{const u=p.xFt*12+(p.xInches||0),z=u+(p.widthIn||36),$=p.heightIn||80;y?x&&j(u,z,v,$,!1,x,s.exteriorTrimIn):s.doorCasing&&j(u,z,v,$,!1,"casing",s.doorCasingIn)}),f.forEach(p=>{const u=p.xFt*12+(p.xInches||0),z=u+(p.widthIn||36),$=v+(p.sillHeightIn||36),W=p.heightIn||48;y?x&&j(u,z,$,W,!0,x,s.exteriorTrimIn):s.windowCasing&&j(u,z,$,W,!0,"casing",s.windowCasingIn)}),!y){if(s.baseboard){const p=s.doorCasing?s.doorCasingIn:0,u=i.map(W=>{const R=W.xFt*12+(W.xInches||0);return[R-p,R+(W.widthIn||36)+p]}).sort((W,R)=>W[0]-R[0]);let z=0;const $=[];for(const[W,R]of u)W>z&&$.push([z,Math.min(W,w)]),z=Math.max(z,R);z<w&&$.push([z,w]),$.forEach(([W,R],C)=>{R-W>.5&&d.push(k(W,R,v,s.baseboardIn+C%5*.004,Ae,"baseboard"))})}s.crown&&d.push(k(0,w,v+m-s.crownIn,s.crownIn+o.id*7%5*.004,Ne,"crown"))}}}(e.angledWalls||[]).filter(o=>(o.floorIndex||0)===a.floorIndex).forEach(o=>{const w=Math.hypot(o.bx-o.ax,o.by-o.ay);if(w<1)return;const b=(o.bx-o.ax)/w,I=(o.by-o.ay)/w,v=Math.atan2(I,b),m=-I,i=b,f=(o.ax+o.bx)/2,r=(o.ay+o.by)/2,y=o.face&&o.face.length?{x:o.face.reduce((F,G)=>F+G.x,0)/o.face.length,y:o.face.reduce((F,G)=>F+G.y,0)/o.face.length}:{x:f+m,y:r+i},k=(y.x-f)*m+(y.y-r)*i>0?-1:1,j=o.thicknessIn||e.thicknessIn,x=a.floorIndex===0&&e.localBase?e.localBase(f,r,a):a.baseZ,p=a.wallHeightIn,u=(F,G,P,X,H,q,te)=>{d.push({x:o.ax+b*F+m*(k*G),y:o.ay+I*F+i*(k*G),z:H,w:P,d:X,h:q,kind:te,angle:v})},z=(F,G,P,X,H,q,te,Y)=>{const ie=d.length;u(F-te/2,Y,te,de,P,X,q),u(G+te/2,Y,te,de,P,X,q),u((F+G)/2,Y,G-F+2*te,de,P+X,te,q),H&&u((F+G)/2,Y,G-F+2*te,de,P-te,te,q),g(ie,H)},$=j/2+de/2,W=-(j/2+de/2),R=l.filter(F=>F.wall===o.id),C=h.filter(F=>F.wall===o.id);if(R.forEach(F=>{const G=F.xFt*12+(F.xInches||0),P=G+(F.widthIn||36),X=F.heightIn||80;s.doorCasing&&z(G,P,x,X,!1,"casing",s.doorCasingIn,$),s.exteriorTrim&&z(G,P,x,X,!1,"extTrim",s.exteriorTrimIn,W)}),C.forEach(F=>{const G=F.xFt*12+(F.xInches||0),P=G+(F.widthIn||36),X=x+(F.sillHeightIn||36),H=F.heightIn||48;s.windowCasing&&z(G,P,X,H,!0,"casing",s.windowCasingIn,$),s.exteriorTrim&&z(G,P,X,H,!0,"extTrim",s.exteriorTrimIn,W)}),s.baseboard){const F=s.doorCasing?s.doorCasingIn:0,G=R.map(H=>{const q=H.xFt*12+(H.xInches||0);return[q-F,q+(H.widthIn||36)+F]}).sort((H,q)=>H[0]-q[0]);let P=0;const X=[];for(const[H,q]of G)H>P&&X.push([P,Math.min(H,w)]),P=Math.max(P,q);P<w&&X.push([P,w]),X.forEach(([H,q],te)=>{q-H>.5&&u((H+q)/2,j/2+Ae/2,q-H,Ae,x,s.baseboardIn+te%5*.004,"baseboard")})}s.crown&&u(w/2,j/2+Ne/2,w,Ne,x+p-s.crownIn,s.crownIn+o.id*7%5*.004,"crown")})}for(const a of d)if(a.kind==="casing"){const c=Fe(a)/12;_.casing+=c,_[a.casingFor==="window"?"windowCasing":"doorCasing"]+=c}else a.kind==="extTrim"?_.extTrim+=Fe(a)/12:a.kind==="baseboard"?_.baseboard+=Fe(a)/12:_.crown+=Fe(a)/12;return{pieces:d,lf:_}}function jt(e,d){const s={...Xe,...e.trim||{}},t=e.wallHeightFt*12+e.wallHeightInches,_=(e.upperFloorWallHeightFt||0)*12+(e.upperFloorWallHeightIn||0)||t,g=[{floorIndex:0,baseZ:d?d(0):0,wallHeightIn:t}];for(let a=0;a<(e.additionalStories||0);a++)g.push({floorIndex:a+1,baseZ:d?d(a+1):0,wallHeightIn:_});return Ws({trim:s,shape:e.shape,widthIn:e.widthFt*12+e.widthInches,lengthIn:e.lengthFt*12+e.lengthInches,thicknessIn:e.wallThicknessIn,lRightDepthIn:e.lRightDepthFt*12+e.lRightDepthInches,lBackWidthIn:e.lBackWidthFt*12+e.lBackWidthInches,uWallsIn:{w1:e.uWalls.w1*12+e.uWallsInches.w1,w2:e.uWalls.w2*12+e.uWallsInches.w2,w3:e.uWalls.w3*12+e.uWallsInches.w3,w4:e.uWalls.w4*12+e.uWallsInches.w4,w5:e.uWalls.w5*12+e.uWallsInches.w5,w6:e.uWalls.w6*12+e.uWallsInches.w6,w7:e.uWalls.w7*12+e.uWallsInches.w7,w8:e.uWalls.w8*12+e.uWallsInches.w8},hLeftBarWidthIn:e.hLeftBarWidthFt*12+e.hLeftBarWidthInches,hRightBarWidthIn:e.hRightBarWidthFt*12+e.hRightBarWidthInches,hMiddleBarHeightIn:e.hMiddleBarHeightFt*12+e.hMiddleBarHeightInches,hMiddleBarOffsetIn:e.hMiddleBarOffsetFt*12+e.hMiddleBarOffsetInches,tTopWidthIn:e.tTopWidthFt*12+e.tTopWidthInches,tTopLengthIn:e.tTopLengthFt*12+e.tTopLengthInches,tStemWidthIn:e.tStemWidthFt*12+e.tStemWidthInches,tStemLengthIn:e.tStemLengthFt*12+e.tStemLengthInches,exteriorWalls:e.exteriorWalls||[],interiorWalls:e.interiorWalls||[],angledWalls:e.angledWalls||[],doors:e.doors||[],windows:e.windows||[],stories:g})}function Ns(e,d){const s={...Xe,...e.trim||{}},{lf:t}=jt(e),_=[],g=(a,c,l)=>{const h=Math.ceil(c),o=d[l];h>0&&_.push({name:a,quantity:h,unit:"lf",unitCost:o,totalCost:h*o,priceKey:l})};return t.doorCasing&&t.windowCasing&&s.doorCasingIn===s.windowCasingIn?g(`Door & Window Casing (${s.doorCasingIn}")`,t.casing,"casingPerLF"):(g(`Door Casing (${s.doorCasingIn}")`,t.doorCasing,"casingPerLF"),g(`Window Casing (${s.windowCasingIn}")`,t.windowCasing,"casingPerLF")),g(`Exterior Door/Window Trim (${s.exteriorTrimIn}")`,t.extTrim,"extTrimPerLF"),g(`Baseboard (${s.baseboardIn}")`,t.baseboard,"baseboardPerLF"),g(`Crown Molding (${s.crownIn}")`,t.crown,"crownPerLF"),_}const Js=(e,d="all",s)=>{const{shape:t,widthFt:_,widthInches:g,lengthFt:a,lengthInches:c,lRightDepthFt:l,lRightDepthInches:h,lBackWidthFt:o,lBackWidthInches:w,uWalls:b,uWallsInches:I,uDirection:v,lDirection:m,hLeftBarWidthFt:i,hLeftBarWidthInches:f,hRightBarWidthFt:r,hRightBarWidthInches:y,hMiddleBarHeightFt:k,hMiddleBarHeightInches:j,hMiddleBarOffsetFt:x,hMiddleBarOffsetInches:p,tTopWidthFt:u,tTopWidthInches:z,tTopLengthFt:$,tTopLengthInches:W,tStemWidthFt:R,tStemWidthInches:C,tStemLengthFt:F,tStemLengthInches:G,wallHeightFt:P,wallHeightInches:X,wallThicknessIn:H,doors:q,windows:te,bumpouts:Y,interiorWalls:ie,exteriorWalls:_e,studSpacing:ye,studThickness:be,headerType:he,headerHeight:St,bottomPlates:$t,topPlates:Tt,doorRoAllowance:Wt,windowRoAllowance:Ft,addSheathing:Bt,sheathingThickness:Rt,addInsulation:Mt,insulationThickness:Lt,addDrywall:Gt,drywallThickness:Ct,foundationType:Pt,slabThicknessIn:Ht,thickenedEdgeDepthIn:Ot,stemWallHeightIn:Dt,stemWallAboveIn:Ke,stemWallBelowIn:Ze,stemWallThicknessIn:Et,footingWidthIn:At,footingThicknessIn:Nt,foundationShape:Jt,addFloorFraming:Vt,joistSpacing:qt,joistSize:Ut,joistDirection:Yt,floorBays:Xt,addSubfloor:Kt,subfloorThickness:Zt,subfloorMaterial:Qt,rimJoistThickness:en,enableGirderSystem:tn,girderSpanThresholdFt:nn,girderPostSpacingFt:sn,girderSize:on,girderPostSize:an,girderPierSize:rn,addPocketBeams:ln,pocketBeamsOnlyAtGirderEnds:_n,generateDimensions:dn,solidWallsOnly:hn,additionalStories:cn,upperFloorWallHeightFt:Re,upperFloorWallHeightIn:Me,upperFloorJoistSize:pe,combinedBlocks:ge,shapeBlocks:Qe,roofType:pn,roofPitch:fn,roofOverhangIn:gn,trussSpacing:un,trussType:wn,roofSheathingThickness:mn,roofParts:xn,trussRuns:et,dormers:tt}=e,N=(n,T)=>V(n)*12+V(T),yn=V(N(_,g)),Le=V(N(a,c)),Ge=V(N(P,X)),bn=V(N(l,h)),zn=V(N(o,w)),In=V(N(i,f)),kn=V(N(r,y)),vn=V(N(k,j)),jn=V(N(x,p)),Sn=V(N(u,z)),$n=V(N($,W)),Tn=V(N(R,C)),Wn=V(N(F,G)),Fn=Y.map(n=>`  {id: '${n.id}', wall: ${n.wall}, x_in: ${N(n.xFt,n.xInches)}, width_in: ${V(n.widthIn)}, depth_in: ${V(n.depthIn)}}`).join(`,
`),Bn=q.map(n=>`  {id: '${n.id}', wall: ${n.wall}, x_in: ${N(n.xFt,n.xInches)}, width_in: ${V(n.widthIn)}, height_in: ${V(n.heightIn)}, floor_index: ${n.floorIndex||0}}`).join(`,
`),Rn=te.map(n=>`  {id: '${n.id}', wall: ${n.wall}, x_in: ${N(n.xFt,n.xInches)}, width_in: ${V(n.widthIn)}, height_in: ${V(n.heightIn)}, sill_height_in: ${V(n.sillHeightIn)}, floor_index: ${n.floorIndex||0}}`).join(`,
`),Mn=(e.angledWalls||[]).map(n=>{const T=Math.hypot(n.bx-n.ax,n.by-n.ay)||1,B=(n.bx-n.ax)/T,D=(n.by-n.ay)/T,E=(n.ax+n.bx)/2,L=(n.ay+n.by)/2,M=n.face&&n.face.length?n.face.reduce((A,ne)=>A+ne.x,0)/n.face.length:E,Z=n.face&&n.face.length?n.face.reduce((A,ne)=>A+ne.y,0)/n.face.length:L,J=(M-E)*-D+(Z-L)*B>0?1:-1,Q=A=>+A.toFixed(3);return`  {id: ${n.id}, ax: ${Q(n.ax)}, ay: ${Q(n.ay)}, bx: ${Q(n.bx)}, by: ${Q(n.by)}, thickness_in: ${V(n.thicknessIn)}, ext_dir: ${J}, floor_index: ${n.floorIndex||0}}`}).join(`,
`),Ln=(e.shellOutlines||[]).filter(n=>Array.isArray(n.pts)&&n.pts.length>=3).map(n=>`  {floor_index: ${n.floorIndex}, pts: [${n.pts.map(T=>`[${+T.x.toFixed(3)}, ${+T.y.toFixed(3)}]`).join(", ")}]}`).join(`,
`),Se=ge&&ge.length>0?ge:Qe,Gn=(Se||[]).map(n=>`  {id: '${n.id}', x: ${n.x}, y: ${n.y}, w: ${n.w}, h: ${n.h}}`).join(`,
`),Cn=(Xt||[]).map(n=>`  { label: '${n.label}', dir: '${n.joistDirection}', x: ${n.x}, y: ${n.y}, w: ${n.width}, h: ${n.height}, foundation_type: '${n.foundationType||"default"}' }`).join(`,
`),Pn=(e.stairs||[]).map(n=>{const T=os(n),B=D=>+D.toFixed(3);return`  { x0: ${B(T.x)}, y0: ${B(T.y)}, x1: ${B(T.x+T.w)}, y1: ${B(T.y+T.d)}, rise: ${B(Math.max(12,n.totalRiseIn||108))} }`}).join(`,
`),Hn=ie.map(n=>{let T=N(n.xFt,n.xInches),B=N(n.yFt,n.yInches),D=N(n.lengthFt,n.lengthInches);const E=n.orientation==="horizontal";let L=E?D:n.thicknessIn,M=E?n.thicknessIn:D;L<0&&(T+=L,L=Math.abs(L)),M<0&&(B+=M,M=Math.abs(M));const Z=Math.abs(D);return`  {id: ${n.id}, x_in: ${T}, y_in: ${B}, length_in: ${Z}, thickness_in: ${n.thicknessIn}, orientation: '${n.orientation}', floor_index: ${n.floorIndex||0}}`}).join(`,
`);let ue=[..._e];if(t==="custom"){const n=ge&&ge.length>0?ge:Qe;ue.length===0&&n&&n.length>0&&n.forEach((T,B)=>{const D=(B+1)*100;ue.push({id:D+1,orientation:"horizontal",xFt:0,xInches:T.x,yFt:0,yInches:T.y,lengthFt:0,lengthInches:T.w,thicknessIn:H,exteriorSide:-1}),ue.push({id:D+2,orientation:"horizontal",xFt:0,xInches:T.x,yFt:0,yInches:T.y+T.h-H,lengthFt:0,lengthInches:T.w,thicknessIn:H,exteriorSide:1}),ue.push({id:D+3,orientation:"vertical",xFt:0,xInches:T.x,yFt:0,yInches:T.y+H,lengthFt:0,lengthInches:T.h-2*H,thicknessIn:H,exteriorSide:-1}),ue.push({id:D+4,orientation:"vertical",xFt:0,xInches:T.x+T.w-H,yFt:0,yInches:T.y+H,lengthFt:0,lengthInches:T.h-2*H,thicknessIn:H,exteriorSide:1})})}const On=ue.map(n=>{let T=N(n.xFt,n.xInches),B=N(n.yFt,n.yInches),D=N(n.lengthFt,n.lengthInches);const E=n.orientation==="horizontal";let L=E?D:n.thicknessIn,M=E?n.thicknessIn:D;L<0&&(T+=L,L=Math.abs(L)),M<0&&(B+=M,M=Math.abs(M)),E?n.exteriorSide===1&&(B-=n.thicknessIn):n.exteriorSide===1&&(T-=n.thicknessIn);const Z=Math.abs(D);return`  {id: ${n.id}, x_in: ${T}, y_in: ${B}, length_in: ${Z}, thickness_in: ${n.thicknessIn}, orientation: '${n.orientation}', exteriorSide: ${n.exteriorSide}}`}).join(`,
`),Dn=xn.map(n=>`  {id: '${n.id}', type: '${n.type}', pitch: ${n.pitch}, width_in: ${n.widthIn}, length_in: ${n.lengthIn}, ridge_direction: '${n.ridgeDirection}', x_in: ${n.x}, y_in: ${n.y}}`).join(`,
`),Ce=et.some(n=>n.profile)?vt(e).roofs.filter(n=>n.run.profile):[],En=[...Ce.map(n=>n.faces.map(T=>T.points.map(([B,D,E])=>[B,E,D]))),...Ss(e).map(n=>n.faces.map(T=>T.map(([B,D,E])=>[B,E,D+n.datum])))],An=et.filter(n=>!Ce.some(T=>T.run.id===n.id)).map(n=>{const T=n.customCorners,B=T?`, custom_corners: {nw_dx: ${T.nw.dx}, nw_dy: ${T.nw.dy}, ne_dx: ${T.ne.dx}, ne_dy: ${T.ne.dy}, sw_dx: ${T.sw.dx}, sw_dy: ${T.sw.dy}, se_dx: ${T.se.dx}, se_dy: ${T.se.dy}}`:"",D=n.edgeOverrides,E=D?`, edge_overrides: {north: '${D.north||"auto"}', south: '${D.south||"auto"}', east: '${D.east||"auto"}', west: '${D.west||"auto"}'}`:"";return`  {id: '${n.id}', type: '${n.type}', bearing_height_in: ${Number.isFinite(n.bearingHeightIn)?n.bearingHeightIn:"nil"}, span_in: ${n.spanFt*12}, pitch: ${n.pitch}, length_in: ${n.lengthFt*12}, spacing_in: ${n.spacingIn}, overhang_in: ${n.overhangIn}, heel_height_in: ${n.heelHeightIn}, plies: ${n.plies}, x_in: ${n.x}, y_in: ${n.y}, rotation: ${n.rotation}, ridge_ratio: ${n.ridgeRatio||50}, fascia_in: ${n.fasciaIn||0}, roof_style: '${n.roofStyle||"gable"}', framing_mode: '${n.framingMode||"solid"}', has_plywood: ${n.hasPlywood?"true":"false"}${B}${E}}`}).join(`,
`),Nn=tt?tt.map(n=>`  {id: '${n.id}', x_in: ${n.x}, y_in: ${n.y}, width_in: ${n.widthIn}, depth_in: ${n.depthIn}, rotation: ${n.rotation}, pitch: ${n.pitch||6}, overhang_in: ${n.overhangIn||12}, fascia_in: ${n.fasciaIn||0}, wall_height_in: ${n.wallHeightIn||48}}`).join(`,
`):"",Jn=Object.keys(b).map(n=>{const T=V(N(b[n],I[n]));return`u_${n} = ${T}`}).join(`
`),Vn=t==="custom"&&Se&&Se.length>0?Math.max(...Se.map(n=>V(n.y)+V(n.h))):Le,$e=typeof d=="number"?`Wall ${d}`:d==="all"?"House Shell":d.charAt(0).toUpperCase()+d.slice(1),Pe=e.stairs||[];let nt="";if(Pe.length>0){const n=B=>+B.toFixed(3),T=Pe.map(B=>{const D=as(B),E=[];return E.push("    stair_g = f_ents.add_group"),E.push(`    stair_g.name = "Stair - ${(B.name||"Stair").replace(/["\\\\#]/g,"")}"`),E.push("    sg = stair_g.entities"),D.boxes.forEach(L=>{E.push(`    draw_box.call(sg, ${n(L.x)}, ${n(L.z)}, ${n(L.y)}, ${n(L.w)}, ${n(L.d)}, ${n(L.h)}, "Stair ${L.part==="landing"?"Landing":"Step"}", mat_stair)`)}),D.wedges.forEach(L=>{const M=L.endDeg-L.startDeg,Z=Math.max(2,Math.ceil(M/7.5)),J=(A,ne)=>{const K=(L.startDeg+ne*M/Z)*Math.PI/180;return`[${n(L.cx+A*Math.cos(K))}, ${n(L.cz+A*Math.sin(K))}, ${n(L.topY-L.thickness)}]`},Q=[];for(let A=0;A<=Z;A++)Q.push(J(L.outerR,A));for(let A=Z;A>=0;A--)Q.push(J(L.innerR,A));E.push(`    begin
      wf = sg.add_group
      wf.name = "Stair Tread (Wedge)"
      wface = wf.entities.add_face([${Q.join(", ")}])
      if wface
        wface.reverse! if wface.normal.z < 0
        wface.pushpull(${n(L.thickness)})
        wf.material = mat_stair
      end
    rescue => e
      puts "Stair wedge skipped: #{e.message}"
    end`)}),D.bars.forEach(L=>{const M=[L.p1[0],L.p1[2],L.p1[1]],Z=[L.p2[0],L.p2[2],L.p2[1]],J=[Z[0]-M[0],Z[1]-M[1],Z[2]-M[2]],Q=Math.hypot(J[0],J[1],J[2]);if(Q<.1)return;const A=L.part==="rail"?"Handrail":L.part==="baluster"?"Baluster":L.part==="pole"?"Center Pole":"Newel Post";E.push(`    begin
      cg = sg.add_group
      cg.name = "Stair ${A}"
      cedges = cg.entities.add_circle(Geom::Point3d.new(${n(M[0])}, ${n(M[1])}, ${n(M[2])}), Geom::Vector3d.new(${n(J[0])}, ${n(J[1])}, ${n(J[2])}), ${n(L.r)}, 12)
      cface = cg.entities.add_face(cedges)
      if cface
        cv = Geom::Vector3d.new(${n(J[0])}, ${n(J[1])}, ${n(J[2])})
        cface.reverse! if (cface.normal % cv) < 0
        cface.pushpull(${n(Q)})
        cg.material = mat_rail
      end
    rescue => e
      puts "Stair bar skipped: #{e.message}"
    end`)}),E.push(`    stair_tr = Geom::Transformation.translation(Geom::Vector3d.new(${n(B.x)}, ${n(B.y)}, 0)) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${n(B.rotation||0)}.degrees)`),E.push("    stair_g.transform!(stair_tr)"),E.join(`
`)});nt=`
  # --- STAIRS GENERATION ---
  if ['all', 'floor'].include?("${d}")
    puts "Generating ${Pe.length} stair(s)..."
    mat_stair = get_material.call("Stair Wood", "#d97706")
    mat_rail = get_material.call("Stair Rail", "#78350f")
${T.join(`

`)}
  end
`}const He=(e.assets||[]).filter(n=>{var B;const T=(B=Ve(n.type))==null?void 0:B.cabinet;return T&&!T.opening});let st="";if(He.length>0){const n=M=>+M.toFixed(3),B=(pe==="2x6"?5.5:pe==="2x8"?7.25:pe==="2x10"?9.25:11.25)+(e.addSubfloor?e.subfloorThickness:0),D=N(Re,Me),E=M=>M<=0?0:Ge+B+(M-1)*(D+B),L=He.map(M=>{var _t;const Z=Ve(M.type),J=Z.cabinet,Q=M.scale||1,{w:A,d:ne,h:K,bottom:re}=ut(M),ee=(S,U)=>S&&/^#[a-f0-9]{6}$/i.test(S)?S:U,Te=ee(M.finishColor,J.defaultFinish),We=ee(M.counterColor,J.defaultCounter||"#78716c"),ot=ee((_t=M.casework)==null?void 0:_t.pullColor,"#52525b"),{kick:ze,recess:qn}=wt(M),Un=K-ze,O=[];O.push("    cab_g = f_ents.add_group"),O.push(`    cab_g.name = "${Z.name.replace(/["\\#]/g,"")} ${Math.round(M.widthIn||Z.widthIn)}in"`),O.push("    cg = cab_g.entities"),O.push(`    cab_fin = get_material.call("Cabinet ${Te}", "${Te}")`),O.push(`    cab_pull = get_material.call("Cabinet Pull ${ot}", "${ot}")`);const we=(S,U,ae,oe,se,ke,me,Yn="cab_fin")=>O.push(`    draw_box.call(cg, ${n(S)}, ${n(U)}, ${n(ae)}, ${n(oe)}, ${n(se)}, ${n(ke)}, "${me}", ${Yn})`),at=()=>{for(const S of _s(M)){const U=Math.max(.01,S.w-.5),ae=Math.max(.01,S.h-.5);if(O.push("    front_g = cg.add_group"),O.push(`    front_g.name = "${S.name}"`),O.push("    fe = front_g.entities"),O.push(`    draw_box.call(fe, ${n(-U/2-S.pivot)}, 0, ${n(-ae/2)}, ${n(U)}, 0.75, ${n(ae)}, "${S.name}", cab_fin)`),S.handle){const oe=S.handle.vertical?.6:4,se=S.handle.vertical?4:.6;O.push(`    draw_box.call(fe, ${n(S.handle.x-S.pivot-oe/2)}, 0.75, ${n(S.handle.y-se/2)}, ${oe}, 1, ${se}, "Cabinet Pull", cab_pull)`)}O.push(`    front_tr = Geom::Transformation.translation(Geom::Vector3d.new(${n(S.x)}, ${n(S.depth)}, ${n(S.y)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${n(S.rotation)}.degrees) * Geom::Transformation.translation(Geom::Vector3d.new(${n(S.pivot)},0,0)) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${n(S.swing)}.degrees)`),O.push("    front_g.transform!(front_tr)")}},rt=()=>{for(const S of ls(M))O.push("    shell_g = cg.add_group"),O.push(`    draw_box.call(shell_g.entities, ${n(-S.w/2)}, ${n(-S.d/2)}, ${n(-S.h/2)}, ${n(S.w)}, ${n(S.d)}, ${n(S.h)}, "${S.name}", cab_fin)`),O.push(`    shell_g.transform!(Geom::Transformation.translation(Geom::Vector3d.new(${n(S.x)},${n(S.depth)},${n(S.y)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${n(S.rotation)}.degrees))`)},Oe=()=>{O.push(`    cab_tr = Geom::Transformation.translation(Geom::Vector3d.new(${n(M.x)}, ${n(M.y)}, ${n(E(M.floorIndex||0))})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${n(M.rotation||0)}.degrees)`),O.push("    cab_g.transform!(cab_tr)")},Ie=(S,U,ae,oe,se)=>{const ke=S.map(me=>`[${n(me.x)}, ${n(me.y)}, ${n(U)}]`).join(", ");O.push(`    begin
      pg = cg.add_group
      pg.name = "${oe}"
      pf = pg.entities.add_face([${ke}])
      if pf
        pf.reverse! if pf.normal.z < 0
        pf.pushpull(${n(ae)})
        pg.material = ${se}
      end
    rescue => e
      puts "${oe} skipped: #{e.message}"
    end`)},lt=()=>{for(const S of zs(M).parts)Ie(S.footprint,S.bottom,S.thickness,S.name,"cab_fin")};if(J.appliance==="hood")return we(-A/2,-ne/2,re,A,ne,K*.3,"Hood Canopy"),we(-A*.2,-ne/2,re+K*.3,A*.4,ne*.4,K*.7,"Hood Chimney"),Oe(),O.join(`
`);if(J.panel)return we(-A/2,-ne/2,re,A,ne,K,"Cabinet End Panel"),Oe(),O.join(`
`);if(J.corner){const S=xt(A,ne),U=1*Q,ae=S.map(se=>({x:se.x>0?se.x+U:se.x,y:se.y>0?se.y+U:se.y}));O.push('    cab_kick = get_material.call("Cabinet Toe Kick", "#292524")'),Ie(S,re,ze,"Cabinet Toe Kick","cab_kick"),rt();const oe=Math.min(.75*Q,Un/8);return Ie(S,re+ze,oe,"Cabinet Bottom","cab_fin"),Ie(S,re+K-oe,oe,"Cabinet Top","cab_fin"),lt(),at(),J.hasCounter&&(O.push(`    cab_top = get_material.call("Countertop ${We}", "${We}")`),Ie(ae,re+K,1.5*Q,"Countertop","cab_top")),Oe(),O.join(`
`)}if(ze>0){O.push('    cab_kick = get_material.call("Cabinet Toe Kick", "#292524")');const S=Math.max(.1,A-Q);we(-S/2,-ne/2,re,S,ne-qn,ze,"Cabinet Toe Kick","cab_kick")}if(J.sinkBase){O.push('    sink_metal = get_material.call("Sink Stainless", "#cbd5e1")');for(const S of mt(M).parts)S.material!=="counter"&&we(S.x,S.y,S.z,S.w,S.d,S.h,S.name,S.material==="sink"?"sink_metal":"cab_fin")}else rt();lt(),at();const le=rs(M,e.assets??[]);if(le){if(O.push(`    cab_top = get_material.call("Countertop ${We}", "${We}")`),le.slots.length>1){const S=(U,ae,oe,se)=>[[U,ae],[U+oe,ae],[U+oe,ae+se],[U,ae+se]].map(([ke,me])=>`[${n(ke)}, ${n(me)}, ${n(le.z)}]`).join(", ");O.push("    slab = cg.add_group",'    slab.name = "One-piece countertop"',"    slab.material = cab_top"),O.push(`    face = slab.entities.add_face([${S(le.x1,le.y1,le.width,le.depth)}])`);for(const U of le.cuts)O.push(`    slab.entities.add_face([${S(U.x-U.width/2,U.y-U.depth/2,U.width,U.depth)}]).erase!`);O.push("    face.reverse! if face.normal.z < 0",`    face.pushpull(${n(le.thickness)})`)}for(const S of le.parts)(le.slots.length===1||S.z!==le.z)&&we(S.x,S.y,S.z,S.w,S.d,S.h,S.name,"cab_top")}return O.push(`    cab_tr = Geom::Transformation.translation(Geom::Vector3d.new(${n(M.x)}, ${n(M.y)}, ${n(E(M.floorIndex||0))})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${n(M.rotation||0)}.degrees)`),O.push("    cab_g.transform!(cab_tr)"),O.join(`
`)});st=`
  # --- CABINETS GENERATION ---
  if ['all', 'interior'].include?("${d}")
    puts "Generating ${He.length} cabinet(s)..."
${L.join(`

`)}
  end
`}let it="";{const n={...Xe,...e.trim||{}};if(n.doorCasing||n.windowCasing||n.exteriorTrim||n.baseboard||n.crown){const B=K=>+K.toFixed(3),E=(pe==="2x6"?5.5:pe==="2x8"?7.25:pe==="2x10"?9.25:11.25)+(e.addSubfloor?e.subfloorThickness:0),L=N(Re,Me),M=K=>K<=0?0:Ge+E+(K-1)*(L+E),{pieces:Z}=jt(e,M),J=Z.filter(K=>K.kind!=="extTrim"),Q=Z.filter(K=>K.kind==="extTrim"),A=(K,re)=>K.map(ee=>{if(ee.angle===void 0)return`    draw_box.call(trim_ents, ${B(ee.x)}, ${B(ee.y)}, ${B(ee.z)}, ${B(ee.w)}, ${B(ee.d)}, ${B(ee.h)}, "${re}", trim_mat)`;const Te=ee.angle*180/Math.PI;return`    ag = trim_ents.add_group
    ag.name = "${re}"
    draw_box.call(ag.entities, ${B(-ee.w/2)}, ${B(-ee.d/2)}, 0, ${B(ee.w)}, ${B(ee.d)}, ${B(ee.h)}, "${re}", trim_mat)
    ag.transform!(Geom::Transformation.translation(Geom::Vector3d.new(${B(ee.x)}, ${B(ee.y)}, ${B(ee.z)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${B(Te)}.degrees))`}).join(`
`),ne=`    trim_g = f_ents.add_group
    trim_g.name = "Trim & Molding"
    trim_ents = trim_g.entities
    trim_mat = get_material.call("Trim ${n.color}", "${n.color}")`;it=`
  # --- TRIM & MOLDING GENERATION ---
${J.length>0?`  if ['all', 'interior'].include?("${d}")
    puts "Generating ${J.length} interior trim piece(s)..."
${ne}
${A(J,"Interior Trim")}
  end`:""}
${Q.length>0?`  if ['all', 'exterior'].include?("${d}")
    puts "Generating ${Q.length} exterior trim piece(s)..."
${ne.replace(/trim_g/g,"xtrim_g").replace(/trim_ents/g,"xtrim_ents").replace(/trim_mat/g,"xtrim_mat").replace("Trim & Molding","Exterior Trim")}
${A(Q,"Exterior Trim").replace(/trim_ents/g,"xtrim_ents").replace(/trim_mat/g,"xtrim_mat")}
  end`:""}
`}}return`# House Shell Generator for SketchUp
# Section: ${$e}
# Generated by Blueprint Drafter

puts "Starting House Shell Generator... (script v2026-07-21.3 — trim on angled walls)"
model = Sketchup.active_model
entities = model.active_entities
puts "Model: #{model.title}"
puts "Entities: #{entities.length}"

# --- CONFIGURATION ---
shape = '${t}'
puts "Shape: #{shape}"
width_in = ${yn}
length_in = ${Le}
total_length = ${Vn}
lRightDepthIn = ${bn}
lBackWidthIn = ${zn}
hLeftBarWidthIn = ${In}
hRightBarWidthIn = ${kn}
hMiddleBarHeightIn = ${vn}
hMiddleBarOffsetIn = ${jn}
tTopWidthIn = ${Sn}
tTopLengthIn = ${$n}
tStemWidthIn = ${Tn}
tStemLengthIn = ${Wn}
${Jn}
u_direction = '${v}'
l_direction = '${m}'
wall_height_in = ${Ge}
wall_thickness_in = ${H}
foundation_type = '${Pt}'
slab_thickness = ${Ht}
thickened_edge_depth = ${Ot}
stem_wall_height = ${Dt}
stem_wall_above = ${Ke!==void 0?Ke:18}
stem_wall_below = ${Ze!==void 0?Ze:12}
stem_wall_thickness = ${Et}
footing_width = ${At}
footing_thickness = ${Nt}
foundation_shape = '${Jt}'

foundation_height = 0
if foundation_type == 'slab' || foundation_type == 'slab-on-grade'
  foundation_height = slab_thickness
elsif foundation_type != 'none'
  foundation_height = stem_wall_height
end

# --- CUSTOM BLOCKS ---
combined_blocks = [
${Gn}
]

# --- FLOOR OPTIONS ---
add_floor_framing = ${Vt?"true":"false"}
joist_spacing = ${qt}
joist_size = '${Ut}'
joist_direction = '${Yt}'
add_subfloor = ${Kt?"true":"false"}
subfloor_thickness = ${Zt}
rim_joist_thickness = ${en}
enable_girder_system = ${tn?"true":"false"}
girder_span_threshold = ${nn}
girder_post_spacing = ${sn}
girder_size = '${on}'
girder_post_size = '${an}'
girder_pier_size = '${rn}'
add_pocket_beams = ${ln?"true":"false"}
pocket_beams_only_at_girder_ends = ${_n?"true":"false"}
floor_bays = [
${Cn}
]

# --- STAIRWELL OPENINGS ---
stair_openings = [
${Pn}
]

# --- MULTI-STORY OPTIONS ---
additional_stories = ${cn}
upper_floor_wall_height = ${N(Re,Me)}
upper_floor_joist_size = '${pe}'
subfloor_material = '${Qt}'

# --- LAYERS ---
add_sheathing = ${Bt?"true":"false"}
sheathing_thickness = ${Rt}
add_insulation = ${Mt?"true":"false"}
insulation_thickness = ${Lt}
add_drywall = ${Gt?"true":"false"}
drywall_thickness = ${Ct}

# --- COLORS ---
color_sheathing = '#c4a484' # Light Brown
color_insulation = '#f472b6' # Pink
color_drywall = '#ffffff' # White

# --- BUMPOUTS ---
bumpouts = [
${Fn}
]

# --- DOOR PLACEMENT ---
doors = [
${Bn}
]

# --- WINDOW PLACEMENT ---
windows = [
${Rn}
]

# --- INTERIOR WALLS ---
interior_walls = [
${Hn}
]

# --- CUSTOM EXTERIOR WALLS ---
custom_exterior_walls = [
${On}
]

# --- ANGLED EXTERIOR WALLS (traced diagonals) ---
angled_walls = [
${Mn}
]

# --- TRACED SHELL FOOTPRINT LOOPS (per floor, model inches) ---
shell_outlines = [
${Ln}
]
shell_outline_for = -> (fi) {
  o = shell_outlines.find { |s| s[:floor_index] == fi } || shell_outlines.find { |s| s[:floor_index] == 0 }
  o ? o[:pts] : []
}

# A custom trace retains the inactive rectangular preset inputs. Report
# the ground-floor outline without shifting its absolute coordinates.
outline = shell_outline_for.call(0)
if shape == 'custom' && outline.length >= 3
    xs, ys = outline.map { |p| p[0] }, outline.map { |p| p[1] }
    puts "Traced footprint: #{xs.max - xs.min} x #{ys.max - ys.min} in"
elsif shape != 'custom'
    puts "Dimensions: #{width_in} x #{length_in} in"
end

# --- FRAMING OPTIONS ---
stud_spacing = ${ye}
stud_thickness = ${be}
header_type = '${he}'
header_height = ${St}
bottom_plates = ${$t}
top_plates = ${Tt}
plate_height = 1.5
door_ro_allowance = ${Wt}
window_ro_allowance = ${Ft}

# --- DIMENSIONS ---
generate_dimensions = ${dn?"true":"false"}
solid_walls_only = ${hn?"true":"false"}

# --- ROOF FRAMING ---
roof_type = '${pn}'
roof_pitch = ${fn}
roof_overhang_in = ${gn}
truss_spacing = ${un}
truss_type = '${wn}'
roof_sheathing_thickness = ${mn}

# --- ROOF PARTS ---
roof_parts = [
${Dn}
]

# --- TRUSS RUNS ---
truss_runs = [
${An}
]

# --- DORMERS ---
dormers = [
${Nn}
]

# -------------------------------

model.start_operation('Generate ${$e}', true)
begin
  # --- CLEANUP: Remove any previously generated House Shell groups ---
  old_shells = model.active_entities.select { |e|
    e.is_a?(Sketchup::Group) && e.get_attribute('HouseShell', 'is_shell') == true
  }
  old_shells.each { |g| g.erase! }
  puts "Cleared #{old_shells.length} previous House Shell group(s)." if old_shells.length > 0

  # Create a new shell group at the origin for every generation
  shell_group = model.active_entities.add_group
  shell_group.name = "House Shell"
  shell_group.set_attribute('HouseShell', 'is_shell', true)
  f_ents = shell_group.entities

  # Draw Roof Parts
  roof_parts.each do |part|
    z_height = (part[:width_in] / 2) * (roof_pitch / 12.0)
    
    if part[:type] == 'gable'
      # Simple gable representation
      draw_box.call(f_ents, part[:x_in], part[:y_in], z_height, part[:width_in], part[:length_in], 2, "Gable Roof")
    elsif part[:type] == 'shed'
      draw_box.call(f_ents, part[:x_in], part[:y_in], z_height, part[:width_in], part[:length_in], 2, "Shed Roof")
    elsif part[:type] == 'ridge'
      draw_box.call(f_ents, part[:x_in], part[:y_in], z_height, part[:length_in], 2, 2, "Ridge")
    elsif part[:type] == 'hip'
      draw_box.call(f_ents, part[:x_in], part[:y_in], z_height, part[:length_in], 2, 2, "Hip")
    elsif part[:type] == 'valley'
      draw_box.call(f_ents, part[:x_in], part[:y_in], z_height, part[:length_in], 2, 2, "Valley")
    end
  end

  # Helper to get or create a material
  get_material = -> (name, color_code) {
    mat = model.materials[name]
    mat ||= model.materials.add(name)
    mat.color = color_code
    mat
  }

  # Helper to apply IFC tags and BIM data
  apply_bim_data = -> (group, type) {
    ifc_class = "IfcBuildingElementProxy"
    mat_type = "Generic"
    
    if type == "Wall"
      ifc_class = "IfcWallStandardCase"
      mat_type = "Wood Stud"
    elsif type == "Footing"
      ifc_class = "IfcFooting"
      mat_type = "Concrete"
    elsif type == "Floor"
      ifc_class = "IfcSlab"
      mat_type = "Wood Framing"
    end

    # Set IFC Classification
    if group.respond_to?(:definition)
      group.definition.set_attribute('dynamic_attributes', 'ifc_entity', ifc_class)
    end
    group.set_attribute('dynamic_attributes', 'ifc_entity', ifc_class)

    # Set BIM Data
    group.set_attribute('BIM_Data', 'MaterialType', mat_type)
    group.set_attribute('BIM_Data', 'Spacing', '16"')
    group.set_attribute('BIM_Data', 'LayerThickness', 'Standard')

    # Calculate Volume
    calc_vol = -> (g, filter_name=nil) {
      v = 0.0
      if (filter_name.nil? || (g.respond_to?(:name) && g.name.include?(filter_name))) && g.respond_to?(:volume) && g.volume > 0
        v += g.volume
      elsif g.respond_to?(:entities)
        g.entities.each do |ent|
          if ent.is_a?(Sketchup::Group) || ent.is_a?(Sketchup::ComponentInstance)
            v += calc_vol.call(ent, filter_name)
          end
        end
      end
      v
    }
    
    summary = ""
    
    if type == "Wall"
      stud_vol = calc_vol.call(group, "Stud") + calc_vol.call(group, "Plate") + calc_vol.call(group, "Solid Wall") + calc_vol.call(group, "Header")
      count = (stud_vol / 792.0).ceil
      summary += "#{count} x 8' studs (approx). " if count > 0
      
      sheath_vol = calc_vol.call(group, "Sheathing")
      count_sh = (sheath_vol / 3456.0).ceil
      summary += "#{count_sh} x 4x8 sheathing. " if count_sh > 0
      
      dw_vol = calc_vol.call(group, "Drywall")
      count_dw = (dw_vol / 3456.0).ceil
      summary += "#{count_dw} x 4x8 drywall. " if count_dw > 0
      
    elsif type == "Footing"
      vol = calc_vol.call(group, nil)
      cy = (vol / 46656.0).round(2)
      summary = "#{cy} cubic yards of concrete"
    elsif type == "Floor"
      joist_vol = calc_vol.call(group, "Joist")
      count = (joist_vol / 792.0).ceil
      summary += "#{count} x 8' joists (approx). " if count > 0
      
      subfloor_vol = calc_vol.call(group, "Subfloor")
      count_sf = (subfloor_vol / 3456.0).ceil
      summary += "#{count_sf} x 4x8 subfloor sheets. " if count_sf > 0
    end

    group.set_attribute('dynamic_attributes', 'summary', "Projected Material List: #{summary}")
  }

  # Helper to draw a box
  draw_box = -> (ents, x, y, z, w, d, h, name, material=nil) {
    w = 0.0 if w.nil? || (w.respond_to?(:nan?) && w.nan?)
    d = 0.0 if d.nil? || (d.respond_to?(:nan?) && d.nan?)
    h = 0.0 if h.nil? || (h.respond_to?(:nan?) && h.nan?)
    return if w <= 0.01 || d <= 0.01 || h <= 0.01

    # Clip floor members against stairwell rough openings (+3" header band).
    # Name-gated so walls, roof, and the headers themselves pass through.
    if (name == "Floor Joist" || name == "Rim Joist") && stair_openings.length > 0
      cuts = stair_openings.select { |o| z > 6 && z <= o[:rise] + 24 }
      if cuts.length > 0
        rects = [[x, y, x + w, y + d]]
        clipped = false
        cuts.each do |o|
          ex0 = o[:x0] - 3.0
          ey0 = o[:y0] - 3.0
          ex1 = o[:x1] + 3.0
          ey1 = o[:y1] + 3.0
          nr = []
          rects.each do |r|
            rx0, ry0, rx1, ry1 = r
            ix0 = rx0 > ex0 ? rx0 : ex0
            ix1 = rx1 < ex1 ? rx1 : ex1
            iy0 = ry0 > ey0 ? ry0 : ey0
            iy1 = ry1 < ey1 ? ry1 : ey1
            if ix0 >= ix1 - 0.05 || iy0 >= iy1 - 0.05
              nr << r
            else
              clipped = true
              nr << [rx0, ry0, ix0, ry1] if ix0 > rx0 + 0.05
              nr << [ix1, ry0, rx1, ry1] if ix1 < rx1 - 0.05
              nr << [ix0, ry0, ix1, iy0] if iy0 > ry0 + 0.05
              nr << [ix0, iy1, ix1, ry1] if iy1 < ry1 - 0.05
            end
          end
          rects = nr
        end
        if clipped
          rects.each do |r|
            rx0, ry0, rx1, ry1 = r
            draw_box.call(ents, rx0, ry0, z, rx1 - rx0, ry1 - ry0, h, name, material)
          end
          return
        end
      end
    end

    g = ents.add_group
    g.name = name
    g.layer = model.layers.add(name)
    g.material = material if material
    pts = [[x,y,z], [x+w,y,z], [x+w,y+d,z], [x,y+d,z]]
    face = g.entities.add_face(pts)
    if face
      face.reverse! if face.normal.z < 0
      face.pushpull(h)
    end
  }

  # Helper to draw a header
  draw_header = -> (ents, x, y, z, w_box, d_box, h, type, is_x) {
    if type == 'single'
      hw = is_x ? w_box : stud_thickness
      hd = is_x ? stud_thickness : d_box
      draw_box.call(ents, x, y, z, hw, hd, h, "Header (Single)")
    elsif type == 'double'
      hw = is_x ? w_box : stud_thickness
      hd = is_x ? stud_thickness : d_box
      draw_box.call(ents, x, y, z, hw, hd, h, "Header (Double Ext)")
      ix = is_x ? x : x + w_box - stud_thickness
      iy = is_x ? y + d_box - stud_thickness : y
      draw_box.call(ents, ix, iy, z, hw, hd, h, "Header (Double Int)")
    else
      draw_box.call(ents, x, y, z, w_box, d_box, h, "Header (#{type.upcase})")
    end
  }

  # Helper to draw a wall layer with openings (sheathing/drywall)
  draw_wall_layer = -> (ents, x, y, z_off, w, d, h, is_x, openings, name, material) {
    return if w <= 0.01 || d <= 0.01 || h <= 0.01
    g = ents.add_group
    g.name = name
    g.layer = model.layers.add(name)
    g.material = material if material
    
    if is_x
      pts = [[x, y, z_off], [x + w, y, z_off], [x + w, y, z_off + h], [x, y, z_off + h]]
    else
      pts = [[x, y, z_off], [x, y + d, z_off], [x, y + d, z_off + h], [x, y, z_off + h]]
    end
    
    main_face = g.entities.add_face(pts)
    return unless main_face
    
    openings.each do |op|
      ox = op[:local_ox]
      ow = op[:w]
      oh = op[:h]
      osill = op[:sill] || 0
      
      if is_x
        hole_pts = [
          [x + ox - ow/2.0, y, z_off + osill],
          [x + ox + ow/2.0, y, z_off + osill],
          [x + ox + ow/2.0, y, z_off + osill + oh],
          [x + ox - ow/2.0, y, z_off + osill + oh]
        ]
      else
        hole_pts = [
          [x, y + ox - ow/2.0, z_off + osill],
          [x, y + ox + ow/2.0, z_off + osill],
          [x, y + ox + ow/2.0, z_off + osill + oh],
          [x, y + ox - ow/2.0, z_off + osill + oh]
        ]
      end
      
      begin
        hole_face = g.entities.add_face(hole_pts)
        g.entities.erase_entities(hole_face) if hole_face
      rescue
        # Ignore overlapping opening errors
      end
    end
    
    g.entities.grep(Sketchup::Face).each do |f|
      thickness = is_x ? d : w
      # Ensure face points in a consistent direction before pushpull
      # We want to pushpull "inward" relative to the wall's thickness
      target_cx = x + w/2.0
      target_cy = y + d/2.0
      vec = Geom::Vector3d.new(target_cx - f.bounds.center.x, target_cy - f.bounds.center.y, 0)
      f.reverse! if f.normal.dot(vec) < 0
      f.pushpull(thickness)
    end
  }

  # Helper to subtract intervals
  subtract_intervals = -> (intervals, cut_s, cut_e) {
    res = []
    intervals.each do |s, e|
      if cut_e <= s || cut_s >= e
        res << [s, e]
      else
        res << [s, cut_s] if cut_s > s
        res << [cut_e, e] if cut_e < e
      end
    end
    res
  }
# --- WALL FRAMING SPECIALISTS ---
    
      # 1. Plate Specialist: Handles horizontal lumber (Bottom and Top)
      draw_plates = -> (w_ents, params, openings, w_height, z_off) {
        length, depth, is_x, sx, sy = params.values_at(:len, :dep, :is_x, :sx, :sy)
        
        # Bottom Plates (with door cutouts)
        bp_intervals = [[0, length]]
        openings[:doors].each { |d| bp_intervals = subtract_intervals.call(bp_intervals, d[:os] + stud_thickness, d[:oe] - stud_thickness) }
        
        bottom_plates.times do |i|
          bp_intervals.each do |s, e|
            draw_box.call(w_ents, is_x ? sx + s : sx, is_x ? sy : sy + s, z_off + i * plate_height, 
                          is_x ? (e - s) : depth, is_x ? depth : (e - s), plate_height, "Bottom Plate")
          end
        end
    
        # Top Plates (solid span)
        top_plates.times do |i|
          z = z_off + w_height - (i + 1) * plate_height
          draw_box.call(w_ents, sx, sy, z, is_x ? length : depth, is_x ? depth : length, plate_height, "Top Plate")
        end
      }
    
      # 2. Stud Specialist: Handles vertical layout (Studs, King Studs, Cripples)
      # Opening heights/sills are floor-local, so cut intervals shift by z_off
      draw_studs = -> (w_ents, params, openings, stud_h, start_z, z_off = 0) {
        length, depth, is_x, sx, sy = params.values_at(:len, :dep, :is_x, :sx, :sy)
        positions = (0..(length / stud_spacing).ceil).map { |i| [i * stud_spacing, length - stud_thickness].min }.uniq
        
        # Add framing around all openings (King Studs)
        (openings[:doors] + openings[:windows]).each do |op|
          positions << (op[:os] - stud_thickness) << op[:oe]
        end
        positions = positions.select { |p| p >= 0 && p <= length - stud_thickness + 0.001 }.sort.uniq
    
        positions.each do |pos|
          z_intervals = [[start_z, start_z + stud_h]]
          
          # Subtract openings from the vertical span to create cripple studs
          openings[:doors].each { |d| z_intervals = subtract_intervals.call(z_intervals, z_off, z_off + d[:h] + header_height) if pos + stud_thickness > d[:os] + 0.001 && pos < d[:oe] - 0.001 }
          openings[:windows].each { |w| z_intervals = subtract_intervals.call(z_intervals, z_off + w[:sill] - plate_height, z_off + w[:sill] + w[:h] + header_height) if pos + stud_thickness > w[:os] + 0.001 && pos < w[:oe] - 0.001 }
    
          z_intervals.each do |zs, ze|
            next if ze - zs <= 0.001
            is_king = (openings[:doors] + openings[:windows]).any? { |op| (pos - (op[:os] - stud_thickness)).abs < 0.01 || (pos - op[:oe]).abs < 0.01 }
            name = is_king ? "King Stud" : (ze - zs < stud_h - 0.01 ? "Cripple Stud" : "Stud")
            draw_box.call(w_ents, is_x ? sx + pos : sx, is_x ? sy : sy + pos, zs, is_x ? stud_thickness : depth, is_x ? depth : stud_thickness, ze - zs, name)
          end
        end
      }
    
      # 3. Opening Specialist: Headers, Jack Studs, and Sills
      # Opening heights/sills are floor-local, so member z positions shift by z_off
      draw_openings_details = -> (w_ents, params, openings, start_z, z_off = 0) {
        is_x, sx, sy, depth = params.values_at(:is_x, :sx, :sy, :dep)

        (openings[:doors] + openings[:windows]).each do |op|
          x_pos = is_x ? sx + op[:os] : sx
          y_pos = is_x ? sy : sy + op[:os]
          w_box, d_box = is_x ? [op[:w], depth] : [depth, op[:w]]

          header_z = z_off + (op[:sill] ? op[:sill] + op[:h] : op[:h])
          draw_header.call(w_ents, x_pos, y_pos, header_z, w_box, d_box, header_height, header_type, is_x)
    
          # Jack Studs (Trimmers)
          jack_h = header_z - start_z
          if jack_h > 0
            draw_box.call(w_ents, x_pos, y_pos, start_z, is_x ? stud_thickness : depth, is_x ? depth : stud_thickness, jack_h, "Jack Stud")
            rx = is_x ? sx + op[:oe] - stud_thickness : sx
            ry = is_x ? sy : sy + op[:oe] - stud_thickness
            draw_box.call(w_ents, rx, ry, start_z, is_x ? stud_thickness : depth, is_x ? depth : stud_thickness, jack_h, "Jack Stud")
          end
    
          # Window Sill Plate
          if op[:sill]
            draw_box.call(w_ents, is_x ? sx + op[:os] + stud_thickness : sx, is_x ? sy : sy + op[:os] + stud_thickness, z_off + op[:sill] - plate_height,
                          is_x ? op[:w] - 2*stud_thickness : depth, is_x ? depth : op[:w] - 2*stud_thickness, plate_height, "Sill Plate")
          end
        end
      }
    
      # 4. Finish Specialist: Sheathing and Drywall
      draw_finishes = -> (w_ents, params, openings, sh_ext, dw_ext, is_interior, w_height, z_off) {
        length, depth, is_x, sx, sy, ext_dir = params.values_at(:len, :dep, :is_x, :sx, :sy, :ext)
        return unless add_sheathing || add_insulation || add_drywall
        
        # Hole centers are the rough-opening midpoints relative to the WALL start;
        # each layer's panel may start before the wall (extensions), so shift the
        # hole by that layer's start extension to keep it wall-aligned.
        ro_holes = (openings[:doors] + openings[:windows]).map { |op| { c: (op[:os] + op[:oe])/2.0, w: op[:w], h: op[:h], sill: op[:sill] || 0 } }
        layer_ops = -> (ext0) { ro_holes.map { |o| { local_ox: o[:c] + ext0, w: o[:w], h: o[:h], sill: o[:sill] } } }

        if add_sheathing && !is_interior
          sh_x = is_x ? sx - sh_ext[0] : (ext_dir > 0 ? sx + depth : sx - sheathing_thickness)
          sh_y = is_x ? (ext_dir > 0 ? sy + depth : sy - sheathing_thickness) : sy - sh_ext[0]
          mat = get_material.call("Sheathing", color_sheathing)
          draw_wall_layer.call(w_ents, sh_x, sh_y, z_off, is_x ? length + sh_ext[0] + sh_ext[1] : sheathing_thickness,
                              is_x ? sheathing_thickness : length + sh_ext[0] + sh_ext[1], w_height, is_x, layer_ops.call(sh_ext[0]), "Sheathing", mat)
        end

        if add_insulation
          in_x = is_x ? sx : (sx + (depth - insulation_thickness)/2.0)
          in_y = is_x ? (sy + (depth - insulation_thickness)/2.0) : sy
          mat = get_material.call("Insulation", color_insulation)
          draw_wall_layer.call(w_ents, in_x, in_y, z_off, is_x ? length : insulation_thickness,
                              is_x ? insulation_thickness : length, w_height, is_x, layer_ops.call(0), "Insulation", mat)
        end

        if add_drywall
          mat = get_material.call("Drywall", color_drywall)
          if is_interior
            # interior walls get drywall on BOTH faces
            if is_x
              draw_wall_layer.call(w_ents, sx, sy - drywall_thickness, z_off, length, drywall_thickness, w_height, is_x, layer_ops.call(0), "Drywall", mat)
              draw_wall_layer.call(w_ents, sx, sy + depth, z_off, length, drywall_thickness, w_height, is_x, layer_ops.call(0), "Drywall", mat)
            else
              draw_wall_layer.call(w_ents, sx - drywall_thickness, sy, z_off, drywall_thickness, length, w_height, is_x, layer_ops.call(0), "Drywall", mat)
              draw_wall_layer.call(w_ents, sx + depth, sy, z_off, drywall_thickness, length, w_height, is_x, layer_ops.call(0), "Drywall", mat)
            end
          else
            dw_x = is_x ? sx - dw_ext[0] : (ext_dir > 0 ? sx - drywall_thickness : sx + depth)
            dw_y = is_x ? (ext_dir > 0 ? sy - drywall_thickness : sy + depth) : sy - dw_ext[0]
            draw_wall_layer.call(w_ents, dw_x, dw_y, z_off, is_x ? length + dw_ext[0] + dw_ext[1] : drywall_thickness,
                                is_x ? drywall_thickness : length + dw_ext[0] + dw_ext[1], w_height, is_x, layer_ops.call(dw_ext[0]), "Drywall", mat)
          end
        end
      }
    
      # 5. Dimension Specialist
      draw_dimensions = -> (params, is_int, z_off = 0) {
        return if is_int || !generate_dimensions
        wall_id = params[:id]
        length, depth, is_x, sx, sy, ext_dir = params.values_at(:len, :dep, :is_x, :sx, :sy, :ext)
        
        dim_layer = model.layers["Dimensions"] || model.layers.add("Dimensions")
        
        dim_len = length
        dim_sx = sx
        dim_sy = sy
        
        if shape == 'rectangle'
          if wall_id == 1 || wall_id == 3
            dim_len = width_in
            dim_sx = 0
          elsif wall_id == 2 || wall_id == 4
            dim_len = length_in
            dim_sy = 0
          end
        elsif shape == 'l-shape'
          l1 = lRightDepthIn
          w2 = lBackWidthIn
          if wall_id == 1
            dim_len = width_in
            dim_sx = 0
          elsif wall_id == 2
            dim_len = l1
            dim_sy = 0
          elsif wall_id == 3
            dim_len = width_in - w2
            dim_sx = w2
          elsif wall_id == 4
            dim_len = length_in - l1
            dim_sy = l1
          elsif wall_id == 5
            dim_len = w2
            dim_sx = 0
          elsif wall_id == 6
            dim_len = length_in
            dim_sy = 0
          end
        elsif shape == 'u-shape'
          if wall_id == 1
            dim_len = u_w1
            dim_sx = 0
          elsif wall_id == 2
            dim_len = u_w2
            dim_sy = 0
          elsif wall_id == 3
            dim_len = u_w3
            dim_sx = u_w1 - u_w3
          elsif wall_id == 4
            dim_len = u_w4
            dim_sy = u_w2 - u_w4
          elsif wall_id == 5
            dim_len = u_w5
            dim_sx = u_w7
          elsif wall_id == 6
            dim_len = u_w6
            dim_sy = u_w8 - u_w6
          elsif wall_id == 7
            dim_len = u_w7
            dim_sx = 0
          elsif wall_id == 8
            dim_len = u_w8
            dim_sy = 0
          end
        elsif shape == 'h-shape'
          if wall_id == 1
            dim_len = hLeftBarWidthIn
            dim_sx = 0
          elsif wall_id == 2
            dim_len = hMiddleBarOffsetIn
            dim_sy = 0
          elsif wall_id == 3
            dim_len = length_in - (hMiddleBarOffsetIn + hMiddleBarHeightIn)
            dim_sy = hMiddleBarOffsetIn + hMiddleBarHeightIn
          elsif wall_id == 4
            dim_len = hLeftBarWidthIn
            dim_sx = 0
          elsif wall_id == 5
            dim_len = length_in
            dim_sy = 0
          elsif wall_id == 6
            dim_len = width_in - hLeftBarWidthIn - hRightBarWidthIn
            dim_sx = hLeftBarWidthIn
          elsif wall_id == 7
            dim_len = width_in - hLeftBarWidthIn - hRightBarWidthIn
            dim_sx = hLeftBarWidthIn
          elsif wall_id == 8
            dim_len = hRightBarWidthIn
            dim_sx = width_in - hRightBarWidthIn
          elsif wall_id == 9
            dim_len = length_in
            dim_sy = 0
          elsif wall_id == 10
            dim_len = hRightBarWidthIn
            dim_sx = width_in - hRightBarWidthIn
          elsif wall_id == 11
            dim_len = hMiddleBarOffsetIn
            dim_sy = 0
          elsif wall_id == 12
            dim_len = length_in - (hMiddleBarOffsetIn + hMiddleBarHeightIn)
            dim_sy = hMiddleBarOffsetIn + hMiddleBarHeightIn
          end
        elsif shape == 't-shape'
          if wall_id == 1
            dim_len = tTopWidthIn
            dim_sx = 0
          elsif wall_id == 2
            dim_len = tTopLengthIn
            dim_sy = 0
          elsif wall_id == 3
            dim_len = (tTopWidthIn - tStemWidthIn) / 2
            dim_sx = (tTopWidthIn + tStemWidthIn) / 2
          elsif wall_id == 4
            dim_len = (tTopWidthIn - tStemWidthIn) / 2
            dim_sx = 0
          elsif wall_id == 5
            dim_len = tTopLengthIn
            dim_sy = 0
          elsif wall_id == 6
            dim_len = tStemLengthIn
            dim_sy = tTopLengthIn
          elsif wall_id == 7
            dim_len = tStemWidthIn
            dim_sx = (tTopWidthIn - tStemWidthIn) / 2
          elsif wall_id == 8
            dim_len = tStemLengthIn
            dim_sy = tTopLengthIn
          end
        end
        
        if is_x
          ext_y = ext_dir > 0 ? sy + depth : sy
          pt1 = Geom::Point3d.new(dim_sx, ext_y, z_off)
          pt2 = Geom::Point3d.new(dim_sx + dim_len, ext_y, z_off)
          offset_vec = Geom::Vector3d.new(0, ext_dir * 24, 0)
        else
          ext_x = ext_dir > 0 ? sx + depth : sx
          pt1 = Geom::Point3d.new(ext_x, dim_sy, z_off)
          pt2 = Geom::Point3d.new(ext_x, dim_sy + dim_len, z_off)
          offset_vec = Geom::Vector3d.new(ext_dir * 24, 0, 0)
        end
        
        if f_ents.respond_to?(:add_dimension_linear)
          dim = f_ents.add_dimension_linear(pt1, pt2, offset_vec)
          dim.layer = dim_layer if dim
        else
          # Sketch Studio has no native dimension entities.
          puts "Wall #{wall_id}: #{dim_len.to_f.round(3)} in (console dimension)"
        end
      }
    
      # 6. Solid Wall Specialist
      draw_solid_walls = -> (w_ents, params, openings) {
        length, depth, is_x, sx, sy = params.values_at(:len, :dep, :is_x, :sx, :sy)
        
        # Create the main face
        pts = is_x ? [
          [sx, sy, 0], [sx + length, sy, 0], [sx + length, sy + depth, 0], [sx, sy + depth, 0]
        ] : [
          [sx, sy, 0], [sx + depth, sy, 0], [sx + depth, sy + length, 0], [sx, sy + length, 0]
        ]
        
        face = w_ents.add_face(pts)
        return unless face
        
        # Cut openings
        openings[:doors].each do |d|
          o_sx = is_x ? d[:os] : sx
          o_sy = is_x ? sy : d[:os]
          o_ex = is_x ? d[:oe] : sx + depth
          o_ey = is_x ? sy + depth : d[:oe]
          
          # Draw opening on the face
          o_pts = [
            [o_sx, o_sy, 0], [o_ex, o_sy, 0], [o_ex, o_ey, 0], [o_sx, o_ey, 0]
          ]
          o_face = w_ents.add_face(o_pts)
          o_face.erase! if o_face
        end
        
        # Pushpull the remaining face to wall height
        face.pushpull(-wall_height_in)
        
        # Now we need to cut windows. Since pushpull creates a solid, we can draw window rectangles on the front face and pushpull them through.
        # Find the front face (the one with normal matching the wall's outward direction)
        # For simplicity, we can just draw a box for each window and subtract it using solid tools, or draw on the face and pushpull.
        # Let's use the draw on face and pushpull method.
        
        # Find the face that corresponds to the front of the wall
        front_face = w_ents.grep(Sketchup::Face).find do |f|
          normal = f.normal
          is_x ? normal.y.abs > 0.9 : normal.x.abs > 0.9
        end
        
        if front_face
          openings[:windows].each do |w|
            # We need to draw the window opening on the front face
            # This is complex in SketchUp Ruby without solid tools.
            # A simpler approach for solid walls is to draw the wall in segments, or use solid boolean operations.
            # Since we want a simple solid wall, let's use the segment approach.
          end
        end
      }
      
      # Let's rewrite draw_solid_walls to use the segment approach, similar to how we draw plates.
      draw_solid_walls_segmented = -> (w_ents, params, openings, w_height, z_off) {
        length, depth, is_x, sx, sy = params.values_at(:len, :dep, :is_x, :sx, :sy)
        
        # Combine and sort all openings
        all_ops = (openings[:doors].map{|d| d.merge(type: :door)} + 
                   openings[:windows].map{|w| w.merge(type: :window)}).sort_by{|o| o[:os]}
        
        current_pos = is_x ? sx : sy
        end_pos = current_pos + length
        
        # Get material for solid walls
        mat = get_material.call("Wall Framing", "#e4e4e7")

        # Draw bottom parts (under windows) and full height parts (between openings)
        all_ops.each do |op|
          # Wall segment before opening
          if op[:os] > current_pos
            seg_len = op[:os] - current_pos
            seg_x = is_x ? current_pos : sx
            seg_y = is_x ? sy : current_pos
            draw_box.call(w_ents, seg_x, seg_y, z_off, is_x ? seg_len : depth, is_x ? depth : seg_len, w_height, "Solid Wall", mat)
          end
          
          # Wall segment under window
          if op[:type] == :window && op[:sill] > 0
            seg_x = is_x ? op[:os] : sx
            seg_y = is_x ? sy : op[:os]
            draw_box.call(w_ents, seg_x, seg_y, z_off, is_x ? op[:w] : depth, is_x ? depth : op[:w], op[:sill], "Solid Wall Under Window", mat)
          end
          
          # Wall segment over opening (header area)
          op_top = op[:type] == :door ? op[:h] : op[:sill] + op[:h]
          if op_top < w_height
            seg_x = is_x ? op[:os] : sx
            seg_y = is_x ? sy : op[:os]
            draw_box.call(w_ents, seg_x, seg_y, z_off + op_top, is_x ? op[:w] : depth, is_x ? depth : op[:w], w_height - op_top, "Solid Wall Over Opening", mat)
          end
          
          current_pos = op[:oe]
        end
        
        # Wall segment after last opening
        if current_pos < end_pos
          seg_len = end_pos - current_pos
          seg_x = is_x ? current_pos : sx
          seg_y = is_x ? sy : current_pos
          draw_box.call(w_ents, seg_x, seg_y, z_off, is_x ? seg_len : depth, is_x ? depth : seg_len, w_height, "Solid Wall", mat)
        end
      }
    
      # --- THE DIRECTOR ---
      draw_wall_framing = -> (wall_id, start_x, start_y, length, depth, is_x_dir, ext_dir, sh_s=0, sh_e=0, dw_s=0, dw_e=0, is_int=false, add_corners=false, target_ents = f_ents, w_height = wall_height_in, z_off = 0, floor_idx = 0) {
        return if "all".to_i > 0 && "all".to_i != wall_id
        
        wall_group = target_ents.add_group
        wall_group.name = "Wall #{wall_id}"
        w_ents = wall_group.entities
    
        # Calculate stud height and start_z for this wall
        curr_stud_h = w_height - (bottom_plates + top_plates) * plate_height
        curr_start_z = z_off + bottom_plates * plate_height

        # Prepare Data Bundles — filter openings by wall_id AND floor_index
        # x_in is the opening's LEFT edge along the wall (2D preview convention);
        # the rough opening is centered on the unit itself
        params = {id: wall_id, sx: start_x, sy: start_y, len: length, dep: depth, is_x: is_x_dir, ext: ext_dir}
        openings = {
          doors: doors.select{|d| d[:wall] == wall_id && (d[:floor_index] || 0) == floor_idx}.map{|d|
            w_total = d[:width_in] + door_ro_allowance + (2 * stud_thickness)
            center = d[:x_in] + d[:width_in]/2.0
            { ox: d[:x_in], os: center - w_total/2.0, oe: center + w_total/2.0, w: w_total, h: d[:height_in] + door_ro_allowance }
          },
          windows: windows.select{|w| w[:wall] == wall_id && (w[:floor_index] || 0) == floor_idx}.map{|w|
            w_total = w[:width_in] + window_ro_allowance + (2 * stud_thickness)
            center = w[:x_in] + w[:width_in]/2.0
            { ox: w[:x_in], os: center - w_total/2.0, oe: center + w_total/2.0, w: w_total, h: w[:height_in] + window_ro_allowance, sill: w[:sill_height_in] }
          }
        }
    
        # Direct the specialists
        if solid_walls_only
          draw_solid_walls_segmented.call(w_ents, params, openings, w_height, z_off)
        else
          draw_plates.call(w_ents, params, openings, w_height, z_off)
          draw_studs.call(w_ents, params, openings, curr_stud_h, curr_start_z, z_off)
          draw_openings_details.call(w_ents, params, openings, curr_start_z, z_off)
        end
        draw_finishes.call(w_ents, params, openings, [sh_s, sh_e], [dw_s, dw_e], is_int, w_height, z_off)
        draw_dimensions.call(params, is_int, z_off)
        apply_bim_data.call(wall_group, "Wall")
      }

      # Angled (traced diagonal) walls: frame them as a plain horizontal wall
      # inside a local group, then rotate/translate that group into place.
      # The centerline runs A->B; the local body (y 0..t) is shifted -t/2 so
      # it straddles the centerline exactly like the 2D preview. Dimensions
      # are suppressed because they draw in world coordinates.
      draw_angled_wall = -> (aw, target_ents = f_ents, w_height = wall_height_in, z_off = 0, floor_idx = 0) {
        aw_len = Math.sqrt((aw[:bx]-aw[:ax])**2 + (aw[:by]-aw[:ay])**2)
        next if aw_len < 1
        theta = Math.atan2(aw[:by]-aw[:ay], aw[:bx]-aw[:ax])
        parent = target_ents.add_group
        parent.name = "Angled Wall #{aw[:id]}"
        prev_dims = generate_dimensions
        generate_dimensions = false
        begin
          draw_wall_framing.call(aw[:id], 0, 0, aw_len, aw[:thickness_in], true, aw[:ext_dir], 0, 0, 0, 0, false, false, parent.entities, w_height, z_off, floor_idx)
        ensure
          generate_dimensions = prev_dims
        end
        parent.transform!(
          Geom::Transformation.translation(Geom::Vector3d.new(aw[:ax], aw[:ay], 0)) *
          Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), theta) *
          Geom::Transformation.translation(Geom::Vector3d.new(0, -aw[:thickness_in]/2.0, 0))
        )
      }
  joist_h = 9.25
  joist_h = 5.5 if joist_size == '2x6'
  joist_h = 7.25 if joist_size == '2x8'
  joist_h = 11.25 if joist_size == '2x12'
  floor_sys_h = add_floor_framing ? (joist_h + (add_subfloor ? subfloor_thickness : 0)) : 0

  # Helper to draw foundation
  draw_foundation = -> (pts_raw) {
    # Find or create foundation group
    fd_group = shell_group.entities.grep(Sketchup::Group).find { |g| g.name == "Foundation" }
    fd_group ||= shell_group.entities.add_group
    fd_group.name = "Foundation"
    fd_ents = fd_group.entities

    pts = pts_raw.map { |p| p.is_a?(Geom::Point3d) ? p : Geom::Point3d.new(p[0], p[1], p[2]) }
    
    if floor_bays.length > 0
      floor_bays.each do |bay|
        bay_foundation = bay[:foundation_type] && bay[:foundation_type] != 'default' ? bay[:foundation_type] : foundation_type
        next if bay_foundation == 'none'

        bx = bay[:x].to_f
        by = bay[:y].to_f
        bw = bay[:w].to_f
        bh = bay[:h].to_f

        if bay_foundation == 'slab' || bay_foundation == 'slab-on-grade'
          slab_group = fd_ents.add_group
          slab_group.name = "Slab"
          slab_pts = [
            Geom::Point3d.new(bx, by, -floor_sys_h),
            Geom::Point3d.new(bx + bw, by, -floor_sys_h),
            Geom::Point3d.new(bx + bw, by + bh, -floor_sys_h),
            Geom::Point3d.new(bx, by + bh, -floor_sys_h)
          ]
          face = slab_group.entities.add_face(slab_pts)
          if face
            face.reverse! if face.normal.z > 0
            face.pushpull(slab_thickness)
          end

          if bay_foundation == 'slab-on-grade'
            edge_w = 12.0
            edge_d = thickened_edge_depth - slab_thickness
            e_z = -floor_sys_h - slab_thickness

            draw_box.call(fd_ents, bx, by, e_z, bw, edge_w, edge_d, "Thickened Edge")
            draw_box.call(fd_ents, bx, by + bh - edge_w, e_z, bw, edge_w, edge_d, "Thickened Edge")
            draw_box.call(fd_ents, bx, by + edge_w, e_z, edge_w, bh - 2 * edge_w, edge_d, "Thickened Edge")
            draw_box.call(fd_ents, bx + bw - edge_w, by + edge_w, e_z, edge_w, bh - 2 * edge_w, edge_d, "Thickened Edge")
          end
        elsif bay_foundation == 'stem-wall'
          f_z = -stem_wall_height - footing_thickness - floor_sys_h
          offset_out = (footing_width - stem_wall_thickness) / 2.0

          draw_box.call(fd_ents, bx, by, -stem_wall_height - floor_sys_h, bw, stem_wall_thickness, stem_wall_height, "Stem Wall Segment")
          draw_box.call(fd_ents, bx, by - offset_out, f_z, bw, footing_width, footing_thickness, "Footing Segment")

          draw_box.call(fd_ents, bx, by + bh - stem_wall_thickness, -stem_wall_height - floor_sys_h, bw, stem_wall_thickness, stem_wall_height, "Stem Wall Segment")
          draw_box.call(fd_ents, bx, by + bh - stem_wall_thickness - offset_out, f_z, bw, footing_width, footing_thickness, "Footing Segment")

          draw_box.call(fd_ents, bx, by + stem_wall_thickness, -stem_wall_height - floor_sys_h, stem_wall_thickness, bh - 2 * stem_wall_thickness, stem_wall_height, "Stem Wall Segment")
          draw_box.call(fd_ents, bx - offset_out, by + stem_wall_thickness, f_z, footing_width, bh - 2 * stem_wall_thickness, footing_thickness, "Footing Segment")

          draw_box.call(fd_ents, bx + bw - stem_wall_thickness, by + stem_wall_thickness, -stem_wall_height - floor_sys_h, stem_wall_thickness, bh - 2 * stem_wall_thickness, stem_wall_height, "Stem Wall Segment")
          draw_box.call(fd_ents, bx + bw - stem_wall_thickness - offset_out, by + stem_wall_thickness, f_z, footing_width, bh - 2 * stem_wall_thickness, footing_thickness, "Footing Segment")
        end
      end
    else
      if foundation_type == 'slab' || foundation_type == 'slab-on-grade'
        # Shift slab down by floor_sys_h
        slab_group = fd_ents.add_group
        slab_group.name = "Slab"
        slab_pts = pts.map { |p| Geom::Point3d.new(p.x, p.y, -floor_sys_h) }
        face = slab_group.entities.add_face(slab_pts)
        if face
          face.reverse! if face.normal.z > 0 # Ensure it pushpulls downwards
          face.pushpull(slab_thickness) # Slab thickness
        end

        # Draw thickened edge (integral footing) - ONLY for slab-on-grade
        if foundation_type == 'slab-on-grade'
          pts.each_with_index do |p1, i|
            p2 = pts[(i + 1) % pts.length]
            vec = p2 - p1
            len = vec.length
            next if len < 0.1
            
            dir = vec.normalize
            perp = Geom::Vector3d.new(-dir.y, dir.x, 0)
            
            edge_w = 12.0 # Default thickened edge width
            edge_d = thickened_edge_depth - slab_thickness
            
            eg = fd_ents.add_group
            eg.name = "Thickened Edge Segment"
            e_z = -floor_sys_h - slab_thickness
            
            e_pts = [
              [p1.x, p1.y, e_z],
              [p1.offset(perp, edge_w).x, p1.offset(perp, edge_w).y, e_z],
              [p2.offset(perp, edge_w).x, p2.offset(perp, edge_w).y, e_z],
              [p2.x, p2.y, e_z]
            ]
            ef = eg.entities.add_face(e_pts)
            if ef
              ef.reverse! if ef.normal.z > 0 # Ensure it pushpulls downwards
              ef.pushpull(edge_d)
            end
          end
        end
      elsif foundation_type == 'stem-wall'
        # Draw stem wall and footing for each segment of the perimeter
        pts.each_with_index do |p1, i|
          p2 = pts[(i + 1) % pts.length]
          vec = p2 - p1
          len = vec.length
          next if len < 0.1
          
          # Direction and perpendicular vectors for offsetting
          dir = vec.normalize
          perp = Geom::Vector3d.new(-dir.y, dir.x, 0)
          
          # 1. Footing (drawn from bottom up to stem wall base, centered under stem wall)
          fg = fd_ents.add_group
          fg.name = "Footing Segment"
          f_z = -stem_wall_height - footing_thickness - floor_sys_h
          # Offset footing outwards so it's centered under the stem wall
          offset_out = (footing_width - stem_wall_thickness) / 2.0
          p1_f = p1.offset(perp.reverse, offset_out)
          p2_f = p2.offset(perp.reverse, offset_out)
          
          f_pts = [
            [p1_f.x, p1_f.y, f_z],
            [p1_f.offset(perp, footing_width).x, p1_f.offset(perp, footing_width).y, f_z],
            [p2_f.offset(perp, footing_width).x, p2_f.offset(perp, footing_width).y, f_z],
            [p2_f.x, p2_f.y, f_z]
          ]
          ff = fg.entities.add_face(f_pts)
          if ff
            ff.reverse! if ff.normal.z < 0 # Ensure it pushpulls upwards
            ff.pushpull(footing_thickness)
          end

          # 2. Stem Wall (drawn from footing top up to z=0, aligned to exterior perimeter)
          sg = fd_ents.add_group
          sg.name = "Stem Wall Segment"
          s_z = -stem_wall_height - floor_sys_h
          s_pts = [
            [p1.x, p1.y, s_z],
            [p1.offset(perp, stem_wall_thickness).x, p1.offset(perp, stem_wall_thickness).y, s_z],
            [p2.offset(perp, stem_wall_thickness).x, p2.offset(perp, stem_wall_thickness).y, s_z],
            [p2.x, p2.y, s_z]
          ]
          sf = sg.entities.add_face(s_pts)
          if sf
            sf.reverse! if sf.normal.z < 0 # Ensure it pushpulls upwards
            sf.pushpull(stem_wall_height)
          end
        end
      end
    end
    apply_bim_data.call(fd_group, "Footing")
  }

  # Helper to draw floor framing
  # Scanline spans of a plan polygon: interior intervals along the line where
  # the given axis-coordinate equals v ('x' -> y-ranges, 'y' -> x-ranges).
  poly_spans = -> (poly_pts, v, axis) {
    hits = []
    poly_pts.each_with_index do |a, i|
      b = poly_pts[(i + 1) % poly_pts.length]
      a1 = axis == 'x' ? a.x : a.y
      b1 = axis == 'x' ? b.x : b.y
      a2 = axis == 'x' ? a.y : a.x
      b2 = axis == 'x' ? b.y : b.x
      if (a1 <= v && b1 > v) || (b1 <= v && a1 > v)
        hits << a2 + (v - a1) / (b1 - a1) * (b2 - a2)
      end
    end
    hits.sort!
    spans = []
    i = 0
    while i + 1 < hits.length
      spans << [hits[i], hits[i + 1]]
      i += 2
    end
    spans
  }

  draw_floor_framing = -> (pts_raw, target_ents = f_ents, z_off = 0, j_size = joist_size) {
    return if !add_floor_framing
    # Find or create floor group
    fl_group = target_ents.add_group
    fl_group.name = "Floor System"
    fl_ents = fl_group.entities
    
    # Calculate joist height for this floor
    curr_joist_h = 9.25
    curr_joist_h = 5.5 if j_size == '2x6'
    curr_joist_h = 7.25 if j_size == '2x8'
    curr_joist_h = 11.25 if j_size == '2x12'
    curr_floor_sys_h = curr_joist_h + (add_subfloor ? subfloor_thickness : 0)

    # The raw points already carry the correct Z for this floor level.
    # Do NOT add z_off again — upper-story callers embed upper_z directly in p[2].
    pts = pts_raw.map { |p| p.is_a?(Geom::Point3d) ? p : Geom::Point3d.new(p[0], p[1], p[2]) }
    
    # Derive the actual floor-plane Z from the points themselves.
    floor_z = pts.map(&:z).min

    # Calculate local bounds
    min_x = pts.map(&:x).min
    max_x = pts.map(&:x).max
    min_y = pts.map(&:y).min
    max_y = pts.map(&:y).max
    local_w = max_x - min_x
    local_l = max_y - min_y

    # Stairwell openings that pass through this floor level (never the
    # floor a stair stands on — its framing bottom sits at or below the
    # stair base, which fails the > 6 check)
    stair_cuts = stair_openings.select { |o| (floor_z - curr_floor_sys_h) > 6 && (floor_z - curr_floor_sys_h) <= o[:rise] + 24 }

    if add_subfloor
      sf_group = fl_ents.add_group
      sf_group.name = "Subfloor"
      sf_group.layer = model.layers.add("Subfloor")
      
      if floor_bays.length > 0 && z_off == 0
        floor_bays.each do |bay|
          bay_foundation = bay[:foundation_type] && bay[:foundation_type] != 'default' ? bay[:foundation_type] : foundation_type
          if bay_foundation != 'slab' && bay_foundation != 'slab-on-grade' && bay_foundation != 'none'
            bx = bay[:x].to_f
            by = bay[:y].to_f
            bw = bay[:w].to_f
            bh = bay[:h].to_f
            
            sf_pts = [
              Geom::Point3d.new(bx, by, floor_z - subfloor_thickness),
              Geom::Point3d.new(bx + bw, by, floor_z - subfloor_thickness),
              Geom::Point3d.new(bx + bw, by + bh, floor_z - subfloor_thickness),
              Geom::Point3d.new(bx, by + bh, floor_z - subfloor_thickness)
            ]
            face = sf_group.entities.add_face(sf_pts)
            if face
              face.reverse! if face.normal.z < 0
              face.pushpull(subfloor_thickness)
            end
          end
        end
      else
        # Subfloor sits just below the floor plane (floor_z is the top of the subfloor)
        sf_z = floor_z - subfloor_thickness
        sf_pts = pts.map { |p| Geom::Point3d.new(p.x, p.y, sf_z) }
        face = sf_group.entities.add_face(sf_pts)
        if face
          face.reverse! if face.normal.z < 0
          # Cut the exact stairwell footprint out of the deck
          stair_cuts.each do |o|
            begin
              hf = sf_group.entities.add_face([[o[:x0], o[:y0], sf_z], [o[:x1], o[:y0], sf_z], [o[:x1], o[:y1], sf_z], [o[:x0], o[:y1], sf_z]])
              sf_group.entities.erase_entities(hf) if hf
            rescue
              # opening lies outside this deck — ignore
            end
          end
          sf_group.entities.grep(Sketchup::Face).each do |f|
            f.reverse! if f.normal.z < 0
            f.pushpull(subfloor_thickness)
          end
        end
      end
    end
    
    # Joists Area
    j_group = fl_ents.add_group
    j_group.name = solid_walls_only ? "Solid Floor System" : "Floor Joists"
    j_group.layer = model.layers.add(solid_walls_only ? "Solid Floor System" : "Floor Joists")
    
    # Joists hang below the floor plane by the full floor system height.
    j_z = floor_z - curr_floor_sys_h
    t = 1.5 # Joist thickness
    rt = rim_joist_thickness

    if solid_walls_only
      j_pts = pts.map { |p| Geom::Point3d.new(p.x, p.y, j_z) }
      face = j_group.entities.add_face(j_pts)
      if face
        face.reverse! if face.normal.z < 0
        stair_cuts.each do |o|
          begin
            hf = j_group.entities.add_face([[o[:x0], o[:y0], j_z], [o[:x1], o[:y0], j_z], [o[:x1], o[:y1], j_z], [o[:x0], o[:y1], j_z]])
            j_group.entities.erase_entities(hf) if hf
          rescue
            # opening lies outside this slab — ignore
          end
        end
        j_group.entities.grep(Sketchup::Face).each do |f|
          f.reverse! if f.normal.z < 0
          f.pushpull(curr_joist_h)
        end
      end
      mat = get_material.call("Floor System Solid", "#e4e4e7")
      j_group.material = mat
    elsif floor_bays.length > 0
      floor_bays.each do |bay|
        bay_foundation = bay[:foundation_type] && bay[:foundation_type] != 'default' ? bay[:foundation_type] : foundation_type
        if bay_foundation == 'slab' || bay_foundation == 'slab-on-grade' || bay_foundation == 'none'
          next # Skip floor framing inside concrete slabs or no-foundation zones
        end

        bx = bay[:x].to_f
        by = bay[:y].to_f
        bw = bay[:w].to_f
        bh = bay[:h].to_f
        dir = bay[:dir]
        curr_rt = rim_joist_thickness

        if dir == 'y'
          # Rim joists: front and back of bay (along X)
          draw_box.call(j_group.entities, bx, by, j_z, bw, curr_rt, curr_joist_h, "Rim Joist")
          draw_box.call(j_group.entities, bx, by + bh - curr_rt, j_z, bw, curr_rt, curr_joist_h, "Rim Joist")
          
          # Individual joists spaced along X, running along Y
          num_j = (bw / joist_spacing).ceil + 1
          num_j.times do |i|
            jx = bx + i * joist_spacing
            jx = bx + bw - t if jx + t > bx + bw
            jx = bx if jx < bx
            draw_box.call(j_group.entities, jx, by + curr_rt, j_z, t, bh - 2 * curr_rt, curr_joist_h, "Floor Joist")
          end
        else
          # Rim joists: left and right of bay (along Y)
          draw_box.call(j_group.entities, bx, by, j_z, curr_rt, bh, curr_joist_h, "Rim Joist")
          draw_box.call(j_group.entities, bx + bw - curr_rt, by, j_z, curr_rt, bh, curr_joist_h, "Rim Joist")
          
          # Individual joists spaced along Y, running along X
          num_j = (bh / joist_spacing).ceil + 1
          num_j.times do |i|
            jy = by + i * joist_spacing
            jy = by + bh - t if jy + t > by + bh
            jy = by if jy < by
            draw_box.call(j_group.entities, bx + curr_rt, jy, j_z, bw - 2 * curr_rt, t, curr_joist_h, "Floor Joist")
          end
        end
      end
    elsif shape == 'custom'
      # Traced shells: rims follow every footprint edge (including the 45s)
      # and joists are clipped to the polygon interior, so nothing pokes
      # past a clipped corner.
      area2 = 0.0
      pts.each_with_index do |a, i|
        b = pts[(i + 1) % pts.length]
        area2 += a.x * b.y - b.x * a.y
      end
      left_in = area2 > 0
      pts.each_with_index do |p1, i|
        p2 = pts[(i + 1) % pts.length]
        vec = p2 - p1
        elen = vec.length
        next if elen < 0.5
        dirv = vec.normalize
        n = left_in ? Geom::Vector3d.new(-dirv.y, dirv.x, 0) : Geom::Vector3d.new(dirv.y, -dirv.x, 0)
        rg = j_group.entities.add_group
        rg.name = "Rim Joist"
        r_pts = [
          [p1.x, p1.y, j_z], [p2.x, p2.y, j_z],
          [p2.x + n.x * rt, p2.y + n.y * rt, j_z], [p1.x + n.x * rt, p1.y + n.y * rt, j_z]
        ]
        rf = rg.entities.add_face(r_pts)
        if rf
          rf.reverse! if rf.normal.z < 0
          rf.pushpull(curr_joist_h)
        end
      end
      if joist_direction == 'y'
        num_joists = (local_w / joist_spacing).ceil + 1
        num_joists.times do |i|
          jx = min_x + i * joist_spacing
          jx = max_x - t if jx + t > max_x
          poly_spans.call(pts, jx + t / 2.0, 'x').each do |s0, s1|
            seg = s1 - s0 - 2 * rt
            draw_box.call(j_group.entities, jx, s0 + rt, j_z, t, seg, curr_joist_h, "Floor Joist") if seg > 1
          end
        end
      else
        num_joists = (local_l / joist_spacing).ceil + 1
        num_joists.times do |i|
          jy = min_y + i * joist_spacing
          jy = max_y - t if jy + t > max_y
          poly_spans.call(pts, jy + t / 2.0, 'y').each do |s0, s1|
            seg = s1 - s0 - 2 * rt
            draw_box.call(j_group.entities, s0 + rt, jy, j_z, seg, t, curr_joist_h, "Floor Joist") if seg > 1
          end
        end
      end
    elsif joist_direction == 'y'
      # Rim joists (front and back)
      draw_box.call(j_group.entities, min_x, min_y, j_z, local_w, rt, curr_joist_h, "Rim Joist")
      if shape == 'rectangle' || shape == 'custom'
        draw_box.call(j_group.entities, min_x, max_y - rt, j_z, local_w, rt, curr_joist_h, "Rim Joist")
      elsif shape == 'l-shape'
        draw_box.call(j_group.entities, 0, length_in - rt, j_z, lBackWidthIn, rt, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, lBackWidthIn, lRightDepthIn - rt, j_z, width_in - lBackWidthIn, rt, curr_joist_h, "Rim Joist")
      elsif shape == 'u-shape'
        draw_box.call(j_group.entities, 0, u_w8 - rt, j_z, u_w7, rt, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, u_w1 - u_w3, u_w2 - rt, j_z, u_w3, rt, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, u_w7, u_w2 - u_w4 - rt, j_z, u_w1 - u_w3 - u_w7, rt, curr_joist_h, "Rim Joist")
      elsif shape == 'h-shape'
        draw_box.call(j_group.entities, 0, 0, j_z, hLeftBarWidthIn, rt, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, 0, length_in - rt, j_z, hLeftBarWidthIn, rt, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, width_in - hRightBarWidthIn, 0, j_z, hRightBarWidthIn, rt, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, width_in - hRightBarWidthIn, length_in - rt, j_z, hRightBarWidthIn, rt, curr_joist_h, "Rim Joist")
      elsif shape == 't-shape'
        draw_box.call(j_group.entities, 0, 0, j_z, tTopWidthIn, rt, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, (tTopWidthIn - tStemWidthIn) / 2.0, tTopLengthIn + tStemLengthIn - rt, j_z, tStemWidthIn, rt, curr_joist_h, "Rim Joist")
      end

      num_joists = (local_w / joist_spacing).ceil + 1
      num_joists.times do |i|
        jx = min_x + i * joist_spacing
        jx = max_x - t if jx + t > max_x
        
        if shape == 'rectangle' || shape == 'custom'
          draw_box.call(j_group.entities, jx, min_y + rt, j_z, t, local_l - 2 * rt, curr_joist_h, "Floor Joist")
        elsif shape == 'l-shape'
          len = jx < lBackWidthIn ? length_in : lRightDepthIn
          draw_box.call(j_group.entities, jx, rt, j_z, t, len - 2 * rt, curr_joist_h, "Floor Joist")
        elsif shape == 'u-shape'
          if jx < u_w7
            draw_box.call(j_group.entities, jx, rt, j_z, t, u_w8 - 2 * rt, curr_joist_h, "Floor Joist")
          elsif jx < (u_w1 - u_w3)
            draw_box.call(j_group.entities, jx, rt, j_z, t, u_w2 - u_w4 - 2 * rt, curr_joist_h, "Floor Joist")
          else
            draw_box.call(j_group.entities, jx, rt, j_z, t, u_w2 - 2 * rt, curr_joist_h, "Floor Joist")
          end
        elsif shape == 'h-shape'
          if jx < hLeftBarWidthIn || jx > (width_in - hRightBarWidthIn)
            draw_box.call(j_group.entities, jx, rt, j_z, t, length_in - 2 * rt, curr_joist_h, "Floor Joist")
          else
            draw_box.call(j_group.entities, jx, hMiddleBarOffsetIn + rt, j_z, t, hMiddleBarHeightIn - 2 * rt, curr_joist_h, "Floor Joist")
          end
        elsif shape == 't-shape'
          if jx >= (tTopWidthIn - tStemWidthIn) / 2.0 && jx <= (tTopWidthIn + tStemWidthIn) / 2.0
            draw_box.call(j_group.entities, jx, rt, j_z, t, tTopLengthIn + tStemLengthIn - 2 * rt, curr_joist_h, "Floor Joist")
          else
            draw_box.call(j_group.entities, jx, rt, j_z, t, tTopLengthIn - 2 * rt, curr_joist_h, "Floor Joist")
          end
        end
      end
    else
      # Rim joists (left and right)
      draw_box.call(j_group.entities, min_x, min_y, j_z, rt, local_l, curr_joist_h, "Rim Joist")
      if shape == 'rectangle' || shape == 'custom'
        draw_box.call(j_group.entities, max_x - rt, min_y, j_z, rt, local_l, curr_joist_h, "Rim Joist")
      elsif shape == 'l-shape'
        draw_box.call(j_group.entities, width_in - rt, 0, j_z, rt, lRightDepthIn, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, lBackWidthIn - rt, lRightDepthIn, j_z, rt, length_in - lRightDepthIn, curr_joist_h, "Rim Joist")
      elsif shape == 'u-shape'
        draw_box.call(j_group.entities, u_w1 - rt, 0, j_z, rt, u_w2, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, u_w7 - rt, u_w2 - u_w4, j_z, rt, u_w8 - (u_w2 - u_w4), curr_joist_h, "Rim Joist")
      elsif shape == 'h-shape'
        draw_box.call(j_group.entities, 0, 0, j_z, rt, length_in, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, width_in - rt, 0, j_z, rt, length_in, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, hLeftBarWidthIn, hMiddleBarOffsetIn, j_z, rt, hMiddleBarHeightIn, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, width_in - hRightBarWidthIn - rt, hMiddleBarOffsetIn, j_z, rt, hMiddleBarHeightIn, curr_joist_h, "Rim Joist")
      elsif shape == 't-shape'
        draw_box.call(j_group.entities, 0, 0, j_z, rt, tTopLengthIn, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, tTopWidthIn - rt, 0, j_z, rt, tTopLengthIn, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, (tTopWidthIn - tStemWidthIn) / 2.0, tTopLengthIn, j_z, rt, tStemLengthIn, curr_joist_h, "Rim Joist")
        draw_box.call(j_group.entities, (tTopWidthIn + tStemWidthIn) / 2.0 - rt, tTopLengthIn, j_z, rt, tStemLengthIn, curr_joist_h, "Rim Joist")
      end

      num_joists = (local_l / joist_spacing).ceil + 1
      num_joists.times do |i|
        jz = min_y + i * joist_spacing
        jz = max_y - t if jz + t > max_y
        
        if shape == 'rectangle' || shape == 'custom'
          draw_box.call(j_group.entities, min_x + rt, jz, j_z, local_w - 2 * rt, t, curr_joist_h, "Floor Joist")
        elsif shape == 'l-shape'
          wid = jz < lRightDepthIn ? width_in : lBackWidthIn
          draw_box.call(j_group.entities, rt, jz, j_z, wid - 2 * rt, t, curr_joist_h, "Floor Joist")
        elsif shape == 'u-shape'
          if jz < (u_w2 - u_w4)
            draw_box.call(j_group.entities, rt, jz, j_z, u_w1 - 2 * rt, t, curr_joist_h, "Floor Joist")
          else
            # Left leg
            draw_box.call(j_group.entities, rt, jz, j_z, u_w7 - 2 * rt, t, curr_joist_h, "Floor Joist")
            # Right leg
            draw_box.call(j_group.entities, u_w1 - u_w3 + rt, jz, j_z, u_w3 - 2 * rt, t, curr_joist_h, "Floor Joist")
          end
        elsif shape == 'h-shape'
          if jz >= hMiddleBarOffsetIn && jz <= (hMiddleBarOffsetIn + hMiddleBarHeightIn)
            draw_box.call(j_group.entities, rt, jz, j_z, width_in - 2 * rt, t, curr_joist_h, "Floor Joist")
          else
            # Left bar
            draw_box.call(j_group.entities, rt, jz, j_z, hLeftBarWidthIn - 2 * rt, t, curr_joist_h, "Floor Joist")
            # Right bar
            draw_box.call(j_group.entities, width_in - hRightBarWidthIn + rt, jz, j_z, hRightBarWidthIn - 2 * rt, t, curr_joist_h, "Floor Joist")
          end
        elsif shape == 't-shape'
          if jz < tTopLengthIn
            draw_box.call(j_group.entities, rt, jz, j_z, tTopWidthIn - 2 * rt, t, curr_joist_h, "Floor Joist")
          else
            draw_box.call(j_group.entities, (tTopWidthIn - tStemWidthIn) / 2.0 + rt, jz, j_z, tStemWidthIn - 2 * rt, t, curr_joist_h, "Floor Joist")
          end
        end
      end
    end

    # --- Stairwell opening headers & trimmers (doubled all around) ---
    if !solid_walls_only && stair_cuts.length > 0
      mat_hdr = get_material.call("Stairwell Header", "#c4a484")
      stair_cuts.each do |o|
        ht = 1.5
        band = 3.0
        span_x = o[:x0] - band
        span_w = (o[:x1] - o[:x0]) + 2 * band
        [o[:y0] - band, o[:y0] - ht].each { |yy| draw_box.call(j_group.entities, span_x, yy, j_z, span_w, ht, curr_joist_h, "Stairwell Header", mat_hdr) }
        [o[:y1], o[:y1] + ht].each { |yy| draw_box.call(j_group.entities, span_x, yy, j_z, span_w, ht, curr_joist_h, "Stairwell Header", mat_hdr) }
        [o[:x0] - band, o[:x0] - ht].each { |xx| draw_box.call(j_group.entities, xx, o[:y0], j_z, ht, o[:y1] - o[:y0], curr_joist_h, "Stairwell Trimmer", mat_hdr) }
        [o[:x1], o[:x1] + ht].each { |xx| draw_box.call(j_group.entities, xx, o[:y0], j_z, ht, o[:y1] - o[:y0], curr_joist_h, "Stairwell Trimmer", mat_hdr) }
      end
    end

    # --- Floor Girder Support System ---
    if enable_girder_system && !solid_walls_only
      puts "Generating floor girders, posts, and concrete piers..."
      
      # Determine girder size dimensions
      beam_w = 4.5 # default triple 2x10
      beam_d = 9.25 # default 2x10
      
      if girder_size == '2-2x10'
        beam_w = 3.0
      elsif girder_size == '4-2x10'
        beam_w = 6.0
      elsif girder_size == '6x6'
        beam_w = 5.5
        beam_d = 5.5
      elsif girder_size == '6x8'
        beam_w = 5.5
        beam_d = 7.5
      end
      
      post_dim = girder_post_size == '4x4' ? 3.5 : 5.5
      is_round = girder_pier_size.include?("Round")
      pier_dia = 12.0
      pier_sq = 16.0
      depth_in = 24.0 # frost depth
      
      # Create specialized groups and layers for support components
      g_group = fl_ents.add_group
      g_group.name = "Floor Girders"
      g_group.layer = model.layers.add("Floor Girders")
      
      post_group = fl_ents.add_group
      post_group.name = "Floor Support Posts"
      post_group.layer = model.layers.add("Floor Support Posts")
      
      pier_group = fl_ents.add_group
      pier_group.name = "Floor Piers"
      pier_group.layer = model.layers.add("Floor Piers")

      bracket_group = fl_ents.add_group
      bracket_group.name = "Floor Girder Brackets"
      bracket_group.layer = model.layers.add("Floor Girder Brackets")
      
      # Helper to draw a concrete cylinder pier in Ruby
      draw_cylinder = -> (ents, cx, cy, cz, radius, height, name) {
        group = ents.add_group
        group.name = name
        circle = group.entities.add_circle(Geom::Point3d.new(cx, cy, cz), Geom::Vector3d.new(0, 0, 1), radius, 16)
        face = group.entities.add_face(circle)
        if face
          face.reverse! if face.normal.z < 0
          face.pushpull(height)
        end
        group
      }
      
      # Active bays list
      active_bays = []
      if floor_bays.length > 0
        # Only include framed bays for the support system
        active_bays = floor_bays.select do |bay|
          bay_foundation = bay[:foundation_type] && bay[:foundation_type] != 'default' ? bay[:foundation_type] : foundation_type
          bay_foundation != 'slab' && bay_foundation != 'slab-on-grade' && bay_foundation != 'none'
        end
      else
        # Fallback global bay matching the building boundaries
        active_bays = [{
          id: 'bay-main',
          x: min_x,
          y: min_y,
          w: local_w,
          h: local_l,
          dir: joist_direction
        }]
      end
      
      # --- Pocket Beams & Boundaries Detection (Interior Transitions) ---
      boundaries = []
      if add_pocket_beams && active_bays.length > 1
        (0...active_bays.length).each do |i|
          ((i + 1)...active_bays.length).each do |k|
            bayA = active_bays[i]
            bayB = active_bays[k]
            
            ax = bayA[:x].to_f
            ay = bayA[:y].to_f
            aw = bayA[:w].to_f
            ah = bayA[:h].to_f
            
            bx = bayB[:x].to_f
            by = bayB[:y].to_f
            bw = bayB[:w].to_f
            bh = bayB[:h].to_f
            
            # Check vertical touch (A is left of B)
            if (ax + aw - bx).abs < 0.1
              yStart = [ay, by].max
              yEnd = [ay + ah, by + bh].min
              if yStart < yEnd - 0.1
                boundaries << { id: "boundary-v-#{i}-#{k}", dir: 'y', coord: bx, start: yStart, end: yEnd }
              end
            # Check vertical touch (B is left of A)
            elsif (bx + bw - ax).abs < 0.1
              yStart = [ay, by].max
              yEnd = [ay + ah, by + bh].min
              if yStart < yEnd - 0.1
                boundaries << { id: "boundary-v-#{k}-#{i}", dir: 'y', coord: ax, start: yStart, end: yEnd }
              end
            end
            
            # Check horizontal touch (A is above B)
            if (ay + ah - by).abs < 0.1
              xStart = [ax, bx].max
              xEnd = [ax + aw, bx + bw].min
              if xStart < xEnd - 0.1
                boundaries << { id: "boundary-h-#{i}-#{k}", dir: 'x', coord: by, start: xStart, end: xEnd }
              end
            # Check horizontal touch (B is above A)
            elsif (by + bh - ay).abs < 0.1
              xStart = [ax, bx].max
              xEnd = [ax + aw, bx + bw].min
              if xStart < xEnd - 0.1
                boundaries << { id: "boundary-h-#{k}-#{i}", dir: 'x', coord: ay, start: xStart, end: xEnd }
              end
            end
          end
        end

        # Filter boundaries if pocket_beams_only_at_girder_ends is true
        if pocket_beams_only_at_girder_ends && boundaries.length > 0
          girder_endpoints = []
          if enable_girder_system
            active_bays.each do |bay|
              bx = bay[:x].to_f
              by = bay[:y].to_f
              bw = bay[:w].to_f
              bh = bay[:h].to_f
              dir = floor_bays.length > 0 ? bay[:dir] : joist_direction
              
              is_span_y = (dir == 'y')
              span_in = is_span_y ? bh : bw
              girder_len = is_span_y ? bw : bh
              threshold_in = girder_span_threshold * 12
              
              next if span_in <= threshold_in
              
              num_spaces = (span_in / threshold_in).ceil
              num_girders = num_spaces - 1
              
              (1..num_girders).each do |g_idx|
                offset = g_idx * (span_in.to_f / num_spaces)
                if is_span_y
                  girder_endpoints << { x: bx, y: by + offset }
                  girder_endpoints << { x: bx + bw, y: by + offset }
                else
                  girder_endpoints << { x: bx + offset, y: by }
                  girder_endpoints << { x: bx + offset, y: by + bh }
                end
              end
            end
          end
          
          # Filter boundaries
          filtered_boundaries = []
          boundaries.each do |b|
            has_endpoint = false
            girder_endpoints.each do |ep|
              if b[:dir] == 'y'
                if (ep[:x] - b[:coord]).abs < 0.5 && ep[:y] >= b[:start] - 0.5 && ep[:y] <= b[:end] + 0.5
                  has_endpoint = true
                  break
                end
              else
                if (ep[:y] - b[:coord]).abs < 0.5 && ep[:x] >= b[:start] - 0.5 && ep[:x] <= b[:end] + 0.5
                  has_endpoint = true
                  break
                end
              end
            end
            if has_endpoint
              filtered_boundaries << b
            end
          end
          boundaries = filtered_boundaries
        end
      end

      # Helper to check if a point lies on an interior boundary line
      is_point_on_boundary = -> (x, y) {
        boundaries.each do |b|
          if b[:dir] == 'y'
            if (x - b[:coord]).abs < 0.5 && y >= b[:start] - 0.5 && y <= b[:end] + 0.5
              return true
            end
          else
            if (y - b[:coord]).abs < 0.5 && x >= b[:start] - 0.5 && x <= b[:end] + 0.5
              return true
            end
          end
        end
        false
      }

      # Draw Pocket Beams
      if boundaries.length > 0
        pocket_group = fl_ents.add_group
        pocket_group.name = "Floor Pocket Beams"
        pocket_group.layer = model.layers.add("Floor Pocket Beams")
        
        boundaries.each_with_index do |b, idx|
          pocket_beam_len = b[:end] - b[:start]
          next if pocket_beam_len < 6.0
          
          is_span_y = (b[:dir] == 'y')
          bx_beam = 0
          by_beam = 0
          bw_beam = 0
          bd_beam = 0
          
          if is_span_y
            bw_beam = beam_w
            bd_beam = pocket_beam_len
            bx_beam = b[:coord] - beam_w / 2.0
            by_beam = b[:start]
          else
            bw_beam = pocket_beam_len
            bd_beam = beam_w
            bx_beam = b[:start]
            by_beam = b[:coord] - beam_w / 2.0
          end
          
          beam_z = j_z - beam_d
          
          # Draw the pocket beam box
          draw_box.call(pocket_group.entities, bx_beam, by_beam, beam_z, bw_beam, bd_beam, beam_d, "Pocket Beam")
          
          # Space support posts along the pocket beam
          post_spacing_in = girder_post_spacing * 12
          num_post_spaces = [1, (pocket_beam_len / post_spacing_in).ceil].max
          
          (0..num_post_spaces).each do |k|
            p_offset = k * (pocket_beam_len.to_f / num_post_spaces)
            px = is_span_y ? b[:coord] : b[:start] + p_offset
            py = is_span_y ? b[:start] + p_offset : b[:coord]
            
            if k == 0 || k == num_post_spaces
              # Draw a Simpson wall bracket at the perimeter endpoint
              br_mat = get_material.call("Simpson Hanger Steel", "#64748b")
              if k == 0
                if is_span_y
                  draw_box.call(bracket_group.entities, px - (beam_w + 1.5) / 2.0, py, beam_z - 0.25, beam_w + 1.5, 2.0, beam_d + 0.25, "Simpson Girder Hanger", br_mat)
                else
                  draw_box.call(bracket_group.entities, px, py - (beam_w + 1.5) / 2.0, beam_z - 0.25, 2.0, beam_w + 1.5, beam_d + 0.25, "Simpson Girder Hanger", br_mat)
                end
              else
                if is_span_y
                  draw_box.call(bracket_group.entities, px - (beam_w + 1.5) / 2.0, py - 2.0, beam_z - 0.25, beam_w + 1.5, 2.0, beam_d + 0.25, "Simpson Girder Hanger", br_mat)
                else
                  draw_box.call(bracket_group.entities, px - 2.0, py - (beam_w + 1.5) / 2.0, beam_z - 0.25, 2.0, beam_w + 1.5, beam_d + 0.25, "Simpson Girder Hanger", br_mat)
                end
              end
            else
              # Draw intermediate support post and concrete pier along pocket beam
              soil_z = j_z - stem_wall_height
              reveal_in = 6.0
              pier_top_z = [beam_z, soil_z + reveal_in].min
              post_h = [0.0, beam_z - pier_top_z].max
              pier_bottom_z = soil_z - depth_in
              pier_h = pier_top_z - pier_bottom_z
              pier_z = pier_bottom_z
              
              if post_h > 0.01
                draw_box.call(post_group.entities, px - post_dim / 2.0, py - post_dim / 2.0, pier_top_z, post_dim, post_dim, post_h, "Support Post")
              end
              
              if is_round
                draw_cylinder.call(pier_group.entities, px, py, pier_z, pier_dia / 2.0, pier_h, "Concrete Pier")
              else
                draw_box.call(pier_group.entities, px - pier_sq / 2.0, py - pier_sq / 2.0, pier_z, pier_sq, pier_sq, pier_h, "Concrete Pier")
              end
            end
          end
        end
      end
      
      active_bays.each do |bay|
        bx = bay[:x].to_f
        by = bay[:y].to_f
        bw = bay[:w].to_f
        bh = bay[:h].to_f
        dir = floor_bays.length > 0 ? bay[:dir] : joist_direction
        
        is_span_y = (dir == 'y')
        span_in = is_span_y ? bh : bw
        girder_len = is_span_y ? bw : bh
        threshold_in = girder_span_threshold * 12
        post_spacing_in = girder_post_spacing * 12
        
        next if span_in <= threshold_in
        
        num_spaces = (span_in / threshold_in).ceil
        num_girders = num_spaces - 1
        
        (1..num_girders).each do |i|
          offset = i * (span_in.to_f / num_spaces)
          
          bx_beam = 0
          by_beam = 0
          bw_beam = 0
          bd_beam = 0
          
          if is_span_y
            # Girder parallel to X (runs across the width)
            bw_beam = girder_len
            bd_beam = beam_w
            bx_beam = bx
            by_beam = by + offset - beam_w / 2.0
          else
            # Girder parallel to Y (runs along the depth)
            bw_beam = beam_w
            bd_beam = girder_len
            bx_beam = bx + offset - beam_w / 2.0
            by_beam = by
          end
          
          beam_z = j_z - beam_d
          
          # Draw the beam box
          draw_box.call(g_group.entities, bx_beam, by_beam, beam_z, bw_beam, bd_beam, beam_d, "Girder Beam")
          
          # Space support posts along the girder
          num_post_spaces = [1, (girder_len / post_spacing_in).ceil].max
          
          (0..num_post_spaces).each do |j|
            p_offset = j * (girder_len.to_f / num_post_spaces)
            px = 0
            py = 0
            
            if is_span_y
              px = bx + p_offset
              py = by + offset
            else
              px = bx + offset
              py = by + p_offset
            end
            
            if j == 0 || j == num_post_spaces
              # Check if this endpoint is on an interior boundary line (pocket beam connection)
              on_boundary = is_point_on_boundary.call(px, py)
              
              if on_boundary
                br_mat = get_material.call("Simpson Galvanized Steel", "#a1a1aa")
                br_name = "Simpson Girder Wood Hanger"
              else
                br_mat = get_material.call("Simpson Hanger Steel", "#64748b")
                br_name = "Simpson Girder Hanger"
              end
              
              if j == 0
                if is_span_y
                  draw_box.call(bracket_group.entities, bx, py - (beam_w + 1.5) / 2.0, beam_z - 0.25, 2.0, beam_w + 1.5, beam_d + 0.25, br_name, br_mat)
                else
                  draw_box.call(bracket_group.entities, px - (beam_w + 1.5) / 2.0, by, beam_z - 0.25, beam_w + 1.5, 2.0, beam_d + 0.25, br_name, br_mat)
                end
              else
                if is_span_y
                  draw_box.call(bracket_group.entities, bx + bw_beam - 2.0, py - (beam_w + 1.5) / 2.0, beam_z - 0.25, 2.0, beam_w + 1.5, beam_d + 0.25, br_name, br_mat)
                else
                  draw_box.call(bracket_group.entities, px - (beam_w + 1.5) / 2.0, by + bd_beam - 2.0, beam_z - 0.25, beam_w + 1.5, 2.0, beam_d + 0.25, br_name, br_mat)
                end
              end
            else
              # Draw intermediate support posts and piers
              # soil_z is the crawlspace ground surface, which sits below the floor system bottom by the stem wall height.
              soil_z = j_z - stem_wall_height
              
              # reveal_in is the height the pier extends above the soil (normally 6 inches)
              reveal_in = 6.0
              
              # The top of the pier should be reveal_in above soil, but capped at the bottom of the beam
              pier_top_z = [beam_z, soil_z + reveal_in].min
              
              # The wood post runs from the top of the pier to the bottom of the beam
              post_h = [0.0, beam_z - pier_top_z].max
              
              # The bottom of the pier goes down to the frost depth below the soil
              pier_bottom_z = soil_z - depth_in
              
              # The total height of the pier is the distance from its bottom to its top
              pier_h = pier_top_z - pier_bottom_z
              
              # The Z coordinate where the pier starts drawing (bottom of the pier)
              pier_z = pier_bottom_z
              
              if post_h > 0.01
                # Draw the wood support post starting at the top of the concrete pier
                draw_box.call(post_group.entities, px - post_dim / 2.0, py - post_dim / 2.0, pier_top_z, post_dim, post_dim, post_h, "Support Post")
              end
              
              # Draw the concrete footing pier starting at the bottom of the pier
              if is_round
                draw_cylinder.call(pier_group.entities, px, py, pier_z, pier_dia / 2.0, pier_h, "Concrete Pier")
              else
                draw_box.call(pier_group.entities, px - pier_sq / 2.0, py - pier_sq / 2.0, pier_z, pier_sq, pier_sq, pier_h, "Concrete Pier")
              end
            end
          end
        end
      end
    end

    apply_bim_data.call(fl_group, "Floor")
  }

  # --- DRAWING LOGIC ---
  w = width_in
  l = length_in
  t = wall_thickness_in

  # 1. Foundation
  if ['all', 'foundation'].include?("${d}") && foundation_type != 'none'
    puts "Generating foundation..."
    if foundation_shape == 'rectangle'
      f_pts = [[0,0,0], [w,0,0], [w,l,0], [0,l,0]]
      draw_foundation.call(f_pts)
    elsif foundation_shape == 'l-shape'
      l1 = lRightDepthIn
      w2 = lBackWidthIn
      f_pts = [[0,0,0], [w,0,0], [w,l1,0], [w2,l1,0], [w2,l,0], [0,l,0]]
      draw_foundation.call(f_pts)
    elsif foundation_shape == 'u-shape'
      f_pts = [[0,0,0], [u_w1,0,0], [u_w1,u_w2,0], [u_w1-u_w3,u_w2,0], [u_w1-u_w3,u_w2-u_w4,0], [u_w1-u_w3-u_w5,u_w2-u_w4,0], [u_w1-u_w3-u_w5,u_w2,0], [0,u_w2,0]]
      draw_foundation.call(f_pts)
    elsif foundation_shape == 'h-shape'
      f_pts = [
        [0, 0, 0], [hLeftBarWidthIn, 0, 0], [hLeftBarWidthIn, hMiddleBarOffsetIn, 0],
        [w - hRightBarWidthIn, hMiddleBarOffsetIn, 0], [w - hRightBarWidthIn, 0, 0], [w, 0, 0],
        [w, l, 0], [w - hRightBarWidthIn, l, 0], [w - hRightBarWidthIn, hMiddleBarOffsetIn + hMiddleBarHeightIn, 0],
        [hLeftBarWidthIn, hMiddleBarOffsetIn + hMiddleBarHeightIn, 0], [hLeftBarWidthIn, l, 0], [0, l, 0]
      ]
      draw_foundation.call(f_pts)
    elsif foundation_shape == 't-shape'
      f_pts = [
        [0, 0, 0], [tTopWidthIn, 0, 0], [tTopWidthIn, tTopLengthIn, 0],
        [(tTopWidthIn + tStemWidthIn) / 2, tTopLengthIn, 0], [(tTopWidthIn + tStemWidthIn) / 2, tTopLengthIn + tStemLengthIn, 0],
        [(tTopWidthIn - tStemWidthIn) / 2, tTopLengthIn + tStemLengthIn, 0], [(tTopWidthIn - tStemWidthIn) / 2, tTopLengthIn, 0],
        [0, tTopLengthIn, 0]
      ]
      draw_foundation.call(f_pts)
    elsif foundation_shape == 'custom'
      outline0 = shell_outline_for.call(0)
      if outline0.length >= 3
        # Traced shell: one foundation from the real footprint loop — the
        # polygon path handles slab, thickened edges and stem walls per edge
        f_pts = outline0.map { |p| [p[0], p[1], 0] }
        draw_foundation.call(f_pts)
      elsif combined_blocks.length > 0
        combined_blocks.each do |block|
          f_pts = [
            [block[:x], block[:y], 0],
            [block[:x] + block[:w], block[:y], 0],
            [block[:x] + block[:w], block[:y] + block[:h], 0],
            [block[:x], block[:y] + block[:h], 0]
          ]
          draw_foundation.call(f_pts)
        end
      elsif custom_exterior_walls.length > 0
        # Derive slab footprint from exterior walls using grid-fill
        wall_rects = custom_exterior_walls.map do |w|
          wx = w[:x_in].to_f
          wz = w[:y_in].to_f
          wlen = w[:length_in].to_f
          is_h = w[:orientation] == 'horizontal'
          rw = is_h ? wlen : w[:thickness_in].to_f
          rd = is_h ? w[:thickness_in].to_f : wlen
          if rw < 0
            wx += rw
            rw = rw.abs
          end
          if rd < 0
            wz += rd
            rd = rd.abs
          end
          {x: wx, z: wz, w: rw, d: rd}
        end
        
        xs = wall_rects.flat_map { |r| [r[:x], r[:x] + r[:w]] }.uniq.sort
        zs = wall_rects.flat_map { |r| [r[:z], r[:z] + r[:d]] }.uniq.sort
        
        if xs.length >= 2 && zs.length >= 2
          grid = Array.new(xs.length - 1) { Array.new(zs.length - 1, false) }
          
          (xs.length - 1).times do |i|
            (zs.length - 1).times do |j|
              cx = (xs[i] + xs[i + 1]) / 2.0
              cz = (zs[j] + zs[j + 1]) / 2.0
              grid[i][j] = wall_rects.any? { |r| cx >= r[:x] && cx <= r[:x] + r[:w] && cz >= r[:z] && cz <= r[:z] + r[:d] }
            end
          end
          
          # Fill horizontally between walls
          (zs.length - 1).times do |j|
            left = -1
            (xs.length - 1).times do |i|
              if grid[i][j]
                if left >= 0
                  (left..i).each { |k| grid[k][j] = true }
                end
                left = i
              end
            end
          end
          
          # Fill vertically between walls
          (xs.length - 1).times do |i|
            top = -1
            (zs.length - 1).times do |j|
              if grid[i][j]
                if top >= 0
                  (top..j).each { |k| grid[i][k] = true }
                end
                top = j
              end
            end
          end
          
          # Create slab for each filled cell
          (xs.length - 1).times do |i|
            (zs.length - 1).times do |j|
              if grid[i][j]
                cw = xs[i + 1] - xs[i]
                cd = zs[j + 1] - zs[j]
                if cw > 0.01 && cd > 0.01
                  f_pts = [
                    [xs[i], zs[j], 0],
                    [xs[i] + cw, zs[j], 0],
                    [xs[i] + cw, zs[j] + cd, 0],
                    [xs[i], zs[j] + cd, 0]
                  ]
                  draw_foundation.call(f_pts)
                end
              end
            end
          end
        end
      end
    end
  end

  # 2. Floor Framing
  if ['all', 'floor'].include?("${d}") && add_floor_framing
    puts "Generating floor framing..."
    if shape == 'rectangle'
      f_pts = [[0,0,0], [w,0,0], [w,l,0], [0,l,0]]
      draw_floor_framing.call(f_pts)
    elsif shape == 'l-shape'
      l1 = lRightDepthIn
      w2 = lBackWidthIn
      f_pts = [[0,0,0], [w,0,0], [w,l1,0], [w2,l1,0], [w2,l,0], [0,l,0]]
      draw_floor_framing.call(f_pts)
    elsif shape == 'u-shape'
      f_pts = [[0,0,0], [u_w1,0,0], [u_w1,u_w2,0], [u_w1-u_w3,u_w2,0], [u_w1-u_w3,u_w2-u_w4,0], [u_w1-u_w3-u_w5,u_w2-u_w4,0], [u_w1-u_w3-u_w5,u_w2,0], [0,u_w2,0]]
      draw_floor_framing.call(f_pts)
    elsif shape == 'h-shape'
      f_pts = [
        [0, 0, 0], [hLeftBarWidthIn, 0, 0], [hLeftBarWidthIn, hMiddleBarOffsetIn, 0],
        [w - hRightBarWidthIn, hMiddleBarOffsetIn, 0], [w - hRightBarWidthIn, 0, 0], [w, 0, 0],
        [w, l, 0], [w - hRightBarWidthIn, l, 0], [w - hRightBarWidthIn, hMiddleBarOffsetIn + hMiddleBarHeightIn, 0],
        [hLeftBarWidthIn, hMiddleBarOffsetIn + hMiddleBarHeightIn, 0], [hLeftBarWidthIn, l, 0], [0, l, 0]
      ]
      draw_floor_framing.call(f_pts)
    elsif shape == 't-shape'
      f_pts = [
        [0, 0, 0], [tTopWidthIn, 0, 0], [tTopWidthIn, tTopLengthIn, 0],
        [(tTopWidthIn + tStemWidthIn) / 2, tTopLengthIn, 0], [(tTopWidthIn + tStemWidthIn) / 2, tTopLengthIn + tStemLengthIn, 0],
        [(tTopWidthIn - tStemWidthIn) / 2, tTopLengthIn + tStemLengthIn, 0], [(tTopWidthIn - tStemWidthIn) / 2, tTopLengthIn, 0],
        [0, tTopLengthIn, 0]
      ]
      draw_floor_framing.call(f_pts)
    elsif shape == 'custom'
      outline0 = shell_outline_for.call(0)
      if outline0.length >= 3
        # Traced shell: floor system follows the footprint loop
        f_pts = outline0.map { |p| [p[0], p[1], 0] }
        draw_floor_framing.call(f_pts)
      elsif combined_blocks.length > 0
        combined_blocks.each do |block|
          f_pts = [
            [block[:x], block[:y], 0],
            [block[:x] + block[:w], block[:y], 0],
            [block[:x] + block[:w], block[:y] + block[:h], 0],
            [block[:x], block[:y] + block[:h], 0]
          ]
          draw_floor_framing.call(f_pts)
        end
      elsif custom_exterior_walls.length > 0
        # Derive floor footprint from exterior walls using grid-fill
        wall_rects = custom_exterior_walls.map do |w|
          wx = w[:x_in].to_f
          wz = w[:y_in].to_f
          wlen = w[:length_in].to_f
          is_h = w[:orientation] == 'horizontal'
          rw = is_h ? wlen : w[:thickness_in].to_f
          rd = is_h ? w[:thickness_in].to_f : wlen
          if rw < 0; wx += rw; rw = rw.abs; end
          if rd < 0; wz += rd; rd = rd.abs; end
          {x: wx, z: wz, w: rw, d: rd}
        end
        
        xs = wall_rects.flat_map { |r| [r[:x], r[:x] + r[:w]] }.uniq.sort
        zs = wall_rects.flat_map { |r| [r[:z], r[:z] + r[:d]] }.uniq.sort
        
        if xs.length >= 2 && zs.length >= 2
          grid = Array.new(xs.length - 1) { Array.new(zs.length - 1, false) }
          (xs.length - 1).times do |i|
            (zs.length - 1).times do |j|
              cx = (xs[i] + xs[i + 1]) / 2.0
              cz = (zs[j] + zs[j + 1]) / 2.0
              grid[i][j] = wall_rects.any? { |r| cx >= r[:x] && cx <= r[:x] + r[:w] && cz >= r[:z] && cz <= r[:z] + r[:d] }
            end
          end
          (zs.length - 1).times do |j|
            left = -1
            (xs.length - 1).times do |i|
              if grid[i][j]; if left >= 0; (left..i).each { |k| grid[k][j] = true }; end; left = i; end
            end
          end
          (xs.length - 1).times do |i|
            top = -1
            (zs.length - 1).times do |j|
              if grid[i][j]; if top >= 0; (top..j).each { |k| grid[i][k] = true }; end; top = j; end
            end
          end
          (xs.length - 1).times do |i|
            (zs.length - 1).times do |j|
              if grid[i][j]
                cw = xs[i + 1] - xs[i]
                cd = zs[j + 1] - zs[j]
                if cw > 0.01 && cd > 0.01
                  f_pts = [[xs[i], zs[j], 0], [xs[i] + cw, zs[j], 0], [xs[i] + cw, zs[j] + cd, 0], [xs[i], zs[j] + cd, 0]]
                  draw_floor_framing.call(f_pts)
                end
              end
            end
          end
        end
      end
    end
  end

  # 3. Exterior Walls
  if ['all', 'exterior'].include?("${d}") || "${d}".to_i > 0
    puts "Generating exterior walls..."
    if shape == 'rectangle'
      draw_wall_framing.call(1, 0, 0, width_in, wall_thickness_in, true, -1, 0.5, 0.5, -wall_thickness_in, -wall_thickness_in)
      draw_wall_framing.call(3, 0, length_in-wall_thickness_in, width_in, wall_thickness_in, true, 1, 0.5, 0.5, -wall_thickness_in, -wall_thickness_in)
      draw_wall_framing.call(4, 0, wall_thickness_in, length_in - 2*wall_thickness_in, wall_thickness_in, false, -1, wall_thickness_in, wall_thickness_in, 0, 0)
      draw_wall_framing.call(2, width_in-wall_thickness_in, wall_thickness_in, length_in - 2*wall_thickness_in, wall_thickness_in, false, 1, wall_thickness_in, wall_thickness_in, 0, 0)
    elsif shape == 'l-shape'
      l1 = lRightDepthIn
      w2 = lBackWidthIn
      t = wall_thickness_in
      draw_wall_framing.call(1, 0, 0, width_in, t, true, -1, 0.5, 0.5, -t, -t)
      draw_wall_framing.call(2, width_in-t, t, l1-t, t, false, 1, t, 0, 0, -t - 0.5)
      draw_wall_framing.call(3, w2-t, l1-t, width_in - w2, t, true, 1, -t, t + 0.5, 0.5, -t)
      draw_wall_framing.call(4, w2-t, l1, length_in - l1 - t, t, false, 1, -0.5, t, t + 0.5, 0)
      draw_wall_framing.call(5, 0, length_in-t, w2, t, true, 1, 0.5, 0.5, -t, -t)
      draw_wall_framing.call(6, 0, t, length_in - 2*t, t, false, -1, t, t, 0, 0)
    elsif shape == 'u-shape'
      t = wall_thickness_in
      # Wall 1: Base
      draw_wall_framing.call(1, 0, 0, u_w1, t, true, -1, 0.5, 0.5, -t, -t)
      # Wall 2: Right outer
      draw_wall_framing.call(2, u_w1-t, t, u_w2-t, t, false, 1, t, 0, 0, -t-0.5)
      # Wall 3: Right end
      draw_wall_framing.call(3, u_w1-u_w3, u_w2-t, u_w3, t, true, 1, -t, t+0.5, 0.5, -t)
      # Wall 4: Right inner
      draw_wall_framing.call(4, u_w1-u_w3, u_w2-u_w4, u_w4-t, t, false, -1, -0.5, t, t+0.5, 0)
      # Wall 5: Middle
      draw_wall_framing.call(5, u_w7-t, u_w2-u_w4-t, u_w5+2*t, t, true, 1, -t, -t, t+0.5, t+0.5)
      # Wall 6: Left inner
      draw_wall_framing.call(6, u_w7-t, u_w8-u_w6, u_w6-t, t, false, 1, t, -0.5, 0, t+0.5)
      # Wall 7: Left end
      draw_wall_framing.call(7, 0, u_w8-t, u_w7, t, true, 1, 0.5, -t, -t, 0.5)
      # Wall 8: Left outer
      draw_wall_framing.call(8, 0, t, u_w8-2*t, t, false, -1, t, t, 0, 0)
    elsif shape == 'h-shape'
      t = wall_thickness_in
      # Left Bar
      draw_wall_framing.call(1, 0, 0, hLeftBarWidthIn, t, true, -1, 0.5, 0.5, -t, -t)
      draw_wall_framing.call(2, hLeftBarWidthIn-t, t, hMiddleBarOffsetIn-t, t, false, 1, t, 0, 0, -t)
      draw_wall_framing.call(3, hLeftBarWidthIn-t, hMiddleBarOffsetIn+hMiddleBarHeightIn, l - (hMiddleBarOffsetIn+hMiddleBarHeightIn) - t, t, false, 1, 0, t, -t, 0)
      draw_wall_framing.call(4, 0, l-t, hLeftBarWidthIn, t, true, 1, 0.5, 0.5, -t, -t)
      draw_wall_framing.call(5, 0, t, l-2*t, t, false, -1, t, t, 0, 0)
      # Middle Bar
      draw_wall_framing.call(6, hLeftBarWidthIn-t, hMiddleBarOffsetIn, w - hLeftBarWidthIn - hRightBarWidthIn + 2*t, t, true, -1, -t, -t, t, t)
      draw_wall_framing.call(7, hLeftBarWidthIn-t, hMiddleBarOffsetIn+hMiddleBarHeightIn-t, w - hLeftBarWidthIn - hRightBarWidthIn + 2*t, t, true, 1, -t, -t, t, t)
      # Right Bar
      draw_wall_framing.call(8, w-hRightBarWidthIn, 0, hRightBarWidthIn, t, true, -1, 0.5, 0.5, -t, -t)
      draw_wall_framing.call(9, w-t, t, l-2*t, t, false, 1, t, t, 0, 0)
      draw_wall_framing.call(10, w-hRightBarWidthIn, l-t, hRightBarWidthIn, t, true, 1, 0.5, 0.5, -t, -t)
      draw_wall_framing.call(11, w-hRightBarWidthIn, t, hMiddleBarOffsetIn-t, t, false, -1, t, 0, 0, -t)
      draw_wall_framing.call(12, w-hRightBarWidthIn, hMiddleBarOffsetIn+hMiddleBarHeightIn, l - (hMiddleBarOffsetIn+hMiddleBarHeightIn) - t, t, false, -1, 0, t, -t, 0)
    elsif shape == 't-shape'
      t = wall_thickness_in
      # Top Bar
      draw_wall_framing.call(1, 0, 0, tTopWidthIn, t, true, -1, 0.5, 0.5, -t, -t)
      draw_wall_framing.call(2, tTopWidthIn-t, t, tTopLengthIn-2*t, t, false, 1, t, t, 0, 0)
      draw_wall_framing.call(3, (tTopWidthIn+tStemWidthIn)/2, tTopLengthIn-t, (tTopWidthIn-tStemWidthIn)/2, t, true, 1, -t, 0.5, 0.5, -t)
      draw_wall_framing.call(4, 0, tTopLengthIn-t, (tTopWidthIn-tStemWidthIn)/2, t, true, 1, 0.5, -t, -t, 0.5)
      draw_wall_framing.call(5, 0, t, tTopLengthIn-2*t, t, false, -1, t, t, 0, 0)
      # Stem
      draw_wall_framing.call(6, (tTopWidthIn+tStemWidthIn)/2-t, tTopLengthIn-t, tStemLengthIn, t, false, 1, -t, 0.5, 0.5, -t)
      draw_wall_framing.call(7, (tTopWidthIn-tStemWidthIn)/2, tTopLengthIn+tStemLengthIn-t, tStemWidthIn, t, true, 1, 0.5, 0.5, -t, -t)
      draw_wall_framing.call(8, (tTopWidthIn-tStemWidthIn)/2, tTopLengthIn-t, tStemLengthIn, t, false, -1, -t, 0.5, 0.5, -t)
    elsif shape == 'custom'
      custom_exterior_walls.each do |ew|
        # For custom walls, we just use 0 extensions for now to avoid complexity, or simple overlap
        draw_wall_framing.call(ew[:id], ew[:x_in], ew[:y_in], ew[:length_in], ew[:thickness_in], ew[:orientation] == 'horizontal', ew[:exteriorSide], 0, 0, 0, 0, false, true)
      end
    end
    angled_walls.select{|aw| (aw[:floor_index] || 0) == 0}.each do |aw|
      draw_angled_wall.call(aw)
    end
  end

  # 4. Interior Walls
  if ['all', 'interior'].include?("${d}") || "${d}".to_i > 0
    puts "Generating interior walls..."
    interior_walls.select{|iw| (iw[:floor_index] || 0) == 0}.each do |iw|
      draw_wall_framing.call(iw[:id], iw[:x_in], iw[:y_in], iw[:length_in], iw[:thickness_in], iw[:orientation] == 'horizontal', 1, 0, 0, 0, 0, true, false)
    end
  end

  # 5. Upper Stories — floor framing + walls for each additional story
  if ['all', 'exterior', 'interior', 'floor'].include?("${d}") && additional_stories > 0
    puts "Generating upper stories..."
    upper_z = wall_height_in
    
    additional_stories.times do |story_i|
      floor_num = story_i + 1
      upper_joist_h = upper_floor_joist_size == '2x6' ? 5.5 : upper_floor_joist_size == '2x8' ? 7.25 : upper_floor_joist_size == '2x10' ? 9.25 : 11.25
      upper_floor_sys_h = upper_joist_h + (add_subfloor ? subfloor_thickness : 0)
      
      # Upper story wall Z offset (this is the top of the upper floor system)
      wall_z = upper_z + upper_floor_sys_h

      # Upper floor framing
      if ['all', 'floor'].include?("${d}") && add_floor_framing
        puts "Generating floor #{floor_num + 1} framing at z=#{wall_z}..."
        if shape == 'rectangle'
          f_pts = [[0,0,wall_z], [w,0,wall_z], [w,l,wall_z], [0,l,wall_z]]
          draw_floor_framing.call(f_pts, f_ents, wall_z, upper_floor_joist_size)
        elsif shape == 'l-shape'
          l1 = lRightDepthIn
          w2 = lBackWidthIn
          f_pts = [[0,0,wall_z], [w,0,wall_z], [w,l1,wall_z], [w2,l1,wall_z], [w2,l,wall_z], [0,l,wall_z]]
          draw_floor_framing.call(f_pts, f_ents, wall_z, upper_floor_joist_size)
        elsif shape == 'u-shape'
          f_pts = [[0,0,wall_z], [u_w1,0,wall_z], [u_w1,u_w2,wall_z], [u_w1-u_w3,u_w2,wall_z], [u_w1-u_w3,u_w2-u_w4,wall_z], [u_w1-u_w3-u_w5,u_w2-u_w4,wall_z], [u_w1-u_w3-u_w5,u_w2,wall_z], [0,u_w2,wall_z]]
          draw_floor_framing.call(f_pts, f_ents, wall_z, upper_floor_joist_size)
        elsif shape == 'h-shape'
          f_pts = [
            [0, 0, wall_z], [hLeftBarWidthIn, 0, wall_z], [hLeftBarWidthIn, hMiddleBarOffsetIn, wall_z],
            [w - hRightBarWidthIn, hMiddleBarOffsetIn, wall_z], [w - hRightBarWidthIn, 0, wall_z], [w, 0, wall_z],
            [w, l, wall_z], [w - hRightBarWidthIn, l, wall_z], [w - hRightBarWidthIn, hMiddleBarOffsetIn + hMiddleBarHeightIn, wall_z],
            [hLeftBarWidthIn, hMiddleBarOffsetIn + hMiddleBarHeightIn, wall_z], [hLeftBarWidthIn, l, wall_z], [0, l, wall_z]
          ]
          draw_floor_framing.call(f_pts, f_ents, wall_z, upper_floor_joist_size)
        elsif shape == 't-shape'
          f_pts = [
            [0, 0, wall_z], [tTopWidthIn, 0, wall_z], [tTopWidthIn, tTopLengthIn, wall_z],
            [(tTopWidthIn + tStemWidthIn) / 2, tTopLengthIn, wall_z], [(tTopWidthIn + tStemWidthIn) / 2, tTopLengthIn + tStemLengthIn, wall_z],
            [(tTopWidthIn - tStemWidthIn) / 2, tTopLengthIn + tStemLengthIn, wall_z], [(tTopWidthIn - tStemWidthIn) / 2, tTopLengthIn, wall_z],
            [0, tTopLengthIn, wall_z]
          ]
          draw_floor_framing.call(f_pts, f_ents, wall_z, upper_floor_joist_size)
        elsif shape == 'custom'
          uo = shell_outline_for.call(floor_num)
          if uo.length >= 3
            f_pts = uo.map { |p| [p[0], p[1], wall_z] }
            draw_floor_framing.call(f_pts, f_ents, wall_z, upper_floor_joist_size)
          end
        end
      end

      # Upper story exterior walls
      if ['all', 'exterior'].include?("${d}")
        puts "Generating floor #{floor_num + 1} exterior walls at z=#{wall_z}..."
        if shape == 'rectangle'
          t = wall_thickness_in
          draw_wall_framing.call(1, 0, 0, width_in, t, true, -1, 0.5, 0.5, -t, -t, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(3, 0, length_in-t, width_in, t, true, 1, 0.5, 0.5, -t, -t, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(4, 0, t, length_in - 2*t, t, false, -1, t, t, 0, 0, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(2, width_in-t, t, length_in - 2*t, t, false, 1, t, t, 0, 0, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
        elsif shape == 'l-shape'
          l1 = lRightDepthIn
          w2 = lBackWidthIn
          t = wall_thickness_in
          draw_wall_framing.call(1, 0, 0, width_in, t, true, -1, 0.5, 0.5, -t, -t, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(2, width_in-t, t, l1-t, t, false, 1, t, 0, 0, -t - 0.5, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(3, w2-t, l1-t, width_in - w2, t, true, 1, -t, t + 0.5, 0.5, -t, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(4, w2-t, l1, length_in - l1 - t, t, false, 1, -0.5, t, t + 0.5, 0, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(5, 0, length_in-t, w2, t, true, 1, 0.5, 0.5, -t, -t, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(6, 0, t, length_in - 2*t, t, false, -1, t, t, 0, 0, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
        elsif shape == 'u-shape'
          t = wall_thickness_in
          draw_wall_framing.call(1, 0, 0, u_w1, t, true, -1, 0.5, 0.5, -t, -t, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(2, u_w1-t, t, u_w2-t, t, false, 1, t, 0, 0, -t-0.5, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(3, u_w1-u_w3, u_w2-t, u_w3, t, true, 1, -t, t+0.5, 0.5, -t, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(4, u_w1-u_w3, u_w2-u_w4, u_w4-t, t, false, -1, -0.5, t, t+0.5, 0, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(5, u_w7-t, u_w2-u_w4-t, u_w5+2*t, t, true, 1, -t, -t, t+0.5, t+0.5, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(6, u_w7-t, u_w8-u_w6, u_w6-t, t, false, 1, t, -0.5, 0, t+0.5, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(7, 0, u_w8-t, u_w7, t, true, 1, 0.5, -t, -t, 0.5, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
          draw_wall_framing.call(8, 0, t, u_w8-2*t, t, false, -1, t, t, 0, 0, false, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
        elsif shape == 'custom'
          custom_exterior_walls.each do |ew|
            draw_wall_framing.call(ew[:id], ew[:x_in], ew[:y_in], ew[:length_in], ew[:thickness_in], ew[:orientation] == 'horizontal', ew[:exteriorSide], 0, 0, 0, 0, false, true, f_ents, upper_floor_wall_height, wall_z, floor_num)
          end
        end
        angled_walls.select{|aw| (aw[:floor_index] || 0) == floor_num}.each do |aw|
          draw_angled_wall.call(aw, f_ents, upper_floor_wall_height, wall_z, floor_num)
        end
      end
      
      # Upper story interior walls
      if ['all', 'interior'].include?("${d}")
        puts "Generating floor #{floor_num + 1} interior walls at z=#{wall_z}..."
        interior_walls.select{|iw| (iw[:floor_index] || 0) == floor_num}.each do |iw|
          draw_wall_framing.call(iw[:id], iw[:x_in], iw[:y_in], iw[:length_in], iw[:thickness_in], iw[:orientation] == 'horizontal', 1, 0, 0, 0, 0, true, false, f_ents, upper_floor_wall_height, wall_z, floor_num)
        end
      end
      
      upper_z += upper_floor_sys_h + upper_floor_wall_height
    end
  end

  # Calculate roof base height
  roof_base_y = wall_height_in
  
  additional_stories.times do
    upper_joist_h = upper_floor_joist_size == '2x6' ? 5.5 : upper_floor_joist_size == '2x8' ? 7.25 : upper_floor_joist_size == '2x10' ? 9.25 : 11.25
    upper_floor_system_h = upper_joist_h + (add_subfloor ? subfloor_thickness : 0)
    roof_base_y += upper_floor_system_h + upper_floor_wall_height
  end

  # --- ROOF GENERATION ---
  ${JSON.stringify(En)}.each_with_index do |polygons, i|
    surface = f_ents.add_group
    surface.name = i < ${Ce.length} ? "Profile roof" : "Room ceiling"
    polygons.each do |vertices|
      surface.entities.add_face(vertices.map { |xyz| Geom::Point3d.new(*xyz) })
    end
  end
  if truss_runs.length > 0
    puts "Generating Truss Runs..."
    mat_framing = get_material.call("Roof Framing", "#e5e7eb")
    
${s||`
    # Wood Framing mode for Solid Shells: manufactured hip-set framing —
    # commons through the field, 2-ply girder at each hip setback, monopitch
    # end jacks clipped by the hips, and hip rafters on the diagonals.
    # Built in local coords (u along ridge, v across span, z up) then placed.
    draw_framed_shell = lambda do |run|
      l_len = run[:length_in].to_f
      d_span = run[:span_in].to_f
      pitch_r = run[:pitch].to_f / 12.0
      oh = (run[:overhang_in] || 12).to_f
      spacing = run[:spacing_in].to_f
      spacing = 24.0 if spacing <= 0
      eave_drop = oh * pitch_r
      ridge_h = (d_span / 2.0) * pitch_r
      mw = 1.5
      md = 3.5

      fg = f_ents.add_group
      fg.name = "Roof Framing (Trusses)"
      fg.material = mat_framing
      f_ents_local = fg.entities

      # One sloped member from point a to point b (local [u, v, z]),
      # cross-section thick x md, drawn along its own axis
      add_member = lambda do |a, b, thick|
        vec = Geom::Vector3d.new(b[0] - a[0], b[1] - a[1], b[2] - a[2])
        len = vec.length
        next if len < 1
        g = f_ents_local.add_group
        g.material = mat_framing
        pts = [[0, -thick / 2.0, 0], [len, -thick / 2.0, 0], [len, thick / 2.0, 0], [0, thick / 2.0, 0]]
        begin
          face = g.entities.add_face(pts)
          face.reverse! if face.normal.z < 0
          face.pushpull(md)
          xaxis = vec.normalize
          up = Geom::Vector3d.new(0, 0, 1)
          if xaxis.cross(up).length < 0.001
            yaxis = Geom::Vector3d.new(0, 1, 0)
          else
            yaxis = up.cross(xaxis).normalize
          end
          zaxis = xaxis.cross(yaxis).normalize
          g.transform!(Geom::Transformation.axes(Geom::Point3d.new(a[0], a[1], a[2]), xaxis, yaxis, zaxis))
        rescue => e
          puts "Framing member failed: #{e.message}"
        end
      end

      # Top-chord height across the span
      z_at = lambda do |v|
        (v <= d_span / 2.0 ? v : d_span - v) * pitch_r
      end

      # Full truss (common or multi-ply girder) at ridge position u
      draw_common = lambda do |u, plies|
        th = mw * plies
        add_member.call([u, 0, 0], [u, d_span, 0], th)
        add_member.call([u, -oh, -eave_drop], [u, d_span / 2.0, ridge_h], th)
        add_member.call([u, d_span + oh, -eave_drop], [u, d_span / 2.0, ridge_h], th)
        add_member.call([u, d_span / 2.0, 0], [u, d_span / 2.0, ridge_h], th)
        add_member.call([u, d_span / 2.0, 0], [u, d_span / 4.0, z_at.call(d_span / 4.0)], th)
        add_member.call([u, d_span / 2.0, 0], [u, 3.0 * d_span / 4.0, z_at.call(3.0 * d_span / 4.0)], th)
      end

      # Monopitch end jack at span position v, running len from the end wall
      draw_jack = lambda do |v, len, from_start|
        u_wall = from_start ? 0.0 : l_len
        dir = from_start ? 1.0 : -1.0
        u_in = u_wall + dir * len
        add_member.call([u_wall, v, 0], [u_in, v, 0], mw)
        add_member.call([u_wall - dir * oh, v, -eave_drop], [u_in, v, len * pitch_r], mw)
      end

      # Resolve the end edges: hip/valley ends get the jack set,
      # gable/wall ends run commons to the wall line
      eo = run[:edge_overrides] || {}
      resolve_end = lambda do |val|
        v2 = val || 'auto'
        v2 == 'auto' ? ((run[:roof_style] || 'gable') == 'hip' ? 'hip' : 'gable') : v2
      end
      if run[:rotation] == 0
        e_start = resolve_end.call(eo[:west])
        e_end = resolve_end.call(eo[:east])
      else
        e_start = resolve_end.call(eo[:north])
        e_end = resolve_end.call(eo[:south])
      end
      hip_s = (e_start == 'hip' || e_start == 'valley')
      hip_e = (e_end == 'hip' || e_end == 'valley')
      inset_s = hip_s ? [d_span / 2.0, l_len / 2.0].min : 0.0
      inset_e = hip_e ? [d_span / 2.0, l_len - inset_s].min : 0.0

      # Girders (2-ply) at the hip setbacks
      draw_common.call(inset_s, 2) if inset_s > 0
      draw_common.call(l_len - inset_e, 2) if inset_e > 0 && (l_len - inset_e - inset_s).abs > 1

      # Commons through the field
      u = inset_s
      while u <= l_len - inset_e + 0.1
        uu = [u, l_len - inset_e].min
        near_girder = (inset_s > 0 && (uu - inset_s).abs < 2) || (inset_e > 0 && (uu - (l_len - inset_e)).abs < 2)
        draw_common.call(uu, 1) unless near_girder
        u += spacing
      end
      draw_common.call(l_len, 1) if inset_e == 0 && ((l_len - inset_s) % spacing) > 2

      # End jacks, shortening into the corners
      [[inset_s, true], [inset_e, false]].each do |inset, from_start|
        next if inset <= 0
        v = spacing
        while v < d_span - 0.1
          len = [[v, d_span - v].min, inset].min
          draw_jack.call(v, len, from_start) if len >= 6
          v += spacing
        end
      end

      # Hip rafters from the overhung corners to the hip apex
      [[inset_s, true], [inset_e, false]].each do |inset, from_start|
        next if inset <= 0
        u_wall = from_start ? 0.0 : l_len
        dir = from_start ? 1.0 : -1.0
        apex = [u_wall + dir * inset, d_span / 2.0, inset * pitch_r]
        add_member.call([u_wall - dir * oh, -oh, -eave_drop], apex, mw)
        add_member.call([u_wall - dir * oh, d_span + oh, -eave_drop], apex, mw)
      end

      # Place: local u runs along the ridge (X when horizontal, Y when
      # rotated); framing is span-symmetric so the 90-degree turn is exact
      if run[:rotation] == 0
        fg.transform!(Geom::Transformation.new([run[:x_in] - l_len / 2.0, run[:y_in] - d_span / 2.0, run[:bearing_height_in] || roof_base_y]))
      else
        rot90 = Geom::Transformation.rotation([0, 0, 0], [0, 0, 1], Math::PI / 2.0)
        shift = Geom::Transformation.new([run[:x_in] + d_span / 2.0, run[:y_in] - l_len / 2.0, run[:bearing_height_in] || roof_base_y])
        fg.transform!(shift * rot90)
      end
    end

    truss_runs.each do |run|
      if run[:type] == 'Solid Shell' && run[:framing_mode] == 'trusses'
        draw_framed_shell.call(run)
        # Sheathing on: fall through so the shell skin draws over the
        # framing as its own toggleable group
        next unless run[:has_plywood]
      end

      w = run[:rotation] == 0 ? run[:length_in] : run[:span_in]
      d = run[:rotation] == 0 ? run[:span_in] : run[:length_in]
      rx = run[:x_in] - w / 2.0
      rz = run[:y_in] - d / 2.0
      y = run[:bearing_height_in] || roof_base_y

      if run[:spacing_in] > 0
        span = run[:span_in]
        pitch = run[:pitch]
        theta = Math.atan(pitch / 12.0)
        overhang = run[:overhang_in] || 12.0
        w_member = 3.5
        thickness = 1.5
        
        top_chord_length = (span / 2.0 + overhang) / Math.cos(theta)
        height = (span / 2.0) * (pitch / 12.0)
        
        tc_left_cx = (-span / 2.0 - overhang) / 2.0
        tc_cy = w_member + (height - overhang * (pitch / 12.0)) / 2.0 + (w_member / 2.0) / Math.cos(theta)
        tc_right_cx = (span / 2.0 + overhang) / 2.0
        
        get_top_chord_y = -> (x) {
          w_member + (span / 2.0 - x.abs) * Math.tan(theta) + (w_member / 2.0) / Math.cos(theta)
        }
        
        if run[:type] == 'Solid Shell'
          g = f_ents.add_group
          if run[:framing_mode] == 'trusses'
            # Skin over Wood Framing — separate group so it can be hidden
            # in SketchUp to inspect the trusses underneath
            g.name = "Roof Sheathing"
            g.material = get_material.call("Roof Sheathing", "#deb887")
          else
            g.name = "Roof Shell"
            g.material = get_material.call("Roof Shell", "#9ca3af")
          end
          
          eave_drop = overhang * (pitch / 12.0)
          ratio = run[:ridge_ratio] ? (run[:ridge_ratio] / 100.0) : 0.5
          fascia = run[:fascia_in] || 0
          shell_height = (span / 2.0) * (pitch / 12.0) + eave_drop
          roof_style = run[:roof_style] || 'gable'
          
          if run[:custom_corners]
            cc = run[:custom_corners]
            # Custom corners: each corner has dx/dy offsets from its default position
            # 2D x -> Ruby X, 2D y -> Ruby Y, height -> Ruby Z
            nw_x = rx + cc[:nw_dx]
            nw_y = rz + cc[:nw_dy]
            ne_x = rx + w + cc[:ne_dx]
            ne_y = rz + cc[:ne_dy]
            sw_x = rx + cc[:sw_dx]
            sw_y = rz + d + cc[:sw_dy]
            se_x = rx + w + cc[:se_dx]
            se_y = rz + d + cc[:se_dy]
            
            # Ridge runs between left-edge midpoint and right-edge midpoint
            ridge_lx = nw_x + (sw_x - nw_x) * ratio
            ridge_ly = nw_y + (sw_y - nw_y) * ratio
            ridge_rx = ne_x + (se_x - ne_x) * ratio
            ridge_ry = ne_y + (se_y - ne_y) * ratio
            
            # Corner points with overhang
            ov_nw = [nw_x - overhang, nw_y - overhang, y - eave_drop]
            ov_ne = [ne_x + overhang, ne_y - overhang, y - eave_drop]
            ov_sw = [sw_x - overhang, sw_y + overhang, y - eave_drop]
            ov_se = [se_x + overhang, se_y + overhang, y - eave_drop]
            ridge_l = [ridge_lx, ridge_ly, y + shell_height]
            ridge_r = [ridge_rx, ridge_ry, y + shell_height]
            
            begin
              # Front slope
              g.entities.add_face(ov_nw, ov_ne, ridge_r, ridge_l) rescue nil
              # Back slope
              g.entities.add_face(ov_se, ov_sw, ridge_l, ridge_r) rescue nil
              # Left gable end triangle (NW -> SW -> ridge_l)
              g.entities.add_face(ov_nw, ov_sw, ridge_l) rescue nil
              # Right gable end triangle (NE -> SE -> ridge_r)
              g.entities.add_face(ov_ne, ov_se, ridge_r) rescue nil
              # Bottom
              g.entities.add_face(ov_nw, ov_ne, ov_se, ov_sw) rescue nil
            rescue => e
              puts "Failed to draw Custom Solid Shell: #{e.message}"
            end
          elsif roof_style == 'hip'
            # Hip roof: 4 trapezoidal/triangular faces — respects per-edge overrides
            ow = w + 2 * overhang
            od = d + 2 * overhang
            ox = rx - overhang
            oz = rz - overhang
            eave_y = y - eave_drop
            ridge_y = y + shell_height
            
            # Edge overrides
            eo = run[:edge_overrides] || {}
            resolve_edge = ->(edge_val) {
              val = edge_val || 'auto'
              val == 'auto' ? 'hip' : val
            }
            
            # Inset for hip ends
            span_to_ridge = [od * ratio, od * (1 - ratio)].min
            hip_inset = [ow / 2.0, span_to_ridge].min
            
            begin
              if run[:rotation] == 0
                # Ridge runs along X, span along Y (in SketchUp coords)
                edge_w = resolve_edge.call(eo[:west])
                edge_e = resolve_edge.call(eo[:east])
                
                ridge_z = oz + od * ratio
                # Ridge endpoints: extend to wall if gable/wall, inset if hip/valley
                rl_x = (edge_w == 'hip' || edge_w == 'valley') ? ox + hip_inset : ox
                rr_x = (edge_e == 'hip' || edge_e == 'valley') ? ox + ow - hip_inset : ox + ow
                ridge_l = [rl_x, ridge_z, ridge_y]
                ridge_r = [rr_x, ridge_z, ridge_y]
                
                nw = [ox, oz, eave_y]
                ne = [ox + ow, oz, eave_y]
                sw = [ox, oz + od, eave_y]
                se = [ox + ow, oz + od, eave_y]
                
                # Front slope (north)
                g.entities.add_face(nw, ne, ridge_r, ridge_l) rescue nil
                # Back slope (south)
                g.entities.add_face(se, sw, ridge_l, ridge_r) rescue nil
                
                # Left (west) end
                if edge_w == 'hip' || edge_w == 'valley'
                  g.entities.add_face(nw, ridge_l, sw) rescue nil
                elsif edge_w == 'gable'
                  # Vertical gable wall triangle at the wall face, not overhang edge
                  gw_nw = Geom::Point3d.new(rx, rz, y)
                  gw_sw = Geom::Point3d.new(rx, rz + d, y)
                  gw_peak = Geom::Point3d.new(rx, rz + d * ratio, ridge_y)
                  g.entities.add_face(gw_nw, gw_peak, gw_sw) rescue nil
                end
                # 'wall': no face at this end
                
                # Right (east) end
                if edge_e == 'hip' || edge_e == 'valley'
                  g.entities.add_face(ne, se, ridge_r) rescue nil
                elsif edge_e == 'gable'
                  ge_ne = Geom::Point3d.new(rx + w, rz, y)
                  ge_se = Geom::Point3d.new(rx + w, rz + d, y)
                  ge_peak = Geom::Point3d.new(rx + w, rz + d * ratio, ridge_y)
                  g.entities.add_face(ge_ne, ge_se, ge_peak) rescue nil
                end
                
                # Bottom
                g.entities.add_face(nw, ne, se, sw) rescue nil
              else
                # Ridge runs along Y, span along X
                edge_n = resolve_edge.call(eo[:north])
                edge_s = resolve_edge.call(eo[:south])
                
                ridge_x = ox + ow * ratio
                rl_y = (edge_n == 'hip' || edge_n == 'valley') ? oz + hip_inset : oz
                rr_y = (edge_s == 'hip' || edge_s == 'valley') ? oz + od - hip_inset : oz + od
                ridge_l = [ridge_x, rl_y, ridge_y]
                ridge_r = [ridge_x, rr_y, ridge_y]
                
                nw = [ox, oz, eave_y]
                ne = [ox + ow, oz, eave_y]
                sw = [ox, oz + od, eave_y]
                se = [ox + ow, oz + od, eave_y]
                
                # Left slope (west)
                g.entities.add_face(nw, sw, ridge_r, ridge_l) rescue nil
                # Right slope (east)
                g.entities.add_face(se, ne, ridge_l, ridge_r) rescue nil
                
                # Front (north) end
                if edge_n == 'hip' || edge_n == 'valley'
                  g.entities.add_face(nw, ridge_l, ne) rescue nil
                elsif edge_n == 'gable'
                  gn_nw = Geom::Point3d.new(rx, rz, y)
                  gn_ne = Geom::Point3d.new(rx + w, rz, y)
                  gn_peak = Geom::Point3d.new(rx + w * ratio, rz, ridge_y)
                  g.entities.add_face(gn_nw, gn_peak, gn_ne) rescue nil
                end
                
                # Back (south) end
                if edge_s == 'hip' || edge_s == 'valley'
                  g.entities.add_face(sw, se, ridge_r) rescue nil
                elsif edge_s == 'gable'
                  gs_sw = Geom::Point3d.new(rx, rz + d, y)
                  gs_se = Geom::Point3d.new(rx + w, rz + d, y)
                  gs_peak = Geom::Point3d.new(rx + w * ratio, rz + d, ridge_y)
                  g.entities.add_face(gs_sw, gs_se, gs_peak) rescue nil
                end
                
                # Bottom
                g.entities.add_face(nw, ne, se, sw) rescue nil
              end
            rescue => e
              puts "Failed to draw Hip Solid Shell: #{e.message}"
            end
          elsif roof_style == 'shed'
            # Shed roof: single sloped plane from high edge to low edge
            ow = w + 2 * overhang
            od = d + 2 * overhang
            ox = rx - overhang
            oz = rz - overhang
            shed_rise = (run[:span_in]) * (pitch / 12.0)  # full span rise (not half like gable)
            high_y = y + shed_rise + eave_drop  # high eave with overhang extension
            low_y = y  # low edge sits at wall top
            
            begin
              if run[:rotation] == 0
                # High edge at front (small Y), low edge at back (large Y)
                # End profile for pushpull
                pts = [
                  [ox, oz, low_y],
                  [ox, oz, high_y],
                  [ox, oz + od, low_y]
                ]
                face = g.entities.add_face(pts)
                dist = face.normal.x > 0 ? ow : -ow
                face.pushpull(dist)
              else
                # High edge at left (small X), low edge at right (large X)
                pts = [
                  [ox, oz, low_y],
                  [ox, oz, high_y],
                  [ox + ow, oz, low_y]
                ]
                face = g.entities.add_face(pts)
                dist = face.normal.y > 0 ? od : -od
                face.pushpull(dist)
              end
            rescue => e
              puts "Failed to draw Shed Solid Shell: #{e.message}"
            end
          elsif roof_style == 'flat'
            # Flat roof: horizontal slab at wall top
            ow = w + 2 * overhang
            od = d + 2 * overhang
            ox = rx - overhang
            oz = rz - overhang
            flat_y = y + 2  # slight offset above wall top
            slab_thickness = (fascia > 0) ? fascia : 6  # use FASCIA (IN) input for flat roof thickness
            
            begin
              pts = [
                [ox, oz, flat_y],
                [ox + ow, oz, flat_y],
                [ox + ow, oz + od, flat_y],
                [ox, oz + od, flat_y]
              ]
              face = g.entities.add_face(pts)
              if face
                face.reverse! if face.normal.z < 0
                face.pushpull(slab_thickness)
              end
            rescue => e
              puts "Failed to draw Flat Solid Shell: #{e.message}"
            end
          elsif run[:rotation] == 0
            # Gable: pushpull a triangular/pentagonal profile along X
            if fascia > 0
              pts = [
                [rx - overhang, rz - overhang, y - eave_drop],
                [rx - overhang, rz + d + overhang, y - eave_drop],
                [rx - overhang, rz + d + overhang, y - eave_drop + fascia],
                [rx - overhang, rz + d * ratio, y + shell_height + fascia],
                [rx - overhang, rz - overhang, y - eave_drop + fascia]
              ]
            else
              pts = [
                [rx - overhang, rz - overhang, y - eave_drop],
                [rx - overhang, rz + d + overhang, y - eave_drop],
                [rx - overhang, rz + d * ratio, y + shell_height]
              ]
            end
            begin
              face = g.entities.add_face(pts)
              dist = face.normal.x > 0 ? (w + 2*overhang) : -(w + 2*overhang)
              face.pushpull(dist)
            rescue => e
              puts "Failed to draw Solid Shell: #{e.message}"
            end
          else
            # Gable: pushpull a triangular/pentagonal profile along Y
            if fascia > 0
              pts = [
                [rx - overhang, rz - overhang, y - eave_drop],
                [rx + w + overhang, rz - overhang, y - eave_drop],
                [rx + w + overhang, rz - overhang, y - eave_drop + fascia],
                [rx + w * ratio, rz - overhang, y + shell_height + fascia],
                [rx - overhang, rz - overhang, y - eave_drop + fascia]
              ]
            else
              pts = [
                [rx - overhang, rz - overhang, y - eave_drop],
                [rx + w + overhang, rz - overhang, y - eave_drop],
                [rx + w * ratio, rz - overhang, y + shell_height]
              ]
            end
            begin
              face = g.entities.add_face(pts)
              dist = face.normal.y > 0 ? (d + 2*overhang) : -(d + 2*overhang)
              face.pushpull(dist)
            rescue => e
              puts "Failed to draw Solid Shell: #{e.message}"
            end
          end
        elsif run[:rotation] == 0
          num_trusses = (w / run[:spacing_in]).floor + 1
          num_trusses.times do |j|
            tx = rx + j * run[:spacing_in] - thickness / 2.0
            tx_world = tx + thickness / 2.0
            
            # Check dormer intersection
            intersected = dormers.find do |dorm|
              dw = dorm[:rotation] == 0 ? dorm[:width_in] : dorm[:depth_in]
              (tx_world >= dorm[:x_in] - dw/2.0) && (tx_world <= dorm[:x_in] + dw/2.0)
            end
            
            cuts_left = false
            cuts_right = false
            if intersected
              if intersected[:y_in] < rz + d/2.0
                cuts_left = true
              else
                cuts_right = true
              end
            end
            
            g = f_ents.add_group
            g.name = intersected ? "Truss (Cut for Dormer)" : "Truss"
            g.material = mat_framing
            
            # Bottom chord
            draw_box.call(g.entities, -span/2.0, 0, 0, span, w_member, thickness, "Bottom Chord", mat_framing)
            
            # Left top chord
            unless cuts_left
              g_ltc = g.entities.add_group
              g_ltc.name = "Top Chord Left"
              g_ltc.material = mat_framing
              draw_box.call(g_ltc.entities, -top_chord_length/2.0, -w_member/2.0, 0, top_chord_length, w_member, thickness, "Top Chord Left", mat_framing)
              trans_ltc = Geom::Transformation.new([tc_left_cx, tc_cy, 0])
              rot_ltc = Geom::Transformation.rotation([0,0,0], [0,0,1], theta)
              g_ltc.transform!(trans_ltc * rot_ltc)
            end
            
            # Right top chord
            unless cuts_right
              g_rtc = g.entities.add_group
              g_rtc.name = "Top Chord Right"
              g_rtc.material = mat_framing
              draw_box.call(g_rtc.entities, -top_chord_length/2.0, -w_member/2.0, 0, top_chord_length, w_member, thickness, "Top Chord Right", mat_framing)
              trans_rtc = Geom::Transformation.new([tc_right_cx, tc_cy, 0])
              rot_rtc = Geom::Transformation.rotation([0,0,0], [0,0,1], -theta)
              g_rtc.transform!(trans_rtc * rot_rtc)
            end
            
            # Webs
            webs = [
              [[0, w_member/2.0], [-span/4.0, get_top_chord_y.call(-span/4.0)]],
              [[0, w_member/2.0], [span/4.0, get_top_chord_y.call(span/4.0)]],
              [[-span/3.0, w_member/2.0], [-span/4.0, get_top_chord_y.call(-span/4.0)]],
              [[span/3.0, w_member/2.0], [span/4.0, get_top_chord_y.call(span/4.0)]]
            ]
            
            webs.each_with_index do |web, wi|
              mid_x = (web[0][0] + web[1][0]) / 2.0
              next if cuts_left && mid_x < 0
              next if cuts_right && mid_x > 0

              p1 = web[0]
              p2 = web[1]
              dx = p2[0] - p1[0]
              dy = p2[1] - p1[1]
              len = Math.sqrt(dx*dx + dy*dy)
              angle = Math.atan2(dy, dx)
              cx = (p1[0] + p2[0]) / 2.0
              cy = (p1[1] + p2[1]) / 2.0
              
              g_web = g.entities.add_group
              g_web.name = "Web #{wi+1}"
              g_web.material = mat_framing
              draw_box.call(g_web.entities, -len/2.0, -w_member/2.0, 0, len, w_member, thickness, "Web", mat_framing)
              trans_web = Geom::Transformation.new([cx, cy, 0])
              rot_web = Geom::Transformation.rotation([0,0,0], [0,0,1], angle)
              g_web.transform!(trans_web * rot_web)
            end
            
            # Position the entire truss
            trans_truss = Geom::Transformation.new([tx + thickness/2.0, rz + d/2.0, y])
            rot_truss = Geom::Transformation.rotation([0,0,0], [0,0,1], Math::PI/2.0)
            rot_truss_x = Geom::Transformation.rotation([0,0,0], [1,0,0], Math::PI/2.0)
            g.transform!(trans_truss * rot_truss * rot_truss_x)
          end
        else
          num_trusses = (d / run[:spacing_in]).floor + 1
          num_trusses.times do |j|
            tz = rz + j * run[:spacing_in] - thickness / 2.0
            tz_world = tz + thickness / 2.0
            
            # Check dormer intersection
            intersected = dormers.find do |dorm|
              dl = dorm[:rotation] == 0 ? dorm[:depth_in] : dorm[:width_in]
              (tz_world >= dorm[:y_in] - dl/2.0) && (tz_world <= dorm[:y_in] + dl/2.0)
            end
            
            cuts_left = false
            cuts_right = false
            if intersected
              if intersected[:x_in] < rx + w/2.0
                cuts_left = true
              else
                cuts_right = true
              end
            end
            
            g = f_ents.add_group
            g.name = intersected ? "Truss (Cut for Dormer)" : "Truss"
            g.material = mat_framing
            
            # Bottom chord
            draw_box.call(g.entities, -span/2.0, 0, 0, span, w_member, thickness, "Bottom Chord", mat_framing)
            
            # Left top chord
            unless cuts_left
              g_ltc = g.entities.add_group
              g_ltc.name = "Top Chord Left"
              g_ltc.material = mat_framing
              draw_box.call(g_ltc.entities, -top_chord_length/2.0, -w_member/2.0, 0, top_chord_length, w_member, thickness, "Top Chord Left", mat_framing)
              trans_ltc = Geom::Transformation.new([tc_left_cx, tc_cy, 0])
              rot_ltc = Geom::Transformation.rotation([0,0,0], [0,0,1], theta)
              g_ltc.transform!(trans_ltc * rot_ltc)
            end
            
            # Right top chord
            unless cuts_right
              g_rtc = g.entities.add_group
              g_rtc.name = "Top Chord Right"
              g_rtc.material = mat_framing
              draw_box.call(g_rtc.entities, -top_chord_length/2.0, -w_member/2.0, 0, top_chord_length, w_member, thickness, "Top Chord Right", mat_framing)
              trans_rtc = Geom::Transformation.new([tc_right_cx, tc_cy, 0])
              rot_rtc = Geom::Transformation.rotation([0,0,0], [0,0,1], -theta)
              g_rtc.transform!(trans_rtc * rot_rtc)
            end
            
            # Webs
            webs = [
              [[0, w_member/2.0], [-span/4.0, get_top_chord_y.call(-span/4.0)]],
              [[0, w_member/2.0], [span/4.0, get_top_chord_y.call(span/4.0)]],
              [[-span/3.0, w_member/2.0], [-span/4.0, get_top_chord_y.call(-span/4.0)]],
              [[span/3.0, w_member/2.0], [span/4.0, get_top_chord_y.call(span/4.0)]]
            ]
            
            webs.each_with_index do |web, wi|
              mid_x = (web[0][0] + web[1][0]) / 2.0
              next if cuts_left && mid_x < 0
              next if cuts_right && mid_x > 0

              p1 = web[0]
              p2 = web[1]
              dx = p2[0] - p1[0]
              dy = p2[1] - p1[1]
              len = Math.sqrt(dx*dx + dy*dy)
              angle = Math.atan2(dy, dx)
              cx = (p1[0] + p2[0]) / 2.0
              cy = (p1[1] + p2[1]) / 2.0
              
              g_web = g.entities.add_group
              g_web.name = "Web #{wi+1}"
              g_web.material = mat_framing
              draw_box.call(g_web.entities, -len/2.0, -w_member/2.0, 0, len, w_member, thickness, "Web", mat_framing)
              trans_web = Geom::Transformation.new([cx, cy, 0])
              rot_web = Geom::Transformation.rotation([0,0,0], [0,0,1], angle)
              g_web.transform!(trans_web * rot_web)
            end
            
            # Position the entire truss
            trans_truss = Geom::Transformation.new([rx + w/2.0, tz + thickness/2.0, y])
            rot_truss_x = Geom::Transformation.rotation([0,0,0], [1,0,0], Math::PI/2.0)
            g.transform!(trans_truss * rot_truss_x)
          end
        end
      end
    end
`}
  end

  # --- DORMERS GENERATION ---
  if dormers.length > 0
    puts "Generating Dormers..."
    dormers.each do |d|
      w = d[:rotation] == 0 ? d[:width_in] : d[:depth_in]
      l = d[:rotation] == 0 ? d[:depth_in] : d[:width_in]
      
      pitch = d[:pitch] || 6.0
      overhang = d[:overhang_in] || 12.0
      fascia = d[:fascia_in] || 0.0
      wall_h = d[:wall_height_in] || 48.0

      rx = d[:x_in] - w / 2.0
      ry = d[:y_in] - l / 2.0
      
      z_base = wall_height_in + wall_h
      
      g = f_ents.add_group
      g.name = "Dormer Volume"
      g_ents = g.entities
      mat_dormer = get_material.call("Dormer", "#3b82f6")
      
      # Base walls as a solid box
      draw_box.call(g_ents, rx, ry, wall_height_in, w, l, wall_h, "Dormer Base", mat_dormer)
      
      # Roof as a solid gable pushpull
      g_roof = g_ents.add_group
      g_roof.name = "Dormer Roof"
      g_roof.material = mat_dormer

      eave_drop = overhang * (pitch / 12.0)
      
      if d[:rotation] == 0
        ridge_h_val = (w / 2.0) * (pitch / 12.0) + eave_drop
        
        pts = [
          [rx - overhang, ry - overhang, z_base - eave_drop - fascia],
          [rx + w + overhang, ry - overhang, z_base - eave_drop - fascia],
          [rx + w + overhang, ry - overhang, z_base - eave_drop],
          [rx + w / 2.0, ry - overhang, z_base + ridge_h_val - eave_drop],
          [rx - overhang, ry - overhang, z_base - eave_drop]
        ]
        begin
          face = g_roof.entities.add_face(pts)
          dist = face.normal.y > 0 ? (l + 2 * overhang) : -(l + 2 * overhang)
          face.pushpull(dist)
        rescue => e
          puts "Failed to draw Dormer roof: #{e.message}"
        end
      else
        ridge_h_val = (l / 2.0) * (pitch / 12.0) + eave_drop
        
        pts = [
          [rx - overhang, ry - overhang, z_base - eave_drop - fascia],
          [rx - overhang, ry + l + overhang, z_base - eave_drop - fascia],
          [rx - overhang, ry + l + overhang, z_base - eave_drop],
          [rx - overhang, ry + l / 2.0, z_base + ridge_h_val - eave_drop],
          [rx - overhang, ry - overhang, z_base - eave_drop]
        ]
        begin
          face = g_roof.entities.add_face(pts)
          dist = face.normal.x > 0 ? (w + 2 * overhang) : -(w + 2 * overhang)
          face.pushpull(dist)
        rescue => e
          puts "Failed to draw Dormer roof: #{e.message}"
        end
      end
    end
  end
${nt}
${st}
${it}
  # --- FINAL ORIENTATION ADJUSTMENT ---
  # Apply once, AFTER all shell children exist (roof, dormers, stairs, cabinets, trim).
  # Sketch Studio transforms existing geometry eagerly; later children do not
  # inherit an earlier group transform. Keep the whole house in one orientation.
  # Flip Y so the bottom of the plan (front of house) is at Y=0 in SketchUp.
  if total_length > 0
    flip_trans = Geom::Transformation.scaling(1, -1, 1)
    move_trans = Geom::Transformation.new([0, total_length, 0])
    shell_group.transform!(move_trans * flip_trans)
  end

  model.commit_operation
  puts "Generation of ${$e} Completed Successfully!"
rescue => e
  model.abort_operation
  puts "Error generating ${$e}: #{e.message}"
  puts e.backtrace.join("
")
end
`};export{ys as A,fs as B,Ws as C,Xe as D,Gs as E,Es as F,Ee as R,It as a,Is as b,ks as c,xs as d,zs as e,Ye as f,bt as g,dt as h,fe as i,Ds as j,Ls as k,Ss as l,vs as m,Ps as n,Ms as o,zt as p,vt as q,Hs as r,Os as s,cs as t,As as u,Ue as v,Ns as w,Cs as x,Js as y,Be as z};
