import{Type as e}from"./index-CXDkrLfW.js";import{c as b}from"./hub-core-DRrIRqXK.js";import"./react-wagBeBOd.js";import"./interop-C9elBBUf.js";import"./supabase-CV3J0IHI.js";async function I(s,r=2400){return new Promise((h,l)=>{const i=new Image;s.startsWith("data:")||(i.crossOrigin="anonymous"),i.onload=()=>{try{const t=Math.min(1,r/Math.max(i.naturalWidth,i.naturalHeight)),o=document.createElement("canvas");o.width=Math.max(1,Math.round(i.naturalWidth*t)),o.height=Math.max(1,Math.round(i.naturalHeight*t));const n=o.getContext("2d");if(!n)throw new Error("Could not prepare the blueprint image.");n.fillStyle="#fff",n.fillRect(0,0,o.width,o.height),n.drawImage(i,0,0,o.width,o.height),h({dataUrl:o.toDataURL("image/png"),width:o.width,height:o.height})}catch(t){l(t)}},i.onerror=()=>l(new Error("Could not load the blueprint page. Its cloud link may have expired; reload the source document.")),i.src=s})}const m={x:{type:e.NUMBER,description:"Center of the opening, 0-1000 across image width (left to right)"},y:{type:e.NUMBER,description:"Center of the opening, 0-1000 across image height (top to bottom)"},widthIn:{type:e.NUMBER,description:"Width in inches, from the door/window schedule or dimension callout if visible"},heightIn:{type:e.NUMBER}};async function S(s,r,h="all",l,i){try{const t=await I(s),o=t.dataUrl,n=o.match(/^data:(image\/\w+);base64,/),g=n?n[1]:"image/jpeg",u=o.replace(/^data:image\/\w+;base64,/,"");let d="";r&&r.trim()&&(d=`
        TEXT ALREADY EXTRACTED FROM THIS BLUEPRINT by a prior document-analysis pass
        (dimension strings, door/window schedules, room labels, notes). Use it for
        the overall dimensions and door/window sizes — prefer these strings over
        your visual estimate whenever the two conflict:
        ${r}
      `);const w={all:`
      Trace:
      1. WALLS — one entry per straight wall segment, as the two endpoints of its
         centerline. Mark building perimeter walls "exterior" — the perimeter is a
         closed outline that may jog in and out; follow every jog with a separate
         segment, and the segments must connect end-to-end to enclose the house.
         Mark partitions inside the perimeter "interior".
         Merge collinear segments broken only by door/window openings into one wall.
      2. DOORS — one point at the center of each door opening (the gap in a wall
         with the swing arc or slash). Only where there is a visible opening in a
         traced wall.
      3. WINDOWS — one point at the center of each window (thin bar within an
         exterior wall).
      4. OVERALL DIMENSIONS — the overall exterior width (left-right) and length
         (top-bottom) of the building in feet and inches, read from the outermost
         dimension strings on the drawing.
      5. Wall thickness in inches if discernible (default 6 for exterior).

      Limits: at most 24 exterior walls, 40 interior walls, 40 doors, 40 windows —
      prefer major geometry over closet partitions if you must leave something out.
      `,exterior:`
      THIS PASS TRACES ONLY THE BUILDING'S EXTERIOR PERIMETER. Do NOT output any
      interior partition walls — they are handled in a later pass.

      Trace:
      1. WALLS — one entry per straight PERIMETER segment (type "exterior"), as
         the two endpoints of its centerline. The perimeter is a closed outline
         that may jog in and out (garage wings, porches cut into the footprint);
         follow every jog with its own segment, and consecutive segments must
         connect end-to-end so the outline closes back on itself.
         Merge collinear segments broken only by door/window openings into one wall.
      2. DOORS — one point at the center of each door opening IN THE PERIMETER
         (entry doors, garage service doors). Skip interior doors.
      3. WINDOWS — one point at the center of each window (thin bar within a
         perimeter wall).
      4. OVERALL DIMENSIONS — the overall exterior width (left-right) and length
         (top-bottom) of the building in feet and inches, read from the outermost
         dimension strings on the drawing.
      5. Wall thickness in inches if discernible (default 6).

      Limits: at most 24 walls, 20 doors, 40 windows.
      `,interior:`
      THE EXTERIOR PERIMETER HAS ALREADY BEEN TRACED. In the same normalized
      0-1000 coordinates, its centerline segments are:
      ${(l??[]).map(a=>`(${Math.round(a.x1)},${Math.round(a.y1)}) to (${Math.round(a.x2)},${Math.round(a.y2)})`).join(`
      `)}

      THIS PASS TRACES ONLY INTERIOR PARTITION WALLS (type "interior"). Do NOT
      re-trace the perimeter above, and do not output any wall that lies on top
      of one of those segments.

      Trace:
      1. WALLS — every interior partition, as the two endpoints of its
         centerline. Partitions lie INSIDE the perimeter above and normally end
         at the perimeter or at another partition — a partition endpoint
         floating in the middle of a room is usually a tracing mistake.
         Merge collinear segments broken only by door openings into one wall.
      2. DOORS — one point at the center of each INTERIOR door opening (the gap
         in a partition with the swing arc or slash).
      3. Do not output windows on this pass.
      4. OVERALL DIMENSIONS — repeat the building's overall exterior width
         (left-right) and length (top-bottom) from the outermost dimension
         strings.
      5. Interior wall thickness in inches if discernible (default 4.5).

      Limits: at most 40 walls, 40 doors — prefer major room partitions over
      closet partitions if you must leave something out.
      `}[h],y=`
      You are tracing the floor plan in this architectural drawing. Do not measure
      or compute real-world positions — only POINT at features using normalized
      image coordinates, where x runs 0-1000 left to right across the full image
      and y runs 0-1000 top to bottom.
      The supplied full-sheet image is ${t.width} pixels wide and
      ${t.height} pixels tall. Normalize x by the FULL image width and y
      by the FULL image height independently. Include the sheet margins in this
      coordinate frame. Do not use the building's bounding box as the frame and
      do not normalize both axes by the longest side. An endpoint at the image
      center is (500,500), regardless of the image aspect ratio.
      Cross-check the traced perimeter's pixel width/depth ratio against the
      drawing's overall dimension ratio before returning it. Do not stretch a
      guessed outline to make it fit. Return only segments you can locate.
      ${d}
      HOW TO RECOGNIZE A WALL: walls are drawn as TWO CLOSE PARALLEL LINES
      (a double line) with a narrow gap or hatching/shading between them. Walls
      bound the labeled rooms (Bedroom, Bathroom, Kitchen, Living Room, Garage,
      etc.). Every wall you output must lie on the boundary of a room.

      DO NOT TRACE (these are the most common mistakes):
      - Structural GRID LINES: long, thin SINGLE lines that run across the whole
        sheet and end in circled numbers or letters (1 2 3..., A B C...) at the
        edges. If a line passes through the middle of rooms without bounding
        them, or reaches a circled bubble, it is a grid line — skip it.
      - Dimension lines, extension lines, and text leaders.
      - Roof outlines, patio/deck/driveway edges, cabinets, countertops,
        appliances, plumbing fixtures, stairs, schedules, legends, title block.
      ${w}
      Before returning, check every wall in order for breaks in the double line.
      Check door swings, pocket and sliding doors and window symbols. Count
      each opening once, including pairs on the same wall. Put each center
      ON its host wall. Use the printed schedule to double-check sizes and
      counts for this floor and this pass. Never add a symbol you cannot locate.
    `,f=(await b(i)).models.generateContent({model:"gemini-2.5-pro",contents:[{role:"user",parts:[{text:y},{inlineData:{mimeType:g,data:u}}]}],config:{temperature:0,responseMimeType:"application/json",responseSchema:{type:e.OBJECT,properties:{widthFt:{type:e.NUMBER,description:"Overall exterior width (left-right), feet part"},widthIn:{type:e.NUMBER,description:"Overall exterior width, remaining inches part"},lengthFt:{type:e.NUMBER,description:"Overall exterior length (top-bottom), feet part"},lengthIn:{type:e.NUMBER},wallThicknessIn:{type:e.NUMBER},walls:{type:e.ARRAY,items:{type:e.OBJECT,properties:{x1:{type:e.NUMBER,description:"First endpoint, 0-1000 across image width"},y1:{type:e.NUMBER,description:"First endpoint, 0-1000 across image height"},x2:{type:e.NUMBER},y2:{type:e.NUMBER},type:{type:e.STRING,enum:["exterior","interior"]},thicknessIn:{type:e.NUMBER}},required:["x1","y1","x2","y2","type"]}},doors:{type:e.ARRAY,items:{type:e.OBJECT,properties:m,required:["x","y"]}},windows:{type:e.ARRAY,items:{type:e.OBJECT,properties:{...m,sillHeightIn:{type:e.NUMBER}},required:["x","y"]}}},required:["widthFt","lengthFt","walls"]}}});let p;const E=new Promise((a,R)=>{p=setTimeout(()=>R(new Error("Request timed out after 3 minutes")),18e4)}),c=(await Promise.race([f,E]).finally(()=>clearTimeout(p))).text;if(!c)throw new Error("No response from AI");return JSON.parse(c)}catch(t){throw t instanceof Error&&t.message.startsWith("Sign in to use AI")||console.error("Error analyzing blueprint:",t),t}}export{S as analyzeBlueprint,I as prepareBlueprintImage};
