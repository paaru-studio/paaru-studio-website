(function () {
  // Never show unsolicited popup on dedicated conversion, contact, or 404 routes
  var path = (window.location.pathname || '').toLowerCase();
  if (/get-started|contact|404/.test(path) || /404/i.test(document.title || '')) return;
  if (sessionStorage.getItem('site_popup_closed')) return;

  var WA_URL = 'https://api.whatsapp.com/message/YUCOIE6IW45VJ1?autoload=1&app_absent=0';

  function dismiss(modal) {
    sessionStorage.setItem('site_popup_closed', '1');
    if (modal && modal.parentNode) modal.parentNode.removeChild(modal);
  }

  function createPopup() {
    // Do not interrupt if visitor is already interacting with an inline page form or video modal
    var active = document.activeElement;
    if (active && /^(INPUT|TEXTAREA|SELECT)$/.test(active.tagName)) return;
    if (document.querySelector('.video-modal.active')) return;
    if (document.querySelector('.site-popup-modal')) return;

    var modal = document.createElement('div');
    modal.className = 'site-popup-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'Get a Customized Quote');
    modal.innerHTML =
      '<div class="site-popup-inner">' +
        '<div class="site-popup-left">' +
          '<div>' +
            '<h3>Get a Customized Plan</h3>' +
            '<p>Looking to launch a film, social, or performance campaign in Bengaluru? Share your brief for an estimate within 24 hours.</p>' +
          '</div>' +
        '</div>' +
        '<div class="site-popup-right">' +
          '<button type="button" class="site-popup-close" aria-label="Close popup">✕</button>' +
          '<h2>Get Your Quote</h2>' +
          '<p class="site-popup-sub">24-hour producer response · No obligation</p>' +
          '<form class="site-popup-form" name="quote-popup" method="POST" action="/thank-you" data-netlify="true" netlify-honeypot="bot-field">' +
            '<input type="hidden" name="form-name" value="quote-popup">' +
            '<input type="hidden" name="bot-field" value="">' +
            '<input type="hidden" name="source_page" value="' + (path || '/') + '">' +
            '<input name="name" placeholder="Name *" autocomplete="name" required>' +
            '<input name="email" type="email" placeholder="Work Email *" autocomplete="email" required>' +
            '<input name="phone" type="tel" placeholder="Phone Number *" autocomplete="tel" required>' +
            '<textarea name="requirement" placeholder="Brief project details (optional)"></textarea>' +
            '<div style="display:flex;justify-content:flex-end;gap:10px;align-items:center"><button class="submit-btn" type="submit">Send Brief →</button></div>' +
          '</form>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    var close = modal.querySelector('.site-popup-close');
    close.addEventListener('click', function () { dismiss(modal); });
    modal.addEventListener('click', function (e) { if (e.target === modal) dismiss(modal); });
    document.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Escape') {
        dismiss(modal);
        document.removeEventListener('keydown', onKey);
      }
    });

    var form = modal.querySelector('.site-popup-form');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = form.querySelector('.submit-btn');
      var origLabel = btn.textContent;
      btn.textContent = 'Sending...';
      btn.disabled = true;

      var formData = new FormData(form);
      if (!formData.has('form-name')) formData.append('form-name', 'quote-popup');
      var body = new URLSearchParams(formData).toString();

      fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: body
      }).then(function (res) {
        if (!res.ok) throw new Error('Form submission failed');
        try { sessionStorage.setItem('ps_form_tracked', '1'); } catch (ex) { }
        if (typeof window.gtag === 'function') {
          window.gtag('event', 'generate_lead', { event_category: 'popup_quote', page_location: path, transport_type: 'beacon' });
        }
        sessionStorage.setItem('site_popup_closed', '1');
        window.location.href = '/thank-you?form=quote-popup';
      }).catch(function () {
        btn.textContent = origLabel;
        btn.disabled = false;
        var err = form.querySelector('.site-popup-err');
        if (!err) {
          err = document.createElement('p');
          err.className = 'site-popup-err';
          err.style.cssText = 'color:#ff7b7b;font-size:13px;margin:0;';
          form.insertBefore(err, form.lastElementChild);
        }
        err.textContent = 'Could not send right now. Please try again or reach us on WhatsApp / +91 761 941 3241.';
      });
    });
  }

  function schedule() {
    if ('requestIdleCallback' in window) {
      requestIdleCallback(function () { setTimeout(createPopup, 18000); }, { timeout: 20000 });
    } else {
      setTimeout(createPopup, 18000);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', schedule); else schedule();
})();
