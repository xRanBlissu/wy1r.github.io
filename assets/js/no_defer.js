// no_defer.js — run ASAP to avoid FOUC before other scripts
(function(){
  const key='prefers-color-scheme';
  const dark = (localStorage.getItem(key) || (window.matchMedia('(prefers-color-scheme: dark)').matches? 'dark':'light')) === 'dark';
  if(dark){ document.documentElement.classList.add('dark'); }
})();
