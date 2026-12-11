ACT.reg("mind-map",{
title:"Mind Map Builder: Fish Communities in South Florida Estuaries",
sub:"Build a concept map from the article, with linking phrases that turn each connection into a sentence. The builder gives feedback on your structure. Nothing is graded. Work alone or share your screen with your team.",
ref:'<b>Article.</b> Green et al. <i>Spatial patterns of fish communities along two estuarine gradients in southern Florida</i>, Hydrobiologia. <a href="https://doi.org/10.1007/s10750-006-0144-x" target="_blank" rel="noopener">doi:10.1007/s10750-006-0144-x ↗</a>. Read only the abstract, introduction and discussion first, and compare notes with your team for 10–15 minutes.',
steps:[
{title:"Brainstorm",pill:"Brainstorm",intro:"<p>List <b>7–9 main topics</b> from the article, one per line. Order does not matter.</p>",items:[
 {t:"fn",title:"brainstorm",run:function(box,c,H){
   var ta=H.el("textarea");ta.rows=8;ta.setAttribute("aria-label","Main topics, one per line");var s=c.get();ta.value=s||"";ta.placeholder="salinity\nfish community composition\n…";box.appendChild(ta);
   var fb=H.el("div","lv-fb");box.appendChild(fb);
   function upd(){var n=ta.value.split("\n").map(function(x){return x.trim()}).filter(Boolean);c.set(ta.value);
     fb.innerHTML=n.length<7?'<span class="lv-bad">'+n.length+' topic'+(n.length===1?"":"s")+'. Aim for 7–9.</span>':n.length>9?'<span class="lv-bad">'+n.length+' topics. Choose the 7–9 most central ones.</span>':'<span class="lv-ok">✓ '+n.length+' topics.</span> Short noun phrases work best, for example "salinity gradient".';
     if(n.length>=7&&n.length<=9)c.done()}
   ta.addEventListener("input",upd);upd();}}
]},
{title:"Connect the ideas",pill:"Connect",intro:"<p>Add links in the form <b>Concept A — linking phrase → Concept B</b>. A good linking phrase is a verb or short phrase (\"determines\", \"is lower in\", \"increases with\") so the link reads as a sentence.</p>",items:[
 {t:"fn",title:"links",run:function(box,c,H){
   var links=c.get()||[];function save(){c.set(links)}
   var row=H.el("div","lv-row");row.innerHTML='<label>Concept A<input type="text" data-k="a" list="mm-list"></label><label>Linking phrase<input type="text" data-k="l"></label><label>Concept B<input type="text" data-k="b" list="mm-list"></label>';
   var dl=H.el("datalist");dl.id="mm-list";box.appendChild(dl);box.appendChild(row);
   var add=H.el("button","lv-btn","Add link");add.type="button";box.appendChild(H.el("div","lv-actions")).appendChild(add);
   var out=H.el("div"),fb=H.el("div","lv-fb");box.appendChild(out);box.appendChild(fb);
   function topics(){var s=(window.localStorage&&function(){try{return JSON.parse(localStorage.getItem("act-mind-map-v1")||"{}").a||{}}catch(e){return {}}}())||{};return (s["0.0"]||"").split("\n").map(function(x){return x.trim()}).filter(Boolean)}
   function refresh(){
     dl.innerHTML=topics().map(function(t){return '<option value="'+H.esc(t)+'">'}).join("");
     out.innerHTML=links.length?'<ol>'+links.map(function(l,i){return '<li>'+H.esc(l.a)+' <i>'+H.esc(l.l)+'</i> '+H.esc(l.b)+' <button type="button" class="lv-btn ghost sm" data-del="'+i+'">remove</button></li>'}).join("")+'</ol>':"";
     var tp=topics(),deg={};links.forEach(function(l){deg[l.a.toLowerCase()]=(deg[l.a.toLowerCase()]||0)+1;deg[l.b.toLowerCase()]=(deg[l.b.toLowerCase()]||0)+1});
     var orphans=tp.filter(function(t){return !deg[t.toLowerCase()]});
     var hub=Object.keys(deg).sort(function(x,y){return deg[y]-deg[x]})[0];
     var msg='<b>'+links.length+' link'+(links.length===1?"":"s")+'.</b> ';
     if(!tp.length)msg+='Add topics in step 1 so the lists can auto-fill.';
     else if(orphans.length)msg+='Not yet connected: <i>'+orphans.map(H.esc).join(", ")+'</i>. Every idea should link to at least one other.';
     else if(links.length)msg+='<span class="lv-ok">✓ Every topic is connected.</span>';
     if(hub&&links.length>=3)msg+=' Your most connected idea is <b>'+H.esc(hub)+'</b> ('+deg[hub]+' links). Is that the big idea of the article?';
     if(links.length>0&&links.length<tp.length-1)msg+=' You need at least '+(tp.length-1)+' links to connect '+tp.length+' topics.';
     fb.innerHTML=msg;
     if(tp.length>=7&&!orphans.length&&links.length>=tp.length-1)c.done();
     [].forEach.call(out.querySelectorAll("[data-del]"),function(b){b.addEventListener("click",function(){links.splice(+b.getAttribute("data-del"),1);save();refresh()})});
   }
   add.addEventListener("click",function(){var a=row.querySelector('[data-k=a]'),l=row.querySelector('[data-k=l]'),b=row.querySelector('[data-k=b]');
     if(!a.value.trim()||!l.value.trim()||!b.value.trim()){fb.innerHTML='<span class="lv-bad">Fill in all three boxes. The linking phrase is what makes it a mind map.</span>';return}
     links.push({a:a.value.trim(),l:l.value.trim(),b:b.value.trim()});save();a.value=l.value="";b.value="";refresh()});
   refresh();}}
]},
{title:"Check your map",pill:"Review",items:[
 {t:"open",q:"Read your links aloud as sentences. Which relationships are strongest in the article's evidence, and which are your own inference? Write 3-4 sentences.",min:50,model:"<p>Strong maps separate what the authors <b>measured</b> (for example, how fish assemblages differ along salinity or other environmental gradients) from what the map-makers <b>inferred</b> (for example, mechanisms such as food, predation or habitat that might explain the pattern). Name at least one link of each kind, and note which link you would test with a new study.</p>",check:["Names a link directly supported by the article","Names a link that is an inference","Suggests how to test one link"]}
]}
]});
