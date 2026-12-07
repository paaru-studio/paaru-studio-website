(function () {
    var navbar = document.querySelector('.navbar');
    if (!navbar) return;
    var lastScrolled = null;
    var ticking = false;

    function updateNavbar() {
        ticking = false;
        var scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        var isScrolled = scrollY > 40;
        if (isScrolled !== lastScrolled) {
            lastScrolled = isScrolled;
            navbar.classList.toggle('scrolled', isScrolled);
        }
    }

    function onScroll() {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(updateNavbar);
        }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', onScroll, { once: true });
    } else {
        onScroll();
    }
})();
(function () {
const navbar = document.querySelector('.navbar');
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const mobileNavBackdrop = document.querySelector('.mobile-nav-backdrop');
if (!mobileMenuBtn || !navbar) return;
function closeMenu() {
navbar.classList.remove('open');
document.body.classList.remove('menu-open');
mobileMenuBtn.setAttribute('aria-expanded', 'false');
mobileMenuBtn.textContent = '☰';
}
mobileMenuBtn.addEventListener('click', (e) => {
e.stopPropagation();
const isOpen = navbar.classList.toggle('open');
document.body.classList.toggle('menu-open', isOpen);
mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
mobileMenuBtn.textContent = isOpen ? '✕' : '☰';
});
if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMenu);
document.querySelectorAll('.nav-links a:not(.nav-dropdown-toggle)').forEach(link => link.addEventListener('click', closeMenu));
document.querySelectorAll('.nav-dropdown').forEach(dropdown => {
let hoverCloseTimer = null;
dropdown.addEventListener('mouseenter', () => {
if (window.innerWidth <= 900) return;
if (hoverCloseTimer) { clearTimeout(hoverCloseTimer); hoverCloseTimer = null; }
dropdown.classList.add('dropdown-hover');
});
dropdown.addEventListener('mouseleave', () => {
if (window.innerWidth <= 900) return;
hoverCloseTimer = setTimeout(() => {
dropdown.classList.remove('dropdown-hover');
}, 180);
});
});
document.querySelectorAll('.nav-links > a').forEach(sib => {
sib.addEventListener('mouseenter', () => {
document.querySelectorAll('.nav-dropdown.dropdown-hover').forEach(dd => dd.classList.remove('dropdown-hover'));
});
});
document.querySelectorAll('.nav-dropdown-toggle').forEach(toggle => {
toggle.addEventListener('click', (e) => {
e.preventDefault();
e.stopPropagation();
const dropdown = toggle.closest('.nav-dropdown');
if (!dropdown) return;
const isOpen = dropdown.classList.toggle('dropdown-open');
toggle.setAttribute('aria-expanded', String(isOpen));
});
});
document.addEventListener('click', (e) => {
document.querySelectorAll('.nav-dropdown.dropdown-open').forEach(dd => {
if (!dd.contains(e.target)) {
dd.classList.remove('dropdown-open');
const t = dd.querySelector('.nav-dropdown-toggle');
if (t) t.setAttribute('aria-expanded', 'false');
}
});
});
document.addEventListener('keydown', (e) => {
if (e.key === 'Escape') {
closeMenu();
document.querySelectorAll('.nav-dropdown.dropdown-open').forEach(dd => {
dd.classList.remove('dropdown-open');
const t = dd.querySelector('.nav-dropdown-toggle');
if (t) t.setAttribute('aria-expanded', 'false');
});
}
});
})();
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
const href = this.getAttribute('href');
if (!href || href === '#') return;
const target = document.querySelector(href);
if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
});
});
(function () {
if (!('IntersectionObserver' in window)) return;
const opts = { threshold: 0.1, rootMargin: '0px 0px -80px 0px' };
function animateOnScroll(selector, extraDelay) {
const items = document.querySelectorAll(selector);
if (!items.length) return;
const obs = new IntersectionObserver((entries) => {
entries.forEach((entry, i) => {
if (entry.isIntersecting) {
const delay = extraDelay ? i * 80 : 0;
setTimeout(() => {
entry.target.style.opacity = '1';
entry.target.style.transform = 'none';
}, delay);
obs.unobserve(entry.target);
}
});
}, opts);
items.forEach(el => {
el.style.opacity = '0';
el.style.transform = 'translateY(20px)';
el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
obs.observe(el);
});
}
document.addEventListener('DOMContentLoaded', () => {
animateOnScroll('.service-item, .ad-solution, .plan-card', true);
});
})();
(function () {
if (window.__ps_video_modal_installed) return;
window.__ps_video_modal_installed = true;
var modal = document.createElement('div');
modal.className = 'video-modal';
modal.innerHTML = '<div class="modal-inner" role="dialog" aria-modal="true"></div><button class="close-btn" aria-label="Close">✕</button>';
modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;';
(document.documentElement || document.body).appendChild(modal);
var modalInner = modal.querySelector('.modal-inner');
var closeBtn = modal.querySelector('.close-btn');
var __ytApiReady = null;
function loadYouTubeAPI() {
if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
if (__ytApiReady) return __ytApiReady;
__ytApiReady = new Promise(function (resolve) {
var prev = window.onYouTubeIframeAPIReady;
window.onYouTubeIframeAPIReady = function () { if (typeof prev === 'function') prev(); resolve(window.YT); };
var tag = document.createElement('script');
tag.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(tag);
});
return __ytApiReady;
}
var activePlayer = null;
function showEmbedError(videoId, container) {
container.innerHTML = '<div style="padding:28px;color:#fff;text-align:center"><p style="font-size:18px;margin-bottom:8px">Video cannot be played here.</p><a href="https://www.youtube.com/watch?v=' + encodeURIComponent(videoId) + '" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:rgba(255,255,255,0.08);color:#fff;padding:8px 12px;border-radius:8px;text-decoration:none">Open on YouTube</a></div>';
}
function openModal(videoId) {
if (!videoId) return;
document.documentElement.style.overflow = 'hidden';
document.body.style.overflow = 'hidden';
modal.classList.add('active');
modalInner.innerHTML = '';
var playerDiv = document.createElement('div');
playerDiv.style.cssText = 'width:100%;height:100%;';
playerDiv.id = 'yt-player-' + Date.now();
modalInner.appendChild(playerDiv);
loadYouTubeAPI().then(function (YT) {
if (activePlayer && typeof activePlayer.destroy === 'function') { try { activePlayer.destroy(); } catch (e) { } activePlayer = null; }
try {
activePlayer = new YT.Player(playerDiv.id, {
host: 'https://www.youtube-nocookie.com',
videoId: videoId,
playerVars: { rel: 0, autoplay: 1, modestbranding: 1, controls: 1 },
events: {
onReady: function (evt) { try { evt.target.playVideo(); } catch (e) { } },
onError: function () { showEmbedError(videoId, playerDiv); }
}
});
} catch (e) { showEmbedError(videoId, playerDiv); }
}).catch(function () { showEmbedError(videoId, playerDiv); });
closeBtn.focus();
}
function closeModal() {
modal.classList.remove('active');
modalInner.innerHTML = '';
document.body.style.overflow = '';
document.documentElement.style.overflow = '';
}
closeBtn.addEventListener('click', closeModal);
modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
document.addEventListener('click', function (e) {
var btn = e.target.closest && e.target.closest('.video-poster');
if (!btn) return;
var container = btn.closest && btn.closest('.video-embed');
var vid = container && container.getAttribute('data-video-id');
if (vid) { openModal(vid); e.preventDefault(); e.stopPropagation(); }
});
})();
(function () {
if (!document.querySelector('.hero-content')) return;
let heroTicking = false;
window.addEventListener('scroll', () => {
const scrolled = window.pageYOffset;
if (scrolled > window.innerHeight) return;
if (!heroTicking) {
window.requestAnimationFrame(() => {
const heroContent = document.querySelector('.hero-content');
if (heroContent) {
heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
heroContent.style.opacity = String(1 - scrolled / 800);
}
heroTicking = false;
});
heroTicking = true;
}
}, { passive: true });
})();
(function () {
const backToTop = document.querySelector('.back-to-top');
if (backToTop) {
backToTop.addEventListener('click', (e) => {
e.preventDefault();
window.scrollTo({ top: 0, behavior: 'smooth' });
});
}
})();

