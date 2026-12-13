(function(){
  var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.focus();}});}
  var c=document.getElementById('cookie');
  try{if(c&&!localStorage.getItem('omdan_cookie')){c.hidden=false;}}catch(e){}
  function done(v){try{localStorage.setItem('omdan_cookie',v);}catch(e){}c.hidden=true;}
  var ok=document.getElementById('cookie-ok'),mn=document.getElementById('cookie-min');
  if(ok)ok.addEventListener('click',function(){done('ok');});
  if(mn)mn.addEventListener('click',function(){done('min');});
  var f=document.getElementById('lead-form');
  if(f){
    var nx=f.querySelector('input[name=_next]');
    if(nx){nx.value=new URL('../thank-you/',location.href).href;}
    var fi=f.querySelector('input[type=file]');
    f.addEventListener('submit',function(e){
      if(fi&&fi.files.length){var t=0;for(var i=0;i<fi.files.length;i++)t+=fi.files[i].size;
        if(t>10*1024*1024){e.preventDefault();alert('Les fichiers dépassent 10 Mo. Vous pouvez joindre un lien vers un dossier dans le champ prévu à cet effet.');fi.focus();return;}}
      var s=f.querySelector('button[type=submit]');if(s){s.disabled=true;s.textContent='Envoi en cours...';}
    });
  }
})();
