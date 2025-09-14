// theme.js — handle light/dark, sync highlight sheet
(function(){
  const STORAGE_KEY = 'prefers-color-scheme';
  const DARK = 'dark';
  const LIGHT = 'light';
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  function setTheme(mode){
    if(mode===DARK){ root.classList.add(DARK); } else { root.classList.remove(DARK); }
    // toggle highlight stylesheets
    const darkCss = document.getElementById('highlight_theme_dark');
    const lightCss = document.getElementById('highlight_theme_light');
    if(darkCss){ darkCss.media = (mode===DARK)? 'all' : 'none'; }
    if(lightCss){ lightCss.media = (mode===DARK)? 'none' : 'all'; }
  }

  function current(){ return localStorage.getItem(STORAGE_KEY) || (media.matches? DARK : LIGHT); }

  function init(){ setTheme(current()); }

  // early init
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  }else{ init(); }

  window.__toggleTheme = function(){
    const next = current()===DARK? LIGHT : DARK;
    localStorage.setItem(STORAGE_KEY, next);
    setTheme(next);
  };

  // click binding (delegated in case of later render)
  window.addEventListener('click', function(e){
    const t = e.target.closest('#light-toggle');
    if(t){ e.preventDefault(); window.__toggleTheme(); }
  });
})();