// Universal Timeline Scroll Progress & Dot Activation
(function () {
    function initTimelineProgress() {
        var wrappers = document.querySelectorAll('.timeline-wrapper');
        if (!wrappers.length) return;

        function updateTimelines() {
            var viewHeight = window.innerHeight;
            var triggerY = viewHeight * 0.65;
            var plans = [];

            // Pass 1: Batch all DOM reads together to avoid forced reflows
            wrappers.forEach(function (wrapper) {
                var progressBar = wrapper.querySelector('.timeline-line-progress');
                var bgLine = wrapper.querySelector('.timeline-line-bg');
                var dots = wrapper.querySelectorAll('.timeline-dot');
                if (!progressBar || !dots.length) return;

                var firstDot = dots[0];
                var lastDot = dots[dots.length - 1];

                var wrapperRect = wrapper.getBoundingClientRect();
                var firstDotRect = firstDot.getBoundingClientRect();
                var lastDotRect = lastDot.getBoundingClientRect();

                var firstDotCenterY = firstDotRect.top + firstDotRect.height / 2;
                var lastDotCenterY = lastDotRect.top + lastDotRect.height / 2;

                var startOffset = (firstDotRect.top - wrapperRect.top) + (firstDotRect.height / 2);
                var endOffset = (lastDotRect.top - wrapperRect.top) + (lastDotRect.height / 2);
                var totalDistance = Math.max(0, endOffset - startOffset);

                var currentProgress = 0;
                if (totalDistance > 0) {
                    if (triggerY <= firstDotCenterY) {
                        currentProgress = 0;
                    } else if (triggerY >= lastDotCenterY) {
                        currentProgress = 1;
                    } else {
                        currentProgress = (triggerY - firstDotCenterY) / totalDistance;
                    }
                }
                currentProgress = Math.max(0, Math.min(1, currentProgress));

                var dotStates = [];
                dots.forEach(function (dot) {
                    var dotRect = dot.getBoundingClientRect();
                    var dotCenterY = dotRect.top + dotRect.height / 2;
                    dotStates.push({
                        dot: dot,
                        row: dot.closest('.timeline-row'),
                        active: triggerY >= dotCenterY - 4
                    });
                });

                plans.push({
                    progressBar: progressBar,
                    bgLine: bgLine,
                    startOffset: startOffset,
                    totalDistance: totalDistance,
                    currentProgress: currentProgress,
                    dotStates: dotStates
                });
            });

            // Pass 2: Batch all DOM writes together
            plans.forEach(function (plan) {
                if (plan.bgLine) {
                    plan.bgLine.style.top = plan.startOffset + 'px';
                    plan.bgLine.style.height = plan.totalDistance + 'px';
                    plan.bgLine.style.bottom = 'auto';
                }
                plan.progressBar.style.top = plan.startOffset + 'px';
                plan.progressBar.style.height = (plan.totalDistance * plan.currentProgress) + 'px';
                plan.dotStates.forEach(function (st) {
                    st.dot.classList.toggle('active', st.active);
                    if (st.row) st.row.classList.toggle('active', st.active);
                });
            });
        }

        var ticking = false;
        function onScroll() {
            if (!ticking) {
                window.requestAnimationFrame(function () {
                    updateTimelines();
                    ticking = false;
                });
                ticking = true;
            }
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        window.addEventListener('orientationchange', onScroll, { passive: true });

        requestAnimationFrame(updateTimelines);
        window.addEventListener('load', function () {
            requestAnimationFrame(updateTimelines);
        }, { once: true });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTimelineProgress);
    } else {
        initTimelineProgress();
    }
})();
// Email assembly (prevents plaintext email scraping in HTML source)
(function () {
    function buildEmail(el) {
        var u = el.getAttribute('data-u');
        var d = el.getAttribute('data-d');
        if (!u || !d) return null;
        return u + '@' + d;
    }
    function initEmails() {
        document.querySelectorAll('.js-email-text[data-u][data-d]').forEach(function (el) {
            var addr = buildEmail(el);
            if (addr) el.textContent = addr;
        });
        document.querySelectorAll('.js-email-link[data-u][data-d]').forEach(function (el) {
            var addr = buildEmail(el);
            if (!addr) return;
            if (el.getAttribute('data-display') === '1') {
                el.textContent = (el.getAttribute('data-prefix') || '') + addr;
            }
            function applyHref() {
                el.setAttribute('href', 'mai' + 'lto:' + addr);
            }
            el.addEventListener('mouseenter', applyHref, { once: true });
            el.addEventListener('focus', applyHref, { once: true });
            el.addEventListener('click', function (e) {
                var href = el.getAttribute('href') || '';
                if (href.indexOf('mai' + 'lto:') !== 0) {
                    e.preventDefault();
                    applyHref();
                    window.location.href = 'mai' + 'lto:' + addr;
                }
            });
        });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initEmails);
    } else {
        initEmails();
    }
})();

