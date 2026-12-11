/* Lotka-Volterra interactive lab. Formative: try, get feedback, retry. Nothing is graded or sent anywhere. */
(function(){
"use strict";
var HAND={r:0.52,c:0.04,a:0.75,m:0.12};
var KEY="act-lv-v1";
var root=document.querySelector('[data-activity="lotka-volterra"]');
if(!root)return;

/* ---------- helpers ---------- */
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function num(s){s=String(s==null?"":s).trim().replace(",",".");if(s===""||isNaN(s))return NaN;return +s}
function f(x,d){if(!isFinite(x))return "n/a";d=d==null?2:d;return String(parseFloat(x.toFixed(d)))}
function sgn(x){return (x>=0?"+":"−")+f(Math.abs(x),2)}
function dN(N,P,p){return p.r*N-p.c*N*P}
function dP(N,P,p){return p.a*p.c*N*P-p.m*P}
function near(a,b,t){return Math.abs(a-b)<=(t==null?0.051:t)}
function store(){try{return window.localStorage}catch(e){return null}}
var S={eqDone:false,pred:"",prey:"",rows:[{N:10,P:10,dN:"",dP:"",fixed:true},{N:5,P:10,dN:"",dP:"",fixed:true}],eqN:"",eqP:"",exp:{},synth:"",checks:[false,false,false,false],synthChecked:false,sim:{r:HAND.r,c:HAND.c,a:HAND.a,m:HAND.m,N0:10,P0:10,T:100}};
(function load(){var s=store();if(!s)return;try{var v=JSON.parse(s.getItem(KEY)||"null");if(v&&typeof v==="object"){for(var k in v)if(Object.prototype.hasOwnProperty.call(S,k))S[k]=v[k]}}catch(e){}})();
function save(){var s=store();if(!s)return;try{s.setItem(KEY,JSON.stringify(S))}catch(e){}}
function preyName(){return S.prey.trim()||"prey"}
function predName(){return S.pred.trim()||"predators"}

/* ---------- skeleton ---------- */
root.innerHTML=
'<div class="lv-top"><h3 class="lv-title">Lotka-Volterra Lab</h3><p class="lv-sub">Work through the five steps. Try each one first, then use the feedback. Nothing here is graded, so retry as often as you like.</p>'+
'<ol class="lv-steps" aria-label="Progress"><li data-st="1">Species</li><li data-st="2">Rates</li><li data-st="3">Equilibrium</li><li data-st="4">Explore</li><li data-st="5">Predict</li></ol><div class="lv-banner" hidden role="status"></div></div>'+
'<div class="lv-ref"><b>The model.</b> <span class="lv-eq">dN/dt = rN − cNP</span> <span class="lv-eq">dP/dt = acNP − mP</span><div class="lv-leg"><b>N</b> prey, <b>P</b> predators, <b>r</b> prey growth rate, <b>c</b> probability a prey is captured, <b>a</b> predator offspring per prey eaten, <b>m</b> predator death rate.</div><div class="lv-leg">For this lab: <b>r</b> = 0.52, <b>c</b> = 0.04, <b>a</b> = 0.75, <b>m</b> = 0.12.</div></div>'+

'<section class="lv-card" data-card="1"><h4><span class="lv-n">1</span> Choose your species</h4>'+
'<p>Pick a predator and the prey it eats. You will use them to label everything below.</p>'+
'<div class="lv-row"><label>Predator <input type="text" data-in="pred" list="lv-pred" autocomplete="off" placeholder="e.g., Canada lynx"></label><label>Prey <input type="text" data-in="prey" list="lv-prey" autocomplete="off" placeholder="e.g., snowshoe hare"></label></div>'+
'<datalist id="lv-pred"><option value="Canada lynx"><option value="Gray wolf"><option value="Ochre sea star"></datalist><datalist id="lv-prey"><option value="snowshoe hare"><option value="moose"><option value="California mussel"></datalist>'+
'<div class="lv-actions"><button type="button" class="lv-btn alt" data-act="classic">Use the classic example</button></div><div class="lv-fb" data-fb="species" role="status" aria-live="polite"></div></section>'+

'<section class="lv-card" data-card="2"><h4><span class="lv-n">2</span> Calculate the rates of change</h4>'+
'<p>Use the handout values to calculate <i>dN/dt</i> and <i>dP/dt</i> for each pair of <i>N</i> and <i>P</i>. Use up to two decimal places. The first two rows are given; add your own rows to explore other combinations.</p>'+
'<div class="lv-tablewrap"><table class="lv-table"><thead><tr><th>N</th><th>P</th><th>dN/dt</th><th>dP/dt</th><th><span class="sr">Actions</span></th></tr></thead><tbody data-rows></tbody></table></div>'+
'<div class="lv-actions"><button type="button" class="lv-btn alt" data-act="addrow">Add a row</button></div><div class="lv-fb" data-fb="rows" role="status" aria-live="polite"></div></section>'+

'<section class="lv-card" data-card="3"><h4><span class="lv-n">3</span> Find the joint equilibrium</h4>'+
'<p>Use <b>P = r ÷ c</b> and <b>N = m ÷ (a × c)</b> to find the point where both populations stop changing.</p>'+
'<div class="lv-row"><label>Equilibrium prey, N* <input type="text" inputmode="decimal" data-in="eqN"></label><label>Equilibrium predators, P* <input type="text" inputmode="decimal" data-in="eqP"></label></div>'+
'<div class="lv-actions"><button type="button" class="lv-btn" data-act="checkeq">Check my answer</button></div><div class="lv-fb" data-fb="eq" role="status" aria-live="polite"></div></section>'+

'<section class="lv-card" data-card="4"><h4><span class="lv-n">4</span> Explore the model</h4>'+
'<p>Change the sliders and watch both populations. Then try the three predict-and-test experiments below the graphs.</p>'+
'<div class="lv-sim"><div class="lv-ctrls" data-ctrls></div><div class="lv-charts"><div data-chart="ts"></div><div data-chart="ph"></div></div></div>'+
'<div class="lv-live" data-live role="status" aria-live="polite"></div>'+
'<div class="lv-presets"><button type="button" class="lv-btn alt" data-preset="hand">Handout values</button> <button type="button" class="lv-btn alt" data-preset="eq">Start at equilibrium</button></div>'+
'<div data-exps></div></section>'+

'<section class="lv-card" data-card="5"><h4><span class="lv-n">5</span> Make a prediction</h4>'+
'<p><b>Predict:</b> What happens to the predator and prey populations if <b>N = 15</b> and <b>P = 2</b>? You do not need to calculate. Explain your reasoning.</p>'+
'<textarea data-in="synth" rows="5" aria-label="Your prediction and reasoning" placeholder="Write your prediction and explain why."></textarea>'+
'<div class="lv-actions"><button type="button" class="lv-btn" data-act="reveal" disabled>Check my thinking</button><span class="lv-hint" data-hint>Write a few sentences first (about 25 characters or more).</span></div>'+
'<div data-reveal hidden></div></section>'+

'<div class="lv-foot"><button type="button" class="lv-btn alt" data-act="download">Save my work (.txt)</button> <button type="button" class="lv-btn ghost" data-act="clear">Start over</button><div class="lv-note">Your work is kept only in this browser. The download lets you keep a copy or send it to your instructor if asked.</div></div>';

function q(sel){return root.querySelector(sel)}
function qa(sel){return [].slice.call(root.querySelectorAll(sel))}

/* ---------- step 1 ---------- */
function paintSpecies(){
  var ok=S.pred.trim()&&S.prey.trim();
  q('[data-fb="species"]').innerHTML=ok?'<span class="lv-ok">✓</span> Great. You will model <b>'+esc(predName())+'</b> eating <b>'+esc(preyName())+'</b>. Tip: the model works best when this predator depends heavily on this one prey.':"";
  progress();
}
qa('[data-in="pred"],[data-in="prey"]').forEach(function(el){
  el.value=S[el.getAttribute("data-in")]||"";
  el.addEventListener("input",function(){S[el.getAttribute("data-in")]=el.value;save();paintSpecies();paintSim()});
});
q('[data-act="classic"]').addEventListener("click",function(){S.pred="Canada lynx";S.prey="snowshoe hare";qa('[data-in="pred"]')[0].value=S.pred;qa('[data-in="prey"]')[0].value=S.prey;save();paintSpecies();paintSim()});

/* ---------- step 2 ---------- */
var rowsBody=q("[data-rows]");
function stepsHtml(N,P){
  var a=HAND.r*N,b=HAND.c*N*P,c=HAND.a*HAND.c*N*P,d=HAND.m*P;
  return '<div class="lv-steps-box"><b>dN/dt</b> = rN − cNP = 0.52(' +f(N)+') − 0.04('+f(N)+')('+f(P)+') = '+f(a,3)+' − '+f(b,3)+' = <b>'+f(a-b,2)+'</b><br><b>dP/dt</b> = acNP − mP = 0.75(0.04)('+f(N)+')('+f(P)+') − 0.12('+f(P)+') = '+f(c,3)+' − '+f(d,3)+' = <b>'+f(c-d,2)+'</b></div>';
}
function diagN(N,P,v){
  var t=dN(N,P,HAND),c=[
   [HAND.r*N,"That is only the prey growth term (rN). Predators remove prey, so subtract cNP."],
   [HAND.c*N*P,"That is only the predation term (cNP). Start with prey growth rN, then subtract cNP."],
   [HAND.r*N+HAND.c*N*P,"Predation removes prey, so it is subtracted from growth, not added."],
   [HAND.r*N-HAND.c*N,"Did you multiply the predation term by P (the number of predators)?"],
   [HAND.r-HAND.c*N*P,"The growth term is rN. Multiply r by N."],
   [-t,"Check the sign. Growth (rN) is positive and predation (cNP) is subtracted."]];
  return pick(c,v,t);
}
function diagP(N,P,v){
  var t=dP(N,P,HAND),c=[
   [HAND.c*N*P-HAND.m*P,"Close. The predator gain is a × c × N × P. Do not forget a (0.75), the predator offspring made per prey eaten."],
   [HAND.a*HAND.c*N*P,"You have the gain term. Predators also die, so subtract mP."],
   [HAND.a*HAND.c*N*P-HAND.m,"Multiply m by P. Each predator dies at rate m, so the loss is mP."],
   [HAND.a*N*P-HAND.m*P,"The gain needs c, the probability a prey is captured: acNP."],
   [HAND.a*HAND.c*N*P+HAND.m*P,"Deaths reduce the predator population, so mP is subtracted."],
   [-t,"Check the sign. Gains (acNP) are positive and deaths (mP) are subtracted."]];
  return pick(c,v,t);
}
function pick(c,v,t){for(var i=0;i<c.length;i++){if(near(v,c[i][0])&&!near(c[i][0],t))return c[i][1]}return "Not quite. Substitute N and P into the equation and work term by term. Use “Show steps” if you want to see one worked out."}
function trend(x,what){return Math.abs(x)<0.005?what+" stays about the same":what+(x>0?" increasing":" decreasing")}
function rowStatus(i){
  var r=S.rows[i],N=num(r.N),P=num(r.P);
  if(!isFinite(N)||!isFinite(P))return null;
  var a=num(r.dN),b=num(r.dP);
  return {a:isFinite(a)&&near(a,dN(N,P,HAND)),b:isFinite(b)&&near(b,dP(N,P,HAND)),aval:a,bval:b,N:N,P:P};
}
function paintRows(){
  var h="";
  S.rows.forEach(function(r,i){
    var st=rowStatus(i)||{},cls=function(k,v){return r.checked&&v!==""?(st[k]?" ok":" bad"):""};
    h+='<tr data-i="'+i+'"><td>'+(r.fixed?'<span class="lv-given">'+esc(r.N)+'</span>':'<input type="text" inputmode="decimal" data-row="N" value="'+esc(r.N)+'" aria-label="N, row '+(i+1)+'">')+'</td>'+
    '<td>'+(r.fixed?'<span class="lv-given">'+esc(r.P)+'</span>':'<input type="text" inputmode="decimal" data-row="P" value="'+esc(r.P)+'" aria-label="P, row '+(i+1)+'">')+'</td>'+
    '<td><input type="text" inputmode="decimal" class="'+cls("a",r.dN)+'" data-row="dN" value="'+esc(r.dN)+'" aria-label="dN/dt, row '+(i+1)+'"></td>'+
    '<td><input type="text" inputmode="decimal" class="'+cls("b",r.dP)+'" data-row="dP" value="'+esc(r.dP)+'" aria-label="dP/dt, row '+(i+1)+'"></td>'+
    '<td class="lv-rowbtns"><button type="button" class="lv-btn sm" data-act="checkrow">Check</button> <button type="button" class="lv-btn sm alt" data-act="steps">Show steps</button>'+(r.fixed?"":' <button type="button" class="lv-btn sm ghost" data-act="delrow" aria-label="Delete row '+(i+1)+'">✕</button>')+'</td></tr>'+
    '<tr class="lv-fbrow" data-fbrow="'+i+'"><td colspan="5"><div class="lv-fb" role="status" aria-live="polite">'+(r.fb||"")+'</div></td></tr>';
  });
  rowsBody.innerHTML=h;
  progress();
}
rowsBody.addEventListener("input",function(e){
  var el=e.target,tr=el.closest("tr[data-i]");if(!tr)return;var i=+tr.getAttribute("data-i");
  S.rows[i][el.getAttribute("data-row")]=el.value;S.rows[i].checked=false;el.classList.remove("ok","bad");save();
});
rowsBody.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;var tr=b.closest("tr[data-i]");if(!tr)return;var i=+tr.getAttribute("data-i"),r=S.rows[i],act=b.getAttribute("data-act");
  if(act==="delrow"){S.rows.splice(i,1);save();paintRows();return}
  var st=rowStatus(i);
  if(!st){r.fb='<span class="lv-bad">Enter numbers for N and P first.</span>';save();paintRows();return}
  if(act==="steps"){r.fb=stepsHtml(st.N,st.P);save();paintRows();return}
  if(act==="checkrow"){
    r.checked=true;var msgs=[];
    if(r.dN===""||r.dP===""){msgs.push("Fill in both rates, then check.");r.checked=false}
    else{
      if(st.a)msgs.push('<span class="lv-ok">✓</span> dN/dt is correct.');else msgs.push('<span class="lv-bad">dN/dt:</span> '+diagN(st.N,st.P,st.aval));
      if(st.b)msgs.push('<span class="lv-ok">✓</span> dP/dt is correct.');else msgs.push('<span class="lv-bad">dP/dt:</span> '+diagP(st.N,st.P,st.bval));
      if(st.a&&st.b){var ta=dN(st.N,st.P,HAND),tb=dP(st.N,st.P,HAND);msgs.push('<b>What it means:</b> at N = '+f(st.N)+' and P = '+f(st.P)+', '+esc(preyName())+' are '+(Math.abs(ta)<0.005?"not changing":ta>0?"increasing":"decreasing")+' and '+esc(predName())+' are '+(Math.abs(tb)<0.005?"not changing":tb>0?"increasing":"decreasing")+'.')}
    }
    r.fb=msgs.join("<br>");save();paintRows();
  }
});
q('[data-act="addrow"]').addEventListener("click",function(){
  if(S.rows.length>=8){q('[data-fb="rows"]').textContent="That is plenty of rows. Delete one to add another.";return}
  S.rows.push({N:"",P:"",dN:"",dP:""});save();paintRows();q('[data-fb="rows"]').textContent="Enter your own N and P, then calculate the rates.";
  var last=rowsBody.querySelectorAll('tr[data-i]');var inp=last[last.length-1].querySelector("input");if(inp)inp.focus();
});

