import{f as at,w as Vn,a as qn,b as xe,d as Ee,p as le,c as ye,r as Pe,e as Un,g as Kn,s as rt,h as Xn,v as Yn,i as Zn,t as lt,j as Qn,k as ei,l as De,m as _t,n as dt,o as ht,q as ct,u as ft,x as ti,y as ni,z as E,A as ii,B as oi,C as si,D as ai,E as ri}from"./plan-editor-DVfEfF4b.js";import"./three-webgl-BIv9uqZm.js";import{y as li,fg as _i}from"./three-core-BgsLHkUh.js";const ot={L:"Light",S:"Switch",R:"Receptacle",A:"Appliance power",B:"Panel",FAN:"Ceiling fan",SD:"Smoke alarm",CO:"CO alarm",EX:"Exhaust",V:"Air grille",EL:"Exterior light",NET:"Network",TV:"Television",CAM:"Camera",DB:"Doorbell",GEN:"Generator",PV:"Solar",EV:"EV charger",AH:"Air handler",FU:"Furnace",HP:"Heat pump",AC:"Condenser",SA:"Supply register",RA:"Return grille",TS:"Thermostat",EF:"Bath exhaust",RH:"Range hood exhaust",DV:"Dryer vent",OD:"Outdoor termination",JT:"Duct junction",WH:"Water heater",HB:"Hose bib",SV:"Shutoff",VT:"Vent",GM:"Gas meter",GA:"Gas appliance",ST:"Stack",CW:"Cold inlet",HW:"Hot branch",KS:"Kitchen sink",DW:"Dishwasher",WC:"Toilet",SH:"Shower",VS:"Vanity",TB:"Tub",WM:"Washer",FD:"Floor drain",J:"Branch reference"},di=e=>["L","S","R","A","B","FAN","SD","CO","EX","V","EL","NET","TV","CAM","DB","GEN","PV","EV"].includes(e)?"E":["AH","FU","HP","AC","SA","RA","TS","EF","RH","DV","OD","JT"].includes(e)?"M":"P",st=e=>Math.abs(e.slice(1).reduce((r,[n,i],_)=>r+e[_][0]*i-e[_][1]*n,0))/2;function de(e,r){let n=!1;for(const i of r)for(let _=1;_<i.length;_++){const[c,a]=i[_-1],[d,l]=i[_];a>e.y!=l>e.y&&e.x<c+(d-c)*(e.y-a)/(l-a)&&(n=!n)}return n}function hi(e,r){const n={x:(r.left+r.right)/2,y:(r.top+r.bottom)/2};if(de(n,e))return n;const i=[...new Set(e.flat().map(a=>a[1]))].sort((a,d)=>a-d);let _=-1,c=n;for(let a=1;a<i.length;a++){const d=(i[a-1]+i[a])/2,l=[];for(const h of e)for(let o=1;o<h.length;o++){const[p,f]=h[o-1],[w,y]=h[o];f>d!=y>d&&l.push(p+(w-p)*(d-f)/(y-f))}l.sort((h,o)=>h-o);for(let h=1;h<l.length;h+=2){const o=(l[h]-l[h-1])*(i[a]-i[a-1]);o>_&&(_=o,c={x:(l[h]+l[h-1])/2,y:d})}}return c}function ci(e){const r=(st(e[0])-e.slice(1).reduce((c,a)=>c+st(a),0))/144,n=Ee(e[0].map(([c,a])=>({x:c,y:a}))),i=hi(e,n),_=Math.abs((n.right-n.left)*(n.bottom-n.top)-r*144)<.01;return{polygon:e,bounds:n,center:i,rectangular:_,area:r}}const Ge=[["Living room",6,6,213.8,189.8],["Dining",218.3,6,357.8,189.8],["Entry / utility",362.3,6,450,189.8],["Bedroom 1",6,194.3,141.8,333.8],["Hall",146.3,194.3,213.8,474],["Kitchen",218.3,194.3,357.8,357.8],["Bath",362.3,194.3,450,285.8],["Laundry",362.3,290.3,450,357.8],["Bedroom 2",6,338.3,141.8,474],["Flex / office",218.3,362.3,450,474]];function fi(e,r,n){if(r!==0||!n||e.length!==Ge.length)return[];const i=(a,d)=>Math.abs(n.right-n.left-a)<.1&&Math.abs(n.bottom-n.top-d)<.1;if(!i(456,480)&&!i(462,486))return[];const _=i(456,480)?Ge:Ge.map(([a,d,l,h,o])=>[a,d===6?6:d+3.2,l===6?6:l+3.2,h===450?456:h+3.2,o===474?480:o+3.2]),c=e.map(({bounds:a,rectangular:d})=>{var l;return d?(l=_.find(([,h,o,p,f])=>Math.abs(a.left-n.left-h)<.1&&Math.abs(a.top-n.top-o)<.1&&Math.abs(a.right-n.left-p)<.1&&Math.abs(a.bottom-n.top-f)<.1))==null?void 0:l[0]:void 0});return c.every(Boolean)&&new Set(c).size===e.length?c:[]}function Ri(e,r,n){const i=Object.fromEntries(Object.entries((e==null?void 0:e.names)??{}).filter(([,_])=>_.floor!==r.floor||!de(_.anchor,r.polygon)));return n&&(i[r.id]={name:n,anchor:r.center,floor:r.floor}),{...e,names:i}}function Ae(e,r,n){var p;if(!r.walls.length)return[];const i=le.union(r.walls.map(f=>ye(f.outline))),_=i.flatMap(f=>f.slice(1).map(w=>[w]));if(!_.length)return[];const c=(e.planVoids??[]).filter(f=>(f.floorIndex??0)===r.index&&f.w>0&&f.h>0&&[f.x,f.y,f.w,f.h].every(Number.isFinite)).map(f=>ye(Pe(f.x,f.y,f.w,f.h))),a=le.difference(le.union(_),i,...c),d=Object.values(((p=e.drawingEdits)==null?void 0:p.names)??{}).filter(f=>f.floor===r.index),l=(e.assets??[]).filter(f=>(f.floorIndex??0)===r.index),h=a.flatMap(f=>{const w=ci(f);if(w.area<1)return[];const{center:y}=w,x=d.filter(g=>de(g.anchor,f)),s=x.length===1?x[0].name.trim():"",b=[r.index,y.x,y.y].join(":");return[{floor:r.index,id:b,name:s,...w}]}).sort((f,w)=>f.bounds.top-w.bounds.top||f.bounds.left-w.bounds.left),o=fi(h,r.index,n);return h.map((f,w)=>{const y=l.filter(s=>de(s,f.polygon)),x=y.some(s=>s.category==="bathroom")?"Bath":y.some(s=>s.category==="kitchen")?"Kitchen":"";return{...f,name:f.name||o[w]||x||"Room "+(w+1)}})}const pi={"kitchen-sink":"KS",dishwasher:"DW",toilet:"WC",shower:"SH","vanity-sink":"VS",bathtub:"TB",tub:"TB",washer:"WM","washing-machine":"WM"},gi=["refrigerator","dishwasher","stove","cab-range-hood","washer","washing-machine","dryer","oven","microwave"];function ui(e,r,n,i){const _=[];if(i==="E")for(const c of n){const{left:a,top:d,right:l,bottom:h}=c.bounds,o="L"+c.id;_.push({...c.center,id:o,code:"L"});const p=r.openings.filter(s=>s.mark.kind==="Door").filter(({mark:{position:s}})=>s.x>=a-9&&s.x<=l+9&&s.y>=d-9&&s.y<=h+9).sort((s,b)=>s.offset-b.offset)[0],f=[];for(const s of[.22,.5,.78]){const b=a+(l-a)*s,g=d+(h-d)*s;f.push({x:a+11,y:g},{x:l-11,y:g},{x:b,y:d+11},{x:b,y:h-11})}const w=(s,b)=>Math.hypot(s.x-b.x,s.y-b.y),y=f.filter(s=>de(s,c.polygon)&&w(s,c.center)>24&&!r.openings.some(b=>w(b.mark.position,s)<b.mark.width/2+10)&&!(e.assets??[]).some(b=>(b.floorIndex??0)===r.index&&w(b,s)<24));p&&y.sort((s,b)=>w(p.mark.position,s)-w(p.mark.position,b)),y[0]&&_.push({...y[0],code:"S",id:"S"+c.id,link:o});const x=y.find(s=>w(s,y[0])>34);x&&_.push({...x,code:"R",id:"R"+c.id})}for(const[c,a]of(e.assets??[]).entries()){if((a.floorIndex??0)!==r.index||!Number.isFinite(a.x)||!Number.isFinite(a.y))continue;const d=i==="P"?pi[a.type]:gi.includes(a.type)?"A":void 0;if(!d)continue;const l=_.find(h=>h.code===d&&Math.hypot(h.x-a.x,h.y-a.y)<18);if(l){l.source=[l.source,a.name].filter(Boolean).join(" / ");continue}_.push({code:d,x:a.x,y:a.y,id:i+":"+(a.id??c),source:a.name})}if(i==="P"&&_.length>1){const c=_.map(h=>h.x),a=_.map(h=>h.y),d={id:"branch",code:"J",x:(Math.min(...c)+Math.max(...c))/2,y:Math.max(...a)+28};n.find(h=>de(d,h.polygon))||(d.y=(Math.min(...a)+Math.max(...a))/2),_.every(h=>Math.hypot(h.x-d.x,h.y-d.y)>20)&&(_.forEach(h=>{h.link=d.id}),_.push(d))}return _}function Mi(e,r,n){var a,d;const i=at(e),_=[],c=[];for(const l of r){const h=n.find(x=>x.index===l.floor);if(!h){_.push(l);continue}const o=h.index,p=o+1,f=Ae(e,h,l.overall),w=h.walls.map((x,s)=>{var W;const b=Vn(e,x,i[o]),g=h.openings.filter($=>$.wall===x),F=[.5,.25,.75,.15,.85].map($=>$*x.length).find($=>g.every(u=>Math.abs(u.offset+u.mark.width/2-$)>u.mark.width/2+9))??x.length/2;return{tag:"F"+(s+1),frameKey:x.frameKey,span:x.length,height:b.top-b.base,depth:x.thickness,exterior:!!x.exterior,position:qn(x,F),openings:g,finish:x.exterior?((W=e.wallFinishes)==null?void 0:W[x.id??-1])??"unspecified":e.interiorFinish??"unspecified"}});c.push({floor:o,rooms:f,walls:w,plan:l}),_.push({...l,rooms:f});const y={floor:o,bounds:l.bounds,enclosedBays:[],openings:[],paths:l.paths.filter(x=>!["CUT","SECTION","SWING","OVERHEAD"].includes(x.layer))};_.push({...y,number:"S"+(301+o),title:"Wall framing · Floor "+p,paths:y.paths.filter(x=>x.layer!=="FIXTURE"),wallTags:w.map(({tag:x,position:s})=>({tag:x,position:s})),notes:[`F tags identify wall runs on S${401+o}. See A501 for assembly diagrams.`,`Stud face ${xe(e.studThickness)} at ${xe(e.studSpacing)} on center. Top plates: ${e.topPlates}. Bottom plates: ${e.bottomPlates}.`,`Headers: ${e.headerType}, ${xe(e.headerHeight)} deep. Verify spans, bearing and supports.`],legend:{title:"WALL RUNS    /    MODEL",rows:w.map(x=>`${x.tag}    ${x.exterior?"EXT":"INT"}    ${xe(x.span)}    H ${xe(x.height)}`)}});for(const x of["E","P"]){const s=x+(101+o),b=x==="E",g=(d=(a=e.drawingEdits)==null?void 0:a.points)==null?void 0:d[s],k=(g??ui(e,h,f,x)).filter(u=>Number.isFinite(u.x)&&Number.isFinite(u.y)&&Object.hasOwn(ot,u.code)&&di(u.code)===x),F=[...new Set(k.map(u=>u.code))].map(u=>`${u}    ${ot[u]}    (${k.filter(I=>I.code===u).length})`),W=b?["Dashed links show switching intent.","A = appliance connection location."]:["KS, VS, SH, TB, WM = hot / cold + waste","WC = cold + waste. FD = drain.","DW = supply + waste. Check appliance.","Dashed links show fixture groups."],$=k.flatMap(u=>u.via?[u,u.via]:[u]);_.push({...y,number:s,services:k,placementBounds:l.overall&&{left:l.overall.left-40,right:l.overall.right+40,top:l.overall.top-40,bottom:l.overall.bottom+40},bounds:Ee([...$,{x:l.bounds.left,y:l.bounds.top},{x:l.bounds.right,y:l.bounds.bottom}]),title:(b?"Electrical":"Plumbing")+" layout · Floor "+p,notes:[g?"Edited coordination layout. Recheck after model changes.":"Proposed locations for review. Edit in Rooms and utilities.",...k.length?[]:["No connections identified. Place symbols before issuing."],b?"Confirm devices, circuits, loads and wiring with the electrical designer.":"Confirm supply, drains, vents and equipment with the plumbing designer.","Links are schematic. No routing or sizing is specified."],legend:{title:"SYMBOLS    /    PROPOSED",rows:[...F,...W,...k.filter(u=>u.source).map(u=>u.code+"    "+u.source)]}})}}return{plans:_,groups:c}}function pt(e){const r=[0,0,0];for(let i=1;i+1<e.length;i++){const _=e[i].map((a,d)=>a-e[0][d]),c=e[i+1].map((a,d)=>a-e[0][d]);r[0]+=_[1]*c[2]-_[2]*c[1],r[1]+=_[2]*c[0]-_[0]*c[2],r[2]+=_[0]*c[1]-_[1]*c[0]}const n=Math.hypot(...r)/288;return Number.isFinite(n)?n:0}function je(e){return/^(truss-shell-|roof-)/.test(e)&&/-(slope(?:-[a-z]+)?|hip-[a-z]+|top)$/.test(e)}function wi(e,r,n){const i={};return e.forEach((_,c)=>{if(_.type!=="Solid Shell")return;const a=_.bearingHeightIn??n,d=(l,h)=>{const o=`truss-shell-${_.id}-${l}`;i[o]={areaSqFt:h.reduce((p,f)=>p+pt(f),0),covering:je(o),label:`${_.roofSectionLabel||`Roof section ${c+1}`} · ${l.replaceAll("-"," ")}`}};if(_.customCorners){const l=(_.rotation===0?_.lengthFt:_.spanFt)*12,h=(_.rotation===0?_.spanFt:_.lengthFt)*12,o=_.x-l/2,p=_.y-h/2,f=_.customCorners,w=_.overhangIn??12,y=w*_.pitch/12,x=_.spanFt*_.pitch/2,s=(_.ridgeRatio??50)/100,b=[o+f.nw.dx,p+f.nw.dy],g=[o+l+f.ne.dx,p+f.ne.dy],k=[o+f.sw.dx,p+h+f.sw.dy],F=[o+l+f.se.dx,p+h+f.se.dy],W=[b[0]-w,a-y,b[1]-w],$=[g[0]+w,a-y,g[1]-w],u=[k[0]-w,a-y,k[1]+w],I=[F[0]+w,a-y,F[1]+w],j=[b[0]+(k[0]-b[0])*s,a+x,b[1]+(k[1]-b[1])*s],G=[g[0]+(F[0]-g[0])*s,a+x,g[1]+(F[1]-g[1])*s];d("slope-left",[[W,j,G,$]]),d("slope-right",[[u,I,G,j]]),Math.abs(W[2]-u[2])>1&&d("end-front",[[W,u,j]]),Math.abs($[2]-I[2])>1&&d("end-back",[[$,I,G]]),d("underside",[[W,$,I,u]]);return}for(const{face:l,pieces:h}of lt(_,e,r,n))d(l.type,h)}),i}const Ce={"asphalt-3tab":{costKey:"asphalt3Tab",name:"Asphalt Shingles 3-Tab"},"architectural-shingles":{costKey:"architecturalShingles",name:"Architectural Shingles"},"metal-standing-seam":{costKey:"metalStandingSeam",name:"Metal Roofing (Standing Seam)"},"clay-tile":{costKey:"clayTile",name:"Clay Tile"},slate:{costKey:"slateTile",name:"Slate"},"wood-shakes":{costKey:"woodShakes",name:"Cedar Shingles / Wood Shakes"},"tpo-membrane":{costKey:"tpoMembrane",name:"TPO / Flat Membrane"},"roof-paint":{costKey:"roofPaint",name:"Roof Paint (Elastomeric)"}};function mi(e,r=""){const n=Qn(e);if(n)return n.finishType;let i=e.toLowerCase();try{i=decodeURIComponent(i).toLowerCase()}catch{}if(je(r)){if(/cedar|shake|wood.*shingle|shingle.*wood/.test(i))return"wood-shakes";if(/architectural|laminated/.test(i))return"architectural-shingles";if(/asphalt|3.?tab|shingle/.test(i))return"asphalt-3tab";if(/metal|steel|corrugated|standing.?seam/.test(i))return"metal-standing-seam";if(/slate/.test(i))return"slate";if(/tile|terra.?cotta/.test(i))return"clay-tile";if(/tpo|membrane/.test(i))return"tpo-membrane";if(/paint|coat/.test(i))return"roof-paint"}return/brick/.test(i)?"brick":/stucco|plaster/.test(i)?"stucco":/vinyl/.test(i)?"vinyl-siding":/hardie|fiber.?cement|cement.?board/.test(i)?"hardie-board":/wood|siding|cedar|plank|clapboard|shingle|shake|decking|timber|lumber|lap/.test(i)?"wood-siding":/metal|steel|corrugated|standing.?seam/.test(i)?"metal-standing-seam":/stone|slate|limestone|granite|fieldstone/.test(i)?"stone-veneer":/tile|ceramic|porcelain|terra.?cotta/.test(i)?"tile":/paint|coat/.test(i)?"paint":/concrete|cmu|block/.test(i)?"concrete":"custom-texture"}function xi(e,r,n=0){const i=wi(e.trussRuns||[],e.roofGroups||[],e.wallHeightFt*12+e.wallHeightInches),_={},c={},a=(h,o)=>{Ce[h]&&o>0&&(c[h]=(c[h]||0)+o)};let d=0;for(const[h,o]of Object.entries(e.paintedSurfaces||{})){const p=i[h];if(h.startsWith("truss-shell-")&&!p)continue;const f=(p==null?void 0:p.areaSqFt)??(Number.isFinite(o.areaSqFt)?Math.max(0,o.areaSqFt):0),w=je(h)?mi(o.url,h):o.finishType,y=Ce[w]?w:o.finishType;_[h]={...o,areaSqFt:f,finishType:y},je(h)&&(a(y,f),p||(d+=f))}for(const[h,o]of Object.entries(i))o.covering&&!_[h]&&a(e.roofFinish,o.areaSqFt);a(e.roofFinish,Math.max(0,n-d));const l=Object.entries(c).map(([h,o])=>{const{costKey:p,name:f}=Ce[h],w=Math.ceil(o-1e-8),y=r[p];return{finish:h,costKey:p,category:"Surface Finishes",name:f,quantity:w,unit:"sqft",unitCost:y,totalCost:w*y}});return{surfaces:i,paintedSurfaces:_,items:l}}function yi(e,r){return r.some(n=>{if(n.type!=="Solid Shell"||(n.floorIndex??0)!==(e.floorIndex??0))return!1;const i=(n.rotation===0?n.lengthFt:n.spanFt)*6,_=(n.rotation===0?n.spanFt:n.lengthFt)*6;return Math.abs(e.x-n.x)<i&&Math.abs(e.y-n.y)<_})}function Li(e,r){var d;let n=0,i=0;const _=e.trussSpacing>0?e.trussSpacing:24;if(e.roofParts.length){const l=e.roofOverhangIn/6;i=(e.widthFt+l)*(e.lengthFt+l)*Math.hypot(1,e.roofPitch/12),n=Math.ceil(e.lengthFt*12/_)+1}for(const l of e.trussRuns){if(!(l.lengthFt>0&&l.spanFt>0))continue;const h=l.spacingIn>0?l.spacingIn:_,o=Un(l,e.framingEdits,{runs:e.trussRuns,groups:e.roofGroups??[],defaultHeight:e.wallHeightFt*12+e.wallHeightInches}),p=(((d=e.framingEdits)==null?void 0:d[Kn(l)])||(o==null?void 0:o.joined))&&o;if(l.type==="Solid Shell"&&l.framingMode==="trusses"&&!l.shape){const f=rt(l);if(p)n+=p.members.reduce((w,y)=>w+(y.kind==="Girder truss"?2:1),0);else if(f)for(const w of Xn(f,h))n+=w.kind==="girder"?2:1}else{if(l.type==="Solid Shell"&&l.profile)continue;if(l.type==="Solid Shell"){const[f,w]=(l.rotation===0?[l.lengthFt,l.spanFt]:[l.spanFt,l.lengthFt]).map(y=>y*12);n+=Math.ceil((Yn(l.shape)&&!l.customCorners?Zn({corners:l.shape,cx:l.x,cy:l.y,w:f,h:w,rotation:l.rotation}):l.lengthFt*12)/h)+1}else if(n+=((p==null?void 0:p.members.length)??Math.floor(l.lengthFt*12/h)+1)*Math.max(1,l.plies||1),l.hasPlywood||!yi(l,e.trussRuns)){const f=(l.overhangIn??0)/6;i+=(l.spanFt+f)*(l.lengthFt+f)*Math.hypot(1,l.pitch/12)}}}const c=xi(e,r,i),a=Object.values(c.surfaces).reduce((l,h)=>l+(h.covering?h.areaSqFt:0),i);return{finishes:c,trusses:n,sheets:Math.ceil(a/32-1e-9),rolls:Math.ceil(a/400-1e-9)}}function bi(e){if(!ei(e))return{count:0,maxCount:0,parts:[]};const r=De(e.type).cabinet,{w:n,d:i,h:_,bottom:c}=_t(e),a=e.scale||1,{kick:d,drawerH:l}=dt(e),h=_-d,o=Math.min(.75*a,n/8,i/8,h/8),p=c+d+o;let f=c+_-Math.max(o,l);if(r.sinkBase){const I=ht({...e,sinkBowl:!0}).parts.find(j=>j.name==="Sink Bowl Bottom");I&&(f=Math.min(f,I.z-.25*a))}const w=Math.max(0,f-p),y=Math.min(a,_/8),x=Math.max(0,Math.min(12,Math.floor((w-y)/(o+y)))),s=Number.isFinite(e.cabinetShelfCount)?Math.max(0,Math.min(x,Math.floor(e.cabinetShelfCount))):0,b=-n/2+o,g=n/2-o,k=-i/2+o,F=i/2-Math.min(a,i/8),W=r.corner?ct(n-2*o,i-2*o):[{x:b,y:k},{x:g,y:k},{x:g,y:F},{x:b,y:F}],$=(w-s*o)/(s+1),u=Array.from({length:s},(I,j)=>({name:`Cabinet Shelf ${j+1}`,bottom:p+$+j*(o+$),thickness:o,footprint:W}));return{count:s,maxCount:x,parts:u}}const zi={flat:"Flat",vault:"Vaulted",shed:"Sloped",tray:"Tray",coffer:"Coffered"};function Gi(e,r){return{floor:e.floor,anchor:e.center,kind:"flat",base:r,rise:12,axis:"x",reverse:!1,ridge:50,inset:12,rows:3,columns:3,color:"#f3eee5"}}function Ci(e,r){var c;const{plans:n,floors:i}=ft(e),_=i.find(a=>a.index===r);return _?Ae(e,_,(c=n.find(a=>a.floor===r))==null?void 0:c.overall):[]}function gt(e,r){return(e.ceilings??[]).filter(n=>n.floor===r.floor&&de(n.anchor,r.polygon))}function Hi(e,r,n){const i=gt(e,r),_=(e.ceilings??[]).filter(c=>!i.includes(c));return n?[..._,{...n,floor:r.floor,anchor:r.center}]:_}function ut(e,r){const n=e.map(_=>_.slice(0,-1).map(([c,a])=>new li(c,a))),i=n.flat();return _i.triangulateShape(n[0],n.slice(1)).map(_=>_.map(c=>{const{x:a,y:d}=i[c];return[a,r(a,d),d]}))}function Ii(e,r){const{left:n,right:i,top:_,bottom:c}=e.bounds,a=i-n,d=c-_,{base:l,rise:h,kind:o}=r,p=o==="flat"?l:l+h,f=[],w=[],y=(b="")=>({faces:f,lines:w,high:p,error:b,area:f.reduce((g,k)=>g+pt(k),0)});if(!(l>0&&p<=600&&(o==="flat"||h>0)))return y("Enter positive heights up to 600 inches total.");const x=(b,g)=>f.push(...ut(b,g));function s(b,g){const k=[b[0],l,b[1]],F=[g[0],l,g[1]],W=[g[0],p,g[1]],$=[b[0],p,b[1]];f.push([k,F,W],[k,W,$])}if(o==="flat")x(e.polygon,()=>l);else if(o==="tray"||o==="coffer"){const b=o==="tray"?1:r.rows,g=o==="tray"?1:r.columns;if(![b,g].every(u=>Number.isInteger(u)&&u>=1&&u<=10))return y("Use 1 to 10 rows and columns.");const k=r.inset,F=(a-k)/g,W=(d-k)/b;if(!(k>0&&F>k+1&&W>k+1))return y("Reduce the border width or number of panels to fit this room.");const $=[];for(let u=0;u<g;u++)for(let I=0;I<b;I++){const j=ye(Pe(n+k+u*F,_+k+I*W,F-k,W-k));$.push(...le.intersection(e.polygon,j))}if(!$.length)return y("No panels fit inside this room.");for(const u of $){x(u,()=>p);for(const I of u){w.push(I.map(([j,G])=>({x:j,y:G})));for(let j=1;j<I.length;j++)s(I[j-1],I[j])}}for(const u of le.difference(e.polygon,...$))x(u,()=>l)}else{const b=r.axis==="x",g=b?a:d,k=(W,$)=>b?W-n:$-_,F=g*r.ridge/100;if(o==="shed")x(e.polygon,(W,$)=>l+h*(r.reverse?1-k(W,$)/g:k(W,$)/g));else{if(!(r.ridge>=5&&r.ridge<=95))return y("Place the ridge between 5% and 95% of the span.");const W=ye(Pe(n,_,b?F:a,b?d:F));for(const $ of le.intersection(e.polygon,W)){x($,(u,I)=>l+h*k(u,I)/F);for(const u of $)for(let I=1;I<u.length;I++){const j=u.slice(I-1,I+1);j.every(([G,C])=>Math.abs(k(G,C)-F)<.001)&&w.push(j.map(([G,C])=>({x:G,y:C})))}}for(const $ of le.difference(e.polygon,W))x($,(u,I)=>l+h*(g-k(u,I))/(g-F))}}return y()}function ki(e,r){const n=gt(e,r);if(n.length!==1)return;const i=n[0],_=Ii(r,i);if(_.error)return;const c=r.floor===0?e.wallHeightFt*12+e.wallHeightInches:e.upperFloorWallHeightFt*12+e.upperFloorWallHeightIn;return _.high>c&&_.faces.push(...vi(_.faces,c)),{..._,config:i,room:r}}function vi(e,r){const n=new Map;for(const _ of e)for(let c=0;c<_.length;c++){const a=_[c],d=_[(c+1)%_.length],l=[a,d].map(h=>h.map(o=>o.toFixed(5)).join(",")).sort().join("/");n.has(l)?n.delete(l):n.set(l,[a,d])}const i=[];for(const _ of n.values()){const[c,a]=_.sort((h,o)=>h[1]-o[1]);if(a[1]<=r||Math.hypot(c[0]-a[0],c[2]-a[2])<.001)continue;const d=c[1]<r?(r-c[1])/(a[1]-c[1]):0,l=[c[0]+d*(a[0]-c[0]),r,c[2]+d*(a[2]-c[2])];i.push([l,a,[a[0],r,a[2]]]),c[1]>r&&i.push([l,c,a])}return i}function ji(e,r){var i;if(!((i=e.ceilings)!=null&&i.length))return[];const n=at(e);return(r??ft(e).floors).flatMap(_=>Ae(e,_).flatMap(c=>{const a=ki(e,c);return a?[{...a,datum:n[_.index].height}]:[]}))}function Oi(e){return zi[e.kind]+" "+e.base+(e.kind==="flat"?"":"–"+Number((e.base+e.rise).toFixed(2)))+" in"}function Pi(e,r){return!r.length||e.length<3?[e]:le.difference(ye(e.map(([n,,i])=>({x:n,y:i}))),...r.map(n=>n.polygon)).flatMap(n=>ut(n,()=>e[0][1]))}function wt(e){var c,a;const r=[],n=e.trussRuns??[],i=n.filter(d=>d.type==="Solid Shell"&&!d.customCorners&&(d.rotation===0||d.rotation===90)&&[d.x,d.y,d.pitch,d.spanFt,d.lengthFt,d.overhangIn??12].every(Number.isFinite)&&d.spanFt>0&&d.lengthFt>0&&(d.overhangIn??12)>=0);return i.length!==n.length&&r.push("Custom-corner roofs and standalone trusses require separate detailing."),((c=e.dormers)!=null&&c.length||(a=e.roofParts)!=null&&a.length)&&r.push("Dormers and individual roof parts require separate detailing."),{roofs:i.map(d=>{const l=lt(d,i,e.roofGroups??[],ti(e.wallHeightFt,e.wallHeightInches)),h=(o,p)=>p.filter(f=>f.length>2&&f.every(w=>w.every(Number.isFinite))).map(f=>({type:o,points:f}));return{run:d,faces:l.flatMap(({face:o,pieces:p})=>h(o.type,p)),outlines:l.flatMap(({face:o,outlines:p})=>h(o.type,p))}}),warnings:r}}function Di(e,r=wt(e)){const{roofs:n,warnings:i}=r,_=[],c=[];for(const{run:a,outlines:d}of n){const l=d.filter(p=>/^(top|slope|hip)/.test(p.type)).map(p=>p.points.map(([f,,w])=>({x:f,y:w})));for(const p of l)_.push({layer:"ROOF",points:p,closed:!0});if(!l.length)continue;const h=rt(a);if(!h)continue;const o=ni([h]);for(const p of o.annotations.filter(f=>f.type==="pitch"))c.push({position:p.pos,text:p.text});for(const p of o.lines.filter(f=>f.type==="slope-arrow")){const{p1:f,p2:w}=p,y=Math.atan2(w.y-f.y,w.x-f.x),x=s=>({x:w.x-6*Math.cos(y+s),y:w.y-6*Math.sin(y+s)});_.push({layer:"ROOF",points:[f,w]},{layer:"ROOF",points:[x(.5),w,x(-.5)]})}}return _.length?{warnings:i,drawing:{number:"A201",title:"Roof plan",paths:_,openings:[],annotations:c,bounds:Ee(_.flatMap(({points:a})=>a))}}:{warnings:i}}const Je={doorCasing:!1,doorCasingIn:2.5,windowCasing:!1,windowCasingIn:2.5,exteriorTrim:!1,exteriorTrimIn:3.5,baseboard:!1,baseboardIn:3.25,crown:!1,crownIn:3.25,color:"#f5f4ef"},re=.75,He=.5625,Oe=.75;function Si(e){const{shape:r,widthIn:n,lengthIn:i,thicknessIn:_,lRightDepthIn:c,lBackWidthIn:a,uWallsIn:d,hLeftBarWidthIn:l,hRightBarWidthIn:h,hMiddleBarHeightIn:o,hMiddleBarOffsetIn:p,tTopWidthIn:f,tTopLengthIn:w,tStemWidthIn:y,tStemLengthIn:x}=e,s=_,b=[],g=(k,F,W,$,u,I,j)=>b.push({id:k,x:F,y:W,w:$,h:u,isHorizontal:I,thick:s,isExterior:!0,exteriorSide:j});if(r==="rectangle")g(1,0,0,n,s,!0,-1),g(3,0,i-s,n,s,!0,1),g(4,0,s,s,i-2*s,!1,-1),g(2,n-s,s,s,i-2*s,!1,1);else if(r==="l-shape")g(1,0,0,n,s,!0,-1),g(2,n-s,s,s,c-s,!1,1),g(3,a-s,c-s,n-a,s,!0,1),g(4,a-s,c,s,i-c-s,!1,1),g(5,0,i-s,a,s,!0,1),g(6,0,s,s,i-2*s,!1,-1);else if(r==="u-shape")g(1,0,0,d.w1,s,!0,-1),g(2,d.w1-s,s,s,d.w2-s,!1,1),g(3,d.w1-d.w3,d.w2-s,d.w3-s,s,!0,1),g(4,d.w1-d.w3,d.w2-d.w4,s,d.w4-s,!1,-1),g(5,d.w7-s,d.w2-d.w4-s,d.w5+2*s,s,!0,1),g(6,d.w7-s,d.w8-d.w6,s,d.w6-s,!1,1),g(7,0,d.w8-s,d.w7,s,!0,1),g(8,0,s,s,d.w8-2*s,!1,-1);else if(r==="h-shape")g(1,0,0,l,s,!0,-1),g(2,l-s,s,s,p-s,!1,1),g(3,l-s,p+o,s,i-(p+o)-s,!1,1),g(4,0,i-s,l,s,!0,1),g(5,0,s,s,i-2*s,!1,-1),g(6,l,p,n-l-h,s,!0,-1),g(7,l,p+o-s,n-l-h,s,!0,1),g(8,n-h,0,h,s,!0,-1),g(9,n-h,s,s,p-s,!1,-1),g(10,n-h,p+o,s,i-(p+o)-s,!1,-1),g(11,n-h,i-s,h,s,!0,1),g(12,n-s,s,s,i-2*s,!1,1);else if(r==="t-shape"){const k=(f-y)/2;g(1,0,0,f,s,!0,-1),g(2,f-s,s,s,w-2*s,!1,1),g(3,k+y,w-s,f-(k+y),s,!0,1),g(4,0,w-s,k,s,!0,1),g(5,0,s,s,w-2*s,!1,-1),g(6,k,w,s,x-s,!1,-1),g(7,k+y-s,w,s,x-s,!1,1),g(8,k,w+x-s,y,s,!0,1)}return b}function $i(e,r){const n=Si(e);return e.exteriorWalls.filter(i=>(i.floorIndex||0)===r).forEach(i=>{const _=i.xFt*12+i.xInches,c=i.yFt*12+i.yInches,a=i.lengthFt*12+i.lengthInches,d=i.orientation==="horizontal";let l=d?a:i.thicknessIn,h=d?i.thicknessIn:a,o=_,p=c;l<0&&(o+=l,l=Math.abs(l)),h<0&&(p+=h,h=Math.abs(h)),d?i.exteriorSide===1&&(p-=i.thicknessIn):i.exteriorSide===1&&(o-=i.thicknessIn),n.push({id:i.id,x:o,y:p,w:l,h,isHorizontal:d,thick:i.thicknessIn,isExterior:!0,exteriorSide:i.exteriorSide,heightOffsetIn:i.heightOffsetIn,wallHeightOverrideIn:i.wallHeightOverrideIn})}),e.interiorWalls.filter(i=>(i.floorIndex||0)===r).forEach(i=>{const _=i.xFt*12+i.xInches,c=i.yFt*12+i.yInches,a=i.lengthFt*12+i.lengthInches,d=i.thicknessIn||4.5,l=i.orientation==="horizontal";let h=l?a:d,o=l?d:a,p=_,f=c;h<0&&(p+=h,h=Math.abs(h)),o<0&&(f+=o,o=Math.abs(o)),n.push({id:i.id,x:p,y:f,w:h,h:o,isHorizontal:l,thick:d,isExterior:!1})}),n}function ve(e){return Math.max(e.w,e.d,e.h)}function Ti(e){const r=[],{trim:n}=e,i=n.doorCasing||n.windowCasing||n.exteriorTrim||n.baseboard||n.crown,_={casing:0,doorCasing:0,windowCasing:0,extTrim:0,baseboard:0,crown:0};if(!i)return{pieces:r,lf:_};const c=(a,d)=>{for(let l=a;l<r.length;l++)r[l].kind==="casing"&&(r[l].casingFor=d?"window":"door")};for(const a of e.stories){const d=$i(e,a.floorIndex),l=e.doors.filter(o=>(o.floorIndex||0)===a.floorIndex),h=e.windows.filter(o=>(o.floorIndex||0)===a.floorIndex);for(const o of d){const p=o.isHorizontal?o.w:o.h;if(p<=0)continue;const f=o.x+o.w/2,w=o.y+o.h/2;let y=a.floorIndex===0&&e.localBase?e.localBase(f,w,a):a.baseZ;y+=o.heightOffsetIn||0;const x=o.wallHeightOverrideIn&&o.wallHeightOverrideIn>0?o.wallHeightOverrideIn:a.wallHeightIn,s=l.filter(g=>g.wall===o.id),b=h.filter(g=>g.wall===o.id);for(const g of[-1,1]){const k=o.isExterior&&o.exteriorSide===g,F=(u,I,j,G,C,N)=>{if(o.isHorizontal){const B=g===1?o.y+o.h:o.y-C;return{x:o.x+u,y:B,z:j,w:I-u,d:C,h:G,kind:N}}return{x:g===1?o.x+o.w:o.x-C,y:o.y+u,z:j,w:C,d:I-u,h:G,kind:N}},W=(u,I,j,G,C,N,ee)=>{const B=r.length;r.push(F(u-ee,u,j,G,re,N)),r.push(F(I,I+ee,j,G,re,N)),r.push(F(u-ee,I+ee,j+G,ee,re,N)),C&&r.push(F(u-ee,I+ee,j-ee,ee,re,N)),c(B,C)},$=k&&n.exteriorTrim?"extTrim":null;if(s.forEach(u=>{const I=u.xFt*12+(u.xInches||0),j=I+(u.widthIn||36),G=u.heightIn||80;k?$&&W(I,j,y,G,!1,$,n.exteriorTrimIn):n.doorCasing&&W(I,j,y,G,!1,"casing",n.doorCasingIn)}),b.forEach(u=>{const I=u.xFt*12+(u.xInches||0),j=I+(u.widthIn||36),G=y+(u.sillHeightIn||36),C=u.heightIn||48;k?$&&W(I,j,G,C,!0,$,n.exteriorTrimIn):n.windowCasing&&W(I,j,G,C,!0,"casing",n.windowCasingIn)}),!k){if(n.baseboard){const u=n.doorCasing?n.doorCasingIn:0,I=s.map(C=>{const N=C.xFt*12+(C.xInches||0);return[N-u,N+(C.widthIn||36)+u]}).sort((C,N)=>C[0]-N[0]);let j=0;const G=[];for(const[C,N]of I)C>j&&G.push([j,Math.min(C,p)]),j=Math.max(j,N);j<p&&G.push([j,p]),G.forEach(([C,N],ee)=>{N-C>.5&&r.push(F(C,N,y,n.baseboardIn+ee%5*.004,He,"baseboard"))})}n.crown&&r.push(F(0,p,y+x-n.crownIn,n.crownIn+o.id*7%5*.004,Oe,"crown"))}}}(e.angledWalls||[]).filter(o=>(o.floorIndex||0)===a.floorIndex).forEach(o=>{const p=Math.hypot(o.bx-o.ax,o.by-o.ay);if(p<1)return;const f=(o.bx-o.ax)/p,w=(o.by-o.ay)/p,y=Math.atan2(w,f),x=-w,s=f,b=(o.ax+o.bx)/2,g=(o.ay+o.by)/2,k=o.face&&o.face.length?{x:o.face.reduce((B,A)=>B+A.x,0)/o.face.length,y:o.face.reduce((B,A)=>B+A.y,0)/o.face.length}:{x:b+x,y:g+s},F=(k.x-b)*x+(k.y-g)*s>0?-1:1,W=o.thicknessIn||e.thicknessIn,$=a.floorIndex===0&&e.localBase?e.localBase(b,g,a):a.baseZ,u=a.wallHeightIn,I=(B,A,V,Q,L,Y,ne)=>{r.push({x:o.ax+f*B+x*(F*A),y:o.ay+w*B+s*(F*A),z:L,w:V,d:Q,h:Y,kind:ne,angle:y})},j=(B,A,V,Q,L,Y,ne,he)=>{const Se=r.length;I(B-ne/2,he,ne,re,V,Q,Y),I(A+ne/2,he,ne,re,V,Q,Y),I((B+A)/2,he,A-B+2*ne,re,V+Q,ne,Y),L&&I((B+A)/2,he,A-B+2*ne,re,V-ne,ne,Y),c(Se,L)},G=W/2+re/2,C=-(W/2+re/2),N=l.filter(B=>B.wall===o.id),ee=h.filter(B=>B.wall===o.id);if(N.forEach(B=>{const A=B.xFt*12+(B.xInches||0),V=A+(B.widthIn||36),Q=B.heightIn||80;n.doorCasing&&j(A,V,$,Q,!1,"casing",n.doorCasingIn,G),n.exteriorTrim&&j(A,V,$,Q,!1,"extTrim",n.exteriorTrimIn,C)}),ee.forEach(B=>{const A=B.xFt*12+(B.xInches||0),V=A+(B.widthIn||36),Q=$+(B.sillHeightIn||36),L=B.heightIn||48;n.windowCasing&&j(A,V,Q,L,!0,"casing",n.windowCasingIn,G),n.exteriorTrim&&j(A,V,Q,L,!0,"extTrim",n.exteriorTrimIn,C)}),n.baseboard){const B=n.doorCasing?n.doorCasingIn:0,A=N.map(L=>{const Y=L.xFt*12+(L.xInches||0);return[Y-B,Y+(L.widthIn||36)+B]}).sort((L,Y)=>L[0]-Y[0]);let V=0;const Q=[];for(const[L,Y]of A)L>V&&Q.push([V,Math.min(L,p)]),V=Math.max(V,Y);V<p&&Q.push([V,p]),Q.forEach(([L,Y],ne)=>{Y-L>.5&&I((L+Y)/2,W/2+He/2,Y-L,He,$,n.baseboardIn+ne%5*.004,"baseboard")})}n.crown&&I(p/2,W/2+Oe/2,p,Oe,$+u-n.crownIn,n.crownIn+o.id*7%5*.004,"crown")})}for(const a of r)if(a.kind==="casing"){const d=ve(a)/12;_.casing+=d,_[a.casingFor==="window"?"windowCasing":"doorCasing"]+=d}else a.kind==="extTrim"?_.extTrim+=ve(a)/12:a.kind==="baseboard"?_.baseboard+=ve(a)/12:_.crown+=ve(a)/12;return{pieces:r,lf:_}}function mt(e,r){const n={...Je,...e.trim||{}},i=e.wallHeightFt*12+e.wallHeightInches,_=(e.upperFloorWallHeightFt||0)*12+(e.upperFloorWallHeightIn||0)||i,c=[{floorIndex:0,baseZ:r?r(0):0,wallHeightIn:i}];for(let a=0;a<(e.additionalStories||0);a++)c.push({floorIndex:a+1,baseZ:r?r(a+1):0,wallHeightIn:_});return Ti({trim:n,shape:e.shape,widthIn:e.widthFt*12+e.widthInches,lengthIn:e.lengthFt*12+e.lengthInches,thicknessIn:e.wallThicknessIn,lRightDepthIn:e.lRightDepthFt*12+e.lRightDepthInches,lBackWidthIn:e.lBackWidthFt*12+e.lBackWidthInches,uWallsIn:{w1:e.uWalls.w1*12+e.uWallsInches.w1,w2:e.uWalls.w2*12+e.uWallsInches.w2,w3:e.uWalls.w3*12+e.uWallsInches.w3,w4:e.uWalls.w4*12+e.uWallsInches.w4,w5:e.uWalls.w5*12+e.uWallsInches.w5,w6:e.uWalls.w6*12+e.uWallsInches.w6,w7:e.uWalls.w7*12+e.uWallsInches.w7,w8:e.uWalls.w8*12+e.uWallsInches.w8},hLeftBarWidthIn:e.hLeftBarWidthFt*12+e.hLeftBarWidthInches,hRightBarWidthIn:e.hRightBarWidthFt*12+e.hRightBarWidthInches,hMiddleBarHeightIn:e.hMiddleBarHeightFt*12+e.hMiddleBarHeightInches,hMiddleBarOffsetIn:e.hMiddleBarOffsetFt*12+e.hMiddleBarOffsetInches,tTopWidthIn:e.tTopWidthFt*12+e.tTopWidthInches,tTopLengthIn:e.tTopLengthFt*12+e.tTopLengthInches,tStemWidthIn:e.tStemWidthFt*12+e.tStemWidthInches,tStemLengthIn:e.tStemLengthFt*12+e.tStemLengthInches,exteriorWalls:e.exteriorWalls||[],interiorWalls:e.interiorWalls||[],angledWalls:e.angledWalls||[],doors:e.doors||[],windows:e.windows||[],stories:c})}function Ei(e,r){const n={...Je,...e.trim||{}},{lf:i}=mt(e),_=[],c=(a,d,l)=>{const h=Math.ceil(d),o=r[l];h>0&&_.push({name:a,quantity:h,unit:"lf",unitCost:o,totalCost:h*o,priceKey:l})};return i.doorCasing&&i.windowCasing&&n.doorCasingIn===n.windowCasingIn?c(`Door & Window Casing (${n.doorCasingIn}")`,i.casing,"casingPerLF"):(c(`Door Casing (${n.doorCasingIn}")`,i.doorCasing,"casingPerLF"),c(`Window Casing (${n.windowCasingIn}")`,i.windowCasing,"casingPerLF")),c(`Exterior Door/Window Trim (${n.exteriorTrimIn}")`,i.extTrim,"extTrimPerLF"),c(`Baseboard (${n.baseboardIn}")`,i.baseboard,"baseboardPerLF"),c(`Crown Molding (${n.crownIn}")`,i.crown,"crownPerLF"),_}const Ai=(e,r="all",n)=>{const{shape:i,widthFt:_,widthInches:c,lengthFt:a,lengthInches:d,lRightDepthFt:l,lRightDepthInches:h,lBackWidthFt:o,lBackWidthInches:p,uWalls:f,uWallsInches:w,uDirection:y,lDirection:x,hLeftBarWidthFt:s,hLeftBarWidthInches:b,hRightBarWidthFt:g,hRightBarWidthInches:k,hMiddleBarHeightFt:F,hMiddleBarHeightInches:W,hMiddleBarOffsetFt:$,hMiddleBarOffsetInches:u,tTopWidthFt:I,tTopWidthInches:j,tTopLengthFt:G,tTopLengthInches:C,tStemWidthFt:N,tStemWidthInches:ee,tStemLengthFt:B,tStemLengthInches:A,wallHeightFt:V,wallHeightInches:Q,wallThicknessIn:L,doors:Y,windows:ne,bumpouts:he,interiorWalls:Se,exteriorWalls:xt,studSpacing:yt,studThickness:bt,headerType:zt,headerHeight:It,bottomPlates:kt,topPlates:vt,doorRoAllowance:jt,windowRoAllowance:St,addSheathing:$t,sheathingThickness:Tt,addInsulation:Wt,insulationThickness:Ft,addDrywall:Bt,drywallThickness:Rt,foundationType:Mt,slabThicknessIn:Lt,thickenedEdgeDepthIn:Gt,stemWallHeightIn:Ct,stemWallAboveIn:Ne,stemWallBelowIn:Ve,stemWallThicknessIn:Ht,footingWidthIn:Ot,footingThicknessIn:Pt,foundationShape:Dt,addFloorFraming:Et,joistSpacing:At,joistSize:Jt,joistDirection:Nt,floorBays:Vt,addSubfloor:qt,subfloorThickness:Ut,subfloorMaterial:Kt,rimJoistThickness:Xt,enableGirderSystem:Yt,girderSpanThresholdFt:Zt,girderPostSpacingFt:Qt,girderSize:en,girderPostSize:tn,girderPierSize:nn,addPocketBeams:on,pocketBeamsOnlyAtGirderEnds:sn,generateDimensions:an,solidWallsOnly:rn,additionalStories:ln,upperFloorWallHeightFt:$e,upperFloorWallHeightIn:Te,upperFloorJoistSize:_e,combinedBlocks:ce,shapeBlocks:qe,roofType:_n,roofPitch:dn,roofOverhangIn:hn,trussSpacing:cn,trussType:fn,roofSheathingThickness:pn,roofParts:gn,trussRuns:Ue,dormers:Ke}=e,P=(t,z)=>E(t)*12+E(z),un=E(P(_,c)),We=E(P(a,d)),Fe=E(P(V,Q)),wn=E(P(l,h)),mn=E(P(o,p)),xn=E(P(s,b)),yn=E(P(g,k)),bn=E(P(F,W)),zn=E(P($,u)),In=E(P(I,j)),kn=E(P(G,C)),vn=E(P(N,ee)),jn=E(P(B,A)),Sn=he.map(t=>`  {id: '${t.id}', wall: ${t.wall}, x_in: ${P(t.xFt,t.xInches)}, width_in: ${E(t.widthIn)}, depth_in: ${E(t.depthIn)}}`).join(`,
`),$n=Y.map(t=>`  {id: '${t.id}', wall: ${t.wall}, x_in: ${P(t.xFt,t.xInches)}, width_in: ${E(t.widthIn)}, height_in: ${E(t.heightIn)}, floor_index: ${t.floorIndex||0}}`).join(`,
`),Tn=ne.map(t=>`  {id: '${t.id}', wall: ${t.wall}, x_in: ${P(t.xFt,t.xInches)}, width_in: ${E(t.widthIn)}, height_in: ${E(t.heightIn)}, sill_height_in: ${E(t.sillHeightIn)}, floor_index: ${t.floorIndex||0}}`).join(`,
`),Wn=(e.angledWalls||[]).map(t=>{const z=Math.hypot(t.bx-t.ax,t.by-t.ay)||1,v=(t.bx-t.ax)/z,M=(t.by-t.ay)/z,H=(t.ax+t.bx)/2,T=(t.ay+t.by)/2,S=t.face&&t.face.length?t.face.reduce((O,Z)=>O+Z.x,0)/t.face.length:H,U=t.face&&t.face.length?t.face.reduce((O,Z)=>O+Z.y,0)/t.face.length:T,D=(S-H)*-M+(U-T)*v>0?1:-1,K=O=>+O.toFixed(3);return`  {id: ${t.id}, ax: ${K(t.ax)}, ay: ${K(t.ay)}, bx: ${K(t.bx)}, by: ${K(t.by)}, thickness_in: ${E(t.thicknessIn)}, ext_dir: ${D}, floor_index: ${t.floorIndex||0}}`}).join(`,
`),Fn=(e.shellOutlines||[]).filter(t=>Array.isArray(t.pts)&&t.pts.length>=3).map(t=>`  {floor_index: ${t.floorIndex}, pts: [${t.pts.map(z=>`[${+z.x.toFixed(3)}, ${+z.y.toFixed(3)}]`).join(", ")}]}`).join(`,
`),be=ce&&ce.length>0?ce:qe,Bn=(be||[]).map(t=>`  {id: '${t.id}', x: ${t.x}, y: ${t.y}, w: ${t.w}, h: ${t.h}}`).join(`,
`),Rn=(Vt||[]).map(t=>`  { label: '${t.label}', dir: '${t.joistDirection}', x: ${t.x}, y: ${t.y}, w: ${t.width}, h: ${t.height}, foundation_type: '${t.foundationType||"default"}' }`).join(`,
`),Mn=(e.stairs||[]).map(t=>{const z=ii(t),v=M=>+M.toFixed(3);return`  { x0: ${v(z.x)}, y0: ${v(z.y)}, x1: ${v(z.x+z.w)}, y1: ${v(z.y+z.d)}, rise: ${v(Math.max(12,t.totalRiseIn||108))} }`}).join(`,
`),Ln=Se.map(t=>{let z=P(t.xFt,t.xInches),v=P(t.yFt,t.yInches),M=P(t.lengthFt,t.lengthInches);const H=t.orientation==="horizontal";let T=H?M:t.thicknessIn,S=H?t.thicknessIn:M;T<0&&(z+=T,T=Math.abs(T)),S<0&&(v+=S,S=Math.abs(S));const U=Math.abs(M);return`  {id: ${t.id}, x_in: ${z}, y_in: ${v}, length_in: ${U}, thickness_in: ${t.thicknessIn}, orientation: '${t.orientation}', floor_index: ${t.floorIndex||0}}`}).join(`,
`);let fe=[...xt];if(i==="custom"){const t=ce&&ce.length>0?ce:qe;fe.length===0&&t&&t.length>0&&t.forEach((z,v)=>{const M=(v+1)*100;fe.push({id:M+1,orientation:"horizontal",xFt:0,xInches:z.x,yFt:0,yInches:z.y,lengthFt:0,lengthInches:z.w,thicknessIn:L,exteriorSide:-1}),fe.push({id:M+2,orientation:"horizontal",xFt:0,xInches:z.x,yFt:0,yInches:z.y+z.h-L,lengthFt:0,lengthInches:z.w,thicknessIn:L,exteriorSide:1}),fe.push({id:M+3,orientation:"vertical",xFt:0,xInches:z.x,yFt:0,yInches:z.y+L,lengthFt:0,lengthInches:z.h-2*L,thicknessIn:L,exteriorSide:-1}),fe.push({id:M+4,orientation:"vertical",xFt:0,xInches:z.x+z.w-L,yFt:0,yInches:z.y+L,lengthFt:0,lengthInches:z.h-2*L,thicknessIn:L,exteriorSide:1})})}const Gn=fe.map(t=>{let z=P(t.xFt,t.xInches),v=P(t.yFt,t.yInches),M=P(t.lengthFt,t.lengthInches);const H=t.orientation==="horizontal";let T=H?M:t.thicknessIn,S=H?t.thicknessIn:M;T<0&&(z+=T,T=Math.abs(T)),S<0&&(v+=S,S=Math.abs(S)),H?t.exteriorSide===1&&(v-=t.thicknessIn):t.exteriorSide===1&&(z-=t.thicknessIn);const U=Math.abs(M);return`  {id: ${t.id}, x_in: ${z}, y_in: ${v}, length_in: ${U}, thickness_in: ${t.thicknessIn}, orientation: '${t.orientation}', exteriorSide: ${t.exteriorSide}}`}).join(`,
`),Cn=gn.map(t=>`  {id: '${t.id}', type: '${t.type}', pitch: ${t.pitch}, width_in: ${t.widthIn}, length_in: ${t.lengthIn}, ridge_direction: '${t.ridgeDirection}', x_in: ${t.x}, y_in: ${t.y}}`).join(`,
`),Be=Ue.some(t=>t.profile||t.shape)?wt(e).roofs.filter(t=>t.run.profile||t.run.shape):[],Hn=[...Be.map(t=>t.faces.map(z=>z.points.map(([v,M,H])=>[v,H,M]))),...ji(e).map(t=>t.faces.map(z=>z.map(([v,M,H])=>[v,H,M+t.datum])))],On=Ue.filter(t=>!Be.some(z=>z.run.id===t.id)).map(t=>{const z=t.customCorners,v=z?`, custom_corners: {nw_dx: ${z.nw.dx}, nw_dy: ${z.nw.dy}, ne_dx: ${z.ne.dx}, ne_dy: ${z.ne.dy}, sw_dx: ${z.sw.dx}, sw_dy: ${z.sw.dy}, se_dx: ${z.se.dx}, se_dy: ${z.se.dy}}`:"",M=t.edgeOverrides,H=M?`, edge_overrides: {north: '${M.north||"auto"}', south: '${M.south||"auto"}', east: '${M.east||"auto"}', west: '${M.west||"auto"}'}`:"";return`  {id: '${t.id}', type: '${t.type}', bearing_height_in: ${Number.isFinite(t.bearingHeightIn)?t.bearingHeightIn:"nil"}, span_in: ${t.spanFt*12}, pitch: ${t.pitch}, length_in: ${t.lengthFt*12}, spacing_in: ${t.spacingIn}, overhang_in: ${t.overhangIn}, heel_height_in: ${t.heelHeightIn}, plies: ${t.plies}, x_in: ${t.x}, y_in: ${t.y}, rotation: ${t.rotation}, ridge_ratio: ${t.ridgeRatio||50}, fascia_in: ${t.fasciaIn||0}, roof_style: '${t.roofStyle||"gable"}', framing_mode: '${t.framingMode||"solid"}', has_plywood: ${t.hasPlywood?"true":"false"}${v}${H}}`}).join(`,
`),Pn=Ke?Ke.map(t=>`  {id: '${t.id}', x_in: ${t.x}, y_in: ${t.y}, width_in: ${t.widthIn}, depth_in: ${t.depthIn}, rotation: ${t.rotation}, pitch: ${t.pitch||6}, overhang_in: ${t.overhangIn||12}, fascia_in: ${t.fasciaIn||0}, wall_height_in: ${t.wallHeightIn||48}}`).join(`,
`):"",Dn=Object.keys(f).map(t=>{const z=E(P(f[t],w[t]));return`u_${t} = ${z}`}).join(`
`),En=i==="custom"&&be&&be.length>0?Math.max(...be.map(t=>E(t.y)+E(t.h))):We,ze=typeof r=="number"?`Wall ${r}`:r==="all"?"House Shell":r.charAt(0).toUpperCase()+r.slice(1),Re=e.stairs||[];let Xe="";if(Re.length>0){const t=v=>+v.toFixed(3),z=Re.map(v=>{const M=oi(v),H=[];return H.push("    stair_g = f_ents.add_group"),H.push(`    stair_g.name = "Stair - ${(v.name||"Stair").replace(/["\\\\#]/g,"")}"`),H.push("    sg = stair_g.entities"),M.boxes.forEach(T=>{H.push(`    draw_box.call(sg, ${t(T.x)}, ${t(T.z)}, ${t(T.y)}, ${t(T.w)}, ${t(T.d)}, ${t(T.h)}, "Stair ${T.part==="landing"?"Landing":"Step"}", mat_stair)`)}),M.wedges.forEach(T=>{const S=T.endDeg-T.startDeg,U=Math.max(2,Math.ceil(S/7.5)),D=(O,Z)=>{const q=(T.startDeg+Z*S/U)*Math.PI/180;return`[${t(T.cx+O*Math.cos(q))}, ${t(T.cz+O*Math.sin(q))}, ${t(T.topY-T.thickness)}]`},K=[];for(let O=0;O<=U;O++)K.push(D(T.outerR,O));for(let O=U;O>=0;O--)K.push(D(T.innerR,O));H.push(`    begin
      wf = sg.add_group
      wf.name = "Stair Tread (Wedge)"
      wface = wf.entities.add_face([${K.join(", ")}])
      if wface
        wface.reverse! if wface.normal.z < 0
        wface.pushpull(${t(T.thickness)})
        wf.material = mat_stair
      end
    rescue => e
      puts "Stair wedge skipped: #{e.message}"
    end`)}),M.bars.forEach(T=>{const S=[T.p1[0],T.p1[2],T.p1[1]],U=[T.p2[0],T.p2[2],T.p2[1]],D=[U[0]-S[0],U[1]-S[1],U[2]-S[2]],K=Math.hypot(D[0],D[1],D[2]);if(K<.1)return;const O=T.part==="rail"?"Handrail":T.part==="baluster"?"Baluster":T.part==="pole"?"Center Pole":"Newel Post";H.push(`    begin
      cg = sg.add_group
      cg.name = "Stair ${O}"
      cedges = cg.entities.add_circle(Geom::Point3d.new(${t(S[0])}, ${t(S[1])}, ${t(S[2])}), Geom::Vector3d.new(${t(D[0])}, ${t(D[1])}, ${t(D[2])}), ${t(T.r)}, 12)
      cface = cg.entities.add_face(cedges)
      if cface
        cv = Geom::Vector3d.new(${t(D[0])}, ${t(D[1])}, ${t(D[2])})
        cface.reverse! if (cface.normal % cv) < 0
        cface.pushpull(${t(K)})
        cg.material = mat_rail
      end
    rescue => e
      puts "Stair bar skipped: #{e.message}"
    end`)}),H.push(`    stair_tr = Geom::Transformation.translation(Geom::Vector3d.new(${t(v.x)}, ${t(v.y)}, 0)) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${t(v.rotation||0)}.degrees)`),H.push("    stair_g.transform!(stair_tr)"),H.join(`
`)});Xe=`
  # --- STAIRS GENERATION ---
  if ['all', 'floor'].include?("${r}")
    puts "Generating ${Re.length} stair(s)..."
    mat_stair = get_material.call("Stair Wood", "#d97706")
    mat_rail = get_material.call("Stair Rail", "#78350f")
${z.join(`

`)}
  end
`}const Me=(e.assets||[]).filter(t=>{var v;const z=(v=De(t.type))==null?void 0:v.cabinet;return z&&!z.opening});let Ye="";if(Me.length>0){const t=S=>+S.toFixed(3),v=(_e==="2x6"?5.5:_e==="2x8"?7.25:_e==="2x10"?9.25:11.25)+(e.addSubfloor?e.subfloorThickness:0),M=P($e,Te),H=S=>S<=0?0:Fe+v+(S-1)*(M+v),T=Me.map(S=>{var it;const U=De(S.type),D=U.cabinet,K=S.scale||1,{w:O,d:Z,h:q,bottom:se}=_t(S),X=(m,J)=>m&&/^#[a-f0-9]{6}$/i.test(m)?m:J,Ie=X(S.finishColor,D.defaultFinish),ke=X(S.counterColor,D.defaultCounter||"#78716c"),Qe=X((it=S.casework)==null?void 0:it.pullColor,"#52525b"),{kick:ue,recess:An}=dt(S),Jn=q-ue,R=[];R.push("    cab_g = f_ents.add_group"),R.push(`    cab_g.name = "${U.name.replace(/["\\#]/g,"")} ${Math.round(S.widthIn||U.widthIn)}in"`),R.push("    cg = cab_g.entities"),R.push(`    cab_fin = get_material.call("Cabinet ${Ie}", "${Ie}")`),R.push(`    cab_pull = get_material.call("Cabinet Pull ${Qe}", "${Qe}")`);const pe=(m,J,oe,ie,te,me,ge,Nn="cab_fin")=>R.push(`    draw_box.call(cg, ${t(m)}, ${t(J)}, ${t(oe)}, ${t(ie)}, ${t(te)}, ${t(me)}, "${ge}", ${Nn})`),et=()=>{for(const m of ri(S)){const J=Math.max(.01,m.w-.5),oe=Math.max(.01,m.h-.5);if(R.push("    front_g = cg.add_group"),R.push(`    front_g.name = "${m.name}"`),R.push("    fe = front_g.entities"),R.push(`    draw_box.call(fe, ${t(-J/2-m.pivot)}, 0, ${t(-oe/2)}, ${t(J)}, 0.75, ${t(oe)}, "${m.name}", cab_fin)`),m.handle){const ie=m.handle.vertical?.6:4,te=m.handle.vertical?4:.6;R.push(`    draw_box.call(fe, ${t(m.handle.x-m.pivot-ie/2)}, 0.75, ${t(m.handle.y-te/2)}, ${ie}, 1, ${te}, "Cabinet Pull", cab_pull)`)}R.push(`    front_tr = Geom::Transformation.translation(Geom::Vector3d.new(${t(m.x)}, ${t(m.depth)}, ${t(m.y)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${t(m.rotation)}.degrees) * Geom::Transformation.translation(Geom::Vector3d.new(${t(m.pivot)},0,0)) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${t(m.swing)}.degrees)`),R.push("    front_g.transform!(front_tr)")}},tt=()=>{for(const m of ai(S))R.push("    shell_g = cg.add_group"),R.push(`    draw_box.call(shell_g.entities, ${t(-m.w/2)}, ${t(-m.d/2)}, ${t(-m.h/2)}, ${t(m.w)}, ${t(m.d)}, ${t(m.h)}, "${m.name}", cab_fin)`),R.push(`    shell_g.transform!(Geom::Transformation.translation(Geom::Vector3d.new(${t(m.x)},${t(m.depth)},${t(m.y)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${t(m.rotation)}.degrees))`)},Le=()=>{R.push(`    cab_tr = Geom::Transformation.translation(Geom::Vector3d.new(${t(S.x)}, ${t(S.y)}, ${t(H(S.floorIndex||0))})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${t(S.rotation||0)}.degrees)`),R.push("    cab_g.transform!(cab_tr)")},we=(m,J,oe,ie,te)=>{const me=m.map(ge=>`[${t(ge.x)}, ${t(ge.y)}, ${t(J)}]`).join(", ");R.push(`    begin
      pg = cg.add_group
      pg.name = "${ie}"
      pf = pg.entities.add_face([${me}])
      if pf
        pf.reverse! if pf.normal.z < 0
        pf.pushpull(${t(oe)})
        pg.material = ${te}
      end
    rescue => e
      puts "${ie} skipped: #{e.message}"
    end`)},nt=()=>{for(const m of bi(S).parts)we(m.footprint,m.bottom,m.thickness,m.name,"cab_fin")};if(D.appliance==="hood")return pe(-O/2,-Z/2,se,O,Z,q*.3,"Hood Canopy"),pe(-O*.2,-Z/2,se+q*.3,O*.4,Z*.4,q*.7,"Hood Chimney"),Le(),R.join(`
`);if(D.panel)return pe(-O/2,-Z/2,se,O,Z,q,"Cabinet End Panel"),Le(),R.join(`
`);if(D.corner){const m=ct(O,Z),J=1*K,oe=m.map(te=>({x:te.x>0?te.x+J:te.x,y:te.y>0?te.y+J:te.y}));R.push('    cab_kick = get_material.call("Cabinet Toe Kick", "#292524")'),we(m,se,ue,"Cabinet Toe Kick","cab_kick"),tt();const ie=Math.min(.75*K,Jn/8);return we(m,se+ue,ie,"Cabinet Bottom","cab_fin"),we(m,se+q-ie,ie,"Cabinet Top","cab_fin"),nt(),et(),D.hasCounter&&(R.push(`    cab_top = get_material.call("Countertop ${ke}", "${ke}")`),we(oe,se+q,1.5*K,"Countertop","cab_top")),Le(),R.join(`
`)}if(ue>0){R.push('    cab_kick = get_material.call("Cabinet Toe Kick", "#292524")');const m=Math.max(.1,O-K);pe(-m/2,-Z/2,se,m,Z-An,ue,"Cabinet Toe Kick","cab_kick")}if(D.sinkBase){R.push('    sink_metal = get_material.call("Sink Stainless", "#cbd5e1")');for(const m of ht(S).parts)m.material!=="counter"&&pe(m.x,m.y,m.z,m.w,m.d,m.h,m.name,m.material==="sink"?"sink_metal":"cab_fin")}else tt();nt(),et();const ae=si(S,e.assets??[]);if(ae){if(R.push(`    cab_top = get_material.call("Countertop ${ke}", "${ke}")`),ae.slots.length>1){const m=(J,oe,ie,te)=>[[J,oe],[J+ie,oe],[J+ie,oe+te],[J,oe+te]].map(([me,ge])=>`[${t(me)}, ${t(ge)}, ${t(ae.z)}]`).join(", ");R.push("    slab = cg.add_group",'    slab.name = "One-piece countertop"',"    slab.material = cab_top"),R.push(`    face = slab.entities.add_face([${m(ae.x1,ae.y1,ae.width,ae.depth)}])`);for(const J of ae.cuts)R.push(`    slab.entities.add_face([${m(J.x-J.width/2,J.y-J.depth/2,J.width,J.depth)}]).erase!`);R.push("    face.reverse! if face.normal.z < 0",`    face.pushpull(${t(ae.thickness)})`)}for(const m of ae.parts)(ae.slots.length===1||m.z!==ae.z)&&pe(m.x,m.y,m.z,m.w,m.d,m.h,m.name,"cab_top")}return R.push(`    cab_tr = Geom::Transformation.translation(Geom::Vector3d.new(${t(S.x)}, ${t(S.y)}, ${t(H(S.floorIndex||0))})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${t(S.rotation||0)}.degrees)`),R.push("    cab_g.transform!(cab_tr)"),R.join(`
`)});Ye=`
  # --- CABINETS GENERATION ---
  if ['all', 'interior'].include?("${r}")
    puts "Generating ${Me.length} cabinet(s)..."
${T.join(`

`)}
  end
`}let Ze="";{const t={...Je,...e.trim||{}};if(t.doorCasing||t.windowCasing||t.exteriorTrim||t.baseboard||t.crown){const v=q=>+q.toFixed(3),H=(_e==="2x6"?5.5:_e==="2x8"?7.25:_e==="2x10"?9.25:11.25)+(e.addSubfloor?e.subfloorThickness:0),T=P($e,Te),S=q=>q<=0?0:Fe+H+(q-1)*(T+H),{pieces:U}=mt(e,S),D=U.filter(q=>q.kind!=="extTrim"),K=U.filter(q=>q.kind==="extTrim"),O=(q,se)=>q.map(X=>{if(X.angle===void 0)return`    draw_box.call(trim_ents, ${v(X.x)}, ${v(X.y)}, ${v(X.z)}, ${v(X.w)}, ${v(X.d)}, ${v(X.h)}, "${se}", trim_mat)`;const Ie=X.angle*180/Math.PI;return`    ag = trim_ents.add_group
    ag.name = "${se}"
    draw_box.call(ag.entities, ${v(-X.w/2)}, ${v(-X.d/2)}, 0, ${v(X.w)}, ${v(X.d)}, ${v(X.h)}, "${se}", trim_mat)
    ag.transform!(Geom::Transformation.translation(Geom::Vector3d.new(${v(X.x)}, ${v(X.y)}, ${v(X.z)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${v(Ie)}.degrees))`}).join(`
`),Z=`    trim_g = f_ents.add_group
    trim_g.name = "Trim & Molding"
    trim_ents = trim_g.entities
    trim_mat = get_material.call("Trim ${t.color}", "${t.color}")`;Ze=`
  # --- TRIM & MOLDING GENERATION ---
${D.length>0?`  if ['all', 'interior'].include?("${r}")
    puts "Generating ${D.length} interior trim piece(s)..."
${Z}
${O(D,"Interior Trim")}
  end`:""}
${K.length>0?`  if ['all', 'exterior'].include?("${r}")
    puts "Generating ${K.length} exterior trim piece(s)..."
${Z.replace(/trim_g/g,"xtrim_g").replace(/trim_ents/g,"xtrim_ents").replace(/trim_mat/g,"xtrim_mat").replace("Trim & Molding","Exterior Trim")}
${O(K,"Exterior Trim").replace(/trim_ents/g,"xtrim_ents").replace(/trim_mat/g,"xtrim_mat")}
  end`:""}
`}}return`# House Shell Generator for SketchUp
# Section: ${ze}
# Generated by Blueprint Drafter

puts "Starting House Shell Generator... (script v2026-07-21.3 — trim on angled walls)"
model = Sketchup.active_model
entities = model.active_entities
puts "Model: #{model.title}"
puts "Entities: #{entities.length}"

# --- CONFIGURATION ---
shape = '${i}'
puts "Shape: #{shape}"
width_in = ${un}
length_in = ${We}
total_length = ${En}
lRightDepthIn = ${wn}
lBackWidthIn = ${mn}
hLeftBarWidthIn = ${xn}
hRightBarWidthIn = ${yn}
hMiddleBarHeightIn = ${bn}
hMiddleBarOffsetIn = ${zn}
tTopWidthIn = ${In}
tTopLengthIn = ${kn}
tStemWidthIn = ${vn}
tStemLengthIn = ${jn}
${Dn}
u_direction = '${y}'
l_direction = '${x}'
wall_height_in = ${Fe}
wall_thickness_in = ${L}
foundation_type = '${Mt}'
slab_thickness = ${Lt}
thickened_edge_depth = ${Gt}
stem_wall_height = ${Ct}
stem_wall_above = ${Ne!==void 0?Ne:18}
stem_wall_below = ${Ve!==void 0?Ve:12}
stem_wall_thickness = ${Ht}
footing_width = ${Ot}
footing_thickness = ${Pt}
foundation_shape = '${Dt}'

foundation_height = 0
if foundation_type == 'slab' || foundation_type == 'slab-on-grade'
  foundation_height = slab_thickness
elsif foundation_type != 'none'
  foundation_height = stem_wall_height
end

# --- CUSTOM BLOCKS ---
combined_blocks = [
${Bn}
]

# --- FLOOR OPTIONS ---
add_floor_framing = ${Et?"true":"false"}
joist_spacing = ${At}
joist_size = '${Jt}'
joist_direction = '${Nt}'
add_subfloor = ${qt?"true":"false"}
subfloor_thickness = ${Ut}
rim_joist_thickness = ${Xt}
enable_girder_system = ${Yt?"true":"false"}
girder_span_threshold = ${Zt}
girder_post_spacing = ${Qt}
girder_size = '${en}'
girder_post_size = '${tn}'
girder_pier_size = '${nn}'
add_pocket_beams = ${on?"true":"false"}
pocket_beams_only_at_girder_ends = ${sn?"true":"false"}
floor_bays = [
${Rn}
]

# --- STAIRWELL OPENINGS ---
stair_openings = [
${Mn}
]

# --- MULTI-STORY OPTIONS ---
additional_stories = ${ln}
upper_floor_wall_height = ${P($e,Te)}
upper_floor_joist_size = '${_e}'
subfloor_material = '${Kt}'

# --- LAYERS ---
add_sheathing = ${$t?"true":"false"}
sheathing_thickness = ${Tt}
add_insulation = ${Wt?"true":"false"}
insulation_thickness = ${Ft}
add_drywall = ${Bt?"true":"false"}
drywall_thickness = ${Rt}

# --- COLORS ---
color_sheathing = '#c4a484' # Light Brown
color_insulation = '#f472b6' # Pink
color_drywall = '#ffffff' # White

# --- BUMPOUTS ---
bumpouts = [
${Sn}
]

# --- DOOR PLACEMENT ---
doors = [
${$n}
]

# --- WINDOW PLACEMENT ---
windows = [
${Tn}
]

# --- INTERIOR WALLS ---
interior_walls = [
${Ln}
]

# --- CUSTOM EXTERIOR WALLS ---
custom_exterior_walls = [
${Gn}
]

# --- ANGLED EXTERIOR WALLS (traced diagonals) ---
angled_walls = [
${Wn}
]

# --- TRACED SHELL FOOTPRINT LOOPS (per floor, model inches) ---
shell_outlines = [
${Fn}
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
stud_spacing = ${yt}
stud_thickness = ${bt}
header_type = '${zt}'
header_height = ${It}
bottom_plates = ${kt}
top_plates = ${vt}
plate_height = 1.5
door_ro_allowance = ${jt}
window_ro_allowance = ${St}

# --- DIMENSIONS ---
generate_dimensions = ${an?"true":"false"}
solid_walls_only = ${rn?"true":"false"}

# --- ROOF FRAMING ---
roof_type = '${_n}'
roof_pitch = ${dn}
roof_overhang_in = ${hn}
truss_spacing = ${cn}
truss_type = '${fn}'
roof_sheathing_thickness = ${pn}

# --- ROOF PARTS ---
roof_parts = [
${Cn}
]

# --- TRUSS RUNS ---
truss_runs = [
${On}
]

# --- DORMERS ---
dormers = [
${Pn}
]

# -------------------------------

model.start_operation('Generate ${ze}', true)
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
  if ['all', 'foundation'].include?("${r}") && foundation_type != 'none'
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
  if ['all', 'floor'].include?("${r}") && add_floor_framing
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
  if ['all', 'exterior'].include?("${r}") || "${r}".to_i > 0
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
  if ['all', 'interior'].include?("${r}") || "${r}".to_i > 0
    puts "Generating interior walls..."
    interior_walls.select{|iw| (iw[:floor_index] || 0) == 0}.each do |iw|
      draw_wall_framing.call(iw[:id], iw[:x_in], iw[:y_in], iw[:length_in], iw[:thickness_in], iw[:orientation] == 'horizontal', 1, 0, 0, 0, 0, true, false)
    end
  end

  # 5. Upper Stories — floor framing + walls for each additional story
  if ['all', 'exterior', 'interior', 'floor'].include?("${r}") && additional_stories > 0
    puts "Generating upper stories..."
    upper_z = wall_height_in
    
    additional_stories.times do |story_i|
      floor_num = story_i + 1
      upper_joist_h = upper_floor_joist_size == '2x6' ? 5.5 : upper_floor_joist_size == '2x8' ? 7.25 : upper_floor_joist_size == '2x10' ? 9.25 : 11.25
      upper_floor_sys_h = upper_joist_h + (add_subfloor ? subfloor_thickness : 0)
      
      # Upper story wall Z offset (this is the top of the upper floor system)
      wall_z = upper_z + upper_floor_sys_h

      # Upper floor framing
      if ['all', 'floor'].include?("${r}") && add_floor_framing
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
      if ['all', 'exterior'].include?("${r}")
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
      if ['all', 'interior'].include?("${r}")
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
  ${JSON.stringify(Hn)}.each_with_index do |polygons, i|
    surface = f_ents.add_group
    surface.name = i < ${Be.length} ? "Profile roof" : "Room ceiling"
    polygons.each do |vertices|
      surface.entities.add_face(vertices.map { |xyz| Geom::Point3d.new(*xyz) })
    end
  end
  if truss_runs.length > 0
    puts "Generating Truss Runs..."
    mat_framing = get_material.call("Roof Framing", "#e5e7eb")
    
${n||`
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
${Xe}
${Ye}
${Ze}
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
  puts "Generation of ${ze} Completed Successfully!"
rescue => e
  model.abort_operation
  puts "Error generating ${ze}: #{e.message}"
  puts e.backtrace.join("
")
end
`};export{Ti as A,Pi as B,Je as D,Ce as R,gt as a,zi as b,Ii as c,bi as d,wi as e,ot as f,Oi as g,Mi as h,de as i,ji as j,Ri as k,wt as l,ki as m,Gi as n,Di as o,pt as p,Ae as q,Ci as r,Hi as s,di as t,Ei as u,Li as v,Ai as w,je as x,mi as y,ci as z};
