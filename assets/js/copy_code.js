// copy_code.js — add copy buttons to code blocks (if any)
(function(){
  function addButtons(){
    document.querySelectorAll('pre').forEach(function(pre){
      if(pre.dataset.copyBound) return;
      pre.dataset.copyBound = '1';
      const btn = document.createElement('button');
      btn.className = 'btn btn-sm btn-light border position-absolute';
      btn.style.right = '8px'; btn.style.top = '8px';
      btn.textContent = 'Copy';
      btn.addEventListener('click', async function(){
        const code = pre.innerText; await navigator.clipboard.writeText(code);
        btn.textContent = 'Copied'; setTimeout(()=>btn.textContent='Copy', 1200);
      });
      pre.style.position = 'relative';
      pre.appendChild(btn);
    });
  }
  document.addEventListener('DOMContentLoaded', addButtons);
})();