/* ---------- step 3 ---------- */
var Pstar=HAND.r/HAND.c,Nstar=HAND.m/(HAND.a*HAND.c);
qa('[data-in="eqN"],[data-in="eqP"]').forEach(function(el){el.value=S[el.getAttribute("data-in")]||"";el.addEventListener("input",function(){S[el.getAttribute("data-in")]=el.value;S.eqDone=false;save()})});
q('[data-act="checkeq"]').addEventListener("click",function(){
  var n=num(S.eqN),p=num(S.eqP),m=[],fb=q('[data-fb="eq"]');
  if(!isFinite(n)||!isFinite(p)){fb.innerHTML='<span class="lv-bad">Enter both values.</span>';return}
  var okN=near(n,Nstar,0.02),okP=near(p,Pstar,0.02);
  if(okN&&okP){S.eqDone=true;
    m.push('<span class="lv-ok">✓</span> Yes: N* = '+f(Nstar)+' and P* = '+f(Pstar)+'.');
    m.push('<b>Verify it:</b> dN/dt = 0.52('+f(Nstar)+') − 0.04('+f(Nstar)+')('+f(Pstar)+') = '+f(dN(Nstar,Pstar,HAND),2)+' and dP/dt = '+f(dP(Nstar,Pstar,HAND),2)+'. Both rates are zero, so neither population changes.');
    m.push('<b>Notice:</b> the equilibrium of the prey (N*) depends on the predator’s traits (a, c, m), and the equilibrium of the predators (P*) depends on the prey’s growth (r) and c. You will test this in step 4.');
  }else{S.eqDone=false;
    if(near(n,Pstar,0.02)&&near(p,Nstar,0.02))m.push('<span class="lv-bad">These look swapped.</span> P = r ÷ c gives the predators, and N = m ÷ (a × c) gives the prey.');
    else{
      if(!okN){m.push('<span class="lv-bad">N*:</span> '+(near(n,HAND.m/HAND.c,0.02)?"You left out a. Divide m by the product a × c, which is 0.75 × 0.04.":near(n,HAND.m/HAND.a,0.02)?"You left out c. Divide m by a × c.":"Use N = m ÷ (a × c). Calculate the bottom first: a × c, then divide m by it."))}
      if(!okP){m.push('<span class="lv-bad">P*:</span> '+(near(p,HAND.c/HAND.r,0.02)?"This is inverted. Use P = r ÷ c (growth rate on top).":"Use P = r ÷ c."))}
      if(okN)m.unshift('<span class="lv-ok">✓</span> N* is correct.');if(okP)m.unshift('<span class="lv-ok">✓</span> P* is correct.');
    }
  }
  fb.innerHTML=m.join("<br>");save();progress();
});

