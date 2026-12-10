/* GLV sito: script pie di pagina */
try{
(function(){var p=location.pathname;if(p.slice(-1)!=="/")p+="/";if(["/chi-sono/","/about/","/","/videomaker-matrimoni/","/wedding-videographer-italy/"].indexOf(p)<0)return;function f(){document.querySelectorAll('.main-body h5 a[href="/contatti/"],.main-body h5 a[href="/contact/"]').forEach(function(a){if(!/^(CONTATTI|CONTACT)$/.test(a.textContent.trim()))a.classList.add("glv-btn");});}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f();})();
}catch(e){console.error("GLV",e)}
try{
(function(){var m=[].map.call(document.querySelectorAll('form[data-success-message]'),function(f){return (f.getAttribute('data-success-message')||'').trim().slice(0,25)}).filter(Boolean);if(!m.length)return;var sent=0,t=0;function chk(){t=0;if(sent)return;var b=document.body.innerText||'';for(var i=0;i<m.length;i++){if(b.indexOf(m[i])>-1){sent=1;if(window._fbq&&typeof window.fbq==='function')window.fbq('track','Lead',{content_name:/preventivo|quote/.test(location.pathname)?'preventivo':'contatto'});return;}}}new MutationObserver(function(){if(!t)t=setTimeout(chk,300)}).observe(document.body,{childList:true,subtree:true,characterData:true});})();
}catch(e){console.error("GLV",e)}
try{
(function(){var p=location.pathname,it=document.documentElement.lang=='it'||p.indexOf('privacy-e-')==1,u=it?'/privacy-e-cookie-policy/':'/privacy-cookie-policy/',t=it?'Privacy e Cookie Policy':'Privacy & Cookie Policy',n=0,iv=setInterval(function(){var m=document.querySelector('.cc-window .cc-message');if(m&&!m.querySelector('a.glv-pl')){var a=document.createElement('a');a.className='glv-pl';a.href=u;a.textContent=t;a.style.textDecoration='underline';m.appendChild(document.createTextNode(' '));m.appendChild(a);}if(++n>20)clearInterval(iv);},400);[].forEach.call(document.querySelectorAll('form[data-success-message]'),function(f){var e=document.createElement('p');e.style.cssText='font-size:12px;opacity:.7;margin-top:14px;text-align:center';e.innerHTML=(it?'Inviando il modulo dichiari di aver letto la ':'By sending this form you confirm you have read the ')+'<a href="'+u+'" style="text-decoration:underline">'+t+'</a>.';f.appendChild(e);});})();
}catch(e){console.error("GLV",e)}
try{
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest('a[href^="tel:"],a[href^="mailto:"],a[href*="wa.me/"]');if(a&&window.fbq)fbq("track","Contact",{content_name:/^tel:/.test(a.getAttribute("href"))?"telefono":/wa\.me/.test(a.getAttribute("href"))?"whatsapp":"email"})},true)
}catch(e){console.error("GLV",e)}
try{
document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll('a[href^="http"]').forEach(function(a){if(a.hostname.indexOf("giuseppeladisavideographer")<0){a.target="_blank";a.rel="noopener"}})})
}catch(e){console.error("GLV",e)}
try{
document.addEventListener("DOMContentLoaded",function(){var e=document.querySelector('link[hreflang="en"]'),p=location.pathname;if(p.slice(-1)!=="/")p+="/";if(e&&new URL(e.href).pathname===p){document.querySelectorAll('[data-section="header"] a[href="/"]').forEach(function(a){a.setAttribute("href","/wedding-videographer-italy/")})}})
}catch(e){console.error("GLV",e)}
try{
document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll(".text__text p").forEach(function(p){if(p.querySelector("a"))return;var t=p.textContent.trim(),h=t=="+39 392 47 02 048"?"tel:+393924702048":/^info@giuseppeladisavideographer\.it$/.test(t)?"mailto:"+t:"";if(h)p.innerHTML='<a href="'+h+'" style="color:inherit;text-decoration:none">'+p.innerHTML+"</a>"})})
}catch(e){console.error("GLV",e)}
try{
(function(){var p=location.pathname;if(/^\/(contatti|contact|scrivimi|get-in-touch|preventivo|quote|privacy)/.test(p))return;var it=document.documentElement.lang=="it";var a=document.createElement("a");a.id="glv-sticky";a.href=it?"/contatti/":"/contact/";a.textContent=it?"Scegli il tuo film":"Choose your film";document.body.appendChild(a);function f(){var y=scrollY,h=innerHeight,H=document.documentElement.scrollHeight;var vis=[].some.call(document.querySelectorAll("a"),function(x){if(x===a)return false;if(!/scegli il tuo film|choose your film|scopri quanto costa|find out what your film/i.test(x.textContent))return false;var r=x.getBoundingClientRect();return r.height>0&&r.top<h&&r.bottom>0});a.classList.toggle("on",!vis&&y>h*.9&&y+h<H-h*.8)}addEventListener("scroll",f,{passive:true});f()})()
}catch(e){console.error("GLV",e)}
/* GLV VideoObject (bozza SEO GLV, 10/12/2026) — blocco da aggiungere in fondo a glv-foot.js.
   Cosa fa: sulle sole pagine FILM aggiunge un JSON-LD VideoObject per il trailer YouTube della pagina,
   così Google può indicizzare il video (il player Pixieset è caricato da script, nell'HTML non c'è iframe).
   Pagina film = non /blog/ + link di ritorno "←" (es. "← Altri film a Roma", "← More Rome wedding films")
   + un solo video YouTube nella pagina. Home, regioni, guide e articoli restano esclusi.
   ID YouTube: dall'attributo data-video-options del blocco video Pixieset (già nell'HTML),
   in mancanza dall'iframe youtube.com/embed/ creato dal player.
   uploadDate: data di pubblicazione su YouTube (deciso da Ottimizzazione 10/12: invisibile, non è la data del matrimonio). Niente duration.
   NUOVO FILM: aggiungere qui sotto 'ID':'data di pubblicazione YouTube'. Se l'ID non c'è, la pagina resta senza VideoObject (nessun errore). */
