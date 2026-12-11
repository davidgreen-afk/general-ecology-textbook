/* Generic formative-activity engine. Specs register with ACT.reg(name, spec).
   Nothing is graded or sent anywhere. Work is stored only in this browser. */
(function(){
"use strict";
var specs={},booted={};
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function num(s){s=String(s==null?"":s).trim().replace(/,/g,"").replace(/%$/,"");if(s===""||isNaN(s))return NaN;return +s}
function f(x,d){if(!isFinite(x))return "n/a";d=d==null?3:d;return String(parseFloat(x.toFixed(d)))}
function store(){try{return window.localStorage}catch(e){return null}}
function plain(h){var d=document.createElement("div");d.innerHTML=h;return (d.textContent||"").replace(/\s+/g," ").trim()}
function el(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}

function build(name,spec,root){
  var KEY="act-"+name+"-v1",S={a:{},d:{},n:{},x:{}};
  (function(){var s=store();if(!s)return;try{var v=JSON.parse(s.getItem(KEY)||"null");if(v&&typeof v==="object")for(var k in S)if(v[k])S[k]=v[k]}catch(e){}})();
  function save(){var s=store();if(!s)return;try{s.setItem(KEY,JSON.stringify(S))}catch(e){}}
  var items=[],stepEls=[],pills=[];
  var top=el("div","lv-top");
  top.innerHTML='<h3 class="lv-title">'+esc(spec.title)+'</h3><p class="lv-sub">'+(spec.sub||"Work through each part. Try it first, then use the feedback. Nothing here is graded, so retry as often as you like.")+'</p><ol class="lv-steps" aria-label="Progress"></ol><div class="lv-banner" hidden role="status"></div>';
  root.innerHTML="";root.appendChild(top);
  var pillBox=top.querySelector(".lv-steps"),banner=top.querySelector(".lv-banner");
  if(spec.ref)root.appendChild(el("div","lv-ref",spec.ref));

  function ctxFor(id){return {
    get:function(k){return S.a[k==null?id:k]},
    set:function(v,k){S.a[k==null?id:k]=v;save()},
    done:function(){if(!S.d[id]){S.d[id]=1;save();refresh()}},
    isDone:function(){return !!S.d[id]},
    tries:function(){return S.n[id]||0},
    tick:function(){S.n[id]=(S.n[id]||0)+1;save();return S.n[id]},
    esc:esc,num:num,f:f,el:el
  }}

  function fbBox(){var b=el("div","lv-fb");b.setAttribute("role","status");b.setAttribute("aria-live","polite");return b}
  function ok(t){return '<span class="lv-ok">✓ '+t+'</span>'}
  function bad(t){return '<span class="lv-bad">'+t+'</span>'}

  /* ---- item renderers ---- */
  var R={};
  R.html=function(it,id,c,box){box.appendChild(el("div","ax-html",it.h));c.done()};

  R.mcq=function(it,id,c,box){
    var q=el("div","ax-q",it.q);box.appendChild(q);
    var list=el("div","ax-opts"),fb=fbBox();
    it.o.forEach(function(o,i){
      var b=el("button","ax-opt",esc(o[0]).replace(/&lt;(\/?)(sub|sup|i|em|b)&gt;/g,"<$1$2>"));b.type="button";
      b.addEventListener("click",function(){
        S.a[id]=i;save();c.tick();
        [].forEach.call(list.children,function(x){x.classList.remove("sel","right","wrong")});
        b.classList.add("sel",o[1]?"right":"wrong");
        fb.innerHTML=(o[1]?ok("Correct. "):bad("Not quite. "))+(o[2]||"")+(o[1]&&it.why?" "+it.why:"");
        if(o[1])c.done();
      });
      list.appendChild(b);
    });
    box.appendChild(list);box.appendChild(fb);
    if(S.a[id]!=null&&it.o[S.a[id]]){var o=it.o[S.a[id]];list.children[S.a[id]].classList.add("sel",o[1]?"right":"wrong");fb.innerHTML=(o[1]?ok("Correct. "):bad("Not quite. "))+(o[2]||"")+(o[1]&&it.why?" "+it.why:"")}
  };

  R.nums=function(it,id,c,box){
    box.appendChild(el("div","ax-q",it.q));
    var row=el("div","lv-row"),ins=[],fb=fbBox(),acts=el("div","lv-actions");
    var saved=S.a[id]||{};
    it.fields.forEach(function(fd,i){
      var lab=el("label","",esc(fd.label||"Your answer")+(fd.unit?' <span class="lv-hint">('+esc(fd.unit)+')</span>':""));
      var inp=el("input");inp.type="text";inp.inputMode="decimal";inp.autocomplete="off";
      if(saved[i]!=null)inp.value=saved[i];
      inp.addEventListener("input",function(){var v=S.a[id]||{};v[i]=inp.value;S.a[id]=v;save();inp.classList.remove("ok","bad")});
      lab.appendChild(inp);row.appendChild(lab);ins.push(inp);
    });
    box.appendChild(row);
    var chk=el("button","lv-btn","Check");chk.type="button";
    var show=el("button","lv-btn ghost","Show the answer");show.type="button";show.hidden=true;
    acts.appendChild(chk);acts.appendChild(show);box.appendChild(acts);box.appendChild(fb);
    function tol(fd){return fd.tol!=null?fd.tol:Math.max(Math.abs(fd.ans)*0.01,0.0005)}
    chk.addEventListener("click",function(){
      var msgs=[],allok=true,empty=false;
      it.fields.forEach(function(fd,i){
        var v=num(ins[i].value);
        if(isNaN(v)){empty=true;allok=false;ins[i].classList.add("bad");ins[i].classList.remove("ok");return}
        var good=Math.abs(v-fd.ans)<=tol(fd);
        ins[i].classList.toggle("ok",good);ins[i].classList.toggle("bad",!good);
        if(!good){allok=false;var m=null;(fd.hints||[]).some(function(h){if(Math.abs(v-h[0])<=(h[2]!=null?h[2]:tol(fd))){m=h[1];return true}});
          msgs.push((fd.label?"<b>"+esc(fd.label)+":</b> ":"")+(m||fd.help||"That is not the value I get. Re-read the question, check your arithmetic, and try again."))}
      });
      if(empty&&!msgs.length){fb.innerHTML=bad("Enter a number in each box first (digits only; use a decimal point).");return}
      if(allok){fb.innerHTML=ok(it.okMsg||"That's right.")+(it.why?" "+it.why:"");c.done();show.hidden=true}
      else{var n=c.tick();fb.innerHTML=bad("Not yet.")+" "+msgs.join("<br>");if(n>=2)show.hidden=false}
    });
    show.addEventListener("click",function(){
      it.fields.forEach(function(fd,i){ins[i].value=fd.show!=null?fd.show:fd.ans;ins[i].classList.remove("bad");ins[i].classList.add("ok");var v=S.a[id]||{};v[i]=ins[i].value;S.a[id]=v});save();
      fb.innerHTML='<b>Answer shown.</b> '+(it.why||"")+" Try changing a number in the question, if you can, and see whether you could get the new answer yourself.";c.done();show.hidden=true;
    });
    if(c.isDone()){fb.innerHTML=ok(it.okMsg||"Complete.")+(it.why?" "+it.why:"");ins.forEach(function(i){i.classList.add("ok")})}
    else if(c.tries()>=2)show.hidden=false;
  };

  R.open=function(it,id,c,box){
    box.appendChild(el("div","ax-q",it.q));
    var ta=el("textarea");ta.rows=it.rows||5;ta.value=S.a[id]||"";ta.setAttribute("aria-label","Your answer");
    ta.placeholder=it.ph||"Write your answer here first. Then compare it with the model answer.";
    var acts=el("div","lv-actions"),btn=el("button","lv-btn",it.btn||"Compare with a model answer");btn.type="button";
    var min=it.min==null?25:it.min;btn.disabled=ta.value.trim().length<min;
    var hint=el("span","lv-hint",btn.disabled?"Write at least a sentence or two to unlock the comparison.":"");
    var out=el("div","ax-out");out.hidden=true;
    ta.addEventListener("input",function(){S.a[id]=ta.value;save();btn.disabled=ta.value.trim().length<min;hint.textContent=btn.disabled?"Write at least a sentence or two to unlock the comparison.":""});
    box.appendChild(ta);acts.appendChild(btn);acts.appendChild(hint);box.appendChild(acts);box.appendChild(out);
    function reveal(){
      out.hidden=false;out.innerHTML="";
      if(it.model)out.appendChild(el("div","lv-ref ax-model","<b>A strong answer</b>"+it.model));
      if(it.check&&it.check.length){
        var cb=el("div","ax-check","<b>Self-check.</b> Tick each idea your answer included:");
        var res=el("div","lv-fb"),boxes=[];
        var st=S.x[id]||[];
        it.check.forEach(function(t,i){var l=el("label","ax-ck");var k=el("input");k.type="checkbox";k.checked=!!st[i];boxes.push(k);
          k.addEventListener("change",function(){S.x[id]=boxes.map(function(b){return b.checked});save();sum()});
          l.appendChild(k);l.appendChild(el("span","",t));cb.appendChild(l)});
        function sum(){var n=boxes.filter(function(b){return b.checked}).length,miss=[];
          it.check.forEach(function(t,i){if(!boxes[i].checked)miss.push(t)});
          res.innerHTML=n===boxes.length?ok("You covered all "+n+" key ideas. Nice work."):"<b>"+n+" of "+boxes.length+" key ideas.</b> To strengthen your answer, add: "+miss.map(function(m){return "<i>"+m+"</i>"}).join("; ")+". Edit your answer above and compare again."}
        cb.appendChild(res);out.appendChild(cb);sum();
      }
      c.done();
    }
    btn.addEventListener("click",reveal);
    if(c.isDone()&&ta.value.trim().length>=min)reveal();
  };

  R.sort=function(it,id,c,box){
    box.appendChild(el("div","ax-q",it.q));
    var wrap=el("div","lv-tablewrap"),t=el("table","lv-table"),tb=el("tbody");
    t.innerHTML='<thead><tr><th>'+esc(it.head||"Item")+'</th><th>'+esc(it.col||"Category")+'</th></tr></thead>';
    var sels=[],fbs=[],saved=S.a[id]||{};
    it.items.forEach(function(row,i){
      var tr=el("tr"),td1=el("td","",row[0]),td2=el("td"),s=el("select");s.setAttribute("aria-label","Category for item "+(i+1));
      s.innerHTML='<option value="">Choose…</option>'+it.cats.map(function(cn,j){return '<option value="'+j+'">'+esc(cn)+'</option>'}).join("");
      if(saved[i]!=null&&saved[i]!=="")s.value=saved[i];
      s.addEventListener("change",function(){var v=S.a[id]||{};v[i]=s.value;S.a[id]=v;save();s.classList.remove("ok","bad");fbs[i].innerHTML=""});
      td2.appendChild(s);tr.appendChild(td1);tr.appendChild(td2);tb.appendChild(tr);
      var tr2=el("tr","lv-fbrow"),td3=el("td");td3.colSpan=2;var fb=el("div","lv-fb");td3.appendChild(fb);tr2.appendChild(td3);tb.appendChild(tr2);
      sels.push(s);fbs.push(fb);
    });
    t.appendChild(tb);wrap.appendChild(t);box.appendChild(wrap);
    var acts=el("div","lv-actions"),chk=el("button","lv-btn","Check my answers");chk.type="button";acts.appendChild(chk);box.appendChild(acts);
    var sum=fbBox();box.appendChild(sum);
    chk.addEventListener("click",function(){
      var n=0,blank=0;
      it.items.forEach(function(row,i){
        if(sels[i].value===""){blank++;return}
        var good=+sels[i].value===row[1];sels[i].classList.toggle("ok",good);sels[i].classList.toggle("bad",!good);
        if(good){n++;fbs[i].innerHTML=ok("")+(row[2]||"")}
        else fbs[i].innerHTML=bad("Not quite.")+" "+(row[3]||"Think again about what defines this category, then reconsider.");
      });
      c.tick();
      if(blank){sum.innerHTML=bad("Choose a category for every row, then check.");return}
      if(n===it.items.length){sum.innerHTML=ok("All "+n+" correct.")+(it.why?" "+it.why:"");c.done()}
      else sum.innerHTML="<b>"+n+" of "+it.items.length+" correct.</b> Fix the rows marked in red and check again."
    });
    if(c.isDone()){sum.innerHTML=ok("Complete.")}
  };

  R.table=function(it,id,c,box){
    box.appendChild(el("div","ax-q",it.q));
    var wrap=el("div","lv-tablewrap"),t=el("table","lv-table"),saved=S.a[id]||{},cells=[];
    t.innerHTML="<thead><tr>"+it.cols.map(function(h){return "<th>"+h+"</th>"}).join("")+"</tr></thead>";
    var tb=el("tbody");
    it.rows.forEach(function(row,r){var tr=el("tr");
      row.forEach(function(cell,cI){var td=el("td");var key=r+"_"+cI;
        if(typeof cell==="string"){td.innerHTML=cell}
        else{
          var inp=el(cell.m!=null&&cell.long?"textarea":"input");if(inp.tagName==="INPUT"){inp.type="text";inp.autocomplete="off"}else inp.rows=3;
          inp.setAttribute("aria-label",plain(it.cols[cI])+", row "+(r+1));
          if(saved[key]!=null)inp.value=saved[key];
          var mod=el("div","ax-cellmodel");mod.hidden=true;
          inp.addEventListener("input",function(){var v=S.a[id]||{};v[key]=inp.value;S.a[id]=v;save();inp.classList.remove("ok","bad")});
          td.appendChild(inp);td.appendChild(mod);cells.push({inp:inp,cell:cell,mod:mod});
        }
        tr.appendChild(td)});
      tb.appendChild(tr)});
    t.appendChild(tb);wrap.appendChild(t);box.appendChild(wrap);
    var acts=el("div","lv-actions"),chk=el("button","lv-btn","Check my table");chk.type="button";
    var show=el("button","lv-btn ghost","Show all answers");show.type="button";show.hidden=true;
    acts.appendChild(chk);acts.appendChild(show);box.appendChild(acts);var fb=fbBox();box.appendChild(fb);
    function tol(cl){return cl.tol!=null?cl.tol:Math.max(Math.abs(cl.n)*0.01,0.0005)}
    chk.addEventListener("click",function(){
      var nn=0,nok=0,blank=0,tx=0;
      cells.forEach(function(x){
        var v=x.inp.value.trim();
        if(v===""){blank++;return}
        if(x.cell.n!=null){nn++;var g=Math.abs(num(v)-x.cell.n)<=tol(x.cell);x.inp.classList.toggle("ok",g);x.inp.classList.toggle("bad",!g);if(g)nok++}
        else{tx++;x.mod.hidden=false;x.mod.innerHTML="<b>Model:</b> "+x.cell.m}
      });
      var totalN=cells.filter(function(x){return x.cell.n!=null}).length;
      var n=c.tick();
      if(blank){fb.innerHTML=bad("Fill in every cell first ("+blank+" blank).");if(n>=2)show.hidden=false;return}
      if(nok===totalN){fb.innerHTML=ok(totalN?"Every calculated value is right.":"Table complete.")+(tx?" Compare your wording with each <b>Model</b> note.":"")+(it.why?" "+it.why:"");c.done()}
      else{fb.innerHTML="<b>"+nok+" of "+totalN+" calculated values correct.</b> "+(it.help||"Re-check the cells marked in red.")+(tx?" Your written cells now show a model for comparison.":"");if(n>=2)show.hidden=false}
    });
    show.addEventListener("click",function(){cells.forEach(function(x){if(x.cell.n!=null){x.inp.value=x.cell.show!=null?x.cell.show:x.cell.n;x.inp.classList.remove("bad");x.inp.classList.add("ok")}else{x.mod.hidden=false;x.mod.innerHTML="<b>Model:</b> "+x.cell.m}});fb.innerHTML="<b>Answers shown.</b> "+(it.why||"");c.done();show.hidden=true});
    if(c.isDone()){fb.innerHTML=ok("Complete.");cells.forEach(function(x){if(x.cell.m!=null&&x.inp.value.trim()){x.mod.hidden=false;x.mod.innerHTML="<b>Model:</b> "+x.cell.m}else if(x.cell.n!=null)x.inp.classList.add("ok")})}
    else if(c.tries()>=2)show.hidden=false;
  };

  R.fn=function(it,id,c,box){it.run(box,c,{esc:esc,num:num,f:f,el:el,svg:svg,plot:plot})};

  /* tiny SVG helper for custom widgets */
  function svg(w,h,inner,label){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc(label||"chart")+'" style="width:100%;height:auto;max-width:'+w+'px">'+inner+'</svg>'}

  /* ---- assemble ---- */
  var total=0,nItems=0;
  spec.steps.forEach(function(st,si){
    var pill=el("li","",esc(st.pill||st.title));pillBox.appendChild(pill);pills.push(pill);
    var card=el("section","lv-card");
    card.innerHTML='<h4><span class="lv-n">'+(si+1)+'</span> '+st.title+'</h4>'+(st.intro?'<div class="ax-intro">'+st.intro+'</div>':"");
    var ids=[];
    st.items.forEach(function(it,ii){
      var id=si+"."+ii,box=el("div","ax-item"+(it.t==="html"?" ax-plain":""));
      var fn=R[it.t];if(!fn)return;
      try{fn(it,id,ctxFor(id),box)}catch(e){box.appendChild(el("p","lv-bad","This part could not load."));if(window.console)console.error(e)}
      card.appendChild(box);ids.push(id);if(it.t!=="html")nItems++;
    });
    stepEls.push({ids:ids,items:st.items});
    root.appendChild(card);
  });
  var foot=el("div","lv-foot");
  foot.innerHTML='<button type="button" class="lv-btn alt" data-act="download">Save my work (.txt)</button> <button type="button" class="lv-btn ghost" data-act="clear">Start over</button><div class="lv-note">Your work is kept only in this browser. The download lets you keep a copy or send it to your instructor if asked.</div>';
  root.appendChild(foot);

  function refresh(){
    var all=true;
    stepEls.forEach(function(s,i){
      var d=s.ids.every(function(id,k){return s.items[k].t==="html"||S.d[id]});
      pills[i].classList.toggle("done",d);if(!d)all=false;
    });
    banner.hidden=!all;
    if(all){banner.textContent=spec.finish||"All parts complete. Download your work if you want a copy.";
      var sec=root.closest("section"),cb=sec&&sec.querySelector("[data-done]");
      if(cb&&!cb.checked){cb.checked=true;cb.dispatchEvent(new Event("change",{bubbles:true}))}}
  }
  refresh();

  foot.querySelector('[data-act="download"]').addEventListener("click",function(){
    var L=[spec.title,"My work. Saved "+new Date().toLocaleString(),""];
    spec.steps.forEach(function(st,si){
      L.push("== "+(si+1)+". "+plain(st.title)+" ==");
      st.items.forEach(function(it,ii){var id=si+"."+ii,a=S.a[id];
        if(it.t==="html"||it.t==="fn"&&a==null)return;
        L.push("Q: "+plain(it.q||it.title||""));
        if(it.t==="mcq")L.push("A: "+(a!=null&&it.o[a]?it.o[a][0]:"(not answered)"));
        else if(it.t==="nums")L.push("A: "+it.fields.map(function(fd,i){return (fd.label?plain(fd.label)+" = ":"")+((a&&a[i])||"")}).join("; "));
        else if(it.t==="sort")L.push("A: "+it.items.map(function(r,i){return plain(r[0])+" → "+(a&&a[i]!==""&&a[i]!=null?it.cats[a[i]]:"?")}).join(" | "));
        else if(it.t==="table"){var parts=[];for(var k in (a||{}))if(a[k])parts.push(k.replace("_",",")+": "+a[k]);L.push("A: "+parts.join(" | "))}
        else L.push("A: "+(typeof a==="string"?a:JSON.stringify(a||"")));
        L.push("")});
    });
    var blob=new Blob([L.join("\n")],{type:"text/plain"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name+"-my-work.txt";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
  });
  foot.querySelector('[data-act="clear"]').addEventListener("click",function(){
    if(!window.confirm("Clear everything you entered in this activity?"))return;
    var s=store();try{s&&s.removeItem(KEY)}catch(e){}
    build(name,spec,root);
  });
}


/* line-chart helper: ACT.plot({w,h,xmin,xmax,ymin,ymax,xl,yl,series:[{pts:[[x,y]],c,label,dash}],vlines:[{x,label}],hlines:[{y,label}],dots:[{x,y,c,label}]}) */
function plot(o){
  var W=o.w||560,H=o.h||300,L=56,R=16,T=14,B=44,pw=W-L-R,ph=H-T-B;
  function X(x){return L+(x-o.xmin)/(o.xmax-o.xmin)*pw}
  function Y(y){return T+ph-(y-o.ymin)/(o.ymax-o.ymin)*ph}
  function nice(a,b,n){var s=(b-a)/n,p=Math.pow(10,Math.floor(Math.log(s)/Math.LN10)),m=s/p,k=m<1.5?1:m<3?2:m<7?5:10;s=k*p;var r=[],v=Math.ceil(a/s-1e-9)*s;for(;v<=b+1e-9;v+=s)r.push(+v.toPrecision(12));return r}
  function fmt(v){var a=Math.abs(v);return a>=1e6?(v/1e6)+"M":a>=1e4?(v/1e3)+"k":String(+v.toPrecision(6))}
  var g="",i;
  nice(o.xmin,o.xmax,6).forEach(function(v){g+='<line x1="'+X(v)+'" x2="'+X(v)+'" y1="'+T+'" y2="'+(T+ph)+'" stroke="#e5e8e4"/><text x="'+X(v)+'" y="'+(T+ph+16)+'" text-anchor="middle">'+fmt(v)+'</text>'});
  nice(o.ymin,o.ymax,5).forEach(function(v){g+='<line x1="'+L+'" x2="'+(L+pw)+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="'+(v===0?"#9aa39b":"#e5e8e4")+'"/><text x="'+(L-6)+'" y="'+(Y(v)+4)+'" text-anchor="end">'+fmt(v)+'</text>'});
  g+='<rect x="'+L+'" y="'+T+'" width="'+pw+'" height="'+ph+'" fill="none" stroke="#9aa39b"/>';
  (o.hlines||[]).forEach(function(h){g+='<line x1="'+L+'" x2="'+(L+pw)+'" y1="'+Y(h.y)+'" y2="'+Y(h.y)+'" stroke="'+(h.c||"#5b6770")+'" stroke-dasharray="5 4"/>'+(h.label?'<text x="'+(L+pw-4)+'" y="'+(Y(h.y)-5)+'" text-anchor="end" style="fill:'+(h.c||"#5b6770")+'">'+esc(h.label)+'</text>':"")});
  (o.vlines||[]).forEach(function(h){g+='<line x1="'+X(h.x)+'" x2="'+X(h.x)+'" y1="'+T+'" y2="'+(T+ph)+'" stroke="'+(h.c||"#5b6770")+'" stroke-dasharray="5 4"/>'+(h.label?'<text x="'+(X(h.x)+4)+'" y="'+(T+12)+'" style="fill:'+(h.c||"#5b6770")+'">'+esc(h.label)+'</text>':"")});
  var cols=["#F47321","#005030","#4a6fa5","#8a5a9e"];
  (o.series||[]).forEach(function(s,k){
    var d="",pen=false;s.pts.forEach(function(p){if(p[1]<o.ymin-1e-9||p[1]>o.ymax+1e-9||!isFinite(p[1])){pen=false;return}d+=(pen?"L":"M")+X(p[0]).toFixed(1)+" "+Y(p[1]).toFixed(1);pen=true});
    g+='<path d="'+d+'" fill="none" stroke="'+(s.c||cols[k%4])+'" stroke-width="2.5"'+(s.dash?' stroke-dasharray="6 4"':"")+'/>';
  });
  (o.dots||[]).forEach(function(p){g+='<circle cx="'+X(p.x)+'" cy="'+Y(p.y)+'" r="5.5" fill="'+(p.c||"#F47321")+'" stroke="#fff" stroke-width="2"/>'+(p.label?'<text x="'+(X(p.x)+8)+'" y="'+(Y(p.y)-8)+'">'+esc(p.label)+'</text>':"")});
  g+='<text x="'+(L+pw/2)+'" y="'+(H-6)+'" text-anchor="middle" style="font-weight:700">'+esc(o.xl||"")+'</text><text transform="translate(14 '+(T+ph/2)+') rotate(-90)" text-anchor="middle" style="font-weight:700">'+esc(o.yl||"")+'</text>';
  var leg="";(o.series||[]).forEach(function(s,k){if(s.label)leg+='<span class="ax-key"><i style="background:'+(s.c||cols[k%4])+'"></i>'+esc(s.label)+'</span>'});
  return '<div class="ax-svg"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.alt||"Line chart")+'" style="width:100%;height:auto;max-width:'+W+'px">'+g+'</svg>'+(leg?'<div class="ax-legend">'+leg+'</div>':"")+'</div>';
}

function sliders(parent,defs,cb){
  var vals={};
  defs.forEach(function(d){
    vals[d.k]=d.v;var l=el("label","ax-sl"),b=el("b","",String(d.v)),sp=el("span","",d.label+" ");sp.appendChild(b);
    var i=el("input");i.type="range";i.min=d.min;i.max=d.max;i.step=d.step;i.value=d.v;
    i.addEventListener("input",function(){vals[d.k]=+i.value;b.textContent=String(+i.value);cb(vals)});
    l.appendChild(sp);l.appendChild(i);parent.appendChild(l);
  });
  return vals;
}

/* one-step helper for reflections and discussion posts: items = [open item specs] */
function simple(name,c){
  var items=c.items.map(function(o){return {t:"open",q:o.q,rows:o.rows||8,min:o.min==null?60:o.min,model:o.model,check:o.check,btn:o.btn,ph:o.ph}});
  window.ACT.reg(name,{title:c.title,sub:c.sub||"Write your response first. Then compare it with a model response and tick the key ideas you included. Nothing is graded, and your writing stays in this browser.",steps:[{title:c.stepTitle||"Write and compare",pill:c.pill||"Write",items:items}],finish:c.finish||"Done. Use the button below to save a copy of your writing."});
}

window.ACT={
  simple:function(n,c){simple(n,c)},
  sliders:sliders,
  plot:plot,
  _specs:specs,
  reg:function(name,spec){specs[name]=spec;var root=document.querySelector('[data-activity="'+name+'"]');if(root&&!booted[name]){booted[name]=1;build(name,spec,root)}}

};
})();