/* ---------- simulation ---------- */
function integrate(p,N0,P0,T){
  var dt=0.05,n=Math.round(T/dt),N=N0,P=P0,out={t:[0],N:[N0],P:[P0]};
  function fN(N,P){return p.r*N-p.c*N*P}function fP(N,P){return p.a*p.c*N*P-p.m*P}
  for(var i=1;i<=n;i++){
    var k1n=fN(N,P),k1p=fP(N,P);
    var k2n=fN(N+dt/2*k1n,P+dt/2*k1p),k2p=fP(N+dt/2*k1n,P+dt/2*k1p);
    var k3n=fN(N+dt/2*k2n,P+dt/2*k2p),k3p=fP(N+dt/2*k2n,P+dt/2*k2p);
    var k4n=fN(N+dt*k3n,P+dt*k3p),k4p=fP(N+dt*k3n,P+dt*k3p);
    N+=dt/6*(k1n+2*k2n+2*k3n+k4n);P+=dt/6*(k1p+2*k2p+2*k3p+k4p);
    if(N<0)N=0;if(P<0)P=0;
    if(i%4===0){out.t.push(i*dt);out.N.push(N);out.P.push(P)}
  }
  return out;
}
function nice(max){var raw=max/5,pow=Math.pow(10,Math.floor(Math.log(raw)/Math.LN10)),m=raw/pow,s=m<=1?1:m<=2?2:m<=5?5:10;var step=s*pow,ticks=[];for(var v=0;v<=max+1e-9;v+=step)ticks.push(v);return {step:step,top:ticks[ticks.length-1]+(ticks[ticks.length-1]<max?step:0),ticks:ticks}}
function chartSvg(o){
  var W=560,H=o.h||260,L=48,R=14,T=14,B=40,pw=W-L-R,ph=H-T-B,xs=nice(o.xmax),ys=nice(o.ymax);
  function X(v){return L+v/xs.top*pw}function Y(v){return T+ph-v/ys.top*ph}
  var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(o.label)+'" class="lv-svg">';
  xs.ticks.forEach(function(v){s+='<line x1="'+X(v)+'" y1="'+T+'" x2="'+X(v)+'" y2="'+(T+ph)+'" class="g"/><text x="'+X(v)+'" y="'+(H-22)+'" text-anchor="middle" class="t">'+f(v,1)+'</text>'});
  ys.ticks.forEach(function(v){s+='<line x1="'+L+'" y1="'+Y(v)+'" x2="'+(L+pw)+'" y2="'+Y(v)+'" class="g"/><text x="'+(L-6)+'" y="'+(Y(v)+4)+'" text-anchor="end" class="t">'+f(v,1)+'</text>'});
  s+='<rect x="'+L+'" y="'+T+'" width="'+pw+'" height="'+ph+'" class="frame"/>';
  (o.hlines||[]).forEach(function(l){var y=Y(l.v);if(l.v<=ys.top)s+='<line x1="'+L+'" y1="'+y+'" x2="'+(L+pw)+'" y2="'+y+'" class="null"/><text x="'+(L+pw-4)+'" y="'+(y-4)+'" text-anchor="end" class="t n">'+esc(l.t)+'</text>'});
  (o.vlines||[]).forEach(function(l){var x=X(l.v);if(l.v<=xs.top)s+='<line x1="'+x+'" y1="'+T+'" x2="'+x+'" y2="'+(T+ph)+'" class="null"/><text x="'+(x+4)+'" y="'+(T+12)+'" class="t n">'+esc(l.t)+'</text>'});
  o.series.forEach(function(se){var d="";for(var i=0;i<se.x.length;i++)d+=(i?"L":"M")+X(se.x[i]).toFixed(1)+" "+Y(se.y[i]).toFixed(1);s+='<path d="'+d+'" class="ln '+se.cls+'" fill="none"/>'});
  (o.points||[]).forEach(function(p){s+='<circle cx="'+X(p.x)+'" cy="'+Y(p.y)+'" r="'+(p.r||5)+'" class="pt '+p.cls+'"><title>'+esc(p.t)+'</title></circle>'});
  s+='<text x="'+(L+pw/2)+'" y="'+(H-4)+'" text-anchor="middle" class="ax">'+esc(o.xl)+'</text><text transform="translate(12 '+(T+ph/2)+') rotate(-90)" text-anchor="middle" class="ax">'+esc(o.yl)+'</text>';
  if(o.legend){var ly=T+8;o.legend.forEach(function(g,i){var x=L+10+i*150;s+='<line x1="'+x+'" y1="'+(ly+6)+'" x2="'+(x+24)+'" y2="'+(ly+6)+'" class="ln '+g.cls+'"/><text x="'+(x+30)+'" y="'+(ly+10)+'" class="t lg">'+esc(g.t)+'</text>'})}
  return s+'</svg>';
}
var ctrlDefs=[["r","Prey growth rate, r",0.1,1.2,0.01],["c","Capture probability, c",0.01,0.1,0.005],["a","Predator offspring per prey, a",0.1,1.5,0.05],["m","Predator death rate, m",0.02,0.4,0.01],["N0","Starting prey, N",0,40,1],["P0","Starting predators, P",0,40,1]];
var ctrls=q("[data-ctrls]");
ctrls.innerHTML=ctrlDefs.map(function(d){return '<label class="lv-sl"><span>'+d[1]+' <b data-val="'+d[0]+'"></b></span><input type="range" min="'+d[2]+'" max="'+d[3]+'" step="'+d[4]+'" data-sl="'+d[0]+'"></label>'}).join("");
function setSim(o){for(var k in o)S.sim[k]=o[k];qa("[data-sl]").forEach(function(el){el.value=S.sim[el.getAttribute("data-sl")]});paintSim();save()}
ctrls.addEventListener("input",function(e){var el=e.target;if(!el.getAttribute("data-sl"))return;S.sim[el.getAttribute("data-sl")]=+el.value;sched()});
var raf=0;function sched(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;paintSim();save()})}
function peaks(a){var idx=[];for(var i=2;i<a.length-2;i++)if(a[i]>a[i-1]&&a[i]>=a[i+1]&&a[i]>a[i-2]&&a[i]>=a[i+2])idx.push(i);return idx}
function paintSim(){
  var p={r:S.sim.r,c:S.sim.c,a:S.sim.a,m:S.sim.m},N0=S.sim.N0,P0=S.sim.P0,T=S.sim.T;
  qa("[data-val]").forEach(function(el){el.textContent=f(S.sim[el.getAttribute("data-val")],3)});
  var out=integrate(p,N0,P0,T),Ns=p.m/(p.a*p.c),Ps=p.r/p.c;
  var mx=Math.max.apply(null,out.N.concat(out.P).concat([1]));
  var pk=peaks(out.N),per=pk.length>1?(out.t[pk[pk.length-1]]-out.t[pk[0]])/(pk.length-1):0;
  var lab="Population sizes over time. "+(pk.length>1?"Both populations cycle, with a cycle length near "+f(per,0)+" time units. ":"Populations change little or complete less than two cycles. ")+"Predators peak after the prey.";
  q('[data-chart="ts"]').innerHTML=chartSvg({xmax:T,ymax:mx*1.08,xl:"Time",yl:"Population size",label:lab,series:[{x:out.t,y:out.N,cls:"prey"},{x:out.t,y:out.P,cls:"pred"}],hlines:[],legend:[{cls:"prey",t:cap(preyName())},{cls:"pred",t:cap(predName())}]});
  var xm=Math.max.apply(null,out.N.concat([Ns,N0,1])),ym=Math.max.apply(null,out.P.concat([Ps,P0,1]));
  q('[data-chart="ph"]').innerHTML=chartSvg({h:300,xmax:xm*1.08,ymax:ym*1.08,xl:"Prey, N",yl:"Predators, P",label:"Phase plot of predators against prey. The path loops around the equilibrium at N = "+f(Ns,1)+", P = "+f(Ps,1)+".",series:[{x:out.N,y:out.P,cls:"path"}],vlines:[{v:Ns,t:"N* = "+f(Ns,1)}],hlines:[{v:Ps,t:"P* = "+f(Ps,1)}],points:[{x:N0,y:P0,cls:"start",r:6,t:"Start"},{x:Ns,y:Ps,cls:"eq",r:6,t:"Equilibrium"}]});
  var a=dN(N0,P0,p),b=dP(N0,P0,p);
  q("[data-live]").innerHTML='<b>At the start</b> (N = '+f(N0,0)+', P = '+f(P0,0)+'): '+esc(preyName())+' '+(Math.abs(a)<0.005?"hold steady":a>0?"increase":"decrease")+' because P is '+(P0<Ps-0.005?"below":P0>Ps+0.005?"above":"at")+' r÷c = '+f(Ps,1)+'; '+esc(predName())+' '+(Math.abs(b)<0.005?"hold steady":b>0?"increase":"decrease")+' because N is '+(N0>Ns+0.005?"above":N0<Ns-0.005?"below":"at")+' m÷(ac) = '+f(Ns,1)+'.<br><span class="lv-mini">Equilibrium for these settings: N* = '+f(Ns,1)+', P* = '+f(Ps,1)+'. Dashed lines mark it on the phase plot.</span>';
}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}
qa("[data-preset]").forEach(function(b){b.addEventListener("click",function(){
  var k=b.getAttribute("data-preset");
  if(k==="hand")setSim({r:HAND.r,c:HAND.c,a:HAND.a,m:HAND.m,N0:10,P0:10});
  else setSim({r:HAND.r,c:HAND.c,a:HAND.a,m:HAND.m,N0:Math.round(Nstar),P0:Math.round(Pstar)});
})});