// Click-to-load YouTube poster embeds (.yt-lite)
(function () {
    document.addEventListener('click', function (e) {
        var wrapper = e.target.closest && e.target.closest('.yt-lite');
        if (!wrapper) return;
        var vid = wrapper.getAttribute('data-yt-id');
        if (!vid || wrapper.getAttribute('data-yt-loaded') === '1') return;
        wrapper.setAttribute('data-yt-loaded', '1');
        var iframe = document.createElement('iframe');
        iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '?autoplay=1&rel=0&playsinline=1';
        iframe.title = wrapper.getAttribute('data-yt-title') || 'YouTube Video Player';
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        iframe.referrerPolicy = 'strict-origin-when-cross-origin';
        iframe.allowFullscreen = true;
        wrapper.innerHTML = '';
        wrapper.appendChild(iframe);
    });
})();

// Fallback lazy-loader for .hero-bg-iframe[data-src] on pages without scripts-extra.js
(function () {
    function initHeroBgFallback() {
        var heroFrame = document.querySelector('.hero-bg-iframe[data-src]');
        var poster = document.querySelector('.hero-poster');
        if (!heroFrame || window.__heroBgLoaded) return;
        var src = heroFrame.getAttribute('data-src');
        if (!src) return;
        var evts = ['scroll', 'mousemove', 'touchstart', 'click'];
        function loadBg() {
            if (window.innerWidth <= 768 || window.__heroBgLoaded) return;
            window.__heroBgLoaded = true;
            heroFrame.setAttribute('src', src);
            heroFrame.onload = function () {
                heroFrame.style.opacity = '1';
                if (poster) setTimeout(function () { poster.style.display = 'none'; }, 1000);
            };
            evts.forEach(function (ev) { window.removeEventListener(ev, loadBg); });
        }
        evts.forEach(function (ev) { window.addEventListener(ev, loadBg, { once: true, passive: true }); });
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initHeroBgFallback);
    } else {
        initHeroBgFallback();
    }
})();

