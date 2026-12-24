/* Exercise page: the cover, the finished game, and the editor in place. */
(function(){
  // The editor and the player are part of this site (studio.html), so nothing opens in another tab.
  function frame(what,cls){return '<iframe class="'+cls+'" title="Scratch" allow="autoplay; fullscreen; microphone" src="studio.html#'+what+'"></iframe>';}
  var params=new URLSearchParams(location.search);
  var id=params.get("ex");
  var logo=document.getElementById("exLogo"); if(logo)logo.insertAdjacentHTML("afterbegin",window.GNP.logo("ex"));
  var course=window.GN_COURSE||{exercises:{}};
  var ex=course.exercises[id];
  /* students may only open exercises that belong to a session in THEIR level */
  if(ex&&window.GN&&!GN.isTutor()){
    var exLv=(window.GN_PLATFORM.practice||{})[id]||0;
    if(exLv!==GN.level()){
      document.body.innerHTML='<div style="font-family:Poppins,Arial,sans-serif;padding:70px 20px;text-align:center">'+
        '<div style="font-size:46px">🔒</div>'+
        '<h1 style="font-size:22px;margin:12px 0 6px">This exercise isn\'t in your level</h1>'+
        '<p style="color:#8E80A0;max-width:420px;margin:0 auto 18px">Your tutor unlocks the other level when you\'re ready.</p>'+
        '<p><a href="index.html" style="color:#703D84;font-weight:800;text-decoration:none">← Back to my level</a></p></div>';
      return;
    }
  }
  var dir=location.origin+location.pathname.replace(/[^/]*$/,"");
  var stage=document.getElementById("stage");
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
  function cleanName(s){return String(s).replace(/\s*\d+$/,"");}
  function spriteEmoji(n){n=n.toLowerCase();
    if(/wizard|witch|knight/.test(n))return"🧙";if(/dragon/.test(n))return"🐉";if(/ghost/.test(n))return"👻";
    if(/crystal/.test(n))return"💎";if(/griffin/.test(n))return"🦅";if(/star/.test(n))return"⭐";
    if(/bowl/.test(n))return"🥣";if(/apple/.test(n))return"🍎";if(/banana/.test(n))return"🍌";
    if(/rocket/.test(n))return"🚀";if(/robot/.test(n))return"🤖";if(/rock/.test(n))return"🪨";
    if(/gem|crystal|diamond/.test(n))return"💎";if(/donut/.test(n))return"🍩";if(/shark/.test(n))return"🦈";if(/jelly/.test(n))return"🎐";
    if(/puffer/.test(n))return"🐡";if(/fish/.test(n))return"🐟";if(/diver/.test(n))return"🤿";
    if(/octopus/.test(n))return"🐙";if(/crab/.test(n))return"🦀";if(/watermelon/.test(n))return"🍉";
    if(/cake/.test(n))return"🎂";if(/gobo/.test(n))return"👾";if(/mouse/.test(n))return"🐭";
    if(/beetle|bug|ladybug/.test(n))return"🐞";if(/parrot|toucan/.test(n))return"🦜";if(/bat/.test(n))return"🦇";
    if(/monkey/.test(n))return"🐒";if(/snake/.test(n))return"🐍";if(/puppy|dog/.test(n))return"🐶";
    if(/cat/.test(n))return"🐱";if(/strawberry|berry/.test(n))return"🍓";if(/orange/.test(n))return"🍊";
    if(/planet/.test(n))return"🪐";if(/earth/.test(n))return"🌍";if(/tree/.test(n))return"🌳";
    if(/paddle/.test(n))return"🏓";if(/beachball/.test(n))return"🏖️";if(/soccer/.test(n))return"⚽";
    if(/basketball/.test(n))return"🏀";if(/ball/.test(n))return"🔵";if(/green flag|flag/.test(n))return"🏁";
    if(/convertible|^car/.test(n))return"🚗";if(/truck/.test(n))return"🚚";if(/bus/.test(n))return"🚌";
    if(/motorcycle|moto/.test(n))return"🏍️";if(/dino|dinosaur/.test(n))return"🦖";if(/fox/.test(n))return"🦊";
    if(/frog/.test(n))return"🐸";if(/duck/.test(n))return"🦆";if(/penguin/.test(n))return"🐧";
    if(/lion/.test(n))return"🦁";if(/bear/.test(n))return"🐻";if(/owl/.test(n))return"🦉";
    if(/drum/.test(n))return"🥁";if(/guitar/.test(n))return"🎸";if(/bell/.test(n))return"🔔";
    if(/microphone|mic/.test(n))return"🎤";if(/speaker/.test(n))return"🔊";if(/sax/.test(n))return"🎷";
    if(/piano|keyboard/.test(n))return"🎹";if(/dance|dancer/.test(n))return"🕺";if(/mermaid/.test(n))return"🧜";
    if(/prince|knight/.test(n))return"🤴";if(/planet/.test(n))return"🪐";return"🎨";}

  /* exercise.html?build=S1E1 | chatbot | new : straight into the editor */
  var b=params.get("build");
  if(b){
    var own=course.exercises[b]||(window.GN_BUILDS||{})[b],name=own?own.title:b==="new"?"My project":b.replace(/-/g," ").replace(/^./,function(c){return c.toUpperCase();});
    document.getElementById("projName").textContent=name; document.title=name+" · Scratch Academy by GradeNext";
    var back=document.getElementById("back"); back.href=own?"exercise.html?ex="+b:b==="new"?"projects.html":"projects.html#/p/"+b;
    document.getElementById("btnDownload").style.display="none";
    if(own)document.getElementById("instrLead").innerHTML="<strong>"+esc(own.title)+"</strong> — "+esc(own.story); else document.getElementById("btnInstructions").style.display="none";
    (own&&own.hints||[]).forEach(function(h){var li=document.createElement("li");li.textContent=h;document.getElementById("instrHints").appendChild(li);});
    modals();
    var solved=params.get("show")==="done"&&window.GN&&GN.isTutor();
    stage.innerHTML=frame((solved?"solved/":"edit/")+b,"editor"); return;
  }

  /* a session's own build: exercise.html?ex=L1S3E (warm-up), L1S3T (build) or L1S3B (Boss build) */
  var B=(window.GN_BUILDS||{})[id];
  if(B){
    var S=GN_PLATFORM.sessions[B.s],easy=B.kind==="easy",boss=B.kind==="boss",c=easy?S.content:boss?S.boss:S.tough,name=easy?"Warm-up":boss?"Boss build":"Build",up=easy?S.tough:boss?null:S.boss,U=window.GNUI;
    if(!GN.isTutor()&&S.level!==GN.level()){document.body.innerHTML=U.lockedHTML(S.level,GN.level());return;}
    if(GN.ensureLearner&&!GN.isTutor())GN.ensureLearner();
    document.getElementById("projName").textContent=B.title; document.title=B.title+" · Scratch Academy by GradeNext";
    document.getElementById("back").href="learn.html?s="+B.s;
    document.getElementById("btnDownload").style.display="none"; document.getElementById("btnNew").style.display="none"; document.getElementById("btnInstructions").style.display="none";
    var open2=document.getElementById("btnBuild"),want=document.getElementById("btnDesired"); open2.style.display=want.style.display="";
    var go=function(){stage.innerHTML=frame("edit/"+id,"editor"); open2.style.display="none"; want.style.display="none";};
    open2.onclick=go; want.innerHTML="🎯 See it finished";
    want.onclick=function(){var f=document.getElementById("desiredFrame"); if(!f.getAttribute("src"))f.src="studio.html#play/done/"+id; open("desiredOverlay");};
    modals();
    stage.innerHTML='<div class="cover"><div class="cover-card bw"><div class="bw-pic" id="bwPic"></div>'+
      '<div class="type-pill">'+name+" · Session "+S.n+'</div><h1>'+esc(B.title)+'</h1><p class="cover-story">'+esc(B.story)+'</p>'+
      '<p class="bw-how">🎮 '+esc(B.how)+'</p>'+
      (B.goals?'<ul class="bw-goals">'+B.goals.map(function(g){return '<li class="'+g.medal+'">🏅 <span>'+esc(g.text)+'</span></li>';}).join("")+'</ul>':"")+
      '<div class="cover-actions"><button class="cbtn primary" id="coverBuild">✏️ Start building</button><button class="cbtn ghost" id="coverDesired">🎯 See it finished</button>'+
      (GN.isTutor()?'<a class="cbtn ghost" href="exercise.html?build='+id+'&show=done">🔍 Finished code</a>':"")+'</div>'+
      '<p class="cover-note">The sprites and backdrop are ready. Your work saves by itself on this device.</p></div></div>';
    document.getElementById("bwPic").appendChild(U.cover(c));
    document.getElementById("coverBuild").onclick=go; document.getElementById("coverDesired").onclick=want.onclick;
    window.addEventListener("message",function(e){
      if(!e.data||e.data.gn!=="finished"||e.data.id!==id||e.source!==stage.querySelector("iframe").contentWindow)return;
      if(easy)GN.markApplied(B.s); else if(boss)GN.markBoss(B.s); else GN.markTough(B.s);
      var next=GN_PLATFORM.order[GN_PLATFORM.order.indexOf(B.s)+1],n=next&&GN_PLATFORM.sessions[next],ok=n&&(GN.isTutor()||n.level===S.level);
      var ov=document.createElement("div"); ov.className="overlay open"; ov.innerHTML='<div class="modal won"><div class="modal-body"><div class="won-i">🏆</div><h2>'+name+' done</h2>'+
        '<div class="cover-actions">'+(up?'<a class="cbtn primary" href="'+up.href+'">'+(easy?"Next: the build":"Take on the Boss build")+'</a>':ok?'<a class="cbtn primary" href="learn.html?s='+next+'">Next session</a>':'<a class="cbtn primary" href="index.html">Home</a>')+'<button class="cbtn ghost">Keep building</button></div></div></div>';
      ov.querySelector("button").onclick=function(){ov.remove();}; document.body.appendChild(ov);
    });
    return;
  }

  if(!ex){ document.getElementById("projName").textContent="Exercise not found";
    stage.innerHTML='<div class="cover"><div class="cover-card"><h1>Unknown exercise</h1><p class="cover-story">Go back and pick an exercise.</p></div></div>'; return; }

  var STARTER=dir+ex.starter;
  var DESIRED=ex.desired;

  document.getElementById("projName").textContent=ex.title;
  document.title=ex.title+" · Scratch Academy by GradeNext";
  document.getElementById("back").href="projects.html";
  var dl=document.getElementById("btnDownload"); dl.href=STARTER; dl.setAttribute("download",id+".sb3"); if(window.GN_PREVIEW)dl.style.display="none";

  // Instructions modal content
  document.getElementById("instrLead").innerHTML="<strong>"+esc(ex.title)+"</strong> — "+esc(ex.story);
  var ul=document.getElementById("instrHints");
  (ex.hints||[]).forEach(function(h){var li=document.createElement("li");li.innerHTML=esc(h);ul.appendChild(li);});

  function modals(){
    document.getElementById("btnInstructions").onclick=function(){open("instrOverlay");};
    document.querySelectorAll("[data-close]").forEach(function(b){b.onclick=closeAll;});
    document.querySelectorAll(".overlay").forEach(function(o){o.addEventListener("click",function(e){if(e.target===o)closeAll();});});
    document.addEventListener("keydown",function(e){if(e.key==="Escape")closeAll();});
  }
  function open(x){document.getElementById(x).classList.add("open");}
  function closeAll(){document.querySelectorAll(".overlay").forEach(function(o){o.classList.remove("open");});}
  modals();

  if(!DESIRED){
    // Recall Test: the quiz is the activity — play it embedded (the player CAN be embedded)
    stage.innerHTML='<div class="playwrap"><div class="playbar">🧠 Recall Quiz — press the green flag ▶ and type each answer. '+
      '<a class="pb-link" href="exercise.html?build=new">🛠 Then build YOUR own quiz from a blank editor →</a></div>'+
      frame("play/start/"+id,"player")+'</div>';
    return;
  }

  // Mini Project / Home Task: launch cover (editor opens pre-loaded in a new tab)
  var build=document.getElementById("btnBuild"); build.style.display="";
  function openEditor(){stage.innerHTML=frame("edit/"+id,"editor"); build.style.display="none";}
  build.onclick=openEditor;
  var desiredBtn=document.getElementById("btnDesired"); desiredBtn.style.display="";
  desiredBtn.onclick=function(){var f=document.getElementById("desiredFrame"); if(!f.getAttribute("src"))f.src="studio.html#play/done/"+id; open("desiredOverlay");};

  var chips=(ex.sprites||[]).map(function(s){return '<span class="chip">'+spriteEmoji(s)+' '+esc(s)+'</span>';}).join("");
  stage.innerHTML=
    '<div class="cover"><div class="cover-card">'+
      '<div class="cover-emoji" style="background:linear-gradient(135deg,'+ex.color+','+ex.color+'cc)">'+ex.emoji+'</div>'+
      '<h1>'+esc(ex.title)+'</h1>'+
      '<div class="type-pill">'+esc(ex.type)+' · Level '+esc(ex.level)+'</div>'+
      '<p class="cover-story">'+esc(ex.story)+'</p>'+
      '<div class="cover-sprites"><span class="lbl">This project opens pre-loaded with</span>'+chips+
        '<br><span class="bd">🖼️ Backdrop: '+esc(ex.backdrop||"")+'</span></div>'+
      '<div class="cover-actions">'+
        '<button class="cbtn primary" id="coverBuild">✏️ Open Scratch Editor to Build →</button>'+
        '<button class="cbtn ghost" id="coverDesired">🎯 Play the Desired Output</button>'+
      '</div>'+
      '<p class="cover-note">The editor opens right here, already loaded with your sprites. Your work is saved on this device as you build.</p>'+
    '</div></div>';
  document.getElementById("coverDesired").onclick=desiredBtn.onclick;
  document.getElementById("coverBuild").onclick=openEditor;

  // TUTOR ONLY: open the finished project in the editor to see the solution.
  // Students never get this link — their starter contains no solution code.
  try{
    if(window.GN && window.GN.isTutor()){
      var acts=document.querySelector(".cover-actions");
      if(acts){
        var a=document.createElement("a");
        a.className="cbtn ghost";
        a.href="exercise.html?build="+id+"&show=done";
        a.style.borderColor="#c4b5fd"; a.style.color="#6d28d9";
        a.textContent="👩‍🏫 Tutor: open the solution";
        acts.appendChild(a);
      }
    }
  }catch(e){}
})();