/* experiments */
var EXPS=[
 {id:"A",q:"<b>Experiment A.</b> The prey reproduce faster: r doubles from 0.52 to 1.04. Predict the new equilibrium populations.",opts:[["prey","More prey, same predators"],["pred","More predators, same prey"],["both","More of both"],["none","Neither changes"]],ok:"pred",why:"P* = r ÷ c doubles from 13 to 26, but N* = m ÷ (ac) does not use r, so prey stay at 4. Extra prey growth feeds more predators, and predators then hold the prey at the same level.",set:{r:1.04,c:HAND.c,a:HAND.a,m:HAND.m,N0:4,P0:26}},
 {id:"B",q:"<b>Experiment B.</b> Predators die faster: m doubles from 0.12 to 0.24. Predict the new equilibrium populations.",opts:[["prey","More prey, same predators"],["pred","Fewer predators, same prey"],["both","Fewer of both"],["none","Neither changes"]],ok:"prey",why:"N* = m ÷ (ac) doubles from 4 to 8, while P* = r ÷ c stays at 13. Predators must eat more prey per capita to replace their losses, so the prey equilibrium rises.",set:{r:HAND.r,c:HAND.c,a:HAND.a,m:0.24,N0:8,P0:13}},
 {id:"C",q:"<b>Experiment C.</b> Predators become better hunters: c doubles from 0.04 to 0.08. Predict the new equilibrium populations.",opts:[["both","Both equilibrium populations fall"],["prey","Prey fall, predators rise"],["pred","Prey rise, predators fall"],["none","Neither changes"]],ok:"both",why:"c is in the denominator of both formulas. P* = r ÷ c falls from 13 to 6.5 and N* = m ÷ (ac) falls from 4 to 2. Better hunting lowers prey, and then fewer prey can support fewer predators.",set:{r:HAND.r,c:0.08,a:HAND.a,m:HAND.m,N0:2,P0:6.5}}];
