(function(){
"use strict";
function store(){try{return window.localStorage}catch(e){return null}}
function getJ(k,d){var s=store();if(!s)return d;try{var v=s.getItem(k);return v?JSON.parse(v):d}catch(e){return d}}
function setJ(k,v){var s=store();if(!s)return;try{s.setItem(k,JSON.stringify(v))}catch(e){}}

/* drawer */
var btn=document.getElementById("menuBtn"),drawer=document.getElementById("drawer"),scrim=document.getElementById("scrim");
function toggle(open){
  if(!btn)return;
  btn.setAttribute("aria-expanded",open?"true":"false");
  drawer.hidden=!open;scrim.hidden=!open;
  if(open){var c=drawer.querySelector("a[aria-current]");if(c&&c.scrollIntoView)c.scrollIntoView({block:"center"})}
}
if(btn){
  btn.addEventListener("click",function(){toggle(drawer.hidden)});
  scrim.addEventListener("click",function(){toggle(false)});
  document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!drawer.hidden){toggle(false);btn.focus()}});
}

/* scrollspy */
var links=[].slice.call(document.querySelectorAll("[data-spy]"));
if(links.length&&"IntersectionObserver" in window){
  var map={};links.forEach(function(a){map[a.getAttribute("data-spy")]=a});
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(e.isIntersecting){links.forEach(function(a){a.classList.remove("active")});var a=map[e.target.id];if(a){a.classList.add("active");
        if(a.parentNode&&a.parentNode.scrollWidth>a.parentNode.clientWidth&&window.innerWidth<=860){a.parentNode.scrollLeft=a.offsetLeft-20}}}
    });
  },{rootMargin:"-20% 0px -70% 0px"});
  Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el)});
}

/* completion */
var checks=[].slice.call(document.querySelectorAll("[data-done]"));
function refreshProgress(){
  var pg=document.querySelector("[data-progress]");if(!pg)return;
  var key=pg.getAttribute("data-progress"),total=+pg.getAttribute("data-total")||checks.length;
  var done=getJ("done:"+key,{}),n=Object.keys(done).filter(function(k){return done[k]}).length;
  pg.querySelector("i").style.width=(total?Math.round(100*n/total):0)+"%";
  pg.querySelector(".ptxt").textContent=n+" of "+total+" sections complete";
}
checks.forEach(function(c){
  var parts=c.getAttribute("data-done").split(":"),key=parts[0],id=parts[1];
  var done=getJ("done:"+key,{});c.checked=!!done[id];
  c.addEventListener("change",function(){var d=getJ("done:"+key,{});d[id]=c.checked;setJ("done:"+key,d);refreshProgress()});
});
refreshProgress();

/* video popup */
(function(){
  var cards=document.querySelectorAll("a[data-embed]");if(!cards.length)return;
  var m=document.createElement("div");m.className="vmodal";m.setAttribute("role","dialog");m.setAttribute("aria-modal","true");m.setAttribute("aria-labelledby","vtitle");
  m.innerHTML='<div class="vbox"><div class="vhead"><span class="vtitle" id="vtitle"></span><button type="button" class="vclose">Close</button></div><div class="vframe"></div><div class="vfoot"><span>Press Esc to close.</span><a class="vnew" target="_blank" rel="noopener">Video not loading? Open it in a new tab</a></div></div>';
  document.body.appendChild(m);
  var frame=m.querySelector(".vframe"),title=m.querySelector(".vtitle"),nw=m.querySelector(".vnew"),closeB=m.querySelector(".vclose"),last=null;
  function open(a){
    last=a;title.textContent=(a.querySelector(".media-label")||a).textContent.replace(/^Watch:\s*/,"");
    var f=document.createElement("iframe");var yt=a.href.match(/[?&]v=([\w-]{6,})/);f.src=(/youtube\.com\/watch/.test(a.href)&&yt)?"https://www.youtube.com/embed/"+yt[1]:a.href;f.title=title.textContent;f.setAttribute("allowfullscreen","");f.setAttribute("allow","fullscreen; autoplay; encrypted-media; picture-in-picture");
    frame.innerHTML="";frame.appendChild(f);nw.href=a.href;
    m.classList.add("open");document.body.classList.add("vopen");closeB.focus();
  }
  function close(){m.classList.remove("open");document.body.classList.remove("vopen");frame.innerHTML="";if(last)last.focus()}
  [].forEach.call(cards,function(a){a.addEventListener("click",function(e){if(e.ctrlKey||e.metaKey||e.shiftKey||e.button===1)return;e.preventDefault();open(a)})});
  closeB.addEventListener("click",close);
  m.addEventListener("click",function(e){if(e.target===m)close()});
  document.addEventListener("keydown",function(e){
    if(!m.classList.contains("open"))return;
    if(e.key==="Escape"){close()}
    else if(e.key==="Tab"){var els=[closeB,nw,frame.querySelector("iframe")].filter(Boolean),i=els.indexOf(document.activeElement);
      if(e.shiftKey&&i<=0){e.preventDefault();els[els.length-1].focus()}else if(!e.shiftKey&&i===els.length-1){e.preventDefault();els[0].focus()}}
  });
})();

/* quizzes */
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function same(a,b){if(a.length!==b.length)return false;var x=a.slice().sort(),y=b.slice().sort();return x.every(function(v,i){return v===y[i]})}

