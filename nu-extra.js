// Opens the real matching page when the "Part II — Matching" card is tapped.
document.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('.subject');
  if(c&&/Part II/.test(c.textContent)&&/Matching/.test(c.textContent)){
    e.preventDefault();e.stopImmediatePropagation();location.href='matching.html';
  }
},true);


/*readable2*/(function(){
var D='\u25C6 ';
function mk(a,parts){a.textContent='';parts.forEach(function(p){p=p.trim();if(!p)return;var d=document.createElement('div');
 if(/:$/.test(p)&&p.indexOf('\u25C6')<0){d.textContent=p;d.style.cssText='font-weight:700;color:var(--gold,#c9a45c);margin:.9em 0 .25em;letter-spacing:.3px'}
 else{var t=p.replace(/^\u25C6\s*/,'');var m=t.split(/ \u2014 /);d.style.cssText='margin:.5em 0;padding-left:1.5em;text-indent:-1.5em;line-height:1.65';
  var b=document.createElement('span');b.textContent=D;b.style.color='var(--gold,#c9a45c)';d.appendChild(b);
  if(m.length>1){var k=document.createElement('strong');k.textContent=m[0];d.appendChild(k);d.appendChild(document.createTextNode(' \u2014 '+m.slice(1).join(' \u2014 ')))}else d.appendChild(document.createTextNode(t))}
 a.appendChild(d)})}
function fmt(){document.querySelectorAll('*').forEach(function(h){
 if(h.children.length||h.textContent.trim()!=='Model answer')return;var box=h.parentElement;if(!box)return;
 var L=[].filter.call(box.querySelectorAll('*'),function(e){return !e.children.length&&e!==h&&!/^Your response/.test(e.textContent)&&e.textContent.trim().length>30});
 var a=L[L.length-1];if(!a||a.dataset.nuFmt)return;var t=a.textContent.trim(),parts;
 if(t.indexOf('\u25C6')>-1)parts=t.split(/\n+/);
 else if(t.indexOf(';')>-1)parts=t.split(/;\s*/).map(function(x){return D+x.replace(/\.$/,'')});
 else{parts=t.split(/(?<=\.)\s+(?=[A-Z])/);if(parts.length<3)return;parts=parts.map(function(x){return D+x})}
 a.dataset.nuFmt='1';mk(a,parts)})}
new MutationObserver(function(){fmt()}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',fmt);fmt()})();

/*psy-match*/document.addEventListener('click',function(e){var c=e.target.closest&&e.target.closest('.subject');
if(c&&/Matching/.test(c.textContent)&&/Psychology/.test(c.textContent)){e.preventDefault();e.stopImmediatePropagation();
location.href='matching.html?f=subjects/year-2/semester-1/psychology/psychology-matching/questions.json&t='+encodeURIComponent('Psychology \u00b7 Pick the letter for each item \u2014 you will see the answer right away.')}},true);
