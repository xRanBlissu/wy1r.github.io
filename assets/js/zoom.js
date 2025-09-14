// zoom.js — minimal image zoom on click
(function(){
  function onClick(e){
    const img = e.target.closest('img');
    if(!img || img.dataset.noZoom) return;
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.85);z-index:1080;display:flex;align-items:center;justify-content:center;cursor:zoom-out;';
    const big = img.cloneNode(); big.style.maxWidth = '92%'; big.style.maxHeight='92%'; big.style.boxShadow='0 12px 36px rgba(0,0,0,.5)';
    overlay.appendChild(big); overlay.addEventListener('click', ()=>overlay.remove());
    document.body.appendChild(overlay);
  }
  document.addEventListener('click', onClick);
})();
