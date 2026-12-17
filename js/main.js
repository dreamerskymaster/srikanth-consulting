/* Shared site behaviour: no dependencies */
(function(){
  // Mobile menu toggle
  var btn = document.querySelector('.menu-btn');
  var menu = document.querySelector('.mobile-menu');
  if(btn && menu){
    btn.addEventListener('click', function(){
      var open = menu.classList.toggle('open');
      btn.classList.toggle('active', open);
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Display settings: theme, text size, reduced motion. Saved per browser only.
  var root = document.documentElement;
  var KEY = 'sk-display';
  function load(){ try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch(e){ return {}; } }
  function save(s){ try { localStorage.setItem(KEY, JSON.stringify(s)); } catch(e){} }
  function apply(s){
    if(s.theme === 'light' || s.theme === 'dark') root.setAttribute('data-theme', s.theme); else root.removeAttribute('data-theme');
    if(s.text === 'large' || s.text === 'larger') root.setAttribute('data-text', s.text); else root.removeAttribute('data-text');
    if(s.motion === 'reduce') root.setAttribute('data-motion', 'reduce'); else root.removeAttribute('data-motion');
  }
  var a11yBtn = document.querySelector('.a11y-btn');
  var panel = document.getElementById('a11y-panel');
  if(a11yBtn && panel){
    var state = load();
    function sync(){
      var t = panel.querySelector('input[name="sk-theme"][value="' + (state.theme || 'auto') + '"]');
      var x = panel.querySelector('input[name="sk-text"][value="' + (state.text || 'normal') + '"]');
      if(t) t.checked = true;
      if(x) x.checked = true;
      panel.querySelector('input[name="sk-motion"]').checked = state.motion === 'reduce';
    }
    sync();
    function setPanel(open){
      panel.hidden = !open;
      a11yBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if(open){ var first = panel.querySelector('input:checked') || panel.querySelector('input'); if(first) first.focus(); }
    }
    a11yBtn.addEventListener('click', function(e){ e.stopPropagation(); setPanel(panel.hidden); });
    panel.addEventListener('click', function(e){ e.stopPropagation(); });
    panel.addEventListener('change', function(e){
      var n = e.target.name;
      if(n === 'sk-theme') state.theme = e.target.value === 'auto' ? undefined : e.target.value;
      if(n === 'sk-text') state.text = e.target.value === 'normal' ? undefined : e.target.value;
      if(n === 'sk-motion') state.motion = e.target.checked ? 'reduce' : undefined;
      apply(state); save(state);
    });
    panel.querySelector('.a11y-reset').addEventListener('click', function(){
      state = {}; apply(state); save(state); sync();
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && !panel.hidden){ setPanel(false); a11yBtn.focus(); }
    });
    document.addEventListener('click', function(){ if(!panel.hidden) setPanel(false); });
  }

  // Nav dropdown: click to open, Escape and outside-click to close
  var groups = document.querySelectorAll('.nav-group');
  Array.prototype.forEach.call(groups, function(g){
    var trigger = g.querySelector('button');
    if(!trigger) return;
    function setOpen(open){
      g.setAttribute('data-open', open ? 'true' : 'false');
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    setOpen(false);
    trigger.addEventListener('click', function(e){
      e.stopPropagation();
      setOpen(g.getAttribute('data-open') !== 'true');
    });
    g.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){ setOpen(false); trigger.focus(); }
    });
    document.addEventListener('click', function(e){
      if(!g.contains(e.target)) setOpen(false);
    });
  });

  // Scroll reveal
  var reveals = document.querySelectorAll('.reveal');
  var isAutomated = (typeof navigator !== 'undefined' && (navigator.webdriver || navigator.userAgent.indexOf('Headless') > -1 || navigator.userAgent.indexOf('Speed Insights') > -1)) || (typeof window !== 'undefined' && window.location && window.location.search && window.location.search.indexOf('reveal=all') > -1);
  
  var reduceMotion = root.getAttribute('data-motion') === 'reduce' ||
    (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (isAutomated || reduceMotion) {
    reveals.forEach(function(el){ el.classList.add('in'); });
  } else if('IntersectionObserver' in window && reveals.length){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, {threshold:.12});
    reveals.forEach(function(el){ io.observe(el); });
  } else {
    reveals.forEach(function(el){ el.classList.add('in'); });
  }

  // Contact form. Without JavaScript it posts straight to Web3Forms (the form's action).
  // With JavaScript it posts the same form to Web3Forms' API. If the service is slow, down, or
  // the access key has not been set yet, the visitor's text is kept and three ways to email it
  // are offered instead (email app, Gmail in the browser, copy), because a mailto link alone
  // does nothing on a computer with no mail app set up. An enquiry is never lost to an error page.
  var form = document.querySelector('#lead-form');
  if(form){
    var TO = 'mtmdselflove@gmail.com';
    var setBtn = function(busy){
      var b = form.querySelector('button[type="submit"]');
      if(b){ b.disabled = busy; b.textContent = busy ? 'Sending...' : 'Send enquiry'; }
    };
    var keyReady = function(){
      var k = form.elements.access_key ? form.elements.access_key.value : '';
      return !!k && k.indexOf('PLACEHOLDER') === -1;
    };
    var copyText = function(text, done){
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(text).then(function(){ done(true); }, function(){ done(false); });
      } else { done(false); }
    };
    var fallback = function(notReady){
      var v = function(n){ var el = form.elements[n]; return el && el.value ? el.value.trim() : ''; };
      var subject = 'Website enquiry';
      var body = 'Name: ' + v('name') + '\nOrganisation: ' + v('org') + '\nEmail: ' + v('email') +
        '\nPhone: ' + v('phone') + '\nEnquiring as: ' + v('role') + '\n\n' + v('msg').slice(0, 1500);
      var enc = encodeURIComponent;
      var mailto = 'mailto:' + TO + '?subject=' + enc(subject) + '&body=' + enc(body);
      var gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + enc(TO) + '&su=' + enc(subject) + '&body=' + enc(body);
      var box = document.getElementById('form-fallback');
      if(!box){
        box = document.createElement('div');
        box.id = 'form-fallback';
        box.className = 'card';
        box.setAttribute('role', 'alert');
        box.style.marginTop = '1rem';
        form.appendChild(box);
      }
      box.textContent = '';
      var p = document.createElement('p');
      p.textContent = (notReady ? 'The form is not switched on just yet. ' : 'Sorry, the form could not be sent just now. ') +
        'Your message is still here. Please send it by email instead, using whichever option suits your device. It is ready to go.';
      box.appendChild(p);
      var row = document.createElement('div');
      row.className = 'btn-row';
      row.style.marginTop = '.75rem';
      var a1 = document.createElement('a');
      a1.className = 'btn btn-primary'; a1.href = mailto; a1.textContent = 'Open in my email app';
      var a2 = document.createElement('a');
      a2.className = 'btn btn-ghost'; a2.href = gmail; a2.target = '_blank'; a2.rel = 'noopener'; a2.textContent = 'Open in Gmail';
      row.appendChild(a1); row.appendChild(a2);
      if(navigator.clipboard && navigator.clipboard.writeText){
        var c = document.createElement('button');
        c.type = 'button'; c.className = 'btn btn-ghost'; c.textContent = 'Copy message';
        c.addEventListener('click', function(){
          copyText('To: ' + TO + '\nSubject: ' + subject + '\n\n' + body, function(ok){
            c.textContent = ok ? 'Copied. Paste it into an email to ' + TO : 'Could not copy';
          });
        });
        row.appendChild(c);
      }
      box.appendChild(row);
      var q = document.createElement('p');
      q.style.marginTop = '.75rem';
      q.textContent = 'Or write to ' + TO + ' from any email account.';
      box.appendChild(q);
      setBtn(false);
    };
    form.addEventListener('submit', function(e){
      if(!window.fetch || !window.FormData) { setBtn(true); return; } // old browsers: normal post
      e.preventDefault();
      if(form.elements.botcheck && form.elements.botcheck.checked){ window.location.href = '/thanks'; return; }
      if(!keyReady()){ fallback(true); return; }
      setBtn(true);
      var ctrl = window.AbortController ? new AbortController() : null;
      var timer = setTimeout(function(){ if(ctrl) ctrl.abort(); }, 15000);
      fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form),
        signal: ctrl ? ctrl.signal : undefined
      }).then(function(r){
        return r.json().catch(function(){ return null; });
      }).then(function(d){
        clearTimeout(timer);
        if(d && (d.success === true || d.success === 'true')){ window.location.href = '/thanks'; }
        else { fallback(false); }
      }).catch(function(){ clearTimeout(timer); fallback(false); });
    });
    // Re-enable the button if the visitor comes back with the browser's Back button.
    window.addEventListener('pageshow', function(){
      var btn = form.querySelector('button[type="submit"]');
      if(btn){ btn.disabled = false; btn.textContent = 'Send enquiry'; }
    });
  }

  // Email address on the contact page: add a Copy button, since a mailto link does nothing on a
  // computer with no mail app set up.
  var mailLink = document.querySelector('.contact-info a[href^="mailto:"]');
  if(mailLink && navigator.clipboard && navigator.clipboard.writeText){
    var cb = document.createElement('button');
    cb.type = 'button'; cb.className = 'btn btn-ghost'; cb.textContent = 'Copy';
    cb.style.cssText = 'margin-left:.6rem;padding:.2rem .7rem;font-size:.85rem;min-height:0';
    cb.setAttribute('aria-label', 'Copy the email address');
    cb.addEventListener('click', function(){
      var addr = mailLink.getAttribute('href').replace('mailto:', '').split('?')[0];
      navigator.clipboard.writeText(addr).then(function(){ cb.textContent = 'Copied'; }, function(){ cb.textContent = 'Could not copy'; });
    });
    mailLink.parentNode.appendChild(cb);
  }
})();
