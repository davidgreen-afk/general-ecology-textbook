(function(){
function crit(df){var T={1:12.706,2:4.303,3:3.182,4:2.776,5:2.571,6:2.447,7:2.365,8:2.306,9:2.262,10:2.228,11:2.201,12:2.179,13:2.160,14:2.145,15:2.131,16:2.120,17:2.110,18:2.101,19:2.093,20:2.086,22:2.074,24:2.064,26:2.056,28:2.048,30:2.042,40:2.021,60:2.000,120:1.980};var k=Object.keys(T).map(Number).filter(function(x){return x<=df}).pop();return k?T[k]:12.706}
ACT.reg("t-test",{
title:"Comparing Two Groups with a t-Test",
sub:"Work through the calculation, make the statistical decision, then experiment with how means, variance and sample size change the result. Nothing is graded.",
ref:'<b>Formulas.</b> <span class="lv-eq">t = (x̄₁ − x̄₂) / √(s₁²/n₁ + s₂²/n₂)</span> <span class="lv-eq">df = n₁ + n₂ − 2</span><div class="lv-leg">Compare |t| with the critical t for your df at α = 0.05 (two-tailed). If |t| &gt; critical t, the groups differ significantly.</div><div class="lv-leg"><b>Data:</b> Group 1: mean 10, variance 4, n = 8. Group 2: mean 5, variance 4, n = 8.</div>',
steps:[
{title:"Calculate t",pill:"Calculate",items:[
 {t:"nums",q:"First find the <b>standard error of the difference</b>, √(s₁²/n₁ + s₂²/n₂).",fields:[{label:"Standard error",ans:1,tol:0.01,hints:[[0.5,"You may have used only one group. Add the two terms under the square root: 4/8 + 4/8."],[2,"You may not have taken the square root. √(0.5 + 0.5) = ?"],[0.25,"Check the arithmetic. 4/8 = 0.5 for each group."]],help:"4/8 + 4/8 = 1, and the square root of 1 is 1."}],why:"4/8 + 4/8 = 1, and √1 = 1."},
 {t:"nums",q:"Now calculate the <b>t-value</b>, and the <b>degrees of freedom</b>.",fields:[{label:"t",ans:5,tol:0.05,hints:[[0.2,"You divided the other way around. t = difference ÷ standard error."],[25,"You may have not taken the square root of the standard error."],[-5,"The sign depends on which group you subtract. Report the absolute value here."]],help:"t = (10 − 5) ÷ standard error."},{label:"Degrees of freedom",ans:14,tol:0.01,hints:[[16,"Subtract 1 for each group: df = n₁ + n₂ − 2."],[15,"You subtracted only 1. Two sample means were estimated, so subtract 2."],[7,"That is n − 1 for a single group. For two groups, df = n₁ + n₂ − 2."]]}],why:"t = 5 and df = 8 + 8 − 2 = 14."}
]},
{title:"Make the decision",pill:"Decide",items:[
 {t:"nums",q:"Using a t table with α = 0.05 (two-tailed) and df = 14, what is the <b>critical t-value</b>?",fields:[{label:"Critical t",ans:2.145,tol:0.006,hints:[[1.761,"That is the one-tailed critical value. The question compares two groups without predicting a direction, so use the two-tailed column."],[2.131,"That is the value for df = 15. Check your df and table row."],[2.160,"That is the value for df = 13. Check your df and table row."]],help:"Find the row for df = 14 and the column for α = 0.05, two-tailed."}]},
 {t:"mcq",q:"Are the two groups significantly different at α = 0.05?",o:[["Yes. t (5) exceeds the critical value (2.145), so reject the null hypothesis of no difference",true,"When |t| is larger than the critical value, a difference this large would be unlikely if the true means were equal."],["No. t is greater than 1",false,"The comparison is with the critical value for your df (2.145), not with 1."],["No. The means are different, so the test is unnecessary",false,"Sample means will almost always differ. The t-test asks whether the difference is larger than expected by chance."],["Cannot tell without the raw data",false,"You can compute t from means, variances and sample sizes, which are all given."]]},
 {t:"open",q:"Write your <b>rationale</b> in two or three sentences, as you would in a lab report.",min:40,
  model:"<p>The calculated t-value (t = 5.0, df = 14) is larger than the critical value of 2.145 at α = 0.05, so I reject the null hypothesis. The mean of Group 1 (10) is significantly greater than the mean of Group 2 (5); the probability of a difference this large arising by chance if the populations had equal means is less than 5%.</p>",
  check:["Reports t and df","Compares t with the critical value","States the decision about the null hypothesis","States the conclusion in terms of the groups"]}
]},
{title:"Explore what drives t",pill:"Explore",items:[
 {t:"fn",title:"t-test explorer",run:function(box,c,H){
   var g=H.el("div","ax-grid"),ctl=H.el("div"),out=H.el("div");g.appendChild(ctl);g.appendChild(out);box.appendChild(g);var seen={};
   var v=ACT.sliders(ctl,[{k:"m1",label:"Mean, group 1",min:0,max:20,step:0.5,v:10},{k:"m2",label:"Mean, group 2",min:0,max:20,step:0.5,v:5},{k:"s2",label:"Variance (both groups)",min:0.5,max:30,step:0.5,v:4},{k:"n",label:"Sample size (each group)",min:2,max:50,step:1,v:8}],draw);
   function draw(){
     var se=Math.sqrt(2*v.s2/v.n),t=Math.abs(v.m1-v.m2)/se,df=2*v.n-2,cr=crit(df),sig=t>cr;
     var sd=Math.sqrt(v.s2),pts1=[],pts2=[];
     for(var x=-5;x<=25;x+=0.25){pts1.push([x,Math.exp(-Math.pow(x-v.m1,2)/(2*v.s2))/(sd*2.507)*100]);pts2.push([x,Math.exp(-Math.pow(x-v.m2,2)/(2*v.s2))/(sd*2.507)*100])}
     var ym=Math.max(10,Math.ceil(100/(sd*2.507)/10)*10);
     out.innerHTML='<div><span class="ax-stat">t = '+t.toFixed(2)+'</span><span class="ax-stat">df = '+df+'</span><span class="ax-stat">critical t ≈ '+cr.toFixed(3)+'</span><span class="ax-stat" style="background:'+(sig?"#e8f6ec":"#fdecea")+'">'+(sig?"significant":"not significant")+'</span></div>'+ACT.plot({xmin:-5,xmax:25,ymin:0,ymax:ym,h:220,xl:"measurement",yl:"relative frequency",series:[{pts:pts1,c:"#F47321",label:"group 1"},{pts:pts2,c:"#005030",label:"group 2"}],alt:"Distributions of two groups"});
     seen[v.m1+"_"+v.m2+"_"+v.s2+"_"+v.n]=1;if(Object.keys(seen).length>=6)c.done();
   }
   draw();}},
 {t:"mcq",q:"Which change would make a significant result <b>more likely</b>?",o:[["Larger sample size, or smaller variance within groups, or a bigger difference between means",true,"Each of these increases t or lowers the critical value (more df). Try each in the explorer."],["Larger variance within groups",false,"More spread makes the standard error bigger, so t gets smaller."],["Smaller sample size",false,"Fewer samples make the standard error bigger and the critical value larger."],["Moving the means closer together",false,"A smaller difference gives a smaller t."]]}
]}
]});
})();