var expsEl=q("[data-exps]");
expsEl.innerHTML=EXPS.map(function(e){return '<fieldset class="lv-exp" data-exp="'+e.id+'"><legend>'+e.q+'</legend>'+e.opts.map(function(o){return '<label class="lv-opt"><input type="radio" name="exp'+e.id+'" value="'+o[0]+'"><span>'+o[1]+'</span></label>'}).join("")+'<div class="lv-actions"><button type="button" class="lv-btn sm" data-act="exp">Check</button> <button type="button" class="lv-btn sm alt" data-act="showexp">Show it in the simulator</button></div><div class="lv-fb" role="status" aria-live="polite"></div></fieldset>'}).join("");
function paintExps(){qa("[data-exp]").forEach(function(fs){var id=fs.getAttribute("data-exp"),v=S.exp[id];if(v){var r=fs.querySelector('input[value="'+v+'"]');if(r)r.checked=true}})}
expsEl.addEventListener("click",function(e){
  var b=e.target.closest("button");if(!b)return;var fs=b.closest("[data-exp]"),ex=EXPS.filter(function(x){return x.id===fs.getAttribute("data-exp")})[0];
  if(b.getAttribute("data-act")==="showexp"){setSim(ex.set);q('[data-chart="ts"]').scrollIntoView({behavior:"smooth",block:"center"});return}
  var sel=fs.querySelector("input:checked"),fb=fs.querySelector(".lv-fb");
  if(!sel){fb.innerHTML='<span class="lv-bad">Choose a prediction first.</span>';return}
  S.exp[ex.id]=sel.value;S.exp[ex.id+"ok"]=sel.value===ex.ok;save();
  fb.innerHTML=(sel.value===ex.ok?'<span class="lv-ok">✓</span> Good prediction. ':'<span class="lv-bad">Not quite.</span> ')+ex.why+' Use “Show it in the simulator” to see the new cycle around its new center.';
  progress();
});

