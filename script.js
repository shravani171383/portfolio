(function(){
  var root=document.documentElement, btn=document.getElementById('theme');
  function dark(){return root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches}
  function label(){btn.textContent=dark()?'Light mode':'Dark mode'}
  try{var s=localStorage.getItem('theme');if(s)root.dataset.theme=s}catch(e){}
  label();
  btn.addEventListener('click',function(){
    var n=dark()?'light':'dark';root.dataset.theme=n;label();
    try{localStorage.setItem('theme',n)}catch(e){}
  });

  document.getElementById('yr').textContent=new Date().getFullYear();

  /* Hero: type the code, reveal each line of the card as it is written */
  var lines=[
    ['<span class="tag">&lt;h1&gt;</span><span class="txt">Shravani Salunkhe</span><span class="tag">&lt;/h1&gt;</span>','&lt;h1&gt;Shravani Salunkhe&lt;/h1&gt;'],
    ['<span class="tag">&lt;p&gt;</span><span class="txt">Computer Engineering student</span><span class="tag">&lt;/p&gt;</span>','&lt;p&gt;Computer Engineering student&lt;/p&gt;'],
    ['<span class="tag">&lt;p&gt;</span><span class="txt">Web, design and outreach</span><span class="tag">&lt;/p&gt;</span>','&lt;p&gt;Web, design and outreach&lt;/p&gt;']
  ];
  var plain=['<h1>Shravani Salunkhe</h1>','<p>Computer Engineering student</p>','<p>Web, design and outreach</p>'];
  var pre=document.getElementById('code'), steps=document.querySelectorAll('[data-step]');
  function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
  function full(){pre.innerHTML=lines.map(function(l){return l[0]}).join('\n');steps.forEach(function(s){s.classList.add('on')})}
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){full()}
  else{
    var li=0,ci=0,done='';
    (function tick(){
      if(li>=plain.length){pre.innerHTML=lines.map(function(l){return l[0]}).join('\n');return}
      ci++;
      var cur=esc(plain[li].slice(0,ci));
      pre.innerHTML=(done?done+'\n':'')+cur+'<span class="caret"></span>';
      if(ci>=plain[li].length){
        steps[li].classList.add('on');
        done+=(done?'\n':'')+esc(plain[li]);li++;ci=0;
        setTimeout(tick,350);
      }else setTimeout(tick,32);
    })();
  }

  /* Copy email */
  var cb=document.getElementById('copy');
  cb.addEventListener('click',function(){
    var addr='shravanisalunkhe07@gmail.com';
    function ok(){cb.textContent='Copied';setTimeout(function(){cb.textContent='Copy email address'},1800)}
    try{navigator.clipboard.writeText(addr).then(ok,function(){cb.textContent='Copy failed, select the address above'})}
    catch(e){cb.textContent='Copy failed, select the address above'}
  });

  /* Highlight current section in nav */
  var links=document.querySelectorAll('nav a');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){
        if(e.isIntersecting){links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})}
      });
    },{rootMargin:'-40% 0px -55% 0px'});
    document.querySelectorAll('section[id]').forEach(function(s){io.observe(s)});
  }
})();
