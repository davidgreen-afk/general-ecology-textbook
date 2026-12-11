(function(){
function H(p){var s=0;p.forEach(function(x){if(x>0)s-=x*Math.log(x)});return s}
function D(p){var s=0;p.forEach(function(x){s+=x*x});return s}
ACT.reg("species-diversity",{
title:"Species Diversity",
sub:"Calculate Shannon's and Simpson's indices for a rodent community, then see how evenness and richness change them. Nothing is graded.",
ref:'<b>Data.</b> Five rodent species (mouse, chipmunk, squirrel, shrew, vole), each with relative abundance <i>p</i><sub>i</sub> = 0.20.<br><span class="lv-eq">H′ = −Σ p<sub>i</sub> ln p<sub>i</sub></span> <span class="lv-eq">D = Σ p<sub>i</sub>²</span>',
steps:[
{title:"Shannon's index",pill:"Shannon",items:[
 {t:"nums",q:"Calculate the contribution of <b>one species</b>, −p ln p, with p = 0.20. Then sum over all five species to get H′.",fields:[{label:"One species: −p ln p",ans:0.3219,tol:0.002,hints:[[-0.3219,"The minus sign in the formula makes each term positive. ln 0.2 is negative, and −p ln p flips it."],[-1.609,"That is ln(0.2). Multiply by p = 0.2 and by −1."],[1.609,"That is −ln(0.2). Multiply it by p = 0.2."]],help:"ln(0.2) = −1.609, so −0.2 × (−1.609) = ?"},{label:"Shannon's H′",ans:1.609,tol:0.01,hints:[[0.3219,"That is one species. Add up all five."],[1.5,"Check the arithmetic: 5 × 0.3219."],[0.2,"That is Simpson's D. Shannon's index sums −p ln p."]]}],why:"Five equal terms of 0.322 sum to 1.609, which is ln(5), the maximum possible Shannon value for five species."}
]},
{title:"Simpson's index",pill:"Simpson",items:[
 {t:"nums",q:"Calculate Simpson's index, <b>D = Σ p²</b>. Then give the two common transformations that turn it into a diversity measure that rises with diversity.",fields:[{label:"D = Σp²",ans:0.2,tol:0.002,hints:[[1,"That is Σp, which always equals 1. Square each p first."],[0.04,"That is a single species' p². Add all five."]],help:"5 × (0.2)² = ?"},{label:"1 − D",ans:0.8,tol:0.005,help:"Subtract your D from 1."},{label:"1/D",ans:5,tol:0.05,hints:[[0.2,"That is D itself. Take its reciprocal."]]}],why:"D = 0.2. The reciprocal 1/D = 5 equals the number of species, which happens when all species are equally abundant. This is the 'effective number of species'."},
 {t:"mcq",q:"Which statement about this community is true?",o:[["It has maximum evenness for five species: all species are equally abundant",true,"With all p = 0.20, H′ = ln 5 (its maximum), and 1/D = 5."],["It is dominated by one species",false,"Every species has the same abundance (0.20)."],["It has high richness but low evenness",false,"Richness is 5, and evenness is the maximum possible."],["Its diversity cannot be compared with other communities",false,"Both indices are designed for comparison."]]}
]},
{title:"Richness versus evenness",pill:"Explore",items:[
 {t:"fn",title:"Diversity explorer",run:function(box,c,Hh){
   box.appendChild(Hh.el("div","ax-q","Change the abundance of each species. The indices are computed from the <i>relative</i> abundances."));
   var g=Hh.el("div","ax-grid"),ctl=Hh.el("div"),out=Hh.el("div");g.appendChild(ctl);g.appendChild(out);box.appendChild(g);var seen={};
   var names=["Mouse","Chipmunk","Squirrel","Shrew","Vole"],defs=names.map(function(n){return {k:n,label:n,min:0,max:100,step:1,v:20}});
   var v=ACT.sliders(ctl,defs,draw);
   function draw(){
     var tot=0,r=0;names.forEach(function(n){tot+=v[n];if(v[n]>0)r++});
     if(!tot){out.innerHTML="<p>Add at least one individual.</p>";return}
     var p=names.map(function(n){return v[n]/tot}),h=H(p),d=D(p);
     var bars=p.map(function(x,i){return '<div style="display:flex;align-items:center;gap:8px;margin:3px 0"><span style="width:80px;font-size:14px">'+names[i]+'</span><span style="display:inline-block;height:16px;width:'+(x*100*2)+'px;max-width:70%;background:#F47321;border-radius:3px"></span><span style="font-size:13px">'+x.toFixed(2)+'</span></div>'}).join("");
     out.innerHTML=bars+'<div style="margin-top:8px"><span class="ax-stat">Richness = '+r+'</span><span class="ax-stat">H′ = '+h.toFixed(3)+'</span><span class="ax-stat">D = '+d.toFixed(3)+'</span><span class="ax-stat">1/D = '+(1/d).toFixed(2)+'</span></div>';
     seen[names.map(function(n){return v[n]}).join(",")]=1;if(Object.keys(seen).length>=5)c.done();
   }
   draw();}},
 {t:"mcq",q:"Two communities each have 5 species, but in community B one species makes up 90% of individuals. Compared with community A (all equal), community B has…",o:[["The same richness but lower evenness, so lower H′ and higher D",true,"Dominance lowers evenness. Shannon falls and Simpson's D rises. Try it in the explorer: set one species to 100 and the others to 5."],["Lower richness",false,"Both have five species, so richness is the same."],["Higher H′",false,"Dominance reduces Shannon's H′ because the −p ln p terms shrink."],["The same diversity indices",false,"The indices combine richness <i>and</i> evenness, so uneven abundances change them."]]}
]}
]});
})();
