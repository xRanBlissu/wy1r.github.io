// common.js — small helpers used across pages
(function($){
  // smooth anchor links
  $(document).on('click','a[href^="#"]', function(e){
    const href = $(this).attr('href');
    if(href.length>1){ e.preventDefault(); $('html, body').animate({scrollTop: $(href).offset().top-64}, 300); }
  });

  // external links
  $('a[rel~="external"], a[target="_blank"]').attr('rel','external nofollow noopener');

  // prevent fixed footer from overlapping content
  function fitBottomPadding(){
    const $footer = $('footer.fixed-bottom');
    if(!$footer.length) return;
    const h = $footer.outerHeight(true) || 0;
    // Prefer CSS variable so all layouts respect it
    document.documentElement.style.setProperty('--footer-h', h + 'px');
    // Fallback for very old browsers
    $('body').css('padding-bottom', h + 'px');
  }
  $(window).on('load resize', fitBottomPadding);
  document.addEventListener('DOMContentLoaded', fitBottomPadding);
})(jQuery);
