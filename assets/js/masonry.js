// masonry.js — initialize masonry only if .grid exists
(function(){
  function init(){
    const grid = document.querySelector('.grid');
    if(!grid || !window.Masonry || !window.imagesLoaded) return;
    imagesLoaded(grid, function(){ new Masonry(grid, { itemSelector: '.grid-item', percentPosition: true, transitionDuration: '0.2s' }); });
  }
  window.addEventListener('load', init);
})();
