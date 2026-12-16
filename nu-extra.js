// Opens the real matching page when the "Part II — Matching" card is tapped.
document.addEventListener('click',function(e){
  var c=e.target.closest&&e.target.closest('.subject');
  if(c&&/Part II/.test(c.textContent)&&/Matching/.test(c.textContent)){
    e.preventDefault();e.stopImmediatePropagation();location.href='matching.html';
  }
},true);