/* ---------- step 5 ---------- */
var ta=q('[data-in="synth"]'),revBtn=q('[data-act="reveal"]'),hint=q("[data-hint]");
ta.value=S.synth||"";
function gate(){var ok=ta.value.trim().length>=25;revBtn.disabled=!ok;hint.style.display=ok?"none":""}
ta.addEventListener("input",function(){S.synth=ta.value;save();gate()});gate();
var CHECK=["I said the prey population increases at first, and why (there are few predators, so P is below r÷c = 13).","I said the predator population also increases at first, and why (prey are plentiful, so N is above m÷(ac) = 4).","I described what happens next: predators overshoot, prey then decline, and both populations cycle (predators peak after prey).","I used the equations or the equilibrium values in my reasoning."];
var revEl=q("[data-reveal]");
function paintReveal(){
  if(!S.synthChecked){revEl.hidden=true;return}
  var N=15,P=2,a=dN(N,P,HAND),b=dP(N,P,HAND),n=S.checks.filter(Boolean).length;
  revEl.hidden=false;
  revEl.innerHTML='<div class="lv-model"><h5>Model answer</h5><p>At N = 15 and P = 2: <b>dN/dt = '+sgn(a)+'</b> and <b>dP/dt = '+sgn(b)+'</b>. So both populations <b>increase</b> at first.</p><p>The prey increase because there are far fewer predators (2) than the 13 needed to hold prey in check (r ÷ c). The predators increase because prey are plentiful: 15 is well above the 4 prey (m ÷ ac) needed to just sustain them.</p><p>As predators keep growing past 13, they begin removing prey faster than the prey reproduce, so prey fall. With fewer prey, predators decline too. The result is repeating cycles, with predators peaking after the prey, around the equilibrium (N* = 4, P* = 13).</p><button type="button" class="lv-btn alt sm" data-act="runpred">Run this start in the simulator</button></div>'+
  '<fieldset class="lv-check"><legend>Compare with your answer. Tick what you included.</legend>'+CHECK.map(function(t,i){return '<label class="lv-opt"><input type="checkbox" data-ck="'+i+'"'+(S.checks[i]?" checked":"")+'><span>'+t+'</span></label>'}).join("")+'</fieldset><div class="lv-fb show" data-ckfb role="status" aria-live="polite"></div>';
  ckfb(n);progress();
}
function ckfb(n){var el=revEl.querySelector("[data-ckfb]");if(!el)return;el.innerHTML=n===4?'<span class="lv-ok">✓</span> Your answer covers all the key ideas.':n>=2?"Good start. Look at the unchecked items and consider adding them to your answer, then edit your response above.":"Read the model answer again and try revising your prediction above. Then tick what your new answer includes."}
revBtn.addEventListener("click",function(){S.synthChecked=true;save();paintReveal();revEl.scrollIntoView({behavior:"smooth",block:"nearest"})});
revEl.addEventListener("change",function(e){var i=e.target.getAttribute("data-ck");if(i==null)return;S.checks[+i]=e.target.checked;save();ckfb(S.checks.filter(Boolean).length);progress()});
revEl.addEventListener("click",function(e){if(e.target.getAttribute("data-act")==="runpred"){setSim({r:HAND.r,c:HAND.c,a:HAND.a,m:HAND.m,N0:15,P0:2});q('[data-card="4"]').scrollIntoView({behavior:"smooth",block:"start"})}});