// Global progressive AJAX Formspree submission + URL ?service= / ?ref= onboarding prefill
(function () {
    var SERVICE_LABELS = {
        video: 'Video Production',
        corporate: 'Corporate Video Production',
        films: 'Brand Films & TV Commercials',
        motion: 'Motion Graphics & 3D Animation',
        photography: 'Photography',
        ecommerce: 'E-commerce Solutions',
        digital: 'Performance Marketing',
        influencer: 'Influencer Marketing',
        social: 'Social Media Marketing',
        ai: 'AI Video Services',
        btl: 'BTL Activations',
        ooh: 'OOH / DOOH Advertising',
        podcast: 'Podcast Production',
        design: 'Design Services',
        multiple: 'Multiple Services'
    };

    function applyServicePrefill() {
        var params;
        try { params = new URLSearchParams(window.location.search); } catch (e) { return; }
        var svc = (params.get('service') || '').toLowerCase().trim();
        var ref = (params.get('ref') || '').trim();
        if (!svc && !ref) return;

        var form = document.querySelector('#form') || document.querySelector('form[data-netlify="true"]:not([hidden])');
        if (!form) return;

        if (svc) {
            var sel = form.querySelector('select[name="service_type"], select[name="service"], select[name="looking_for"]');
            if (sel) {
                var matched = Array.prototype.find.call(sel.options, function (opt) {
                    return opt.value.toLowerCase() === svc;
                });
                if (!matched) {
                    matched = Array.prototype.find.call(sel.options, function (opt) {
                        return opt.text.toLowerCase().indexOf(svc) !== -1;
                    });
                }
                if (matched) sel.value = matched.value;
            }
        }

        var badgeText = ref ? ('Project Reference: ' + ref) : (SERVICE_LABELS[svc] ? ('Pre-selected Service: ' + SERVICE_LABELS[svc]) : '');
        if (badgeText && !form.querySelector('.ps-prefill-pill')) {
            var pill = document.createElement('div');
            pill.className = 'ps-prefill-pill';
            pill.style.cssText = 'display:inline-flex;align-items:center;gap:8px;padding:7px 14px;border-radius:999px;background:rgba(255,191,0,0.12);border:1px solid rgba(255,191,0,0.35);color:#ffd44d;font-size:12.5px;font-weight:700;margin:0 0 14px;';
            pill.textContent = badgeText;
            form.insertBefore(pill, form.firstChild);
        }

        if (ref) {
            var notes = form.querySelector('textarea[name="description"], textarea[name="notes"], textarea[name="message"]');
            if (notes && !notes.value.trim()) {
                notes.value = 'Interested in a project similar to: ' + ref + '. ';
            }
        }
    }

    function bindNetlifyAjax() {
        var forms = document.querySelectorAll('form[data-netlify="true"]:not([hidden])');
        forms.forEach(function (form) {
            if (form.getAttribute('data-ps-ajax') === '1') return;
            form.setAttribute('data-ps-ajax', '1');

            form.addEventListener('submit', function (e) {
                if (e.defaultPrevented) return;
                if (typeof form.checkValidity === 'function' && !form.checkValidity()) return;
                e.preventDefault();

                var btn = form.querySelector('button[type="submit"], input[type="submit"]');
                var origText = btn ? (btn.textContent || btn.value) : 'Submit';
                if (btn) {
                    btn.disabled = true;
                    if ('textContent' in btn) btn.textContent = 'Sending brief...';
                }

                var prevErr = form.querySelector('.ps-form-error');
                if (prevErr) prevErr.remove();

                var formData = new FormData(form);
                var formName = form.getAttribute('name') || 'project-inquiry';
                if (!formData.has('form-name')) formData.append('form-name', formName);

                var fileInputs = form.querySelectorAll('input[type="file"]');
                var hasFile = Array.prototype.some.call(fileInputs, function (inp) {
                    return inp.files && inp.files.length > 0;
                });

                var fetchOpts;
                if (hasFile) {
                    fetchOpts = { method: 'POST', body: formData };
                } else {
                    var params = new URLSearchParams();
                    formData.forEach(function (value, key) {
                        if (typeof value === 'string') params.append(key, value);
                    });
                    fetchOpts = {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: params.toString()
                    };
                }

                fetch('/', fetchOpts).then(function (res) {
                    if (!res.ok) throw new Error('HTTP ' + res.status);
                    if (typeof window.gtag === 'function') {
                        window.gtag('event', 'generate_lead', {
                            event_category: 'form_submit',
                            event_label: formName,
                            page_location: window.location.pathname
                        });
                    }
                    form.reset();
                    if (btn) {
                        btn.disabled = false;
                        if ('textContent' in btn) btn.textContent = origText;
                    }
                    var existing = form.querySelector('.ps-form-success');
                    if (existing) existing.remove();
                    var box = document.createElement('div');
                    box.className = 'ps-form-success';
                    box.setAttribute('role', 'status');
                    box.style.cssText = 'margin-top:14px;padding:18px 20px;border-radius:14px;background:rgba(255,191,0,0.1);border:1px solid rgba(255,191,0,0.42);color:#ffffff;font-size:14.5px;line-height:1.6;';
                    box.innerHTML = '<strong style="color:#ffbf00;display:block;margin-bottom:4px">Brief Received — Thank You!</strong>Our Bengaluru producer team will respond within 24 hours.<div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap"><a href="https://api.whatsapp.com/message/YUCOIE6IW45VJ1?autoload=1&app_absent=0" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;padding:8px 16px;border-radius:999px;background:#ffbf00;color:#09090b;font-weight:700;text-decoration:none;font-size:13px">Chat on WhatsApp Now →</a><a href="/portfolio" style="display:inline-flex;align-items:center;padding:8px 16px;border-radius:999px;background:rgba(255,255,255,0.08);color:#fff;border:1px solid rgba(255,255,255,0.18);text-decoration:none;font-size:13px">Explore Portfolio</a></div>';
                    form.appendChild(box);
                }).catch(function () {
                    if (btn) {
                        btn.disabled = false;
                        if ('textContent' in btn) btn.textContent = origText;
                    }
                    var err = document.createElement('p');
                    err.className = 'ps-form-error';
                    err.style.cssText = 'margin-top:10px;color:#ff8080;font-size:13.5px;font-weight:500;';
                    err.innerHTML = 'Submission failed temporarily. Please retry or call/WhatsApp <a href="tel:+917619413241" style="color:#ffbf00;text-decoration:underline">+91 761 941 3241</a>.';
                    form.appendChild(err);
                });
            });
        });
    }

    function initUXForms() {
        applyServicePrefill();
        bindNetlifyAjax();
    }
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initUXForms);
    } else {
        initUXForms();
    }
})();

