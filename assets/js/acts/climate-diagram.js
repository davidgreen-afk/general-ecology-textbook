(function(){
var M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],T=[15,17,20,23,25,27,28,28,27,25,20,17],P=[58,78,82,60,79,141,178,196,155,59,50,50];
function diagram(){
  var W=620,H=340,L=56,R=56,Tp=20,B=46,pw=W-L-R,ph=H-Tp-B,g="",bw=pw/12;
  function y(v){return Tp+ph-ph*v/100}
  for(var i=0;i<=5;i++){var v=i*20;g+='<line x1="'+L+'" x2="'+(L+pw)+'" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#e5e8e4"/><text x="'+(L-6)+'" y="'+(y(v)+4)+'" text-anchor="end" style="fill:#005030">'+v+'</text><text x="'+(L+pw+6)+'" y="'+(y(v)+4)+'" style="fill:#4a6fa5">'+(v*2)+'</text>'}
  P.forEach(function(p,i){var h=ph*(p/2)/100;g+='<rect x="'+(L+i*bw+6)+'" y="'+(Tp+ph-h)+'" width="'+(bw-12)+'" height="'+h+'" fill="#bcd0ea"/><text x="'+(L+i*bw+bw/2)+'" y="'+(H-28)+'" text-anchor="middle">'+M[i]+'</text>'});
  var d="";T.forEach(function(t,i){d+=(i?"L":"M")+(L+i*bw+bw/2)+" "+y(t)});
  g+='<path d="'+d+'" fill="none" stroke="#F47321" stroke-width="3"/>';
  T.forEach(function(t,i){g+='<circle cx="'+(L+i*bw+bw/2)+'" cy="'+y(t)+'" r="4" fill="#F47321"/>'});
  g+='<rect x="'+L+'" y="'+Tp+'" width="'+pw+'" height="'+ph+'" fill="none" stroke="#9aa39b"/><text transform="translate(14 '+(Tp+ph/2)+') rotate(-90)" text-anchor="middle" style="font-weight:700;fill:#c75a10">Temperature (°C)</text><text transform="translate('+(W-12)+' '+(Tp+ph/2)+') rotate(90)" text-anchor="middle" style="font-weight:700;fill:#4a6fa5">Precipitation (mm)</text>';
  return '<div class="ax-svg"><svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Climate diagram for Tampa, Florida: monthly temperature line and precipitation bars, with precipitation scaled at 20 mm per 10 degrees C" style="width:100%;height:auto;max-width:'+W+'px">'+g+'</svg><div class="ax-legend"><span class="ax-key"><i style="background:#F47321"></i>Temperature (left axis)</span><span class="ax-key"><i style="background:#bcd0ea"></i>Precipitation (right axis, 20 mm = 10 °C)</span></div></div>';
}
ACT.reg("climate-diagram",{
title:"Creating a Climate Diagram: Tampa, Florida",
sub:"Calculate the descriptive statistics, compare your diagram with the model, and decide which factor limits plant growth when. Nothing is graded.",
ref:'<b>Data (Tampa, FL).</b> <table class="lv-table" style="min-width:0"><thead><tr><th>Month</th>'+M.map(function(m){return "<th>"+m+"</th>"}).join("")+'</tr></thead><tbody><tr><td>Temp (°C)</td>'+T.map(function(v){return "<td>"+v+"</td>"}).join("")+'</tr><tr><td>Precip (mm)</td>'+P.map(function(v){return "<td>"+v+"</td>"}).join("")+'</tr></tbody></table>',
steps:[
{title:"Descriptive statistics",pill:"Statistics",intro:"<p>Use a spreadsheet function (AVERAGE, MEDIAN, MODE) or calculate by hand. Round to 1 decimal place where needed.</p>",items:[
 {t:"nums",q:"<b>Temperature (°C):</b> annual mean and median.",fields:[{label:"Mean",ans:22.7,tol:0.1,hints:[[272,"That is the sum. Divide by 12 months."]],help:"Sum = 272, divided by 12 months."},{label:"Median",ans:24,tol:0.01,hints:[[22.7,"That is the mean. For the median, sort the 12 values and average the 6th and 7th."]],help:"Sort the values; average the 6th (23) and 7th (25)."}],why:"Sorted: 15, 17, 17, 20, 20, 23, 25, 25, 27, 27, 28, 28. The two middle values are 23 and 25."},
 {t:"nums",q:"<b>Precipitation (mm):</b> annual mean, median and mode.",fields:[{label:"Mean",ans:98.8,tol:0.2,hints:[[1186,"That is the total (annual precipitation). Divide by 12."]]},{label:"Median",ans:78.5,tol:0.1,hints:[[98.8,"That is the mean. Sort the values and average the 6th and 7th."]]},{label:"Mode",ans:50,tol:0.01,hints:[[58,"The mode is the value that occurs most often. Check which value appears twice."]]}],why:"Sorted: 50, 50, 58, 59, 60, 78, 79, 82, 141, 155, 178, 196. The value 50 appears twice, so it is the mode."},
 {t:"mcq",q:"The monthly temperatures 17, 20, 25, 27 and 28 each occur twice. What is the <b>mode</b> of the temperature data?",o:[["There are several modes (it is multimodal): 17, 20, 25, 27 and 28",true,"When several values tie for the most frequent, the data have more than one mode. Spreadsheet MODE functions may return only the first one."],["No mode exists",false,"Values do repeat, so there are modes (several of them)."],["22.7",false,"That is the mean."],["24",false,"That is the median."]]}
]},
{title:"Read the climate diagram",pill:"Diagram",intro:"<p>In a climate diagram, each <b>10 °C</b> on the temperature axis lines up with <b>20 mm</b> of precipitation on the other axis. Where the precipitation bars rise above the temperature line, water is plentiful; where they fall below, the season is dry.</p>",items:[
 {t:"fn",title:"Tampa climate diagram",run:function(box,c,H){box.appendChild(H.el("div","",diagram()));var b=H.el("button","lv-btn alt","I compared this with my own diagram");b.type="button";b.addEventListener("click",c.done);box.appendChild(H.el("div","lv-actions")).appendChild(b)}},
 {t:"open",q:"During what months are plants more limited by temperature than by precipitation? Explain using the diagram.",min:40,
  model:"<p>Because precipitation is above twice the temperature (the bars are above the temperature line) in <b>every month</b>, water is never the limiting factor in Tampa. Temperature is therefore the relatively more limiting factor all year, and most strongly in the <b>coolest months (about December through February, 15–17 °C)</b>, when growth slows. Moisture is least abundant relative to temperature in April and October-November, but even then the precipitation bars stay above the temperature line. (The rainy season, June-September, has both warmth and abundant water.)</p>",
  check:["Compares the precipitation bars with the temperature line","Concludes water is not limiting in any month","Identifies the cooler months as when temperature matters most","States the 10 °C = 20 mm scaling convention"]}
]}
]});
})();
