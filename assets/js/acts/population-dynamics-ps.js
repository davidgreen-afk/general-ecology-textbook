(function(){
function mc(q,o,why){return {t:"mcq",q:q,o:o,why:why}}
function expN(N0,r,t){return N0*Math.exp(r*t)}
function logN(N0,r,K,t){return K*Math.exp(r*t)/(Math.exp(r*t)+(K-N0)/N0)}
function pts(fn,a,b,n,cap){var p=[];for(var i=0;i<=n;i++){var x=a+(b-a)*i/n,y=fn(x);p.push([x,cap!=null?Math.min(y,cap):y])}return p}

ACT.reg("population-dynamics-ps",{
title:"Population Dynamics Problem Set",
sub:"Seven short parts: exponential growth, population demographics, the logistic model, and harvesting. Try each question first. Use the interactive graphs in place of hand plotting.",
ref:'<b>Equations.</b> <span class="lv-eq">N<sub>t</sub> = N<sub>0</sub>e<sup>rt</sup></span> <span class="lv-eq">dN/dt = rN</span> <span class="lv-eq">dN/dt = rN(K − N)/K</span><div class="lv-leg"><b>N</b> population size, <b>r</b> intrinsic rate of increase, <b>K</b> carrying capacity, <b>N₀</b> starting size.</div>',
steps:[
{title:"Exponential growth, by hand",pill:"Exponential",intro:"<p>A population reproduces by fission. Start with one individual at t = 0, and after every hour each individual divides into two.</p>",items:[
 {t:"table",q:"<b>1.</b> Fill in the number of individuals at each hour.",cols:["Time, t (h)","Individuals, N"],rows:[["0",{n:1}],["1",{n:2}],["2",{n:4}],["3",{n:8}],["4",{n:16}],["5",{n:32}],["6",{n:64}]],help:"Each hour the number doubles. Start from 1 and multiply by 2 each row.",why:"The number doubles each time step, which is the signature of exponential growth."},
 mc("<b>2.</b> Which function gives the number of individuals at any hour <i>t</i>? N<sub>t</sub> = 2<sup>?</sup>",[["t",true,"Doubling t times gives 2 multiplied by itself t times, 2<sup>t</sup>."],["2t",false,"That would be 2 × t (a straight line). Doubling every hour multiplies by 2 repeatedly, which puts <i>t</i> in the exponent."],["t²",false,"At t = 6 that would give 2³⁶, not 64. Compare it with your table: 64 = 2⁶."],["1/t",false,"That decreases with time, but the population is growing."]]),
 {t:"html",h:"<p>Replace 2 with <i>e</i><sup>0.693</sup>, since e<sup>0.693</sup> ≈ 2. Then N<sub>t</sub> = e<sup>0.693t</sup>. Replacing 0.693 with a variable <i>r</i>, and adding the starting size N₀, gives the general <b>exponential equation</b> N<sub>t</sub> = N₀e<sup>rt</sup>.</p>"}
]},
{title:"Demographics and the differential form",pill:"Demographics",items:[
 mc("<b>3–4.</b> Ignoring immigration and emigration, population size changes by the number of ______ minus the number of ______.",[["births; deaths",true,"Births add individuals and deaths remove them. <i>r</i> is essentially per-capita births minus per-capita deaths under ideal conditions."],["deaths; births",false,"The order is reversed. Births are added; deaths are subtracted."],["adults; juveniles",false,"The balance that sets the change in size is births versus deaths, not age classes."],["offspring; competitors",false,"Competitors affect the population indirectly. Change in size is directly births minus deaths."]]),
 {t:"open",q:"<b>5.</b> Give a biological factor that would make <i>r</i> differ between two populations of the same size.",min:20,
  model:"<p>Any factor that changes per-capita births or deaths: a higher <b>birth rate (fecundity, clutch or litter size)</b>, earlier age at first reproduction, shorter generation time, or <b>lower mortality</b> (fewer predators, parasites, or disease). Example: all else equal, a population with larger litters has a higher <i>r</i>.</p>",
  check:["Names a factor tied to births or deaths (e.g., fecundity or mortality)","States the direction (higher birth rate or lower death rate raises r)","Uses a specific organism or example"]},
 {t:"open",q:"<b>6.</b> Starting from N<sub>t</sub> = N₀e<sup>rt</sup>, show how to get dN/dt = rN<sub>t</sub>. (Hint: take the natural log of both sides first.)",rows:6,min:30,
  model:"<ol><li>Take natural logs: ln N<sub>t</sub> = ln N₀ + rt.</li><li>Differentiate with respect to <i>t</i>: (1/N<sub>t</sub>)(dN/dt) = r, since ln N₀ is a constant.</li><li>Multiply both sides by N<sub>t</sub>: <b>dN/dt = rN<sub>t</sub></b>.</li></ol><p>Alternatively, differentiate directly: d/dt[N₀e<sup>rt</sup>] = r·N₀e<sup>rt</sup> = rN<sub>t</sub>.</p>",
  check:["Takes the natural log of both sides","Differentiates with respect to t (N₀ is constant)","Arrives at dN/dt = rN","Notes that e^(rt) times N₀ is N_t"]}
]},
{title:"Explore exponential growth",pill:"Plot it",intro:"<p>Instead of drawing curves by hand, change <i>r</i> and N₀ and watch the curves. The faint lines show r = 0.1, 0.2 and 0.5 with N₀ = 1 (problem 7).</p>",items:[
 {t:"fn",title:"Exponential growth explorer",run:function(box,c,H){
   var g=H.el("div","ax-grid"),ctl=H.el("div"),out=H.el("div"),stat=H.el("div","lv-fb");
   g.appendChild(ctl);g.appendChild(out);box.appendChild(g);box.appendChild(stat);
   var seen={};
   var v=ACT.sliders(ctl,[{k:"r",label:"r",min:0.02,max:0.6,step:0.01,v:0.2},{k:"N0",label:"N₀",min:1,max:100,step:1,v:1}],draw);
   function draw(){
     var s=[{pts:pts(function(t){return expN(1,0.1,t)},0,80,100,1000),c:"#9bb7a6",label:"r = 0.1"},{pts:pts(function(t){return expN(1,0.2,t)},0,80,100,1000),c:"#c7cfc9",label:"r = 0.2"},{pts:pts(function(t){return expN(1,0.5,t)},0,80,100,1000),c:"#e8d3c4",label:"r = 0.5"},{pts:pts(function(t){return expN(v.N0,v.r,t)},0,80,160,1000),c:"#F47321",label:"your curve (r = "+v.r+", N₀ = "+v.N0+")"}];
     out.innerHTML=ACT.plot({xmin:0,xmax:80,ymin:0,ymax:1000,xl:"time, t",yl:"population size, N",series:s,alt:"Exponential growth curves"});
     seen[v.r]=1;seen["n"+v.N0]=1;
     if(Object.keys(seen).length>=5)c.done();
     var t10=expN(v.N0,v.r,10);
     stat.innerHTML="At t = 10 your population is about <b>"+Math.round(t10)+"</b> and growing at <b>"+(v.r*t10).toFixed(1)+"</b> individuals per time unit (dN/dt = rN). Try several values of <i>r</i> and N₀ to unlock the questions below.";
   }
   draw();}},
 mc("<b>8–9.</b> As <i>r</i> increases, what happens to the N(t) curve and to dN/dt = rN at a given N?",[["The curve gets steeper and dN/dt is larger at every N",true,"A larger <i>r</i> means each individual contributes more offspring per unit time, so growth is faster at every population size."],["The curve flattens and dN/dt gets smaller",false,"Try the slider: increasing <i>r</i> makes the curve rise faster, not slower."],["Only the starting size changes",false,"<i>r</i> does not change N₀. It changes how fast the population grows from that start."],["Nothing changes until N is large",false,"Because dN/dt = rN, <i>r</i> affects growth at every N, including small ones."]]),
 mc("<b>10–11.</b> What does the exponential model predict as t → ∞, and does that make biological sense?",[["N grows without limit; this is not realistic because resources are finite",true,"As t → ∞, e<sup>rt</sup> → ∞ for r > 0. No real population can grow forever: food, space and other resources run out."],["N levels off at a constant value, which is realistic",false,"The exponential equation has no limiting term, so nothing makes it level off. The logistic model adds that."],["N goes to zero, which is realistic",false,"For r > 0 the population grows. N goes to zero only if r < 0."],["N grows without limit, and this is realistic for most species",false,"Unlimited growth would be impossible: eventually a population would exceed its resources."]])
]},
{title:"The logistic equation",pill:"Logistic",intro:"<p>Adding a carrying capacity <i>K</i> multiplies the growth rate by (K − N)/K, which shrinks toward zero as N approaches K.</p>",items:[
 {t:"nums",q:"Set N = K in dN/dt = rN(K − N)/K. What is dN/dt?",fields:[{label:"dN/dt when N = K",ans:0,tol:0.0001,hints:[[1,"Substitute: (K − K)/K = 0/K = 0, so the whole expression is zero, not one."]],help:"Substitute N = K into (K − N)/K first."}],why:"Growth stops when the population reaches carrying capacity, so N = K is an equilibrium."},
 {t:"fn",title:"Logistic growth explorer",run:function(box,c,H){
   var g=H.el("div","ax-grid"),ctl=H.el("div"),out=H.el("div");g.appendChild(ctl);g.appendChild(out);box.appendChild(g);var seen={};
   var v=ACT.sliders(ctl,[{k:"r",label:"r",min:0.02,max:0.5,step:0.01,v:0.1},{k:"N0",label:"N₀",min:1,max:600,step:1,v:50},{k:"K",label:"K",min:100,max:600,step:10,v:500}],draw);
   function draw(){
     var S=[{pts:pts(function(t){return logN(1,0.1,500,t)},0,100,200),c:"#005030",label:"A: r = 0.1, N₀ = 1, K = 500"},{pts:pts(function(t){return logN(250,0.1,500,t)},0,100,200),c:"#4a6fa5",label:"B: r = 0.1, N₀ = 250, K = 500"},{pts:pts(function(t){return logN(1,0.2,500,t)},0,100,200),c:"#8a5a9e",label:"C: r = 0.2, N₀ = 1, K = 500"},{pts:pts(function(t){return logN(v.N0,v.r,v.K,t)},0,100,200),c:"#F47321",dash:true,label:"yours: r = "+v.r+", N₀ = "+v.N0+", K = "+v.K}];
     out.innerHTML=ACT.plot({xmin:0,xmax:100,ymin:0,ymax:600,xl:"time, t",yl:"population size, N",series:S,hlines:[{y:500,label:"K = 500",c:"#9aa39b"}],alt:"Logistic growth curves for populations A, B and C"});
     seen[v.r+"_"+v.N0+"_"+v.K]=1;if(Object.keys(seen).length>=4)c.done();
   }
   draw();}},
 mc("<b>13.</b> What does the integrated logistic curve approach as t → ∞, for <b>any</b> population?",[["K, the carrying capacity",true,"As t grows, e<sup>rt</sup> dominates the denominator and N → K, regardless of N₀ or r (provided r > 0)."],["Infinity",false,"That is the exponential model. The logistic model levels off."],["r",false,"<i>r</i> is a rate, not a population size. Compare with the plateau height in the graph."],["N₀",false,"The curves start at N₀ but do not return to it. Compare the plateau with K."]]),
 mc("<b>15.</b> Compare A and B (same r and K, but N₀ = 1 vs. 250). Does a larger N₀ change the shape of the curve?",[["No. B is just A shifted to the left; the shape is the same",true,"Both follow the same logistic shape. B simply starts further along the curve, at the point where A reaches 250."],["Yes. B grows faster at every point",false,"Both have the same <i>r</i>. B starts later in the same curve, so it is shifted in time, not reshaped."],["Yes. B ends at a higher plateau",false,"Both end at K = 500."]]),
 mc("<b>16–17.</b> Compare A and C (r = 0.1 vs. 0.2, same N₀ and K). What does changing <i>r</i> do?",[["It changes how fast the population reaches K, but not where it ends up",true,"A larger <i>r</i> makes the S-curve steeper and reach K sooner. The plateau is still K."],["It changes the final population size",false,"The final size is set by K, not <i>r</i>. Both A and C end at 500."],["It has no effect on the curve",false,"C reaches K much sooner, so <i>r</i> changes the steepness."],["It only changes the starting size",false,"N₀ sets the starting size. <i>r</i> changes the speed."]]),
 {t:"sort",q:"<b>18–21.</b> Describe the logistic curve at small and large population sizes.",head:"Statement",col:"Which choice completes it?",cats:["exponential","logistic","little","strong","r","K"],
  items:[
   ["When N ≪ K, the logistic curve is mathematically similar to the ______ curve.",0,"(K − N)/K ≈ 1 when N is small, so dN/dt ≈ rN.","Substitute a small N into (K − N)/K. What does it become?"],
   ["When N ≪ K, the carrying capacity has ______ effect on growth rate.",2,"The factor (K − N)/K is close to 1.","If (K − N)/K ≈ 1, how much does K matter?"],
   ["When N ≪ K, growth rate is largely set by population size and ______.",4,"With dN/dt ≈ rN, the rate depends on N and r.","Look at the simplified equation dN/dt ≈ rN."],
   ["When N is large (near K), size is largely determined by ______.",5,"As N → K, the (K − N)/K factor dominates and pulls growth to zero.","What term brings growth to zero near the ceiling?"]
  ]},
 {t:"fn",title:"dN/dt versus N",run:function(box,c,H){
   box.appendChild(H.el("div","ax-q","<b>22.</b> Slide N and watch the growth rate dN/dt for a population with r = 0.1 and K = 500."));
   var g=H.el("div","ax-grid"),ctl=H.el("div"),out=H.el("div"),st=H.el("div","lv-fb");g.appendChild(ctl);g.appendChild(out);box.appendChild(g);box.appendChild(st);var seen={};
   var v=ACT.sliders(ctl,[{k:"N",label:"N",min:0,max:600,step:10,v:100}],draw);
   function d(N){return 0.1*N*(500-N)/500}
   function draw(){
     out.innerHTML=ACT.plot({xmin:0,xmax:600,ymin:-30,ymax:30,xl:"population size, N",yl:"dN/dt",series:[{pts:pts(d,0,600,120),c:"#005030"}],dots:[{x:v.N,y:d(v.N),label:"dN/dt = "+d(v.N).toFixed(1)}],vlines:[{x:500,label:"K"}],alt:"dN/dt as a function of N"});
     seen[v.N]=1;if(Object.keys(seen).length>=6)c.done();
     st.innerHTML=v.N<500?"Below K the population is <b>increasing</b> (dN/dt &gt; 0)."+(v.N===250?" The peak, about 6.25, is at N = K/2.":""):(v.N===500?"At K the growth rate is <b>zero</b>.":"Above K the growth rate is <b>negative</b>: the population shrinks back toward K.");
   }
   draw();}},
 {t:"nums",q:"<b>23.</b> For this population (r = 0.1, K = 500), what is dN/dt when N = 600?",fields:[{label:"dN/dt at N = 600",ans:-12,tol:0.05,hints:[[12,"Check the sign. When N &gt; K, (K − N) is negative, so the growth rate is negative."],[0,"That is the value at N = K. Substitute N = 600."]],help:"dN/dt = 0.1 × 600 × (500 − 600)/500."}],why:"The result is negative because the population is above its carrying capacity: resources are insufficient, so deaths exceed births and the population declines toward K."},
 {t:"open",q:"<b>24.</b> What might cause a natural population to have dN/dt &lt; 0?",min:20,model:"<p>Any situation where deaths (plus emigration) exceed births (plus immigration). Examples: the population is above carrying capacity (resource shortage, starvation), disease or parasites, predation, a drought or other environmental degradation that lowers K below N, or harvesting by humans.</p>",check:["Describes deaths exceeding births","Gives at least one specific cause (overshooting K, disease, predation, habitat loss, harvest)"]}
]},
{title:"Harvesting",pill:"Harvest",intro:"<p>Harvesting removes <i>H</i> individuals per year, so the population obeys dN/dt = rN(K − N)/K − H. Try different harvest levels for a fishery with r = 0.2 and K = 1,000 (thousand fish).</p>",items:[
 {t:"fn",title:"Harvest simulator",run:function(box,c,H){
   var g=H.el("div","ax-grid"),ctl=H.el("div"),out=H.el("div"),st=H.el("div","lv-fb");g.appendChild(ctl);g.appendChild(out);box.appendChild(g);box.appendChild(st);var seen={over:0,under:0};
   var v=ACT.sliders(ctl,[{k:"H",label:"Harvest per year (thousand fish)",min:0,max:80,step:1,v:20}],draw);
   function sim(h){var N=1000,r=0.2,K=1000,p=[[0,N]],dt=0.05,t=0;for(var i=0;i<2400;i++){N+=dt*(r*N*(K-N)/K-h);if(N<0)N=0;t+=dt;if(i%12===11)p.push([t,N])}return p}
   function draw(){
     var p=sim(v.H);
     out.innerHTML=ACT.plot({xmin:0,xmax:120,ymin:0,ymax:1000,xl:"years",yl:"stock, N (thousand fish)",series:[{pts:p,c:"#F47321"}],hlines:[{y:500,label:"K/2",c:"#9aa39b"}],alt:"Fish stock over 120 years"});
     var msg;
     if(v.H>50){msg="<b>Overharvest.</b> You are removing more than the stock can ever replace (the maximum is 50). The stock declines every year and will collapse"+(v.H<53?", though slowly when H is only slightly above the maximum":"")+"."; seen.over=1}
     else{var eq=500*(1+Math.sqrt(1-v.H/50));msg=v.H===0?"<b>No harvest.</b> The stock stays at K = 1,000.":"<b>Sustainable.</b> The stock settles near <b>"+Math.round(eq)+"</b>, where annual recruitment equals the harvest."+(v.H===50?" This is the <b>maximum sustainable yield</b>, with the stock at K/2 = 500.":" This is an underharvest: you could take more.");if(v.H>0&&v.H<50)seen.under=1}
     st.innerHTML=msg+(seen.over&&seen.under?"":" Try both a high and a low harvest to unlock the next questions.");
     if(seen.over&&seen.under)c.done();
   }
   draw();}},
 {t:"nums",q:"<b>26.</b> A cod population has r = 0.2 and K = 1,000,000. At what population size N is growth (recruitment) highest, so you can harvest the most each year without long-term damage?",fields:[{label:"N at maximum sustainable yield",ans:500000,tol:2000,hints:[[1000000,"That is K, where growth is zero. Recruitment is highest at an intermediate N."],[250000,"Close, but not quite. Find where d(dN/dt)/dN = 0 for rN(1 − N/K): r(1 − 2N/K) = 0."],[0.5,"That is N/K. The question asks for N itself, in fish."]],help:"Set the derivative of rN(1 − N/K) with respect to N equal to zero: r − 2rN/K = 0."}],why:"Recruitment rN(1 − N/K) is a hump that peaks at N = K/2. Harvesting that keeps the stock at K/2 yields the most."},
 {t:"nums",q:"<b>26 (cont.)</b> What is the maximum sustainable yield (fish per year) for this cod stock?",fields:[{label:"MSY (fish per year)",ans:50000,tol:200,hints:[[500000,"That is the population size at MSY. Compute dN/dt there: 0.2 × 500,000 × 0.5."],[200000,"That would be rK. The MSY is a quarter of that."]],help:"dN/dt at N = K/2 is r(K/2)(1/2) = rK/4."}],why:"MSY = rK/4 = 0.2 × 1,000,000 / 4 = 50,000 fish per year."},
 mc("<b>27.</b> Which general formula gives the population size that permits the greatest harvest?",[["N = K/2",true,"Setting the derivative of rN(1 − N/K) to zero gives N = K/2, independent of <i>r</i>. The maximum yield is rK/4."],["N = K",false,"At K there is no net growth, so nothing can be harvested sustainably."],["N = rK",false,"<i>r</i> is a rate and does not set the population at which growth peaks."],["N = K/r",false,"The peak of the growth curve depends only on K. <i>r</i> changes the height of the peak (rK/4), not its location."]]),
 {t:"open",q:"<b>25.</b> In your own words, explain the difference between <b>overharvesting</b> and <b>underharvesting</b> using the harvest simulator you just used.",min:30,model:"<p><b>Overharvesting</b>: the harvest each year exceeds what the population can replace through recruitment (above rK/4 in the simulator), so the stock declines each year and eventually collapses. <b>Underharvesting</b>: the harvest is sustainable, because recruitment can replace it, but is below the maximum sustainable yield, so the stock settles at a larger size and fewer individuals are taken than could be. The <b>maximum sustainable yield</b> removes the largest number every year while the population still returns to the same size.</p>",check:["Overharvesting = harvest greater than recruitment, leading to decline or collapse","Underharvesting = sustainable but below the maximum","Maximum sustainable yield occurs where recruitment is highest (N = K/2)"]}
]}
]});
})();
