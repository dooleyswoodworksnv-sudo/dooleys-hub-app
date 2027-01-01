import{r as w,j as r}from"./react-wagBeBOd.js";import{c as k}from"./main-tt8Zo7D1.js";import{aq as it,ar as lt,x as dt,as as ct,at as pt,au as ut,av as ht,aw as xt,ag as _}from"./icons-B2I5O5T3.js";const mt=(t,s,o)=>{const d=o.x-s.x,u=o.y-s.y,h=d*d+u*u,p=h===0?0:Math.max(0,Math.min(1,((t.x-s.x)*d+(t.y-s.y)*u)/h));return Math.hypot(t.x-(s.x+p*d),t.y-(s.y+p*u))},S=(t,s)=>s.length===1?Math.hypot(t.x-s[0].x,t.y-s[0].y):Math.min(...s.slice(1).map((o,d)=>mt(t,s[d],o))),K=32;function bt(t,s,o){var m;const d=g=>({x:g.x/100*o.width,y:g.y/100*o.height}),u=d(s),{x:h,y:p,width:i=0,height:c=0}=t;if(t.type==="rect")return S(u,[{x:h,y:p},{x:h+i,y:p},{x:h+i,y:p+c},{x:h,y:p+c},{x:h,y:p}].map(d));if(t.type==="circle")return S(u,Array.from({length:37},(g,v)=>{const y=v/36*2*Math.PI;return d({x:h+Math.abs(i)*Math.cos(y),y:p+Math.abs(c)*Math.sin(y)})}));if((m=t.points)!=null&&m.length)return S(u,t.points.map(d));const l=d(t);return S(u,[l,{x:l.x,y:l.y-K+10}])}function gt(t,s,o,d=18){let u;for(const h of t)for(const p of h.marks??[]){const i=bt(p,s,o);i<=d&&(u={mark:p,itemId:h.id},d=i)}return u}function ft(t){if(t.type==="rect"||t.type==="circle")return Math.abs(t.width??0)<1&&Math.abs(t.height??0)<1;if(t.type==="arrow"){const[s,o]=t.points??[];return!s||!o||Math.hypot(o.x-s.x,o.y-s.y)<1}return!1}const Y={Red:"#ef4444",Orange:"#f97316",Yellow:"#eab308",Green:"#10b981",Blue:"#3b82f6",Purple:"#a855f7"},wt=[["pin","Pin",it],["rect","Box",lt],["circle","Circle",dt],["arrow","Arrow",ct],["pen","Pen",pt],["select","Select a mark",ut],["erase","Erase a mark",ht]];function vt(t){var s;return t.type==="rect"?{x:Math.min(t.x,t.x+(t.width??0)),y:Math.min(t.y,t.y+(t.height??0))}:t.type==="circle"?{x:t.x,y:t.y-Math.abs(t.height??0)}:((s=t.points)==null?void 0:s[0])??t}function yt({mark:t,ratio:s,dashed:o}){var c;const d={fill:"none",stroke:t.color,strokeWidth:t.strokeWidth,strokeLinecap:"round",strokeLinejoin:"round",vectorEffect:"non-scaling-stroke",strokeDasharray:o?"8 6":void 0},{width:u=0,height:h=0}=t;if(t.type==="rect")return r.jsx("rect",{...d,x:Math.min(t.x,t.x+u),y:Math.min(t.y,t.y+h)*s,width:Math.abs(u),height:Math.abs(h)*s});if(t.type==="circle")return r.jsx("ellipse",{...d,cx:t.x,cy:t.y*s,rx:Math.abs(u),ry:Math.abs(h)*s});const p=((c=t.points)==null?void 0:c.map(l=>({x:l.x,y:l.y*s})))??[];if(t.type==="pin"||!p.length)return null;let i=p.map((l,m)=>`${m?"L":"M"}${l.x} ${l.y}`).join(" ");if(t.type==="arrow"&&p.length>1){const[l,m]=p,g=Math.atan2(m.y-l.y,m.x-l.x),v=y=>`${m.x-4*Math.cos(g+y)} ${m.y-4*Math.sin(g+y)}`;i+=` M${v(.5)} L${m.x} ${m.y} L${v(-.5)}`}else p.length===1&&(i+=" l0.01 0");return r.jsx("path",{...d,d:i})}function $t({url:t,alt:s,items:o,drawing:d,selected:u,className:h}){const[p,i]=w.useState(0),c=o.flatMap((l,m)=>(l.marks??[]).map(g=>({mark:g,number:m+1,chosen:l.id===u})));return d&&c.push({mark:d,number:0,chosen:!1}),r.jsxs("div",{className:"relative w-fit max-w-full mx-auto",children:[r.jsx("img",{src:t,alt:s,draggable:!1,className:k("block max-w-full select-none",h),onLoad:l=>i(l.currentTarget.naturalHeight/l.currentTarget.naturalWidth)}),p>0&&r.jsxs("div",{className:"absolute inset-0 pointer-events-none",children:[r.jsx("svg",{"aria-hidden":!0,className:"absolute inset-0 w-full h-full",viewBox:`0 0 100 ${100*p}`,preserveAspectRatio:"none",children:c.map(({mark:l,chosen:m})=>r.jsx(yt,{mark:l,ratio:p,dashed:m},l.id))}),c.map(({mark:l,number:m,chosen:g})=>{const v=l.type==="pin";if(!v&&!m)return null;const y=vt(l);return r.jsxs("span",{"data-mark":l.type,className:"absolute flex flex-col items-center",style:{left:y.x+"%",top:y.y+"%",height:v?K:void 0,transform:`translate(-50%,${v?-100:-50}%)`},children:[r.jsx("span",{className:k("min-w-[22px] h-[22px] px-1 rounded-full border-2 text-[11px] leading-[18px] font-bold text-center text-black",g?"border-black outline outline-2 outline-white":"border-white"),style:{background:l.color},children:m||""}),v&&r.jsx("span",{className:"w-0 h-0 border-x-[5px] border-x-transparent border-t-[10px]",style:{borderTopColor:l.color}})]},l.id)})]})]})}const X=t=>Math.round(Math.max(0,Math.min(100,t))*10)/10;function Dt({url:t,items:s,trades:o,busy:d=!1,problem:u="",onSave:h,onClose:p}){const[i,c]=w.useState(s),[l,m]=w.useState("pin"),[g,v]=w.useState(Y.Red),[y,Q]=w.useState(3),[E,U]=w.useState(null),[Z,tt]=w.useState(null),[z,H]=w.useState([]),[q,C]=w.useState(""),L=w.useRef(null),P=w.useRef(null),B=w.useRef(null),W=new Set(s.map(e=>e.id)),j=e=>{L.current=e,tt(e)},T=(e,a)=>{C(""),c(n=>n.map(x=>x.id===e?{...x,...a}:x))},V=e=>c(a=>a.map(n=>{var x;return(x=n.marks)!=null&&x.some(N=>N.id===e)?{...n,marks:n.marks.filter(N=>N.id!==e)}:n}).filter(n=>{var x;return W.has(n.id)||((x=n.marks)==null?void 0:x.length)||n.title.trim()})),M=()=>{d||(i===s||window.confirm("Close without saving your marks and changes?"))&&p()},F=w.useRef(M);F.current=M,w.useEffect(()=>{var a;(a=B.current)==null||a.focus();const e=n=>{n.key==="Escape"&&F.current()};return window.addEventListener("keydown",e),()=>window.removeEventListener("keydown",e)},[]);const $=i.some(e=>e.id===E)?E:null,G=e=>{const a=P.current.getBoundingClientRect();return{x:X((e.clientX-a.left)/a.width*100),y:X((e.clientY-a.top)/a.height*100)}};function et(e){if(!e.isPrimary||e.button!==0)return;const a=G(e);if(l==="erase"||l==="select"){const n=gt(i,a,P.current.getBoundingClientRect());l==="select"?U((n==null?void 0:n.itemId)??null):n&&V(n.mark.id);return}e.currentTarget.setPointerCapture(e.pointerId),j({id:crypto.randomUUID(),type:l,...a,color:g,strokeWidth:y,...l==="pen"||l==="arrow"?{points:[a]}:l==="pin"?{}:{width:0,height:0}})}function at(e){const a=L.current;if(!a||!e.isPrimary)return;const n=G(e);if(a.type==="pin")j({...a,...n});else if(a.type==="arrow")j({...a,points:[a.points[0],n]});else if(a.type==="pen"){const x=a.points[a.points.length-1];Math.hypot(n.x-x.x,n.y-x.y)>=.4&&j({...a,points:[...a.points,n]})}else j({...a,width:J(n.x-a.x),height:J(n.y-a.y)})}function st(e){const a=L.current;!a||!e.isPrimary||(j(null),!ft(a)&&(C(""),H(n=>[...n,a.id]),c($?n=>n.map(x=>x.id===$?{...x,marks:[...x.marks??[],a]}:x):n=>[...n,{id:"iss-"+crypto.randomUUID(),title:"",assignee:"Unassigned",dueDate:"No Date",status:"open",source:"manual",severity:"Medium",marks:[a]}])))}function nt(){const e=i.findIndex(a=>!a.title.trim());if(e>=0){C(`Describe item ${e+1} before saving.`);return}if(!i.length){C("Mark at least one spot on the photo first.");return}h(i.map(a=>{var n;return{...a,title:a.title.trim(),trade:((n=a.trade)==null?void 0:n.trim())||void 0}}))}const rt=z.some(e=>i.some(a=>{var n;return(n=a.marks)==null?void 0:n.some(x=>x.id===e)})),ot=()=>{const e=[...z].reverse().find(a=>i.some(n=>{var x;return(x=n.marks)==null?void 0:x.some(N=>N.id===a)}));e&&(V(e),H(a=>a.filter(n=>n!==e)))},R="w-full bg-field border border-border p-2 text-sm text-text-primary placeholder:text-text-muted focus:border-accent-gold outline-none";return r.jsx("div",{ref:B,role:"dialog","aria-modal":"true","aria-label":"Mark up photo",tabIndex:-1,className:"hub-night fixed inset-0 z-50 bg-black/95 text-text-primary overflow-y-auto outline-none pt-[env(safe-area-inset-top)]",children:r.jsxs("div",{className:"min-h-full flex flex-col lg:flex-row lg:h-full gap-4 p-3 sm:p-6",children:[r.jsxs("div",{className:"flex-1 min-w-0 flex flex-col gap-3",children:[r.jsxs("div",{className:"flex flex-wrap items-center gap-2",children:[wt.map(([e,a,n])=>r.jsx("button",{type:"button",title:a,"aria-label":a,"aria-pressed":l===e,onClick:()=>m(e),className:k("w-10 h-10 grid place-items-center border transition-colors",l===e?"bg-gold-fill text-on-gold border-accent-gold":"bg-panel border-border text-text-muted hover:text-text-primary"),children:r.jsx(n,{className:"w-4 h-4"})},e)),r.jsx("button",{type:"button",title:"Undo last mark","aria-label":"Undo last mark",disabled:!rt,onClick:ot,className:"w-10 h-10 grid place-items-center border bg-panel border-border text-text-muted hover:text-text-primary disabled:opacity-40",children:r.jsx(xt,{className:"w-4 h-4"})}),r.jsx("span",{className:"flex",children:Object.entries(Y).map(([e,a])=>r.jsx("button",{type:"button","aria-label":e,title:e,"aria-pressed":g===a,onClick:()=>v(a),className:"w-8 h-10 grid place-items-center",children:r.jsx("span",{className:k("w-5 h-5 rounded-full",g===a&&"outline outline-2 outline-offset-2 outline-white"),style:{background:a}})},e))}),r.jsxs("select",{"aria-label":"Line weight",value:y,onChange:e=>Q(+e.target.value),className:"h-10 bg-panel border border-border px-2 text-xs text-text-primary",children:[r.jsx("option",{value:2,children:"Thin"}),r.jsx("option",{value:3,children:"Medium"}),r.jsx("option",{value:6,children:"Thick"})]})]}),r.jsx("div",{className:"lg:flex-1 grid place-items-center min-h-0",children:r.jsx("div",{ref:P,"data-testid":"markup-surface",className:l==="select"||l==="erase"?"cursor-pointer":"cursor-crosshair",style:{touchAction:"none"},onPointerDown:et,onPointerMove:at,onPointerUp:st,onPointerCancel:()=>j(null),children:r.jsx($t,{url:t,alt:"Photo to mark up",items:i,drawing:Z,selected:$,className:"max-h-[50dvh] lg:max-h-[80dvh]"})})})]}),r.jsxs("aside",{className:"lg:w-[360px] shrink-0 flex flex-col gap-3 bg-bg-surface border border-border p-4 lg:overflow-y-auto",children:[r.jsxs("div",{className:"flex items-center justify-between",children:[r.jsx("h2",{className:"text-sm font-bold uppercase tracking-widest",children:"Items on this photo"}),r.jsx("button",{type:"button","aria-label":"Close",onClick:M,className:"p-1 text-text-muted hover:text-text-primary",children:r.jsx(_,{className:"w-5 h-5"})})]}),r.jsx("p",{className:"text-xs text-text-muted",children:$?`New marks go on item ${i.findIndex(e=>e.id===$)+1}. Tap its number again to stop.`:"Each mark you draw becomes a new item. To add marks to an item already here, tap its number first."}),i.map((e,a)=>r.jsxs("div",{"data-testid":"markup-item",className:k("border p-3 grid gap-2",$===e.id?"border-accent-gold":"border-border"),children:[r.jsxs("div",{className:"flex gap-2 items-center",children:[r.jsx("button",{type:"button","aria-pressed":$===e.id,"aria-label":`Add marks to item ${a+1}`,onClick:()=>U($===e.id?null:e.id),className:k("w-8 h-8 shrink-0 rounded-full border text-xs font-bold",$===e.id?"bg-gold-fill text-on-gold border-accent-gold":"border-border"),children:a+1}),r.jsx("input",{"aria-label":`Item ${a+1} description`,placeholder:"What needs to be done?",value:e.title,onChange:n=>T(e.id,{title:n.target.value}),className:R}),!W.has(e.id)&&r.jsx("button",{type:"button","aria-label":`Remove item ${a+1}`,onClick:()=>c(n=>n.filter(x=>x.id!==e.id)),className:"p-1 text-text-muted hover:text-red-400",children:r.jsx(_,{className:"w-4 h-4"})})]}),r.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[r.jsx("input",{"aria-label":`Item ${a+1} trade`,list:"markup-trades",placeholder:"Trade",value:e.trade??"",onChange:n=>T(e.id,{trade:n.target.value}),className:R}),r.jsxs("select",{"aria-label":`Item ${a+1} severity`,value:e.severity??"",onChange:n=>T(e.id,{severity:n.target.value||void 0}),className:R,children:[r.jsx("option",{value:"",children:"No severity"}),[...new Set(["High","Medium","Low",...e.severity?[e.severity]:[]])].map(n=>r.jsx("option",{children:n},n))]})]})]},e.id)),r.jsx("datalist",{id:"markup-trades",children:o.map(e=>r.jsx("option",{value:e},e))}),(q||u)&&r.jsx("p",{role:"alert",className:"text-sm text-red-300",children:q||u}),r.jsxs("div",{className:"flex gap-2 mt-auto pt-2",children:[r.jsx("button",{type:"button",onClick:nt,disabled:d,className:"flex-1 bg-gold-fill text-on-gold font-bold text-sm py-3 hover:bg-gold-hover disabled:opacity-60",children:d?"Sending…":"Save to punch list"}),r.jsx("button",{type:"button",onClick:M,className:"px-4 border border-border text-sm",children:"Cancel"})]})]})]})})}function J(t){return Math.round(t*10)/10}const f=t=>t.toLocaleString("en-US",{style:"currency",currency:"USD",minimumFractionDigits:2,maximumFractionDigits:2}),b=t=>t.replace(/[&<>"]/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[s]),D=(t=new Date)=>t.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"}),jt=`
  * { box-sizing: border-box; }
  body { font-family: Georgia, 'Times New Roman', serif; color: #111; margin: 0; padding: 48px 56px; font-size: 13px; line-height: 1.55; }
  .doc-header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #111; padding-bottom: 16px; margin-bottom: 24px; }
  .brand { font-size: 20px; font-weight: bold; letter-spacing: 0.5px; }
  .brand-line { display: block; font-size: 11px; font-weight: normal; color: #444; letter-spacing: 0; margin-top: 2px; }
  .logo { display: block; max-height: 64px; max-width: 220px; margin-bottom: 8px; }
  .doc-title { text-align: right; }
  .doc-title h1 { margin: 0; font-size: 22px; letter-spacing: 3px; text-transform: uppercase; }
  .doc-title p { margin: 4px 0 0; color: #555; font-size: 11px; }
  .meta { display: flex; flex-wrap: wrap; gap: 8px 40px; margin-bottom: 24px; }
  .meta div { min-width: 180px; }
  .meta label { display: block; font-size: 9px; text-transform: uppercase; letter-spacing: 2px; color: #777; margin-bottom: 2px; }
  .meta span { font-size: 13px; border-bottom: 1px solid #bbb; display: inline-block; min-width: 160px; padding-bottom: 1px; }
  h2 { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; border-bottom: 1px solid #ccc; padding-bottom: 4px; margin: 28px 0 10px; }
  table { width: 100%; border-collapse: collapse; margin-top: 4px; }
  th { text-align: left; font-size: 9px; text-transform: uppercase; letter-spacing: 1.5px; color: #555; border-bottom: 2px solid #111; padding: 6px 8px; }
  td { padding: 7px 8px; border-bottom: 1px solid #ddd; vertical-align: top; }
  .num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
  .total-row td { border-top: 2px solid #111; border-bottom: none; font-weight: bold; }
  .desc-box { border: 1px solid #bbb; padding: 14px 16px; min-height: 90px; white-space: pre-wrap; }
  .fill-line { display: inline-block; border-bottom: 1px solid #444; min-width: 180px; }
  .terms { font-size: 11px; color: #444; margin-top: 24px; }
  .sig-row { display: flex; gap: 48px; margin-top: 56px; }
  .sig { flex: 1; }
  .sig .line { border-bottom: 1px solid #111; height: 36px; }
  .sig p { margin: 6px 0 0; font-size: 10px; text-transform: uppercase; letter-spacing: 1.5px; color: #555; display: flex; justify-content: space-between; }
  .footnote { margin-top: 40px; font-size: 9px; color: #999; text-align: center; }
  .chk { width: 34px; text-align: center; }
  .chk-box { width: 14px; height: 14px; border: 1.5px solid #111; display: inline-block; }
  .sub-note { font-size: 11px; color: #555; margin-top: 2px; }
  .sev-high { font-weight: bold; }
  .code-ref { font-family: 'Courier New', monospace; font-size: 11px; white-space: nowrap; }
  @page { margin: 0.5in; }
  @media print { body { padding: 0; } }
`;function A(t,s){const o=window.open("","_blank");return o?(o.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${b(t)}</title><style>${jt}</style></head><body>${s}<script>window.onload = () => setTimeout(() => window.print(), 250);<\/script></body></html>`),o.document.close(),!0):!1}function I(t,s,o){const d=o?[o.address,[o.phone,o.email].filter(Boolean).join(" · "),[o.license&&`License ${o.license}`,o.license_limit&&`Limit ${o.license_limit}`].filter(Boolean).join(" · ")].filter(Boolean):[];return`<div class="doc-header">
    <div class="brand">${o!=null&&o.logo?`<img class="logo" src="${b(o.logo)}" alt="">`:""}${o?b(o.name):""}${d.map(u=>`<span class="brand-line">${b(u)}</span>`).join("")}</div>
    <div class="doc-title"><h1>${b(t)}</h1><p>${b(s)}</p></div>
  </div>`}function O(t,s,o=""){return`<div class="meta">
    <div><label>Project</label><span>${b(t)||"&nbsp;"}</span></div>
    <div><label>Project No.</label><span>${b(s)||"&nbsp;"}</span></div>
    <div><label>Date</label><span>${D()}</span></div>
    <div><label>Owner</label><span>&nbsp;</span></div>
    ${o}
  </div>`}function Lt(t){const s=t.baseContract+t.otherApprovedCOTotal+t.amount,o=I("Change Order",`CO #${String(t.coNumber).padStart(3,"0")} — ${t.status.toUpperCase()}`,t.company)+O(t.projectName,t.projectNumber)+`<h2>Description of Change</h2>
    <div class="desc-box">${b(t.description)||"&nbsp;"}</div>
    <h2>Contract Adjustment</h2>
    <table>
      <tbody>
        <tr><td>${b(t.baselineLabel)}</td><td class="num">${f(t.baseContract)}</td></tr>
        <tr><td>Previously approved change orders</td><td class="num">${f(t.otherApprovedCOTotal)}</td></tr>
        <tr><td><strong>This change order</strong></td><td class="num"><strong>${f(t.amount)}</strong></td></tr>
        <tr class="total-row"><td>Revised contract total</td><td class="num">${f(s)}</td></tr>
      </tbody>
    </table>
    <p class="terms">This Change Order, upon signature by both parties, modifies the original construction
    agreement for the project identified above. The work described will be performed for the price stated,
    and any schedule impact will be reflected in the project schedule. All other terms and conditions of
    the original agreement remain unchanged.</p>
    <div class="sig-row">
      <div class="sig"><div class="line"></div><p><span>Owner Signature</span><span>Date</span></p></div>
      <div class="sig"><div class="line"></div><p><span>Contractor Signature</span><span>Date</span></p></div>
    </div>
    <p class="footnote">Generated by Dooley's Hub on ${D()}</p>`;return A(`Change Order ${String(t.coNumber).padStart(3,"0")}`,o)}const kt=t=>{var s,o;return((s=t.trade)==null?void 0:s.trim())||((o=t.assignee)==null?void 0:o.trim())||"Unassigned"};function Pt(t){const s=new Map;for(const h of t.items){const p=kt(h);s.set(p,[...s.get(p)??[],h])}let o=0;const d=[...s.entries()].map(([h,p])=>{const i=p.map(c=>{o++;const l=c.codeViolation?`<div class="sub-note">${b(c.codeViolation)}</div>`:"",m=c.location?'<div class="sub-note">'+b(c.location)+"</div>":"",g=/high/i.test(c.severity??"");return`<tr>
        <td class="num">${o}</td>
        <td>${b(c.title)}${m}${l}</td>
        <td class="${g?"sev-high":""}">${b(c.severity??"—")}</td>
        <td class="code-ref">${b(c.codeReference??"—")}</td>
        <td>${b(c.dueDate==="No Date"?"—":c.dueDate)}</td>
        <td class="chk"><span class="chk-box"></span></td>
      </tr>`}).join("");return`<h2>${b(h)} — ${p.length} item${p.length===1?"":"s"}</h2>
    <table>
      <thead><tr>
        <th class="num">#</th><th>Item</th><th>Severity</th><th>Code Ref</th><th>Due</th><th class="chk">Done</th>
      </tr></thead>
      <tbody>${i}</tbody>
    </table>`}).join(""),u=I("Punch List",`${t.items.length} open item${t.items.length===1?"":"s"} — ${t.tradeLabel}`,t.company)+O(t.projectName,t.projectNumber,`<div><label>Trade / Sub</label><span>${b(t.tradeLabel)}</span></div>`)+d+`<p class="terms">Complete each item above and check it off. Work must match the referenced code section or
    standard trade practice. Sign below when all listed items for your trade are complete and ready for
    walk-through verification.</p>
    <div class="sig-row">
      <div class="sig"><div class="line"></div><p><span>Subcontractor Signature</span><span>Date</span></p></div>
      <div class="sig"><div class="line"></div><p><span>Contractor Verification</span><span>Date</span></p></div>
    </div>
    <p class="footnote">Generated by Dooley's Hub on ${D()}</p>`;return A(`Punch List — ${t.tradeLabel}`,u)}function Tt(t){const s='<span class="fill-line">&nbsp;</span>',o=t.rows.reduce((i,c)=>i+c.pct,0),d=t.rows.reduce((i,c)=>i+c.drawAmount,0),u=t.rows.reduce((i,c)=>i+c.drawAmount*(c.progress/100),0),h=t.rows.map(i=>{const c=i.drawAmount*(i.progress/100),l=i.progress>=100||i.status==="completed"?"Complete":i.progress>0?`In progress — ${Math.round(i.progress)}%`:"Not started";return`<tr>
      <td>${b(i.name)}</td>
      <td>${b(i.startLabel)} – ${b(i.endLabel)}</td>
      <td class="num">${Number((i.pct*100).toFixed(4))}%</td>
      <td class="num">${f(i.drawAmount)}</td>
      <td>${l}</td>
      <td class="num">${f(c)}</td>
    </tr>`}).join(""),p=I("Draw Request","Construction Loan Progress Payment",t.company)+O(t.projectName,t.projectNumber,"<div><label>Lender</label><span>&nbsp;</span></div><div><label>Loan No.</label><span>&nbsp;</span></div>")+`<h2>Contract Summary</h2>
    <table>
      <tbody>
        <tr><td>${b(t.baselineLabel)}</td><td class="num">${f(t.baseContract)}</td></tr>
        <tr><td>Approved change orders</td><td class="num">${f(t.approvedCOTotal)}</td></tr>
        <tr><td>Allowance adjustments to date</td><td class="num">${t.allowanceVariance>=0?"":"−"}${f(Math.abs(t.allowanceVariance))}</td></tr>
        <tr class="total-row"><td>Adjusted contract value</td><td class="num">${f(t.adjustedContract)}</td></tr>
      </tbody>
    </table>
    <h2>Draw Schedule &amp; Completed Value</h2>
    <table>
      <thead><tr>
        <th>Phase</th><th>Schedule</th><th class="num">Draw %</th><th class="num">Draw Amount</th><th>Status</th><th class="num">Earned to Date</th>
      </tr></thead>
      <tbody>
        ${h}
        <tr class="total-row">
          <td>Total</td><td></td>
          <td class="num">${Math.round(o*100)}%</td>
          <td class="num">${f(d)}</td><td></td>
          <td class="num">${f(u)}</td>
        </tr>
      </tbody>
    </table>
    <h2>Current Request</h2>
    <table>
      <tbody>
        <tr><td>Total earned to date</td><td class="num">${f(u)}</td></tr>
        <tr><td>Less: total previously drawn</td><td class="num">${t.drawn==null?s:f(t.drawn)}</td></tr>
        <tr class="total-row"><td>Amount requested this draw</td><td class="num">${t.drawn==null?s:f(Math.max(0,u-t.drawn))}</td></tr>
      </tbody>
    </table>
    <p class="terms">The undersigned certifies that the work and materials represented above have been
    completed or incorporated into the project, that all subcontractors and suppliers for previously drawn
    work have been paid, and that the requested funds will be applied to the project identified above.</p>
    <div class="sig-row">
      <div class="sig"><div class="line"></div><p><span>Borrower / Owner Signature</span><span>Date</span></p></div>
      <div class="sig"><div class="line"></div><p><span>Contractor Signature</span><span>Date</span></p></div>
    </div>
    <p class="footnote">Generated by Dooley's Hub on ${D()}</p>`;return A("Draw Request",p)}const Nt=(t="")=>`"${t.replace(/^(?=[=+@\t\r-])/,"'").replace(/"/g,'""')}"`;function Rt(t,s){return"\uFEFF"+["Item,Location,Status,Severity,Trade,Assigned to,Due,Code issue,Code reference",...t.map(d=>[d.title,s(d.id),d.status==="resolved"?"Resolved":"Open",d.severity,d.trade,d.assignee,d.dueDate==="No Date"?"":d.dueDate,d.codeViolation,d.codeReference].map(u=>Nt(u)).join(","))].join(`\r
`)}export{$t as M,Dt as P,Rt as a,Pt as b,Tt as c,Lt as d,kt as p};