(function () {
  var D = {
    'hAz73FT2f7U': '2026-10-12T07:39:22-07:00', // Alberto & Maria
    'sE6fbCrrdgY': '2026-10-21T04:44:30-07:00', // Alessio & Valentina
    '_eFyp4Ln3no': '2026-10-21T13:45:53-07:00', // Andrea & Elisabetta
    '4skh0YzuY_0': '2026-05-12T14:04:15-07:00', // Antoinette & Edward
    'EIbDFfjKWjA': '2026-05-12T14:24:43-07:00', // Giusy & Jordan
    'Iiv3rATqRhI': '2026-10-12T06:25:45-07:00', // Julia & Felipe
    'qAmHL2XqLEA': '2026-12-10T00:41:35-08:00', // Laura & Daniel
    'oAjZFgzIcMM': '2026-05-12T14:21:41-07:00', // Laura & Valentin
    '067XvjT2XD0': '2026-10-12T06:25:05-07:00', // Lucia & Andrew
    'wU-oDQ6HBwc': '2026-11-04T09:38:48-08:00', // Luciana & Simone
    'Sp4-oUz48SU': '2026-10-29T03:21:28-07:00', // Marco & Marie
    'RFz8eb-lUd0': '2026-05-12T14:19:57-07:00', // Milena & Alex
    'SjuLpr4IZPk': '2026-12-02T07:31:49-08:00', // Patrice & Andrei
    '7lr-3NB77bI': '2026-10-20T08:50:53-07:00'  // Peter & Alexandra
  };
  function vid() {
    var ids = [], re = /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
    var els = document.querySelectorAll('[data-video-options], iframe[src*="youtube.com/embed/"]');
    for (var i = 0; i < els.length; i++) {
      var m = re.exec((els[i].getAttribute('data-video-options') || els[i].getAttribute('src') || '').replace(/\\\//g, '/'));
      if (m && ids.indexOf(m[1]) < 0) ids.push(m[1]);
    }
    return ids.length === 1 ? ids[0] : null; // un solo video = pagina film; più video = regione/home
  }
  function run() {
    try {
      if (/^\/blog\//.test(location.pathname) || document.getElementById('glv-videoobject')) return;
      var back = false, a = document.querySelectorAll('a');
      for (var i = 0; i < a.length; i++) if (/^\s*←/.test(a[i].textContent)) { back = true; break; }
      if (!back) return;
      var id = vid();
      if (!id || !D[id]) return;
      var d = document.querySelector('meta[name="description"]');
      var o = {
        '@context': 'https://schema.org',
        '@type': 'VideoObject',
        'name': document.title.replace(/\s+-\s+Giuseppe Ladisa Videographer\s*$/, ''),
        'description': (d && d.content) || document.title,
        'thumbnailUrl': ['https://i.ytimg.com/vi/' + id + '/maxresdefault.jpg', 'https://i.ytimg.com/vi/' + id + '/hqdefault.jpg'],
        'uploadDate': D[id],
        'embedUrl': 'https://www.youtube.com/embed/' + id,
        'inLanguage': document.documentElement.lang || undefined,
        'publisher': { '@id': 'https://www.giuseppeladisavideographer.it/#business' }
      };
      var s = document.createElement('script');
      s.type = 'application/ld+json'; s.id = 'glv-videoobject';
      s.textContent = JSON.stringify(o);
      document.head.appendChild(s);
    } catch (e) { /* mai errori in pagina */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