/* ---------- progress ---------- */
var celebrated=false;
function progress(){
  var r1=S.rows.length>1&&[0,1].every(function(i){var s=rowStatus(i);return s&&s.a&&s.b&&S.rows[i].checked});
  var done={1:!!(S.pred.trim()&&S.prey.trim()),2:r1,3:!!S.eqDone,4:["A","B","C"].every(function(k){return S.exp[k]}),5:!!S.synthChecked};
  qa(".lv-steps li").forEach(function(li){li.classList.toggle("done",!!done[li.getAttribute("data-st")])});
  var all=[1,2,3,4,5].every(function(k){return done[k]}),b=q(".lv-banner");
  b.hidden=!all;if(all)b.textContent="Activity complete. Nice work. You can keep experimenting or save your work below.";
  if(all&&!celebrated){celebrated=true;var sec=root.closest("section"),cb=sec&&sec.querySelector("[data-done]");if(cb&&!cb.checked){cb.checked=true;cb.dispatchEvent(new Event("change",{bubbles:true}))}}
}

/* ---------- save / clear ---------- */
q('[data-act="download"]').addEventListener("click",function(){
  var L=["Lotka-Volterra Lab: my work","",
   "Predator: "+(S.pred||"(not entered)"),"Prey: "+(S.prey||"(not entered)"),"","Rates (r=0.52, c=0.04, a=0.75, m=0.12)","N, P, dN/dt, dP/dt"];
  S.rows.forEach(function(r){L.push([r.N,r.P,r.dN||"-",r.dP||"-"].join(", "))});
  L.push("","Equilibrium: N* = "+(S.eqN||"-")+", P* = "+(S.eqP||"-"),"","Experiments: "+EXPS.map(function(e){var v=S.exp[e.id];var o=v&&e.opts.filter(function(x){return x[0]===v})[0];return e.id+": "+(o?o[1]:"-")}).join(" | "),"","Prediction (N = 15, P = 2):",S.synth||"(not written)");
  var blob=new Blob([L.join("\n")],{type:"text/plain"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="lotka-volterra-my-work.txt";document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},500);
});
q('[data-act="clear"]').addEventListener("click",function(){
  if(!window.confirm("Clear everything you entered in this activity?"))return;
  var s=store();if(s){try{s.removeItem(KEY)}catch(e){}}
  location.reload();
});

/* ---------- init ---------- */
qa("[data-sl]").forEach(function(el){el.value=S.sim[el.getAttribute("data-sl")]});
paintSpecies();paintRows();paintExps();paintSim();paintReveal();progress();
})();
