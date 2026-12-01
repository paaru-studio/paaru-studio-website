(function () {
    function updateNavbar() {
        var navbar = document.querySelector('.navbar');
        if (!navbar) return;
        var scrollY = window.pageYOffset || document.documentElement.scrollTop || window.scrollY || (document.body ? document.body.scrollTop : 0) || 0;
        if (scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    var ticking = false;
    function onScroll() {
        updateNavbar();
        if (!ticking) {
            window.requestAnimationFrame(function () {
                updateNavbar();
                ticking = false;
            });
            ticking = true;
        }
    }
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    document.addEventListener('scroll', onScroll, { passive: true, capture: true });
    window.addEventListener('resize', updateNavbar, { passive: true });
    window.addEventListener('load', updateNavbar);
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', updateNavbar);
    } else {
        updateNavbar();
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
document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
})();
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
const target = document.querySelector(this.getAttribute('href'));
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
animateOnScroll('.about-section, .advertising-section, .clients-section', false);
animateOnScroll('.service-item, .ad-solution, .plan-card', true);
animateOnScroll('.testimonial-card', false);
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
playerVars: { rel: 0, autoplay: 1, mute: 1, modestbranding: 1, controls: 1 },
events: {
onReady: function (evt) { try { evt.target.mute(); evt.target.playVideo(); } catch (e) { } },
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

                if (bgLine) {
                    bgLine.style.top = startOffset + 'px';
                    bgLine.style.height = totalDistance + 'px';
                    bgLine.style.bottom = 'auto';
                }
                progressBar.style.top = startOffset + 'px';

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

                progressBar.style.height = (totalDistance * currentProgress) + 'px';

                dots.forEach(function (dot) {
                    var dotRect = dot.getBoundingClientRect();
                    var dotCenterY = dotRect.top + dotRect.height / 2;
                    var row = dot.closest('.timeline-row');

                    if (triggerY >= dotCenterY - 4) {
                        dot.classList.add('active');
                        if (row) row.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                        if (row) row.classList.remove('active');
                    }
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

        updateTimelines();
        setTimeout(updateTimelines, 150);
        setTimeout(updateTimelines, 600);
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
