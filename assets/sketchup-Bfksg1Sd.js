import{h as yi,g as Fe,a as Ne,s as Ve,c as Ue,b as Re,d as M,e as zi,f as Ii}from"./plan-editor-BBPORFwp.js";function ki(i){if(!yi(i))return{count:0,maxCount:0,parts:[]};const s=Fe(i.type).cabinet,{w:o,d:a,h:_,bottom:x}=Ne(i),r=i.scale||1,d=s.mount==="wall"?0:Math.min(3.5*r,_*.2),u=_-d,f=Math.min(.75*r,o/8,a/8,u/8),n=!s.corner&&(s.drawerTop||s.sinkBase)&&u>14*r?6*r:0,m=x+d+f;let S=x+_-Math.max(f,n);if(s.sinkBase){const y=Ve({...i,sinkBowl:!0}).parts.find(z=>z.name==="Sink Bowl Bottom");y&&(S=Math.min(S,y.z-.25*r))}const C=Math.max(0,S-m),H=Math.min(r,_/8),Z=Math.max(0,Math.min(12,Math.floor((C-H)/(f+H)))),t=Number.isFinite(i.cabinetShelfCount)?Math.max(0,Math.min(Z,Math.floor(i.cabinetShelfCount))):0,V=-o/2+f,l=o/2-f,T=-a/2+f,P=a/2-Math.min(r,a/8),U=s.corner?Ue(o-2*f,a-2*f):[{x:V,y:T},{x:l,y:T},{x:l,y:P},{x:V,y:P}],Y=(C-t*f)/(t+1),I=Array.from({length:t},(y,z)=>({name:`Cabinet Shelf ${z+1}`,bottom:m+Y+z*(f+Y),thickness:f,footprint:U}));return{count:t,maxCount:Z,parts:I}}const ji=i=>Math.hypot(i.p2[0]-i.p1[0],i.p2[1]-i.p1[1],i.p2[2]-i.p1[2]),Se=i=>3+Math.max(0,Math.ceil((i-36)/16)),We=(i,s)=>Math.ceil((Math.hypot(i,s)/12+1)/2)*2;function Ye(i){const s=Re(i).stats,o=s.footprintWIn,a=s.footprintDIn,_=(i.rotation||0)*Math.PI/180,x=Math.cos(_),r=Math.sin(_),d=[[0,0],[o,0],[0,a],[o,a]].map(([S,C])=>[i.x+S*x-C*r,i.y+S*r+C*x]),u=d.map(S=>S[0]),f=d.map(S=>S[1]),n=Math.min(...u),m=Math.min(...f);return{x:n,y:m,w:Math.max(...u)-n,d:Math.max(...f)-m}}function Bi(i,s){const o=[],a=(_,x,r,d,u)=>{r<=0||o.push({stairId:_,name:x,quantity:r,unit:d,unitCost:u,totalCost:r*u})};for(const _ of i){const x=Re(_),{risers:r,riserHeightIn:d,treads:u}=x.stats,f=r*d,n=_.name||"Stair",m=Math.ceil(x.bars.filter(t=>t.part==="rail").reduce((t,V)=>t+ji(V),0)/12),S=x.bars.filter(t=>t.part==="baluster").length,C=x.bars.filter(t=>t.part==="post").length;if(_.type==="spiral"){const t=Math.ceil((f+Math.max(30,_.railHeightIn||36))/12);a(_.id,`${n} — Center Pole`,t,"lf",s.stairSpiralPole),a(_.id,`${n} — Spiral Treads`,u,"ea",s.stairSpiralTread),a(_.id,`${n} — Handrail`,m,"lf",s.stairHandrail),a(_.id,`${n} — Balusters`,S,"ea",s.stairBaluster)}else{const t=Math.max(24,_.widthIn||36),V=Math.max(8,_.treadDepthIn||10.5);let l=0;if(_.type==="straight")l=Se(t)*We(u*V,f);else{const T=Math.ceil(r/2),P=T-1,U=r-1-T;l=Se(t)*We(P*V,T*d)+Se(t)*We(U*V,(r-T)*d)}if(a(_.id,`${n} — Stringers (2x12)`,l,"lf",s.joistPerLF2x12),a(_.id,`${n} — Treads`,Math.ceil(u*t/12),"lf",s.stairTread),a(_.id,`${n} — Riser Boards`,Math.ceil(r*t/12),"lf",s.stairRiser),_.type==="u-shape"){const T=Math.max(12,_.landingDepthIn||42),P=t*2+2,U=Math.ceil(P/16)+1,Y=Math.ceil((U*T+2*P)/12);a(_.id,`${n} — Landing Framing (2x10)`,Y,"lf",s.joistPerLF2x10),a(_.id,`${n} — Landing Sheathing`,Math.ceil(P*T/144/32),"sheets",s.subfloor);const I=Math.ceil(r/2),y=Math.ceil(4*I*d/12);a(_.id,`${n} — Landing Posts (4x4)`,y,"lf",2.5)}_.railing!=="none"&&(a(_.id,`${n} — Handrail`,m,"lf",s.stairHandrail),a(_.id,`${n} — Balusters`,S,"ea",s.stairBaluster),a(_.id,`${n} — Newel Posts`,C,"ea",s.stairNewel))}const H=Ye(_),Z=Math.ceil(4*(H.w+H.d)/12);a(_.id,`${n} — Stairwell Opening Framing (dbl 2x10)`,Z,"lf",s.joistPerLF2x10),a(_.id,`${n} — Opening Joist Hangers`,6,"ea",s.joistHangers)}return o}const Le={doorCasing:!1,doorCasingIn:2.5,windowCasing:!1,windowCasingIn:2.5,exteriorTrim:!1,exteriorTrimIn:3.5,baseboard:!1,baseboardIn:3.25,crown:!1,crownIn:3.25,color:"#f5f4ef"},oe=.75,Te=.5625,Be=.75;function vi(i){const{shape:s,widthIn:o,lengthIn:a,thicknessIn:_,lRightDepthIn:x,lBackWidthIn:r,uWallsIn:d,hLeftBarWidthIn:u,hRightBarWidthIn:f,hMiddleBarHeightIn:n,hMiddleBarOffsetIn:m,tTopWidthIn:S,tTopLengthIn:C,tStemWidthIn:H,tStemLengthIn:Z}=i,t=_,V=[],l=(T,P,U,Y,I,y,z)=>V.push({id:T,x:P,y:U,w:Y,h:I,isHorizontal:y,thick:t,isExterior:!0,exteriorSide:z});if(s==="rectangle")l(1,0,0,o,t,!0,-1),l(3,0,a-t,o,t,!0,1),l(4,0,t,t,a-2*t,!1,-1),l(2,o-t,t,t,a-2*t,!1,1);else if(s==="l-shape")l(1,0,0,o,t,!0,-1),l(2,o-t,t,t,x-t,!1,1),l(3,r-t,x-t,o-r,t,!0,1),l(4,r-t,x,t,a-x-t,!1,1),l(5,0,a-t,r,t,!0,1),l(6,0,t,t,a-2*t,!1,-1);else if(s==="u-shape")l(1,0,0,d.w1,t,!0,-1),l(2,d.w1-t,t,t,d.w2-t,!1,1),l(3,d.w1-d.w3,d.w2-t,d.w3-t,t,!0,1),l(4,d.w1-d.w3,d.w2-d.w4,t,d.w4-t,!1,-1),l(5,d.w7-t,d.w2-d.w4-t,d.w5+2*t,t,!0,1),l(6,d.w7-t,d.w8-d.w6,t,d.w6-t,!1,1),l(7,0,d.w8-t,d.w7,t,!0,1),l(8,0,t,t,d.w8-2*t,!1,-1);else if(s==="h-shape")l(1,0,0,u,t,!0,-1),l(2,u-t,t,t,m-t,!1,1),l(3,u-t,m+n,t,a-(m+n)-t,!1,1),l(4,0,a-t,u,t,!0,1),l(5,0,t,t,a-2*t,!1,-1),l(6,u,m,o-u-f,t,!0,-1),l(7,u,m+n-t,o-u-f,t,!0,1),l(8,o-f,0,f,t,!0,-1),l(9,o-f,t,t,m-t,!1,-1),l(10,o-f,m+n,t,a-(m+n)-t,!1,-1),l(11,o-f,a-t,f,t,!0,1),l(12,o-t,t,t,a-2*t,!1,1);else if(s==="t-shape"){const T=(S-H)/2;l(1,0,0,S,t,!0,-1),l(2,S-t,t,t,C-2*t,!1,1),l(3,T+H,C-t,S-(T+H),t,!0,1),l(4,0,C-t,T,t,!0,1),l(5,0,t,t,C-2*t,!1,-1),l(6,T,C,t,Z-t,!1,-1),l(7,T+H-t,C,t,Z-t,!1,1),l(8,T,C+Z-t,H,t,!0,1)}return V}function $i(i,s){const o=vi(i);return i.exteriorWalls.filter(a=>(a.floorIndex||0)===s).forEach(a=>{const _=a.xFt*12+a.xInches,x=a.yFt*12+a.yInches,r=a.lengthFt*12+a.lengthInches,d=a.orientation==="horizontal";let u=d?r:a.thicknessIn,f=d?a.thicknessIn:r,n=_,m=x;u<0&&(n+=u,u=Math.abs(u)),f<0&&(m+=f,f=Math.abs(f)),d?a.exteriorSide===1&&(m-=a.thicknessIn):a.exteriorSide===1&&(n-=a.thicknessIn),o.push({id:a.id,x:n,y:m,w:u,h:f,isHorizontal:d,thick:a.thicknessIn,isExterior:!0,exteriorSide:a.exteriorSide,heightOffsetIn:a.heightOffsetIn,wallHeightOverrideIn:a.wallHeightOverrideIn})}),i.interiorWalls.filter(a=>(a.floorIndex||0)===s).forEach(a=>{const _=a.xFt*12+a.xInches,x=a.yFt*12+a.yInches,r=a.lengthFt*12+a.lengthInches,d=a.thicknessIn||4.5,u=a.orientation==="horizontal";let f=u?r:d,n=u?d:r,m=_,S=x;f<0&&(m+=f,f=Math.abs(f)),n<0&&(S+=n,n=Math.abs(n)),o.push({id:a.id,x:m,y:S,w:f,h:n,isHorizontal:u,thick:d,isExterior:!1})}),o}function me(i){return Math.max(i.w,i.d,i.h)}function Si(i){const s=[],{trim:o}=i,a=o.doorCasing||o.windowCasing||o.exteriorTrim||o.baseboard||o.crown,_={casing:0,doorCasing:0,windowCasing:0,extTrim:0,baseboard:0,crown:0};if(!a)return{pieces:s,lf:_};const x=(r,d)=>{for(let u=r;u<s.length;u++)s[u].kind==="casing"&&(s[u].casingFor=d?"window":"door")};for(const r of i.stories){const d=$i(i,r.floorIndex),u=i.doors.filter(n=>(n.floorIndex||0)===r.floorIndex),f=i.windows.filter(n=>(n.floorIndex||0)===r.floorIndex);for(const n of d){const m=n.isHorizontal?n.w:n.h;if(m<=0)continue;const S=n.x+n.w/2,C=n.y+n.h/2;let H=r.floorIndex===0&&i.localBase?i.localBase(S,C,r):r.baseZ;H+=n.heightOffsetIn||0;const Z=n.wallHeightOverrideIn&&n.wallHeightOverrideIn>0?n.wallHeightOverrideIn:r.wallHeightIn,t=u.filter(l=>l.wall===n.id),V=f.filter(l=>l.wall===n.id);for(const l of[-1,1]){const T=n.isExterior&&n.exteriorSide===l,P=(I,y,z,E,F,O)=>{if(n.isHorizontal){const b=l===1?n.y+n.h:n.y-F;return{x:n.x+I,y:b,z,w:y-I,d:F,h:E,kind:O}}return{x:l===1?n.x+n.w:n.x-F,y:n.y+I,z,w:F,d:y-I,h:E,kind:O}},U=(I,y,z,E,F,O,Q)=>{const b=s.length;s.push(P(I-Q,I,z,E,oe,O)),s.push(P(y,y+Q,z,E,oe,O)),s.push(P(I-Q,y+Q,z+E,Q,oe,O)),F&&s.push(P(I-Q,y+Q,z-Q,Q,oe,O)),x(b,F)},Y=T&&o.exteriorTrim?"extTrim":null;if(t.forEach(I=>{const y=I.xFt*12+(I.xInches||0),z=y+(I.widthIn||36),E=I.heightIn||80;T?Y&&U(y,z,H,E,!1,Y,o.exteriorTrimIn):o.doorCasing&&U(y,z,H,E,!1,"casing",o.doorCasingIn)}),V.forEach(I=>{const y=I.xFt*12+(I.xInches||0),z=y+(I.widthIn||36),E=H+(I.sillHeightIn||36),F=I.heightIn||48;T?Y&&U(y,z,E,F,!0,Y,o.exteriorTrimIn):o.windowCasing&&U(y,z,E,F,!0,"casing",o.windowCasingIn)}),!T){if(o.baseboard){const I=o.doorCasing?o.doorCasingIn:0,y=t.map(F=>{const O=F.xFt*12+(F.xInches||0);return[O-I,O+(F.widthIn||36)+I]}).sort((F,O)=>F[0]-O[0]);let z=0;const E=[];for(const[F,O]of y)F>z&&E.push([z,Math.min(F,m)]),z=Math.max(z,O);z<m&&E.push([z,m]),E.forEach(([F,O],Q)=>{O-F>.5&&s.push(P(F,O,H,o.baseboardIn+Q%5*.004,Te,"baseboard"))})}o.crown&&s.push(P(0,m,H+Z-o.crownIn,o.crownIn+n.id*7%5*.004,Be,"crown"))}}}(i.angledWalls||[]).filter(n=>(n.floorIndex||0)===r.floorIndex).forEach(n=>{const m=Math.hypot(n.bx-n.ax,n.by-n.ay);if(m<1)return;const S=(n.bx-n.ax)/m,C=(n.by-n.ay)/m,H=Math.atan2(C,S),Z=-C,t=S,V=(n.ax+n.bx)/2,l=(n.ay+n.by)/2,T=n.face&&n.face.length?{x:n.face.reduce((b,G)=>b+G.x,0)/n.face.length,y:n.face.reduce((b,G)=>b+G.y,0)/n.face.length}:{x:V+Z,y:l+t},P=(T.x-V)*Z+(T.y-l)*t>0?-1:1,U=n.thicknessIn||i.thicknessIn,Y=r.floorIndex===0&&i.localBase?i.localBase(V,l,r):r.baseZ,I=r.wallHeightIn,y=(b,G,J,K,j,X,ee)=>{s.push({x:n.ax+S*b+Z*(P*G),y:n.ay+C*b+t*(P*G),z:j,w:J,d:K,h:X,kind:ee,angle:H})},z=(b,G,J,K,j,X,ee,_e)=>{const xe=s.length;y(b-ee/2,_e,ee,oe,J,K,X),y(G+ee/2,_e,ee,oe,J,K,X),y((b+G)/2,_e,G-b+2*ee,oe,J+K,ee,X),j&&y((b+G)/2,_e,G-b+2*ee,oe,J-ee,ee,X),x(xe,j)},E=U/2+oe/2,F=-(U/2+oe/2),O=u.filter(b=>b.wall===n.id),Q=f.filter(b=>b.wall===n.id);if(O.forEach(b=>{const G=b.xFt*12+(b.xInches||0),J=G+(b.widthIn||36),K=b.heightIn||80;o.doorCasing&&z(G,J,Y,K,!1,"casing",o.doorCasingIn,E),o.exteriorTrim&&z(G,J,Y,K,!1,"extTrim",o.exteriorTrimIn,F)}),Q.forEach(b=>{const G=b.xFt*12+(b.xInches||0),J=G+(b.widthIn||36),K=Y+(b.sillHeightIn||36),j=b.heightIn||48;o.windowCasing&&z(G,J,K,j,!0,"casing",o.windowCasingIn,E),o.exteriorTrim&&z(G,J,K,j,!0,"extTrim",o.exteriorTrimIn,F)}),o.baseboard){const b=o.doorCasing?o.doorCasingIn:0,G=O.map(j=>{const X=j.xFt*12+(j.xInches||0);return[X-b,X+(j.widthIn||36)+b]}).sort((j,X)=>j[0]-X[0]);let J=0;const K=[];for(const[j,X]of G)j>J&&K.push([J,Math.min(j,m)]),J=Math.max(J,X);J<m&&K.push([J,m]),K.forEach(([j,X],ee)=>{X-j>.5&&y((j+X)/2,U/2+Te/2,X-j,Te,Y,o.baseboardIn+ee%5*.004,"baseboard")})}o.crown&&y(m/2,U/2+Be/2,m,Be,Y+I-o.crownIn,o.crownIn+n.id*7%5*.004,"crown")})}for(const r of s)if(r.kind==="casing"){const d=me(r)/12;_.casing+=d,_[r.casingFor==="window"?"windowCasing":"doorCasing"]+=d}else r.kind==="extTrim"?_.extTrim+=me(r)/12:r.kind==="baseboard"?_.baseboard+=me(r)/12:_.crown+=me(r)/12;return{pieces:s,lf:_}}function Xe(i,s){const o={...Le,...i.trim||{}},a=i.wallHeightFt*12+i.wallHeightInches,_=(i.upperFloorWallHeightFt||0)*12+(i.upperFloorWallHeightIn||0)||a,x=[{floorIndex:0,baseZ:s?s(0):0,wallHeightIn:a}];for(let r=0;r<(i.additionalStories||0);r++)x.push({floorIndex:r+1,baseZ:s?s(r+1):0,wallHeightIn:_});return Si({trim:o,shape:i.shape,widthIn:i.widthFt*12+i.widthInches,lengthIn:i.lengthFt*12+i.lengthInches,thicknessIn:i.wallThicknessIn,lRightDepthIn:i.lRightDepthFt*12+i.lRightDepthInches,lBackWidthIn:i.lBackWidthFt*12+i.lBackWidthInches,uWallsIn:{w1:i.uWalls.w1*12+i.uWallsInches.w1,w2:i.uWalls.w2*12+i.uWallsInches.w2,w3:i.uWalls.w3*12+i.uWallsInches.w3,w4:i.uWalls.w4*12+i.uWallsInches.w4,w5:i.uWalls.w5*12+i.uWallsInches.w5,w6:i.uWalls.w6*12+i.uWallsInches.w6,w7:i.uWalls.w7*12+i.uWallsInches.w7,w8:i.uWalls.w8*12+i.uWallsInches.w8},hLeftBarWidthIn:i.hLeftBarWidthFt*12+i.hLeftBarWidthInches,hRightBarWidthIn:i.hRightBarWidthFt*12+i.hRightBarWidthInches,hMiddleBarHeightIn:i.hMiddleBarHeightFt*12+i.hMiddleBarHeightInches,hMiddleBarOffsetIn:i.hMiddleBarOffsetFt*12+i.hMiddleBarOffsetInches,tTopWidthIn:i.tTopWidthFt*12+i.tTopWidthInches,tTopLengthIn:i.tTopLengthFt*12+i.tTopLengthInches,tStemWidthIn:i.tStemWidthFt*12+i.tStemWidthInches,tStemLengthIn:i.tStemLengthFt*12+i.tStemLengthInches,exteriorWalls:i.exteriorWalls||[],interiorWalls:i.interiorWalls||[],angledWalls:i.angledWalls||[],doors:i.doors||[],windows:i.windows||[],stories:x})}function Fi(i,s){const o={...Le,...i.trim||{}},{lf:a}=Xe(i),_=[],x=(r,d,u)=>{const f=Math.ceil(d);f>0&&_.push({name:r,quantity:f,unit:"lf",unitCost:u,totalCost:f*u})};return a.doorCasing&&a.windowCasing&&o.doorCasingIn===o.windowCasingIn?x(`Door & Window Casing (${o.doorCasingIn}")`,a.casing,s.casingPerLF):(x(`Door Casing (${o.doorCasingIn}")`,a.doorCasing,s.casingPerLF),x(`Window Casing (${o.windowCasingIn}")`,a.windowCasing,s.casingPerLF)),x(`Exterior Door/Window Trim (${o.exteriorTrimIn}")`,a.extTrim,s.extTrimPerLF),x(`Baseboard (${o.baseboardIn}")`,a.baseboard,s.baseboardPerLF),x(`Crown Molding (${o.crownIn}")`,a.crown,s.crownPerLF),_}const Ri=(i,s="all",o)=>{const{shape:a,widthFt:_,widthInches:x,lengthFt:r,lengthInches:d,lRightDepthFt:u,lRightDepthInches:f,lBackWidthFt:n,lBackWidthInches:m,uWalls:S,uWallsInches:C,uDirection:H,lDirection:Z,hLeftBarWidthFt:t,hLeftBarWidthInches:V,hRightBarWidthFt:l,hRightBarWidthInches:T,hMiddleBarHeightFt:P,hMiddleBarHeightInches:U,hMiddleBarOffsetFt:Y,hMiddleBarOffsetInches:I,tTopWidthFt:y,tTopWidthInches:z,tTopLengthFt:E,tTopLengthInches:F,tStemWidthFt:O,tStemWidthInches:Q,tStemLengthFt:b,tStemLengthInches:G,wallHeightFt:J,wallHeightInches:K,wallThicknessIn:j,doors:X,windows:ee,bumpouts:_e,interiorWalls:xe,exteriorWalls:qe,studSpacing:Ke,studThickness:Ze,headerType:Qe,headerHeight:et,bottomPlates:tt,topPlates:it,doorRoAllowance:nt,windowRoAllowance:at,addSheathing:st,sheathingThickness:ot,addInsulation:rt,insulationThickness:lt,addDrywall:_t,drywallThickness:dt,foundationType:ht,slabThicknessIn:pt,thickenedEdgeDepthIn:ct,stemWallHeightIn:ft,stemWallAboveIn:Me,stemWallBelowIn:Ge,stemWallThicknessIn:gt,footingWidthIn:wt,footingThicknessIn:ut,foundationShape:mt,addFloorFraming:xt,joistSpacing:bt,joistSize:yt,joistDirection:zt,floorBays:It,addSubfloor:kt,subfloorThickness:jt,subfloorMaterial:vt,rimJoistThickness:$t,enableGirderSystem:St,girderSpanThresholdFt:Wt,girderPostSpacingFt:Tt,girderSize:Bt,girderPostSize:Ft,girderPierSize:Rt,addPocketBeams:Lt,pocketBeamsOnlyAtGirderEnds:Mt,generateDimensions:Gt,solidWallsOnly:Ct,additionalStories:Ht,upperFloorWallHeightFt:be,upperFloorWallHeightIn:ye,upperFloorJoistSize:le,combinedBlocks:de,shapeBlocks:Ce,roofType:Pt,roofPitch:Ot,roofOverhangIn:Dt,trussSpacing:Et,trussType:Jt,roofSheathingThickness:At,roofParts:Nt,trussRuns:Vt,dormers:He}=i,L=(e,p)=>M(e)*12+M(p),Ut=M(L(_,x)),ze=M(L(r,d)),Ie=M(L(J,K)),Yt=M(L(u,f)),Xt=M(L(n,m)),qt=M(L(t,V)),Kt=M(L(l,T)),Zt=M(L(P,U)),Qt=M(L(Y,I)),ei=M(L(y,z)),ti=M(L(E,F)),ii=M(L(O,Q)),ni=M(L(b,G)),ai=_e.map(e=>`  {id: '${e.id}', wall: ${e.wall}, x_in: ${L(e.xFt,e.xInches)}, width_in: ${M(e.widthIn)}, depth_in: ${M(e.depthIn)}}`).join(`,
`),si=X.map(e=>`  {id: '${e.id}', wall: ${e.wall}, x_in: ${L(e.xFt,e.xInches)}, width_in: ${M(e.widthIn)}, height_in: ${M(e.heightIn)}, floor_index: ${e.floorIndex||0}}`).join(`,
`),oi=ee.map(e=>`  {id: '${e.id}', wall: ${e.wall}, x_in: ${L(e.xFt,e.xInches)}, width_in: ${M(e.widthIn)}, height_in: ${M(e.heightIn)}, sill_height_in: ${M(e.sillHeightIn)}, floor_index: ${e.floorIndex||0}}`).join(`,
`),ri=(i.angledWalls||[]).map(e=>{const p=Math.hypot(e.bx-e.ax,e.by-e.ay)||1,c=(e.bx-e.ax)/p,B=(e.by-e.ay)/p,R=(e.ax+e.bx)/2,w=(e.ay+e.by)/2,g=e.face&&e.face.length?e.face.reduce((k,N)=>k+N.x,0)/e.face.length:R,A=e.face&&e.face.length?e.face.reduce((k,N)=>k+N.y,0)/e.face.length:w,v=(g-R)*-B+(A-w)*c>0?1:-1,W=k=>+k.toFixed(3);return`  {id: ${e.id}, ax: ${W(e.ax)}, ay: ${W(e.ay)}, bx: ${W(e.bx)}, by: ${W(e.by)}, thickness_in: ${M(e.thicknessIn)}, ext_dir: ${v}, floor_index: ${e.floorIndex||0}}`}).join(`,
`),li=(i.shellOutlines||[]).filter(e=>Array.isArray(e.pts)&&e.pts.length>=3).map(e=>`  {floor_index: ${e.floorIndex}, pts: [${e.pts.map(p=>`[${+p.x.toFixed(3)}, ${+p.y.toFixed(3)}]`).join(", ")}]}`).join(`,
`),ge=de&&de.length>0?de:Ce,_i=(ge||[]).map(e=>`  {id: '${e.id}', x: ${e.x}, y: ${e.y}, w: ${e.w}, h: ${e.h}}`).join(`,
`),di=(It||[]).map(e=>`  { label: '${e.label}', dir: '${e.joistDirection}', x: ${e.x}, y: ${e.y}, w: ${e.width}, h: ${e.height}, foundation_type: '${e.foundationType||"default"}' }`).join(`,
`),hi=(i.stairs||[]).map(e=>{const p=Ye(e),c=B=>+B.toFixed(3);return`  { x0: ${c(p.x)}, y0: ${c(p.y)}, x1: ${c(p.x+p.w)}, y1: ${c(p.y+p.d)}, rise: ${c(Math.max(12,e.totalRiseIn||108))} }`}).join(`,
`),pi=xe.map(e=>{let p=L(e.xFt,e.xInches),c=L(e.yFt,e.yInches),B=L(e.lengthFt,e.lengthInches);const R=e.orientation==="horizontal";let w=R?B:e.thicknessIn,g=R?e.thicknessIn:B;w<0&&(p+=w,w=Math.abs(w)),g<0&&(c+=g,g=Math.abs(g));const A=Math.abs(B);return`  {id: ${e.id}, x_in: ${p}, y_in: ${c}, length_in: ${A}, thickness_in: ${e.thicknessIn}, orientation: '${e.orientation}', floor_index: ${e.floorIndex||0}}`}).join(`,
`);let he=[...qe];if(a==="custom"){const e=de&&de.length>0?de:Ce;he.length===0&&e&&e.length>0&&e.forEach((p,c)=>{const B=(c+1)*100;he.push({id:B+1,orientation:"horizontal",xFt:0,xInches:p.x,yFt:0,yInches:p.y,lengthFt:0,lengthInches:p.w,thicknessIn:j,exteriorSide:-1}),he.push({id:B+2,orientation:"horizontal",xFt:0,xInches:p.x,yFt:0,yInches:p.y+p.h-j,lengthFt:0,lengthInches:p.w,thicknessIn:j,exteriorSide:1}),he.push({id:B+3,orientation:"vertical",xFt:0,xInches:p.x,yFt:0,yInches:p.y+j,lengthFt:0,lengthInches:p.h-2*j,thicknessIn:j,exteriorSide:-1}),he.push({id:B+4,orientation:"vertical",xFt:0,xInches:p.x+p.w-j,yFt:0,yInches:p.y+j,lengthFt:0,lengthInches:p.h-2*j,thicknessIn:j,exteriorSide:1})})}const ci=he.map(e=>{let p=L(e.xFt,e.xInches),c=L(e.yFt,e.yInches),B=L(e.lengthFt,e.lengthInches);const R=e.orientation==="horizontal";let w=R?B:e.thicknessIn,g=R?e.thicknessIn:B;w<0&&(p+=w,w=Math.abs(w)),g<0&&(c+=g,g=Math.abs(g)),R?e.exteriorSide===1&&(c-=e.thicknessIn):e.exteriorSide===1&&(p-=e.thicknessIn);const A=Math.abs(B);return`  {id: ${e.id}, x_in: ${p}, y_in: ${c}, length_in: ${A}, thickness_in: ${e.thicknessIn}, orientation: '${e.orientation}', exteriorSide: ${e.exteriorSide}}`}).join(`,
`),fi=Nt.map(e=>`  {id: '${e.id}', type: '${e.type}', pitch: ${e.pitch}, width_in: ${e.widthIn}, length_in: ${e.lengthIn}, ridge_direction: '${e.ridgeDirection}', x_in: ${e.x}, y_in: ${e.y}}`).join(`,
`),gi=Vt.map(e=>{const p=e.customCorners,c=p?`, custom_corners: {nw_dx: ${p.nw.dx}, nw_dy: ${p.nw.dy}, ne_dx: ${p.ne.dx}, ne_dy: ${p.ne.dy}, sw_dx: ${p.sw.dx}, sw_dy: ${p.sw.dy}, se_dx: ${p.se.dx}, se_dy: ${p.se.dy}}`:"",B=e.edgeOverrides,R=B?`, edge_overrides: {north: '${B.north||"auto"}', south: '${B.south||"auto"}', east: '${B.east||"auto"}', west: '${B.west||"auto"}'}`:"";return`  {id: '${e.id}', type: '${e.type}', bearing_height_in: ${Number.isFinite(e.bearingHeightIn)?e.bearingHeightIn:"nil"}, span_in: ${e.spanFt*12}, pitch: ${e.pitch}, length_in: ${e.lengthFt*12}, spacing_in: ${e.spacingIn}, overhang_in: ${e.overhangIn}, heel_height_in: ${e.heelHeightIn}, plies: ${e.plies}, x_in: ${e.x}, y_in: ${e.y}, rotation: ${e.rotation}, ridge_ratio: ${e.ridgeRatio||50}, fascia_in: ${e.fasciaIn||0}, roof_style: '${e.roofStyle||"gable"}', framing_mode: '${e.framingMode||"solid"}', has_plywood: ${e.hasPlywood?"true":"false"}${c}${R}}`}).join(`,
`),wi=He?He.map(e=>`  {id: '${e.id}', x_in: ${e.x}, y_in: ${e.y}, width_in: ${e.widthIn}, depth_in: ${e.depthIn}, rotation: ${e.rotation}, pitch: ${e.pitch||6}, overhang_in: ${e.overhangIn||12}, fascia_in: ${e.fasciaIn||0}, wall_height_in: ${e.wallHeightIn||48}}`).join(`,
`):"",ui=Object.keys(S).map(e=>{const p=M(L(S[e],C[e]));return`u_${e} = ${p}`}).join(`
`),mi=a==="custom"&&ge&&ge.length>0?Math.max(...ge.map(e=>M(e.y)+M(e.h))):ze,we=typeof s=="number"?`Wall ${s}`:s==="all"?"House Shell":s.charAt(0).toUpperCase()+s.slice(1),ke=i.stairs||[];let Pe="";if(ke.length>0){const e=c=>+c.toFixed(3),p=ke.map(c=>{const B=Re(c),R=[];return R.push("    stair_g = f_ents.add_group"),R.push(`    stair_g.name = "Stair - ${(c.name||"Stair").replace(/["\\\\#]/g,"")}"`),R.push("    sg = stair_g.entities"),B.boxes.forEach(w=>{R.push(`    draw_box.call(sg, ${e(w.x)}, ${e(w.z)}, ${e(w.y)}, ${e(w.w)}, ${e(w.d)}, ${e(w.h)}, "Stair ${w.part==="landing"?"Landing":"Step"}", mat_stair)`)}),B.wedges.forEach(w=>{const g=w.endDeg-w.startDeg,A=Math.max(2,Math.ceil(g/7.5)),v=(k,N)=>{const D=(w.startDeg+N*g/A)*Math.PI/180;return`[${e(w.cx+k*Math.cos(D))}, ${e(w.cz+k*Math.sin(D))}, ${e(w.topY-w.thickness)}]`},W=[];for(let k=0;k<=A;k++)W.push(v(w.outerR,k));for(let k=A;k>=0;k--)W.push(v(w.innerR,k));R.push(`    begin
      wf = sg.add_group
      wf.name = "Stair Tread (Wedge)"
      wface = wf.entities.add_face([${W.join(", ")}])
      if wface
        wface.reverse! if wface.normal.z < 0
        wface.pushpull(${e(w.thickness)})
        wf.material = mat_stair
      end
    rescue => e
      puts "Stair wedge skipped: #{e.message}"
    end`)}),B.bars.forEach(w=>{const g=[w.p1[0],w.p1[2],w.p1[1]],A=[w.p2[0],w.p2[2],w.p2[1]],v=[A[0]-g[0],A[1]-g[1],A[2]-g[2]],W=Math.hypot(v[0],v[1],v[2]);if(W<.1)return;const k=w.part==="rail"?"Handrail":w.part==="baluster"?"Baluster":w.part==="pole"?"Center Pole":"Newel Post";R.push(`    begin
      cg = sg.add_group
      cg.name = "Stair ${k}"
      cedges = cg.entities.add_circle(Geom::Point3d.new(${e(g[0])}, ${e(g[1])}, ${e(g[2])}), Geom::Vector3d.new(${e(v[0])}, ${e(v[1])}, ${e(v[2])}), ${e(w.r)}, 12)
      cface = cg.entities.add_face(cedges)
      if cface
        cv = Geom::Vector3d.new(${e(v[0])}, ${e(v[1])}, ${e(v[2])})
        cface.reverse! if (cface.normal % cv) < 0
        cface.pushpull(${e(W)})
        cg.material = mat_rail
      end
    rescue => e
      puts "Stair bar skipped: #{e.message}"
    end`)}),R.push(`    stair_tr = Geom::Transformation.translation(Geom::Vector3d.new(${e(c.x)}, ${e(c.y)}, 0)) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${e(c.rotation||0)}.degrees)`),R.push("    stair_g.transform!(stair_tr)"),R.join(`
`)});Pe=`
  # --- STAIRS GENERATION ---
  if ['all', 'floor'].include?("${s}")
    puts "Generating ${ke.length} stair(s)..."
    mat_stair = get_material.call("Stair Wood", "#d97706")
    mat_rail = get_material.call("Stair Rail", "#78350f")
${p.join(`

`)}
  end
`}const je=(i.assets||[]).filter(e=>{var c;const p=(c=Fe(e.type))==null?void 0:c.cabinet;return p&&!p.opening});let Oe="";if(je.length>0){const e=g=>+g.toFixed(3),c=(le==="2x6"?5.5:le==="2x8"?7.25:le==="2x10"?9.25:11.25)+(i.addSubfloor?i.subfloorThickness:0),B=L(be,ye),R=g=>g<=0?0:Ie+c+(g-1)*(B+c),w=je.map(g=>{const A=Fe(g.type),v=A.cabinet,W=g.scale||1,{w:k,d:N,h:D,bottom:te}=Ne(g),q=g.finishColor||v.defaultFinish,re=g.counterColor||v.defaultCounter||"#78716c",ce=v.mount==="wall"?0:3.5*W,xi=D-ce,$=[];$.push("    cab_g = f_ents.add_group"),$.push(`    cab_g.name = "${A.name.replace(/["\\#]/g,"")} ${Math.round(g.widthIn||A.widthIn)}in"`),$.push("    cg = cab_g.entities"),$.push(`    cab_fin = get_material.call("Cabinet ${q}", "${q}")`),$.push('    cab_pull = get_material.call("Cabinet Pull", "#52525b")');const pe=(h,ne,ae,se,ie,$e,ue,bi="cab_fin")=>$.push(`    draw_box.call(cg, ${e(h)}, ${e(ne)}, ${e(ae)}, ${e(se)}, ${e(ie)}, ${e($e)}, "${ue}", ${bi})`),Ee=()=>{for(const h of Ii(g)){const ne=Math.max(.01,h.w-.5),ae=Math.max(.01,h.h-.5);if($.push("    front_g = cg.add_group"),$.push(`    front_g.name = "${h.name}"`),$.push("    fe = front_g.entities"),$.push(`    draw_box.call(fe, ${e(-ne/2-h.pivot)}, 0, ${e(-ae/2)}, ${e(ne)}, 0.75, ${e(ae)}, "${h.name}", cab_fin)`),h.handle){const se=h.handle.vertical?.6:4,ie=h.handle.vertical?4:.6;$.push(`    draw_box.call(fe, ${e(h.handle.x-h.pivot-se/2)}, 0.75, ${e(h.handle.y-ie/2)}, ${se}, 1, ${ie}, "Cabinet Pull", cab_pull)`)}$.push(`    front_tr = Geom::Transformation.translation(Geom::Vector3d.new(${e(h.x)}, ${e(h.depth)}, ${e(h.y)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${e(h.rotation)}.degrees) * Geom::Transformation.translation(Geom::Vector3d.new(${e(h.pivot)},0,0)) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${e(h.swing)}.degrees)`),$.push("    front_g.transform!(front_tr)")}},Je=()=>{for(const h of zi(g))$.push("    shell_g = cg.add_group"),$.push(`    draw_box.call(shell_g.entities, ${e(-h.w/2)}, ${e(-h.d/2)}, ${e(-h.h/2)}, ${e(h.w)}, ${e(h.d)}, ${e(h.h)}, "${h.name}", cab_fin)`),$.push(`    shell_g.transform!(Geom::Transformation.translation(Geom::Vector3d.new(${e(h.x)},${e(h.depth)},${e(h.y)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${e(h.rotation)}.degrees))`)},ve=()=>{$.push(`    cab_tr = Geom::Transformation.translation(Geom::Vector3d.new(${e(g.x)}, ${e(g.y)}, ${e(R(g.floorIndex||0))})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${e(g.rotation||0)}.degrees)`),$.push("    cab_g.transform!(cab_tr)")},fe=(h,ne,ae,se,ie)=>{const $e=h.map(ue=>`[${e(ue.x)}, ${e(ue.y)}, ${e(ne)}]`).join(", ");$.push(`    begin
      pg = cg.add_group
      pg.name = "${se}"
      pf = pg.entities.add_face([${$e}])
      if pf
        pf.reverse! if pf.normal.z < 0
        pf.pushpull(${e(ae)})
        pg.material = ${ie}
      end
    rescue => e
      puts "${se} skipped: #{e.message}"
    end`)},Ae=()=>{for(const h of ki(g).parts)fe(h.footprint,h.bottom,h.thickness,h.name,"cab_fin")};if(v.appliance==="hood")return pe(-k/2,-N/2,te,k,N,D*.3,"Hood Canopy"),pe(-k*.2,-N/2,te+D*.3,k*.4,N*.4,D*.7,"Hood Chimney"),ve(),$.join(`
`);if(v.panel)return pe(-k/2,-N/2,te,k,N,D,"Cabinet End Panel"),ve(),$.join(`
`);if(v.corner){const h=Ue(k,N),ne=1*W,ae=h.map(ie=>({x:ie.x>0?ie.x+ne:ie.x,y:ie.y>0?ie.y+ne:ie.y}));$.push('    cab_kick = get_material.call("Cabinet Toe Kick", "#292524")'),fe(h,te,ce,"Cabinet Toe Kick","cab_kick"),Je();const se=Math.min(.75*W,xi/8);return fe(h,te+ce,se,"Cabinet Bottom","cab_fin"),fe(h,te+D-se,se,"Cabinet Top","cab_fin"),Ae(),Ee(),v.hasCounter&&($.push(`    cab_top = get_material.call("Countertop ${re}", "${re}")`),fe(ae,te+D,1.5*W,"Countertop","cab_top")),ve(),$.join(`
`)}if(ce>0&&($.push('    cab_kick = get_material.call("Cabinet Toe Kick", "#292524")'),pe(-(k-1*W)/2,-1.25*W-(N-2.5*W)/2,te,k-1*W,N-2.5*W,ce,"Cabinet Toe Kick","cab_kick")),v.sinkBase){$.push(`    cab_top = get_material.call("Countertop ${re}", "${re}")`),$.push('    sink_metal = get_material.call("Sink Stainless", "#cbd5e1")');for(const h of Ve(g).parts)pe(h.x,h.y,h.z,h.w,h.d,h.h,h.name,h.material==="counter"?"cab_top":h.material==="sink"?"sink_metal":"cab_fin")}else Je();if(Ae(),Ee(),v.hasCounter&&!v.sinkBase){const h=v.island?1.5*W:1*W,ne=1.5*W,ae=v.island?1.5*W:0;$.push(`    cab_top = get_material.call("Countertop ${re}", "${re}")`),pe(-(k+2*h)/2,-N/2-ae,te+D,k+2*h,N+ne+ae,1.5*W,"Countertop","cab_top")}return $.push(`    cab_tr = Geom::Transformation.translation(Geom::Vector3d.new(${e(g.x)}, ${e(g.y)}, ${e(R(g.floorIndex||0))})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${e(g.rotation||0)}.degrees)`),$.push("    cab_g.transform!(cab_tr)"),$.join(`
`)});Oe=`
  # --- CABINETS GENERATION ---
  if ['all', 'interior'].include?("${s}")
    puts "Generating ${je.length} cabinet(s)..."
${w.join(`

`)}
  end
`}let De="";{const e={...Le,...i.trim||{}};if(e.doorCasing||e.windowCasing||e.exteriorTrim||e.baseboard||e.crown){const c=D=>+D.toFixed(3),R=(le==="2x6"?5.5:le==="2x8"?7.25:le==="2x10"?9.25:11.25)+(i.addSubfloor?i.subfloorThickness:0),w=L(be,ye),g=D=>D<=0?0:Ie+R+(D-1)*(w+R),{pieces:A}=Xe(i,g),v=A.filter(D=>D.kind!=="extTrim"),W=A.filter(D=>D.kind==="extTrim"),k=(D,te)=>D.map(q=>{if(q.angle===void 0)return`    draw_box.call(trim_ents, ${c(q.x)}, ${c(q.y)}, ${c(q.z)}, ${c(q.w)}, ${c(q.d)}, ${c(q.h)}, "${te}", trim_mat)`;const re=q.angle*180/Math.PI;return`    ag = trim_ents.add_group
    ag.name = "${te}"
    draw_box.call(ag.entities, ${c(-q.w/2)}, ${c(-q.d/2)}, 0, ${c(q.w)}, ${c(q.d)}, ${c(q.h)}, "${te}", trim_mat)
    ag.transform!(Geom::Transformation.translation(Geom::Vector3d.new(${c(q.x)}, ${c(q.y)}, ${c(q.z)})) * Geom::Transformation.rotation(Geom::Point3d.new(0,0,0), Geom::Vector3d.new(0,0,1), ${c(re)}.degrees))`}).join(`
`),N=`    trim_g = f_ents.add_group
    trim_g.name = "Trim & Molding"
    trim_ents = trim_g.entities
    trim_mat = get_material.call("Trim ${e.color}", "${e.color}")`;De=`
  # --- TRIM & MOLDING GENERATION ---
${v.length>0?`  if ['all', 'interior'].include?("${s}")
    puts "Generating ${v.length} interior trim piece(s)..."
${N}
${k(v,"Interior Trim")}
  end`:""}
${W.length>0?`  if ['all', 'exterior'].include?("${s}")
    puts "Generating ${W.length} exterior trim piece(s)..."
${N.replace(/trim_g/g,"xtrim_g").replace(/trim_ents/g,"xtrim_ents").replace(/trim_mat/g,"xtrim_mat").replace("Trim & Molding","Exterior Trim")}
${k(W,"Exterior Trim").replace(/trim_ents/g,"xtrim_ents").replace(/trim_mat/g,"xtrim_mat")}
  end`:""}
`}}return`# House Shell Generator for SketchUp
# Section: ${we}
# Generated by Blueprint Drafter

puts "Starting House Shell Generator... (script v2026-07-21.3 — trim on angled walls)"
model = Sketchup.active_model
entities = model.active_entities
puts "Model: #{model.title}"
puts "Entities: #{entities.length}"

# --- CONFIGURATION ---
shape = '${a}'
puts "Shape: #{shape}"
width_in = ${Ut}
length_in = ${ze}
total_length = ${mi}
lRightDepthIn = ${Yt}
lBackWidthIn = ${Xt}
hLeftBarWidthIn = ${qt}
hRightBarWidthIn = ${Kt}
hMiddleBarHeightIn = ${Zt}
hMiddleBarOffsetIn = ${Qt}
tTopWidthIn = ${ei}
tTopLengthIn = ${ti}
tStemWidthIn = ${ii}
tStemLengthIn = ${ni}
${ui}
u_direction = '${H}'
l_direction = '${Z}'
wall_height_in = ${Ie}
wall_thickness_in = ${j}
foundation_type = '${ht}'
slab_thickness = ${pt}
thickened_edge_depth = ${ct}
stem_wall_height = ${ft}
stem_wall_above = ${Me!==void 0?Me:18}
stem_wall_below = ${Ge!==void 0?Ge:12}
stem_wall_thickness = ${gt}
footing_width = ${wt}
footing_thickness = ${ut}
foundation_shape = '${mt}'

foundation_height = 0
if foundation_type == 'slab' || foundation_type == 'slab-on-grade'
  foundation_height = slab_thickness
elsif foundation_type != 'none'
  foundation_height = stem_wall_height
end

# --- CUSTOM BLOCKS ---
combined_blocks = [
${_i}
]

# --- FLOOR OPTIONS ---
add_floor_framing = ${xt?"true":"false"}
joist_spacing = ${bt}
joist_size = '${yt}'
joist_direction = '${zt}'
add_subfloor = ${kt?"true":"false"}
subfloor_thickness = ${jt}
rim_joist_thickness = ${$t}
enable_girder_system = ${St?"true":"false"}
girder_span_threshold = ${Wt}
girder_post_spacing = ${Tt}
girder_size = '${Bt}'
girder_post_size = '${Ft}'
girder_pier_size = '${Rt}'
add_pocket_beams = ${Lt?"true":"false"}
pocket_beams_only_at_girder_ends = ${Mt?"true":"false"}
floor_bays = [
${di}
]

# --- STAIRWELL OPENINGS ---
stair_openings = [
${hi}
]

# --- MULTI-STORY OPTIONS ---
additional_stories = ${Ht}
upper_floor_wall_height = ${L(be,ye)}
upper_floor_joist_size = '${le}'
subfloor_material = '${vt}'

# --- LAYERS ---
add_sheathing = ${st?"true":"false"}
sheathing_thickness = ${ot}
add_insulation = ${rt?"true":"false"}
insulation_thickness = ${lt}
add_drywall = ${_t?"true":"false"}
drywall_thickness = ${dt}

# --- COLORS ---
color_sheathing = '#c4a484' # Light Brown
color_insulation = '#f472b6' # Pink
color_drywall = '#ffffff' # White

# --- BUMPOUTS ---
bumpouts = [
${ai}
]

# --- DOOR PLACEMENT ---
doors = [
${si}
]

# --- WINDOW PLACEMENT ---
windows = [
${oi}
]

# --- INTERIOR WALLS ---
interior_walls = [
${pi}
]

# --- CUSTOM EXTERIOR WALLS ---
custom_exterior_walls = [
${ci}
]

# --- ANGLED EXTERIOR WALLS (traced diagonals) ---
angled_walls = [
${ri}
]

# --- TRACED SHELL FOOTPRINT LOOPS (per floor, model inches) ---
shell_outlines = [
${li}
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
stud_spacing = ${Ke}
stud_thickness = ${Ze}
header_type = '${Qe}'
header_height = ${et}
bottom_plates = ${tt}
top_plates = ${it}
plate_height = 1.5
door_ro_allowance = ${nt}
window_ro_allowance = ${at}

# --- DIMENSIONS ---
generate_dimensions = ${Gt?"true":"false"}
solid_walls_only = ${Ct?"true":"false"}

# --- ROOF FRAMING ---
roof_type = '${Pt}'
roof_pitch = ${Ot}
roof_overhang_in = ${Dt}
truss_spacing = ${Et}
truss_type = '${Jt}'
roof_sheathing_thickness = ${At}

# --- ROOF PARTS ---
roof_parts = [
${fi}
]

# --- TRUSS RUNS ---
truss_runs = [
${gi}
]

# --- DORMERS ---
dormers = [
${wi}
]

# -------------------------------

model.start_operation('Generate ${we}', true)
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
  if ['all', 'foundation'].include?("${s}") && foundation_type != 'none'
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
  if ['all', 'floor'].include?("${s}") && add_floor_framing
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
  if ['all', 'exterior'].include?("${s}") || "${s}".to_i > 0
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
  if ['all', 'interior'].include?("${s}") || "${s}".to_i > 0
    puts "Generating interior walls..."
    interior_walls.select{|iw| (iw[:floor_index] || 0) == 0}.each do |iw|
      draw_wall_framing.call(iw[:id], iw[:x_in], iw[:y_in], iw[:length_in], iw[:thickness_in], iw[:orientation] == 'horizontal', 1, 0, 0, 0, 0, true, false)
    end
  end

  # 5. Upper Stories — floor framing + walls for each additional story
  if ['all', 'exterior', 'interior', 'floor'].include?("${s}") && additional_stories > 0
    puts "Generating upper stories..."
    upper_z = wall_height_in
    
    additional_stories.times do |story_i|
      floor_num = story_i + 1
      upper_joist_h = upper_floor_joist_size == '2x6' ? 5.5 : upper_floor_joist_size == '2x8' ? 7.25 : upper_floor_joist_size == '2x10' ? 9.25 : 11.25
      upper_floor_sys_h = upper_joist_h + (add_subfloor ? subfloor_thickness : 0)
      
      # Upper story wall Z offset (this is the top of the upper floor system)
      wall_z = upper_z + upper_floor_sys_h

      # Upper floor framing
      if ['all', 'floor'].include?("${s}") && add_floor_framing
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
      if ['all', 'exterior'].include?("${s}")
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
      if ['all', 'interior'].include?("${s}")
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
  if truss_runs.length > 0
    puts "Generating Truss Runs..."
    mat_framing = get_material.call("Roof Framing", "#e5e7eb")
    
${o||`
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
${Pe}
${Oe}
${De}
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
  puts "Generation of ${we} Completed Successfully!"
rescue => e
  model.abort_operation
  puts "Error generating ${we}: #{e.message}"
  puts e.backtrace.join("
")
end
`};export{Le as D,Ye as a,Si as b,ki as c,Ri as g,Bi as s,Fi as t};