function initQuiz(root){
  var id=root.getAttribute("data-quiz"),el=document.getElementById("data-"+id);if(!el)return;
  var data=JSON.parse(el.textContent),exam=data.mode==="exam",qs=data.questions;
  var gradable=qs.filter(function(q){return q.type==="single"||q.type==="multi"});
  var state={};  // index -> {picked:[], checked:bool}
  var submitted=false;

  root.innerHTML='<div class="q-bar" role="status"><span class="q-score" aria-live="polite"></span><span><button type="button" class="ghost" data-act="reset">'+(exam?"Retake":"Reset")+'</button>'+(exam?' <button type="button" data-act="submit">Submit exam</button>':"")+'</span></div><div class="q-result" hidden tabindex="-1"></div><div class="q-list"></div>';
  var list=root.querySelector(".q-list"),score=root.querySelector(".q-score"),result=root.querySelector(".q-result");
  var rendered=[];

  qs.forEach(function(q,i){
    var f=document.createElement("fieldset");f.className="q";
    var h='<legend><span class="q-n">Question '+(i+1)+' of '+qs.length+(q.type==="multi"?" &middot; select all that apply":"")+'</span></legend><div class="q-text">'+q.prompt+'</div>';
    if(q.type==="single"||q.type==="multi"){
      q.choices.forEach(function(c,j){
        var t=q.type==="multi"?"checkbox":"radio";
        h+='<label class="opt"><input type="'+t+'" name="'+id+'-'+i+'" value="'+esc(c.id)+'"><span>'+c.html+'</span></label>';
      });
      if(!exam&&q.type==="multi")h+='<button type="button" class="q-btn" data-check="'+i+'" disabled>Check answer</button>';
      h+='<div class="q-fb" role="status" aria-live="polite"></div>';
    }else if(q.type==="essay"){
      h+='<textarea aria-label="Your response" placeholder="Write your response here. It stays on this device."></textarea><div class="q-note">Open-ended: compare your answer with the course readings.</div>';
    }
    f.innerHTML=h;list.appendChild(f);rendered.push(f);
    state[i]={picked:[],checked:false};
  });

  function picked(i){return [].slice.call(rendered[i].querySelectorAll("input:checked")).map(function(x){return x.value})}
  function mark(i){
    var q=qs[i],f=rendered[i],p=state[i].picked,ok=same(p,q.correct);
    f.classList.add("locked");
    [].forEach.call(f.querySelectorAll(".opt"),function(o){
      var v=o.querySelector("input").value,isC=q.correct.indexOf(v)>-1,isP=p.indexOf(v)>-1;
      o.classList.remove("picked");
      if(isP&&isC)o.classList.add("right");
      else if(isP&&!isC)o.classList.add("wrong");
      else if(!isP&&isC)o.classList.add("reveal");
      o.querySelector("input").disabled=true;
    });
    var fb=f.querySelector(".q-fb");
    fb.className="q-fb show "+(ok?"good":"miss");
    fb.innerHTML=(ok?"<b>Correct.</b> ":"<b>Not quite.</b> The correct answer is outlined in green. ")+(q.feedback||"");
    var b=f.querySelector("[data-check]");if(b)b.disabled=true;
    state[i].checked=true;
    return ok;
  }
  function tally(){
    var right=0,done=0;
    gradable.forEach(function(q){var i=qs.indexOf(q);if(state[i].checked){done++;if(same(state[i].picked,q.correct))right++}});
    return {right:right,done:done};
  }
  function render(){
    var t=tally();
    if(exam&&!submitted){var ans=gradable.filter(function(q){return picked(qs.indexOf(q)).length}).length;score.textContent=ans+" of "+gradable.length+" answered"}
    else if(exam)score.textContent="Score: "+t.right+" of "+gradable.length;
    else score.textContent=t.right+" correct of "+t.done+" answered ("+gradable.length+" questions)";
  }
  list.addEventListener("change",function(e){
    var f=e.target.closest(".q");if(!f)return;var i=rendered.indexOf(f);if(i<0||!qs[i].choices)return;
    var p=picked(i);state[i].picked=p;
    [].forEach.call(f.querySelectorAll(".opt"),function(o){o.classList.toggle("picked",o.querySelector("input").checked)});
    if(!exam){
      if(qs[i].type==="single")mark(i);
      else{var b=f.querySelector("[data-check]");if(b)b.disabled=!p.length}
    }
    render();
  });
  list.addEventListener("click",function(e){
    var b=e.target.closest("[data-check]");if(b){var i=+b.getAttribute("data-check");state[i].picked=picked(i);mark(i);render()}
  });
  root.addEventListener("click",function(e){
    var a=e.target.closest("[data-act]");if(!a)return;
    if(a.getAttribute("data-act")==="reset"){
      submitted=false;result.hidden=true;
      rendered.forEach(function(f,i){
        f.classList.remove("locked");state[i]={picked:[],checked:false};
        [].forEach.call(f.querySelectorAll(".opt"),function(o){o.className="opt";var inp=o.querySelector("input");inp.checked=false;inp.disabled=false});
        var fb=f.querySelector(".q-fb");if(fb){fb.className="q-fb";fb.innerHTML=""}
        var cb=f.querySelector("[data-check]");if(cb)cb.disabled=true;
      });
      render();
    }else if(a.getAttribute("data-act")==="submit"){
      var unanswered=gradable.filter(function(q){return !picked(qs.indexOf(q)).length}).length;
      if(unanswered&&!window.confirm(unanswered+" question"+(unanswered>1?"s are":" is")+" unanswered. Submit anyway?"))return;
      submitted=true;
      gradable.forEach(function(q){var i=qs.indexOf(q);state[i].picked=picked(i);mark(i)});
      var t=tally(),pct=gradable.length?Math.round(100*t.right/gradable.length):0;
      result.hidden=false;result.textContent="Your score: "+t.right+" of "+gradable.length+" ("+pct+"%). Review each question below.";
      result.focus();render();
    }
  });
  render();
}
[].forEach.call(document.querySelectorAll("[data-quiz]"),initQuiz);
})();
