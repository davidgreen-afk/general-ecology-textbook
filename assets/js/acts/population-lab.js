(function(){
function mc(q,o,why){return {t:"mcq",q:q,o:o,why:why}}
function expN(N0,r,t){return N0*Math.exp(r*t)}
function logN(N0,r,K,t){var e=Math.exp(r*t);return K*e/(e+(K-N0)/N0)}
function pts(fn,a,b,n){var p=[];for(var i=0;i<=n;i++){var x=a+(b-a)*i/n;p.push([x,fn(x)])}return p}
function sim(box,c,H,kind){
  var g=H.el("div","ax-grid"),ctl=H.el("div"),out=H.el("div"),st=H.el("div","lv-fb");g.appendChild(ctl);g.appendChild(out);box.appendChild(g);box.appendChild(st);var seen={};
  var defs=[{k:"N0",label:"N₀",min:1,max:kind==="log"?1500:100,step:1,v:kind==="log"?1:50},{k:"r",label:"r",min:0.05,max:kind==="log"?1:1,step:0.05,v:0.5},{k:"t",label:"t (time to read off)",min:0,max:kind==="log"?25:10,step:0.5,v:5}];
  if(kind==="log")defs.push({k:"K",label:"K",min:200,max:2000,step:50,v:1000});
  var v=ACT.sliders(ctl,defs,draw);
  function draw(){
    var tmax=kind==="log"?25:10,f=kind==="log"?function(t){return logN(v.N0,v.r,v.K,t)}:function(t){return expN(v.N0,v.r,t)};
    var N=f(v.t),dN=kind==="log"?v.r*N*(1-N/v.K):v.r*N;
    var top=Math.max(f(tmax),kind==="log"?v.K*1.1:10);
    var s1=ACT.plot({w:380,h:230,xmin:0,xmax:tmax,ymin:0,ymax:top,xl:"time, t",yl:"N",series:[{pts:pts(f,0,tmax,120),c:"#F47321"}],dots:[{x:v.t,y:N}],alt:"Population size over time"});
    var Nm=Math.max(top,v.N0),gr=function(n){return kind==="log"?v.r*n*(1-n/v.K):v.r*n};
    var s2=ACT.plot({w:380,h:230,xmin:0,xmax:Nm,ymin:kind==="log"?-v.r*v.K*0.1:0,ymax:kind==="log"?v.r*v.K/4*1.15:gr(Nm),xl:"N",yl:"dN/dt",series:[{pts:pts(gr,0,Nm,120),c:"#005030"}],dots:[{x:Math.min(N,Nm),y:dN}],alt:"Growth rate versus population size"});
    out.innerHTML='<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px">'+s1+s2+'</div>';
    st.innerHTML='At t = '+v.t+': <b>N ≈ '+(N>1e5?N.toExponential(2):N.toFixed(1))+'</b>, <b>dN/dt ≈ '+(dN>1e5?dN.toExponential(2):dN.toFixed(2))+'</b>. Plot 1 shows N over time; Plot 2 shows how fast the population grows at each N.';
    seen[v.N0+"_"+v.r+"_"+v.t+"_"+v.K]=1;if(Object.keys(seen).length>=5)c.done();
  }
  draw();
}
ACT.reg("population-lab",{
title:"Population Dynamics Lab",
sub:"A guided tour of the exponential and logistic models. The built-in simulators below do the job of the Click & Learn simulators, so you can use either. Nothing is graded.",
ref:'<b>Models.</b> Exponential: <span class="lv-eq">dN/dt = rN</span> <span class="lv-eq">N = N₀e<sup>rt</sup></span> Logistic: <span class="lv-eq">dN/dt = rN(1 − N/K)</span><div class="lv-leg">Optional: the HHMI BioInteractive <a href="https://www.biointeractive.org/classroom-resources/population-dynamics-click-and-learn" target="_blank" rel="noopener">Population Dynamics Click &amp; Learn ↗</a> has the bacteria examples referred to below.</div>',
steps:[
{title:"Why model populations?",pill:"Intro",items:[
 {t:"open",q:"<b>1–2.</b> Describe a specific question or problem about population dynamics that interests you. Could a mathematical model help investigate it? Why or why not?",min:30,
  model:"<p>A strong answer names a specific population and a clear question (for example: <i>How fast will an invasive lionfish population expand on a reef, and how many must be removed each year to stop it?</i>). Models can help because they let you predict future sizes, test what-if scenarios (changing birth rates or harvest), and identify which parameters matter most. A good answer also notes a limit: models need estimates of rates such as <i>r</i>, and real populations are affected by factors the model may leave out.</p>",
  check:["Names a specific population","States a specific, testable question","Explains why a model would or would not help (prediction, what-if tests, or limitations)"]}
]},
{title:"Exponential model",pill:"Exponential",items:[
 {t:"sort",q:"<b>4.</b> Match each symbol with its biological meaning.",head:"Symbol",col:"Meaning",cats:["Population size at time t","Time","Population growth rate (change in individuals per unit time)","Per-capita growth rate (maximum, per individual per unit time)","Starting population size at t = 0"],
  items:[["N",0,"N is the number of individuals at a given time.","N counts individuals."],["t",1,"Time, in any units you choose.","This is the independent variable."],["dN/dt",2,"The rate of change of N, in individuals per unit time. It changes as N changes.","Which one is a rate of change of population size?"],["r",3,"The per-capita rate is a constant in this model. dN/dt = rN.","Which quantity is constant, per individual?"],["N₀",4,"The starting size.","The subscript 0 means time zero."]]},
 mc("<b>5.</b> What is the key difference between <i>dN/dt</i> and <i>r</i>?",[["dN/dt is the growth of the whole population per unit time and depends on N; r is the per-capita rate and is constant",true,"dN/dt = rN. A population of 1,000 grows 10 times faster in absolute terms than one of 100 with the same r."],["They are the same quantity",false,"dN/dt = rN, so they differ by a factor of N."],["r changes with N but dN/dt does not",false,"It is the reverse: in this model r is constant."],["dN/dt is per individual; r is for the whole population",false,"It is the other way around."]]),
 {t:"fn",title:"Exponential simulator",run:function(box,c,H){sim(box,c,H,"exp")}},
 {t:"nums",q:"<b>8.</b> Set N₀ = 50, r = 0.5 and t = 5 in the simulator. What are the population size and growth rate?",fields:[{label:"N at t = 5",ans:609.1,tol:3,hints:[[304.6,"That is dN/dt. N itself is N₀e^(rt) = 50e^2.5."]],help:"N = 50 × e^(0.5 × 5)."},{label:"dN/dt at t = 5",ans:304.6,tol:2,hints:[[609.1,"That is N. dN/dt = rN."]],help:"dN/dt = r × N."}],why:"N = 50e^2.5 ≈ 609 and dN/dt = 0.5 × 609 ≈ 305 individuals per time unit."},
 mc("<b>9–10.</b> As r increases (or N₀ increases), what happens to the curves?",[["Larger r makes the N-curve steeper and the growth-rate line steeper; larger N₀ shifts the whole curve up but does not change r",true,"r sets the shape (doubling time); N₀ sets where the curve starts."],["Larger r makes the curve flatter",false,"Try it in the simulator. A larger r produces faster growth."],["N₀ changes the shape of the curve",false,"N₀ only scales the curve vertically; the doubling time depends on r alone."]]),
 {t:"nums",q:"<b>12–13.</b> E. coli example (N₀ = 2, r = 2.45 per hour). Compute N and dN/dt after <b>3</b> hours, then N after 5 hours.",fields:[{label:"N at t = 3",ans:3112,tol:30,help:"N = 2e^(2.45 × 3)."},{label:"dN/dt at t = 3",ans:7625,tol:80,help:"dN/dt = 2.45 × N."},{label:"N at t = 5",ans:417963,tol:4200,help:"N = 2e^(2.45 × 5)."}],why:"Notice how quickly the numbers explode: dN/dt grows in proportion to N."},
 {t:"nums",q:"<b>12.</b> The worked example says the growth rate at 24 hours is about 1.69 × 10²⁶ bacteria per hour. Confirm it: enter dN/dt at t = 24 (write as 1.69e26).",fields:[{label:"dN/dt at 24 h",ans:1.69e26,tol:2e24,hints:[[6.88e25,"That is N at 24 h. Multiply by r = 2.45 to get dN/dt."]],help:"N = 2e^(2.45 × 24) ≈ 6.88 × 10²⁵; dN/dt = 2.45 × N."}]},
 {t:"open",q:"<b>14–15.</b> Does r change with time or population size in the exponential model? Give one strength and one limitation of the model.",min:40,
  model:"<p><b>r is constant</b>: it is the per-capita growth rate and does not depend on time or N in this model. <b>Strength:</b> simple and accurate for populations growing with unlimited resources (bacteria in fresh medium, invasive species at first). <b>Limitation:</b> predicts unlimited growth; it ignores limited resources, competition, predators and disease.</p>",
  check:["States that r is constant","Gives a strength","Gives a limitation (no resource limits)"]}
]},
{title:"Logistic model",pill:"Logistic",items:[
 {t:"open",q:"<b>16–17.</b> Summarize the main differences between the exponential and logistic models, and explain carrying capacity (K) in your own words.",min:40,
  model:"<p>The exponential model has a constant per-capita growth rate, so N grows without limit. The logistic model multiplies growth by (1 − N/K), so the per-capita rate falls as the population grows and growth stops at K. The <b>carrying capacity K</b> is the largest population size the environment can sustain given its food, space and other resources.</p>",
  check:["Exponential = unlimited growth; logistic = limited growth","Explains that growth slows as N approaches K","Defines K as the maximum sustainable population size"]},
 {t:"fn",title:"Logistic simulator",run:function(box,c,H){sim(box,c,H,"log")}},
 mc("<b>18.</b> With N₀ = 1,500 and K = 1,000, what happens?",[["N declines toward K. Growth rate is negative above K and near zero at N ≈ 0 and N ≈ K",true,"When N exceeds K, (1 − N/K) is negative. Growth rate is near zero when N is close to 0 or close to K."],["N keeps growing past 1,500",false,"Above K the growth rate is negative."],["N drops to zero",false,"The population returns to K, where growth rate is zero."],["Nothing happens because N is already above K",false,"The model predicts a decline back to K."]]),
 mc("<b>19.</b> Increasing r in the logistic model…",[["Makes the population reach K sooner, and raises the peak of dN/dt (but K is unchanged)",true,"r controls speed, and the maximum growth rate is rK/4."],["Raises K",false,"K is a separate parameter."],["Has no effect",false,"Increase r in the simulator to see the S-curve steepen."]]),
 {t:"table",q:"<b>20.</b> With N₀ = 2, r = 0.05 and K = 10,000, give the population size and growth rate at each time. (Use the simulator or the equations.)",cols:["Time (h)","Population size, N","Growth rate, dN/dt"],
  rows:[["100",{n:288,tol:6},{n:14,tol:0.5}],["200",{n:8150,tol:80},{n:75.4,tol:1.5}],["300",{n:9985,tol:15},{n:0.76,tol:0.05}]],
  help:"Use N = K e^(rt) / (e^(rt) + (K − N₀)/N₀), then dN/dt = rN(1 − N/K).",why:"The growth rate peaks near N = K/2 (about 5,000) between 100 and 200 h, and falls toward zero as N approaches K."},
 {t:"open",q:"<b>22.</b> Complete the explanation: why is dN/dt small when N is close to K? Give a mathematical and a biological explanation.",min:40,
  model:"<p><b>Mathematical:</b> in dN/dt = rN(1 − N/K), when N is close to K, N/K is close to 1, so (1 − N/K) is close to 0, making the whole product small. <b>Biological:</b> near the carrying capacity, resources such as food and space are scarce, so many individuals die or fail to reproduce; births and deaths nearly balance, and the population barely changes.</p>",
  check:["Notes (1 − N/K) approaches zero","Links it to limited resources","States that births ≈ deaths"]},
 {t:"open",q:"<b>23.</b> Give one strength and one limitation of the logistic model, and compare them with the exponential model.",min:40,
  model:"<p><b>Strength:</b> it includes density dependence, so it produces a realistic S-shaped curve that levels off at K. <b>Limitation:</b> it assumes a constant K and r, a smooth response, and no time lags, age structure or random events. Compared with the exponential model, it is more realistic for long time spans, but also needs an extra parameter (K).</p>",
  check:["Strength: levels off at K / density dependence","Limitation: constant K or no time lags / randomness","Compares with the exponential model"]}
]},
{title:"Other populations",pill:"Apply",items:[
 mc("<b>24–26.</b> The global human population over the last few centuries looks like…",[["Close to exponential for much of the last 200 years, with growth rates now slowing, so it may be approaching a logistic pattern",true,"Population rose very rapidly after about 1800, and the annual growth rate has declined since the 1960s. Whether it will level off, and where, is debated."],["A perfect logistic curve that reached K long ago",false,"The population is still growing, and no single K is agreed upon."],["Exponential decline",false,"The population is increasing."],["Constant",false,"It has grown many-fold in 200 years."]]),
 {t:"open",q:"<b>27.</b> What do you think will happen to the global human population in the long run, and why?",min:40,
  model:"<p>There are several defensible answers, and each should be backed by ecological reasoning. Many demographers project that growth will slow and population will level off or peak this century as fertility falls, which resembles a logistic model; others emphasize that carrying capacity for humans is not fixed because technology, consumption and resource use change K. A strong answer uses <i>r</i>, <i>K</i> and density dependence, and states the assumption behind its prediction.</p>",
  check:["States a prediction","Uses logistic or exponential reasoning","Mentions K or resource limits and an assumption"]},
 {t:"open",q:"<b>28.</b> Choose another population. (a) Pose a question that a model could answer, (b) pick exponential or logistic and say why, and (c) say what you would need to add to the model.",min:50,
  model:"<p>Example: <i>(a)</i> How long would it take an invasive Burmese python population in the Everglades to double? <i>(b)</i> Exponential at first, because the population is below carrying capacity and growing with abundant prey; logistic if you want to predict the long term. <i>(c)</i> Add harvest or removal, prey limits (K), predation, and age structure or seasonal breeding.</p>",
  check:["Question is specific and can be answered by a model","Model choice justified (resources limited or not)","Names at least one factor to add"]}
]}
]});
})();
