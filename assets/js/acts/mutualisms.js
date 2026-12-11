ACT.reg("mutualisms",{
title:"Dependency of Species in Mutualisms",
sub:"Learn the vocabulary, classify four real mutualisms, then reflect on which combinations occur. Nothing is graded.",
steps:[
{title:"Define the terms",pill:"Terms",items:[
 {t:"sort",q:"Match each description to the term it defines.",head:"Description",col:"Term",cats:["Facultative","Obligate","Generalist","Specialist","Mutualism"],
  items:[
   ["A species that can survive and reproduce without its partner.",0,"Facultative species benefit from a partner but do not require it.","Does the species need the partner to survive?"],
   ["A species that cannot survive or reproduce without its partner.",1,"Obligate species depend on the partner.","Think about 'must have'."],
   ["A species that interacts with many different partner species.",2,"Generalists use many partners.","This describes how many partners, not how dependent."],
   ["A species that interacts with only one or a few partner species.",3,"Specialists have a narrow set of partners.","Count the partners."],
   ["An interaction in which both species benefit.",4,"A +/+ interaction.","Which term names the whole relationship?"]
  ]}
]},
{title:"Classify each mutualism",pill:"Classify",intro:"<p><b>A.</b> The Darwin orchid is pollinated by a species of hawkmoth and depends on it for survival. The hawkmoth can pollinate other long-tubed flowers.<br><b>B.</b> Bumblebees and several other insects pollinate the purple coneflower. Bumblebees pollinate many other flowers.<br><b>C.</b> Egyptian plovers pick scraps from the mouths of American alligators. Both benefit but can survive without it.<br><b>D.</b> Tanagers are the only pollinators for plants in the genus <i>Axinaea</i>. Tanagers rely on many food sources other than <i>Axinaea</i>.</p><p>Classify the <b>focal species</b> named in each row.</p>",items:[
 {t:"sort",q:"Is each focal species facultative or obligate?",head:"Focal species",col:"Dependency",cats:["Facultative","Obligate"],
  items:[
   ["A: Darwin orchid",1,"It depends on the hawkmoth for survival.","Does it survive without the hawkmoth?"],
   ["B: Bumblebees (with the coneflower)",0,"They forage on many flowers and do not depend on this one.","Could they survive without the coneflower?"],
   ["C: Egyptian plovers (with alligators)",0,"The text says both can survive without the relationship.","Re-read the description."],
   ["D: Tanagers (with Axinaea)",0,"They rely on many food sources besides Axinaea.","Is Axinaea their only food?"]
  ]},
 {t:"sort",q:"Is each focal species a generalist or specialist in the mutualism?",head:"Focal species",col:"Breadth",cats:["Generalist","Specialist"],
  items:[
   ["A: Darwin orchid",1,"It has a single main partner, the hawkmoth.","How many pollinators does it use?"],
   ["B: Bumblebees (with the coneflower)",0,"They pollinate many flowers.","Do they use one partner or many?"],
   ["C: Egyptian plovers (with alligators)",1,"In this pairing, the interaction is between one species and one partner species.","Treat this as a one-to-one pairing."],
   ["D: Tanagers (with Axinaea)",0,"Tanagers use many food sources.","Compare how many foods they use."]
  ],why:"Dependency (facultative or obligate) and breadth (generalist or specialist) are separate ideas, so each species gets one of each: A = obligate specialist, B = facultative generalist, C = facultative specialist, D = facultative generalist."}
]},
{title:"Reflect",pill:"Reflect",items:[
 {t:"mcq",q:"Which combination was <b>not</b> used in A–D?",o:[["Obligate generalist",true,"None of the examples is obligate and generalist."],["Obligate specialist",false,"The Darwin orchid (A) fits this."],["Facultative generalist",false,"Bumblebees (B) fit this."],["Facultative specialist",false,"Plover and alligator (C) fit this."]]},
 {t:"open",q:"Why might the unused combination be rare in nature?",min:30,
  model:"<p>Being <b>obligate</b> means a species cannot survive without its partner. A species that is obligate yet has many alternative partners (generalist) is possible when it needs <i>some</i> partner but not a particular one (for example, many fig-wasp or mycorrhizal relationships). It is uncommon because strong dependence usually evolves together with narrow, tightly coevolved partnerships, while having many partner options reduces the need for dependence. Obligate specialists are also the most vulnerable if the partner disappears.</p>",
  check:["Explains what obligate means","Links dependence with narrow, coevolved partnerships","Mentions vulnerability or an example"]},
 {t:"open",q:"Optional extension: find a peer-reviewed article that uses these terms. Give the citation and a 4-5 sentence summary of its question and purpose.",min:0,btn:"Mark as done",
  model:"<p>A strong summary states the <b>research question</b>, the <b>species</b>, the <b>method</b>, and the <b>main finding</b> in your own words.</p>"}
]}
]});
