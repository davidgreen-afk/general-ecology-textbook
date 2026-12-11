(function(){
var GM=100,K=0.25;
function G(s){return GM*(1-Math.exp(-K*s))}
function best(T){var b=0,bs=0;for(var s=0.05;s<=40;s+=0.05){var e=G(s)/(T+s);if(e>b){b=e;bs=s}}return {s:bs,e:b}}
ACT.reg("optimal-foraging",{
title:"Optimal Foraging Workshop",
sub:"Build a simple model of how long a predator should stay in a patch, then use it to make a testable prediction. Nothing is graded.",
steps:[
{title:"Patches and diminishing returns",pill:"Patches",items:[
 {t:"mcq",q:"<b>1–2.</b> In a biological sense, a <b>patch</b> is…",o:[["A discrete location where food is concentrated, separated from other such locations",true,"Examples: a tree full of caterpillars, a flower patch for bees, a kelp bed for sea otter prey."],["Any area an animal can travel through",false,"A patch is a place with concentrated resources, surrounded by areas with little or none."],["A single prey individual",false,"A patch contains many prey items."],["The home range of a predator",false,"A home range may contain many patches."]]},
 {t:"mcq",q:"<b>3–7.</b> A predator eats prey in a patch of fixed size, and prey do not reproduce. What happens to prey density, and to the time needed to find the next prey?",o:[["Density falls, so each next prey takes longer to find",true,"Fewer prey in the same area means a lower encounter rate. That is why the gain curve flattens."],["Density stays the same, so prey are found at the same rate",false,"Eaten prey are removed, so density must fall."],["Density rises, so prey are found faster",false,"Eating removes prey from the patch."],["Density falls, but prey are found faster",false,"Lower density makes prey harder to find, not easier."]]},
 {t:"mcq",q:"<b>8–9.</b> The cumulative <b>gain</b> curve for a predator in one patch is best described as…",o:[["Rising quickly at first, then flattening (slope decreasing toward zero)",true,"Gain never decreases, but each additional prey takes longer to find, so the curve flattens."],["A straight line with constant slope",false,"A constant slope would mean prey are found at a constant rate, but prey are getting scarcer."],["Falling over time",false,"Gain is cumulative and cannot decrease."],["Rising faster and faster",false,"As prey are depleted, it becomes harder to find the next one."]]}
]},
{title:"Efficiency and travel time",pill:"Efficiency",intro:"<p>Foraging efficiency is <b>gain per unit time</b>, the slope of a straight line from the origin to the point where the predator leaves. The time spent <b>traveling</b> before entering the patch counts too, so the curve starts at the travel time <i>T</i>.</p>",items:[
 {t:"mcq",q:"<b>10–11.</b> Looking at a gain curve, when is foraging efficiency (the instantaneous slope) highest?",o:[["Right after entering the patch",true,"The slope is steepest at the start, when prey are dense. It declines as the patch is depleted."],["After a long time in the patch",false,"Later the curve is flat, so efficiency within the patch is lowest."],["It is the same at all times",false,"The slope of the gain curve changes with time."]]},
 {t:"mcq",q:"<b>14.</b> The most efficient foraging strategy is shown by a straight line from the origin with the…",o:[["Highest slope",true,"Efficiency = gain ÷ time = slope, so the best strategy has the steepest line that still touches the gain curve."],["Lowest slope",false,"A low slope means little gain per unit time."],["Longest length",false,"Efficiency is a ratio (slope), not a length."]]},
 {t:"fn",title:"Find the best time to leave",run:function(box,c,H){
   box.appendChild(H.el("div","ax-q","<b>15–18.</b> Set the travel time, then choose when the predator leaves the patch. The orange line is the efficiency of your choice. Find the leave time that makes the line as steep as possible."));
   var g=H.el("div","ax-grid"),ctl=H.el("div"),out=H.el("div"),st=H.el("div","lv-fb");g.appendChild(ctl);g.appendChild(out);box.appendChild(g);box.appendChild(st);
   var hit={};
   var v=ACT.sliders(ctl,[{k:"T",label:"Travel time, T",min:2,max:16,step:1,v:4},{k:"x",label:"Leave at (total time)",min:3,max:40,step:0.5,v:12}],draw);
   function draw(){
     var T=v.T,x=Math.max(v.x,T+0.5),s=x-T,e=G(s)/x,bt=best(T),xb=T+bt.s;
     var curve=[];for(var u=T;u<=40;u+=0.4)curve.push([u,G(u-T)]);
     var line=[[0,0],[40,e*40]],bl=[[0,0],[40,bt.e*40]];
     out.innerHTML=ACT.plot({xmin:0,xmax:40,ymin:0,ymax:100,xl:"total time (travel + foraging)",yl:"cumulative gain (prey eaten)",
       series:[{pts:curve,c:"#005030",label:"gain curve"},{pts:line,c:"#F47321",label:"your leave time"},{pts:bl,c:"#9aa39b",dash:true,label:"best possible line"}],
       dots:[{x:x,y:G(s),label:""}],vlines:[{x:T,label:"enter patch",c:"#9aa39b"}],alt:"Gain curve with travel time and efficiency lines"});
     var pct=e/bt.e*100;
     st.innerHTML='<span class="ax-stat">Efficiency: '+e.toFixed(2)+' prey per time unit</span><span class="ax-stat">Best possible: '+bt.e.toFixed(2)+'</span>'+(pct>=97?'<br><span class="lv-ok">✓ Within 3% of the best.</span> The best line is the <b>tangent</b> to the gain curve from the origin, and it touches the curve at about <b>'+xb.toFixed(1)+'</b> total time, so '+bt.s.toFixed(1)+' time units in the patch.':'<br>Your line is '+Math.round(pct)+'% as steep as the best one. '+(x<xb?"Leaving this early gives up gains that are still easy to get.":"Staying this long means the patch is being depleted; time would be better spent traveling to a new patch."));
     if(pct>=97)hit[T]=1;
     if(Object.keys(hit).length>=2){c.done()}
     else if(pct>=97)st.innerHTML+='<br>Now change the travel time and find the best leave time again.';
   }
   draw();}},
 {t:"mcq",q:"<b>19–20.</b> As travel time between patches <b>increases</b>, how long should a predator stay in each patch?",o:[["Longer",true,"With long travel times, leaving costs more, so it is worth squeezing more from each patch. The tangent touches the curve later. You can see this in the explorer above."],["Shorter",false,"Test it in the explorer. Raise the travel time and see where the best line touches the curve."],["The same time",false,"The best leave time moved when you changed travel time in the explorer."]]},
 {t:"mcq",q:"<b>21.</b> As travel time between patches increases, the value of traveling to a new patch…",o:[["Decreases",true,"A longer trip means a bigger cost before any gain, so a new patch is worth less relative to staying."],["Increases",false,"A longer trip is costlier, so the value of moving on goes down."],["Stays the same",false,"Travel time is a cost in the efficiency calculation, so it changes the value of leaving."]]},
 {t:"open",q:"<b>Testing the model.</b> The model predicts that animals spend more time per patch when patches are farther apart. Describe a simple field observation that would test this prediction, and what result would count against the model.",min:40,
  model:"<p>Choose a forager that uses discrete patches (bees on flower clumps, birds in trees). Measure <b>time spent per patch</b> in places where patches are <b>close together</b> versus <b>far apart</b> (or manipulate patch spacing with artificial feeders). The model predicts longer visits where patches are far apart. If visit time were the same or shorter when patches are far apart, the model's prediction would not be supported. Control for patch quality and predation risk.</p>",
  check:["Compares close and far patches","Measures time in patch","Predicts longer time when farther apart","States a result that would contradict the model"]}
]}
]});
})();
