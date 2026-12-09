// HighFlyer Travel — Analytics
// GA4 Measurement ID: G-5GJ1ZRWY8T
// Generated 2026-12-09 by Admin Panel
(function(){
  var id='G-5GJ1ZRWY8T';
  var s=document.createElement('script');
  s.src='https://www.googletagmanager.com/gtag/js?id='+id;
  s.async=true;
  document.head.appendChild(s);
  window.dataLayer=window.dataLayer||[];
  function gtag(){dataLayer.push(arguments);}
  window.gtag=gtag;
  gtag('js',new Date());
  gtag('config',id,{send_page_view:true});

  document.addEventListener('DOMContentLoaded',function(){
    // WhatsApp FAB & links
    document.querySelectorAll('a[href*="wa.me"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','whatsapp_click',{event_category:'CTA',event_label:document.title});});
    });
    // Call button
    document.querySelectorAll('a[href^="tel:"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','call_click',{event_category:'CTA',event_label:document.title});});
    });
    // Email links
    document.querySelectorAll('a[href^="mailto:"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','email_click',{event_category:'CTA',event_label:document.title});});
    });
    // Quote / Contact CTAs
    document.querySelectorAll('.btn-gold,.btn-cta,a[href*="contact"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','cta_click',{event_category:'CTA',event_label:(el.textContent||'').trim().substring(0,50)});});
    });
    // Blog read-more
    document.querySelectorAll('.read-more,a[href^="blog-"]').forEach(function(el){
      el.addEventListener('click',function(){gtag('event','blog_click',{event_category:'Blog',event_label:(el.closest('[href]')||el).getAttribute('href')||''});});
    });
  });
})();
