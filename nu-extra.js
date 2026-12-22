// Opens the real matching page when the "Part II — Matching" card is tapped.
document.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('.subject');
  if(c&&/Part II/.test(c.textContent)&&/Matching/.test(c.textContent)){
    e.preventDefault();e.stopImmediatePropagation();location.href='matching.html';
  }
},true);

/*readable*/(function(){function fix(){document.querySelectorAll('div,p,span').forEach(function(e){if(e.children.length===0&&e.textContent.indexOf('\u25C6')>-1&&e.textContent.indexOf('\n')>-1){e.style.whiteSpace='pre-line';e.style.lineHeight='1.85';e.style.fontSize='15.5px'}})}
new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true,characterData:true});document.addEventListener('DOMContentLoaded',fix);fix()})();