// Lazy load offscreen background thumbnails ([data-bg]) and embeds (iframe[data-src]:not(.hero-bg-iframe))
(function () {
    function revealElement(el) {
        var bg = el.getAttribute('data-bg');
        if (bg) {
            el.style.backgroundImage = "url('" + bg + "')";
            el.removeAttribute('data-bg');
        }
        var src = el.getAttribute('data-src');
        if (src && el.tagName === 'IFRAME' && !el.getAttribute('src')) {
            el.setAttribute('src', src);
            el.removeAttribute('data-src');
        }
    }

    function initLazyMedia() {
        var targets = document.querySelectorAll('[data-bg], iframe[data-src]:not(.hero-bg-iframe)');
        if (!targets.length) return;
        if (!('IntersectionObserver' in window)) {
            targets.forEach(revealElement);
            return;
        }
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                if (entry.target.classList.contains('carousel-viewport') || entry.target.classList.contains('portfolio-carousel')) {
                    entry.target.querySelectorAll('[data-bg]').forEach(revealElement);
                } else {
                    revealElement(entry.target);
                }
                io.unobserve(entry.target);
            });
        }, { rootMargin: '600px 0px', threshold: 0.01 });

        document.querySelectorAll('.portfolio-carousel').forEach(function (car) {
            io.observe(car);
        });
        targets.forEach(function (el) {
            if (!el.closest('.portfolio-carousel')) {
                io.observe(el);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLazyMedia);
    } else {
        initLazyMedia();
    }
})();
