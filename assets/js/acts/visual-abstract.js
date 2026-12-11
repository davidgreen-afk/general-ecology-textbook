(function(){
var COMP=[["q","Big question","What question or problem does the study address? (a short phrase or a question)",12],["sys","Study system","Where or what was studied? Think of an icon or photo.",12],["how","Approach","How did the researchers get the data? Think of an icon.",12],["res","Key result","The main finding. Use a graph or arrow, and a few words only.",15],["take","Take-home message","What should the audience remember?",15]];
ACT.reg("visual-abstract",{
title:"Visual Abstract Planner",
sub:"Plan a visual abstract of the Hubbard Brook article. A visual abstract uses images and icons with minimal text. Fill in each component, keep the words short, and see your layout take shape. Nothing is graded.",
ref:'<b>Article.</b> Likens, G.E. (2004). Some perspectives on long-term biogeochemical research from the Hubbard Brook Ecosystem Study. <i>Ecology</i> 85:2355–2362. <a href="https://doi.org/10.1890/03-0243" target="_blank" rel="noopener">doi:10.1890/03-0243 ↗</a>. Primer: <a href="https://static1.squarespace.com/static/535bcb2fe4b05fe61b320c51/t/586fe712bebafb8c864f28f0/1483728662763/VisualAbstract_Primerv1.pdf" target="_blank" rel="noopener">A primer on how to create a visual abstract ↗</a>.',
steps:[
{title:"Review the article",pill:"Notes",items:[
 {t:"open",q:"After reading the article with your team, jot your notes: the main question, the evidence from long-term data, and two or three key findings.",rows:7,min:50,model:"<p>Good notes record: (1) the <b>question</b> (how do nutrients move through a forested watershed and how do human influences such as acid rain change it?), (2) the <b>approach</b> (long-term, whole-watershed measurements of precipitation inputs and stream outputs), (3) <b>findings</b> (what the long-term data revealed, for example, nutrient budgets, sources of nutrients and effects of disturbance), and (4) why <b>long-term</b> data matter. Check your notes against the article's abstract and conclusions.</p>",check:["States the central question","Describes the data approach (long-term, watershed scale)","Lists at least two findings","Explains why long-term data matter"]}
]},
{title:"Plan each component",pill:"Components",intro:"<p>Write the <b>fewest words</b> you can for each box. The counter turns red if you go over the limit. In the last column, note the image or icon you would use.</p>",items:[
 {t:"fn",title:"components",run:function(box,c,H){
   var st=c.get()||{};var rows=[];var wrap=H.el("div");
   COMP.forEach(function(cp){
     var d=H.el("div","ax-item");d.innerHTML='<div class="ax-q">'+cp[1]+' <span class="lv-hint">(max '+cp[3]+' words)</span></div><div class="lv-hint">'+cp[2]+'</div>';
     var t=H.el("input");t.type="text";t.setAttribute("aria-label",cp[1]+" text");t.value=(st[cp[0]]||{}).t||"";
     var i=H.el("input");i.type="text";i.setAttribute("aria-label",cp[1]+" image idea");i.placeholder="Image or icon idea";i.value=(st[cp[0]]||{}).i||"";i.style.marginTop="6px";
     var cnt=H.el("div","lv-hint");d.appendChild(t);d.appendChild(i);d.appendChild(cnt);wrap.appendChild(d);rows.push({k:cp[0],t:t,i:i,cnt:cnt,max:cp[3]});
     function up(){var w=t.value.trim()?t.value.trim().split(/\s+/).length:0;cnt.innerHTML=(w>cp[3]?'<span class="lv-bad">':'<span>')+w+' words</span>'+(w>cp[3]?" (too many; replace words with an image)":"");st[cp[0]]={t:t.value,i:i.value};c.set(st);draw()}
     t.addEventListener("input",up);i.addEventListener("input",up);
   });
   box.appendChild(wrap);
   var prev=H.el("div");box.appendChild(prev);var fb=H.el("div","lv-fb");box.appendChild(fb);
   function draw(){
     var ok=true,msgs=[];
     var cells=rows.map(function(r){var w=r.t.value.trim()?r.t.value.trim().split(/\s+/).length:0;if(!w||w>r.max)ok=false;if(!r.i.value.trim())ok=false;
       return '<div style="border:2px solid #005030;border-radius:10px;padding:10px;background:#f1f6f3;min-height:90px"><div style="font-weight:700;color:#005030">'+H.esc(r.k==="q"?"Question":r.k==="sys"?"System":r.k==="how"?"Approach":r.k==="res"?"Result":"Take-home")+'</div><div style="font-size:26px">▢</div><div style="font-size:13px;color:#555">'+H.esc(r.i.value||"image idea")+'</div><div style="font-weight:700">'+H.esc(r.t.value)+'</div></div>'}).join("");
     prev.innerHTML='<div class="ax-q" style="margin-top:12px">Layout preview</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">'+cells+'</div>';
     var total=rows.reduce(function(s,r){return s+(r.t.value.trim()?r.t.value.trim().split(/\s+/).length:0)},0);
     fb.innerHTML='Total words: <b>'+total+'</b>. '+(ok?'<span class="lv-ok">✓ Every component has short text and an image idea.</span>':'Fill every box with a short phrase (within the limit) and an image idea.');
     if(ok)c.done();
   }
   draw();}}
]},
{title:"Review",pill:"Review",items:[
 {t:"open",q:"Explain how your visual abstract tells the story at a glance. What did you replace with an image, and what would a viewer learn in 10 seconds?",min:50,model:"<p>A strong visual abstract communicates the question, the evidence and the take-home message in a glance: images such as a watershed, a stream gauge, arrows for nutrient flow, and a simple graph replace sentences; text is limited to short labels and one take-home line. A viewer should be able to state the main finding without reading the article.</p>",check:["Names what was replaced with an image","States what the viewer learns in 10 seconds","Keeps text minimal"]},
 {t:"mcq",q:"Which feature does <b>not</b> belong in a visual abstract?",o:[["A full paragraph copied from the article's abstract",true,"Visual abstracts use minimal text and rely on graphics."],["An icon for the study system",false,"Icons are a good fit."],["A simple graph of the key result",false,"A graphic of the main finding is ideal."],["A citation to the article",false,"Always cite the article."]]}
]}
]});
})();
