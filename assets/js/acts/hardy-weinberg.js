(function(){
function F(label,ans,tol,hints,help){return {label:label,ans:ans,tol:tol,hints:hints||[],help:help}}
var SQ="You gave a value that looks like the <b>square</b> of what you need. The percentage of the homozygous recessive class is <i>q</i>², so take its square root to get <i>q</i>.";
ACT.reg("hardy-weinberg",{
title:"Hardy-Weinberg Workshop",
sub:"Work the nine problems below, alone or with your team. Enter decimals (0.25, not 25%) unless the question asks for a count or percentage. You get hints on common mistakes, and nothing is graded.",
ref:'<b>Toolkit.</b> <span class="lv-eq">p + q = 1</span> <span class="lv-eq">p² + 2pq + q² = 1</span><div class="lv-leg"><b>p</b> = frequency of the dominant allele, <b>q</b> = frequency of the recessive allele, <b>p²</b> = homozygous dominant, <b>2pq</b> = heterozygous, <b>q²</b> = homozygous recessive. Start from the one class you can see directly: the recessive phenotype is <b>q²</b>.</div>',
finish:"All nine problems complete. Download your work if you want a copy.",
steps:[
{title:"The five conditions",pill:"Conditions",intro:"<p>The Hardy-Weinberg model describes a population in which <i>no evolution is occurring</i>. Before the math, check that you know what must hold.</p>",items:[
 {t:"sort",q:"For each situation, decide which Hardy-Weinberg condition is violated.",head:"Situation",col:"Condition violated",cats:["No mutation","No gene flow (no migration)","Random mating","Large population (no drift)","No selection"],
  items:[
   ["A storm kills most of the tall plants in a meadow, so their alleles become less common.",4,"Selection: survival differs among genotypes.","Ask whether some genotypes are surviving or reproducing better than others."],
   ["Ten birds from a neighboring island join the population and breed.",1,"Gene flow: individuals moving in bring new allele frequencies.","The key event is individuals moving into the population."],
   ["Only 12 individuals remain after a hurricane, and allele frequencies shift by chance.",3,"Small populations are subject to genetic drift.","Chance changes in a very small population point to drift."],
   ["Females choose mates that are the same color as themselves.",2,"Non-random mating changes genotype frequencies, though not allele frequencies by itself.","Think about who pairs with whom."],
   ["A new allele appears in a gene because of a copying error in DNA.",0,"Mutation introduces new alleles.","A change in the DNA itself is the clue."]
  ],why:"Real populations always violate at least one condition, which is why departures from Hardy-Weinberg are a useful way to detect evolution."}
]},
{title:"Finding allele and genotype frequencies",pill:"Problems 1–4",intro:"<p>Each problem gives you one number and asks you to work out the rest.</p>",items:[
 {t:"nums",q:"<b>1.</b> In a population, 36% of individuals are homozygous recessive (<i>aa</i>). Calculate the frequency of <b>(A)</b> the <i>a</i> allele and <b>(B)</b> the <i>A</i> allele.",
  fields:[F("(A) frequency of a",0.6,0.005,[[0.36,SQ]]),F("(B) frequency of A",0.4,0.005,[[0.64,"That is the dominant <i>phenotype</i> frequency (1 − q²). For the allele, use <i>p</i> = 1 − <i>q</i>."],[0.16,"That is <i>p</i>², the frequency of the AA genotype. You need <i>p</i> itself."]],"Use p + q = 1 after you have q.")]},
 {t:"nums",q:"<b>1 (cont.)</b> Calculate <b>(C)</b> the genotype frequencies of <i>AA</i> and <i>Aa</i>, and <b>(D)</b> the frequency of the dominant phenotype.",
  fields:[F("(C) AA (p²)",0.16,0.005,[[0.4,"That is <i>p</i>. The AA frequency is <i>p</i>², so square it."]]),F("(C) Aa (2pq)",0.48,0.005,[[0.24,"You have <i>pq</i>. Heterozygotes can form two ways (Aa or aA), so double it."]]),F("(D) dominant phenotype",0.64,0.005,[[0.16,"That is only the AA class. The dominant phenotype includes AA <b>and</b> Aa."],[0.48,"That is only Aa. Add AA as well."]],"Dominant phenotype = p² + 2pq = 1 − q².")],
  why:"The three genotype frequencies 0.16 + 0.48 + 0.36 add to 1, a good check on your work."},
 {t:"nums",q:"<b>2.</b> In an African population, 9% of people are born with severe sickle-cell anemia (<i>ss</i>). What <b>percentage</b> are heterozygous (<i>Ss</i>) and therefore more resistant to malaria?",
  fields:[F("Heterozygotes (%)",42,0.6,[[0.42,"You have the right frequency. The question asks for a <b>percentage</b>, so multiply by 100."],[0.3,"That is <i>q</i>, not the heterozygote frequency. Use 2<i>pq</i>."],[30,"That is <i>q</i> as a percent. Heterozygotes are 2<i>pq</i>."],[9,"That is the given ss percentage. You need 2pq."],[21,"You may have computed <i>pq</i>. Remember the factor of 2."]],"q² = 0.09, so q = 0.3 and p = 0.7. Then 2pq = ?")],
  why:"With q = 0.3 and p = 0.7, 2pq = 0.42. Heterozygote advantage helps explain why a harmful allele stays common where malaria is present."},
 {t:"nums",q:"<b>3.</b> Of 100 students, 4 (4%) show the recessive trait. Calculate <b>(A)</b> the recessive allele frequency, <b>(B)</b> the dominant allele frequency, and <b>(C)</b> the frequency of heterozygotes.",
  fields:[F("(A) q",0.2,0.005,[[0.04,SQ]]),F("(B) p",0.8,0.005,[[0.96,"That is the dominant <i>phenotype</i> frequency. The allele frequency is 1 − q."]]),F("(C) 2pq",0.32,0.005,[[0.16,"You have <i>pq</i>. Double it."],[0.64,"That is p². Heterozygotes are 2pq."]])]},
 {t:"nums",q:"<b>4.</b> In butterflies, brown (<i>B</i>) is dominant over white (<i>b</i>), and 40% are white. Calculate <b>(A)</b> the percentage of heterozygous butterflies and <b>(B)</b> the frequency of homozygous dominant butterflies.",
  fields:[F("(A) heterozygotes (%)",46.5,0.6,[[0.465,"Correct frequency. Convert to a percentage."],[63.2,"That is <i>q</i> as a percent. Heterozygotes are 2pq."],[0.6325,"That is q. Heterozygotes are 2pq."]],"q² = 0.40, so q ≈ 0.632 and p ≈ 0.368."),F("(B) BB frequency",0.135,0.004,[[0.368,"That is <i>p</i>. Square it for the BB genotype."],[0.6,"That is the brown phenotype share (1 − q²). BB is only p²."]])],
  why:"q ≈ 0.632, p ≈ 0.368, so 2pq ≈ 0.465 and p² ≈ 0.135. Not every answer is a tidy number, so keep extra decimals until the end."}
]},
{title:"Larger populations and counts",pill:"Problems 5–6",intro:"<p>Now the data come as counts, and you convert them before applying the equations.</p>",items:[
 {t:"nums",q:"<b>5.</b> A population of Biology instructors has 396 red-sided (recessive) and 557 tan-sided individuals. Calculate <b>(A)</b> the frequencies of the red allele (<i>q</i>) and tan allele (<i>p</i>).",
  fields:[F("(A) q (red allele)",0.645,0.004,[[0.4155,SQ],[0.416,SQ]],"First find q² = 396 ÷ total."),F("(A) p (tan allele)",0.355,0.004,[[0.5845,"That is the tan <i>phenotype</i> frequency. The allele frequency is 1 − q."]])]},
 {t:"nums",q:"<b>5 (cont.)</b> Calculate <b>(B)</b> the expected genotype frequencies and <b>(C)</b> the number of heterozygous individuals expected among the 953.",
  fields:[F("(B) p²",0.126,0.004,[[0.355,"That is p. Square it."]]),F("(B) 2pq",0.458,0.004,[]),F("(B) q²",0.416,0.004,[[0.645,"That is q. Square it."]]),F("(C) heterozygotes (number)",437,5,[[0.458,"That is the frequency. Multiply by the population size, 953."]],"Number = 2pq × 953.")]},
 {t:"nums",q:"<b>5 (cont.)</b> <b>(D)</b> What are the expected phenotype frequencies? <b>(E)</b> Next year there are 1,245 young instructors. If Hardy-Weinberg conditions hold, how many are red-sided and how many tan-sided?",
  fields:[F("(D) red frequency",0.416,0.004,[]),F("(D) tan frequency",0.584,0.004,[]),F("(E) red-sided (number)",517,6,[[0.416,"That is the frequency. Multiply by 1,245."],[396,"That is last year's count. Apply the frequency to the new total."]]),F("(E) tan-sided (number)",728,6,[[0.584,"That is the frequency. Multiply by 1,245."]])],
  why:"If conditions hold, allele and genotype frequencies are unchanged, so the new generation has the same proportions: 41.6% red, 58.4% tan."},
 {t:"nums",q:"<b>6.</b> In a very large, randomly-mating laboratory mouse population, 35% are white (<i>aa</i>). Calculate the allele frequencies and the genotype frequencies.",
  fields:[F("q",0.592,0.004,[[0.35,SQ]]),F("p",0.408,0.004,[[0.65,"That is the colored <i>phenotype</i> frequency. Use 1 − q."]]),F("AA (p²)",0.167,0.004,[]),F("Aa (2pq)",0.483,0.004,[]),F("aa (q²)",0.35,0.004,[])]}
]},
{title:"Special cases",pill:"Problems 7–9",intro:"<p>These three require a little more thought about what the numbers represent.</p>",items:[
 {t:"nums",q:"<b>7.</b> Twenty people (10 men, 10 women) are stranded on an island. Two of them are heterozygous carriers of the recessive cystic fibrosis allele (<i>c</i>). If the allele frequency does not change as the population grows, what will the <b>incidence of cystic fibrosis</b> (frequency of <i>cc</i>) be?",
  fields:[F("Incidence (as a decimal)",0.0025,0.0003,[[0.05,"That is <i>q</i>, the allele frequency (2 copies out of 40). The incidence of the <i>disease</i> is <i>q</i>²."],[0.1,"Careful: each person carries <b>two</b> alleles, so 20 people carry 40 alleles. Only 2 of those 40 are <i>c</i>."],[0.0025,""]],"First find q = (number of c alleles) ÷ (total alleles).")],
  why:"q = 2/40 = 0.05, so q² = 0.0025, about 1 in 400 people. A founder event can change which alleles are common, even when nobody is sick at the start."},
 {t:"nums",q:"<b>8.</b> Cystic fibrosis affects about 1 in 2,500 U.S. babies of European ancestry. Calculate <b>(A)</b> the recessive allele frequency, <b>(B)</b> the dominant allele frequency, and <b>(C)</b> the <b>percentage</b> of carriers.",
  fields:[F("(A) q",0.02,0.0005,[[0.0004,SQ]]),F("(B) p",0.98,0.003,[]),F("(C) carriers (%)",3.92,0.1,[[0.0392,"Right frequency. Convert to a percentage."],[1,"Be careful: carriers are 2pq, not q."]],"2pq with p = 0.98 and q = 0.02.")],
  why:"About 1 person in 25 is a carrier even though only 1 in 2,500 has the disease. Most copies of a rare recessive allele are hidden in heterozygotes."},
 {t:"nums",q:"<b>9.</b> In a population with only <i>A</i> and <i>B</i> alleles (no <i>O</i>), 200 people have type A, 75 have type AB, and 25 have type B blood. What are the allele frequencies <i>p</i> (for A) and <i>q</i> (for B)?",
  fields:[F("p (allele A)",0.792,0.004,[[0.667,"You counted people rather than alleles. Each person has two alleles, and AB people carry one of each."],[0.2083,"That is q. Check which allele you are computing."]],"Count alleles: with no O allele, type A is AA (2 A alleles each), AB has 1 A and 1 B, B is BB."),F("q (allele B)",0.208,0.004,[[0.792,"That is p. Check which allele you are computing."]])],
  why:"Total alleles = 2 × 300 = 600. A: 2(200) + 75 = 475, so p = 0.792. B: 2(25) + 75 = 125, so q = 0.208. Here the alleles are co-dominant, so you can count them directly and do not need the square-root trick."}
]},
{title:"Reflect",pill:"Reflect",items:[
 {t:"open",q:"A population is in Hardy-Weinberg equilibrium for a gene one generation but not the next. In your own words, what could have happened, and how would the allele frequencies tell you evolution was occurring?",
  model:"<p>Hardy-Weinberg predicts that allele (and genotype) frequencies stay constant when no evolution occurs. If observed frequencies shift between generations, at least one condition was violated: new mutations, gene flow, non-random mating, genetic drift in a small population, or natural selection. The change in allele frequency over time is the signal that the population evolved. The pattern of change helps identify the cause (e.g., a consistent shift toward one allele suggests selection; random shifts in a small population suggest drift).</p>",
  check:["States that allele frequencies stay constant when no evolution occurs","Names at least one of the five conditions that could be violated","Explains that a change in allele frequency over generations indicates evolution","Gives an example or links a specific force to a specific pattern"]}
]}
]});
})();
