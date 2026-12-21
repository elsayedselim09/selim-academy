/* ═══ site-nav.js — قائمة تنقل موحّدة لكل صفحات الموقع العامة ═══
   - الروابط من نفس المصدر اللي بتتحكم فيه من لوحة الإدارة (site_settings.nav_items)
   - شكل وترتيب واحد في كل الصفحات + زر "المزيد" للروابط الزيادة + قائمة موبايل
   الاستخدام: <nav id="main-nav"></nav><div class="nav-drawer" id="nav-drawer"></div> ثم <script src="/site-nav.js" defer>
   أضف data-sticky على nav لو الصفحة مش عاملة مسافة للقائمة الثابتة. */
(function () {
  var SB = 'https://hjhoudwknwnxfndrgpfe.supabase.co';
  var KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImhqaG91ZHdrbndueGZuZHJncGZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ3ODQ5MTksImV4cCI6MjA5MDM2MDkxOX0.QBRbZ0EewBc2FDX1D5v_bdwm_j0hGZ7s6jEgrCyJl2s';
  var WA = 'https://wa.me/201039750395';
  var DEFAULT_ITEMS = [
    { href: '#hero', icon: '🏠', label: 'الرئيسية' },
    { href: 'courses.html', icon: '📚', color: 'blue', label: 'الكورسات' },
    { href: 'files.html', icon: '📂', color: 'green', label: 'الملفات' },
    { href: 'free.html', icon: '🎁', color: 'green', label: 'مجاني' },
    { href: '#pricing', icon: '💰', label: 'الأسعار' },
    { href: '#teachers', icon: '👨‍🏫', label: 'فريق التدريس' },
    { href: 'join-teacher.html', icon: '🧑‍🏫', color: 'gold', label: 'انضم كمعلم' },
    { href: 'announcements.html', icon: '📢', color: 'gold', label: 'الإعلانات' },
    { href: '#testimonials', icon: '⭐', label: 'الآراء' },
    { href: 'vision.html', icon: '✨', label: 'رؤيتنا' },
    { href: 'bylaws.html', icon: '📋', color: 'blue', label: 'اللوائح' }
  ];
  var COLORS = { blue: '#1A56DB', green: '#0E9F6E', gold: '#D97706' };
  var CACHE = 'sn_nav_v1';

  function h(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function safeHref(u) {
    u = String(u || '').trim();
    if (/^#[\w-]*$/.test(u)) return 'index.html' + u;            // أقسام الصفحة الرئيسية
    if (/^(https?:|mailto:|tel:|\/)/i.test(u) || /^[\w\-\/]+\.html([?#][\w\-=&%]*)?$/.test(u)) return u;
    return '#';
  }
  var page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  var css = '' +
    '#main-nav{position:fixed;top:0;left:0;width:100%;z-index:999;background:rgba(255,255,255,.96);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid #E2E8F0;padding:0 5%;transition:background .4s,box-shadow .4s;font-family:"Cairo",sans-serif;box-sizing:border-box}' +
    '#main-nav[data-sticky]{position:sticky}' +
    '#main-nav *{box-sizing:border-box}' +
    '#main-nav.scrolled{background:rgba(10,14,26,.95);border-bottom-color:rgba(255,255,255,.08);box-shadow:0 4px 30px rgba(0,0,0,.3)}' +
    '#main-nav .nav-inner{display:flex;align-items:center;justify-content:space-between;height:64px;gap:12px;max-width:none;padding:0;margin:0}' +
    '#main-nav .nav-logo-group{display:flex;align-items:center;gap:10px;flex-shrink:0}' +
    '#main-nav .nav-logo{font-size:1.3rem;font-weight:900;color:#1A56DB;display:flex;align-items:center;gap:8px;text-decoration:none;flex-shrink:0;transition:color .3s}' +
    '#main-nav.scrolled .nav-logo{color:#fff}' +
    '#main-nav .nav-logo-icon{width:36px;height:36px;border-radius:8px;overflow:hidden;flex-shrink:0}' +
    '#main-nav .nav-logo-icon img{width:100%;height:100%;object-fit:cover;display:block}' +
    '#main-nav .nav-priority-btns{display:flex;align-items:center;gap:8px}' +
    '#main-nav .btn-wa{width:38px;height:38px;background:#25D366;border-radius:50%;display:flex;align-items:center;justify-content:center;text-decoration:none;flex-shrink:0;transition:transform .2s}' +
    '#main-nav .btn-wa:hover{transform:scale(1.1)}' +
    '#main-nav .btn-register{padding:8px 18px;background:#0E9F6E;color:#fff;border-radius:8px;font-weight:700;font-size:.88rem;text-decoration:none;border:none;white-space:nowrap;flex-shrink:0;transition:all .2s}' +
    '#main-nav .btn-register.acc{background:#1A56DB}' +
    '#main-nav .nav-links{display:flex;gap:20px;list-style:none;flex:1;justify-content:center;min-width:0;margin:0;padding:0}' +
    '#main-nav .nav-links a{color:#0F172A;text-decoration:none;font-size:.88rem;font-weight:600;display:flex;align-items:center;gap:5px;transition:color .2s;white-space:nowrap}' +
    '#main-nav .nav-links a:hover{color:#1A56DB}' +
    '#main-nav.scrolled .nav-links a{color:rgba(255,255,255,.72)}' +
    '#main-nav.scrolled .nav-links a:hover{color:#fff}' +
    '#main-nav .nav-links a.sn-active{color:#1A56DB!important;font-weight:900;position:relative}' +
    '#main-nav .nav-links a.sn-active::after{content:"";position:absolute;right:0;left:0;bottom:-8px;height:2px;border-radius:2px;background:currentColor}' +
    '#main-nav.scrolled .nav-links a.sn-active{color:#60A5FA!important}' +
    '#main-nav .nav-more{position:relative}' +
    '#main-nav .nav-more-btn{background:none;border:none;cursor:pointer;font:inherit;color:#0F172A;font-size:.88rem;font-weight:700;display:flex;align-items:center;gap:4px;white-space:nowrap;padding:0}' +
    '#main-nav.scrolled .nav-more-btn{color:rgba(255,255,255,.85)}' +
    '#main-nav .nav-more-menu{display:none;position:absolute;top:calc(100% + 10px);left:0;min-width:200px;flex-direction:column;gap:2px;list-style:none;margin:0;padding:8px;background:#0b1220;border:1px solid rgba(255,255,255,.1);border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.45);z-index:1001}' +
    '#main-nav .nav-more-menu::before{content:"";position:absolute;top:-12px;left:0;right:0;height:12px}' +
    '#main-nav .nav-more:hover .nav-more-menu,#main-nav .nav-more.open .nav-more-menu{display:flex}' +
    '#main-nav .nav-more-menu a{color:#e5e7eb!important;padding:9px 12px;border-radius:9px}' +
    '#main-nav .nav-more-menu a:hover{background:rgba(255,255,255,.08);color:#fff!important}' +
    '#main-nav .nav-more-menu a.sn-active::after{display:none}' +
    '#main-nav .nav-btns{display:flex;gap:8px;align-items:center;flex-shrink:0}' +
    '#main-nav .nav-free-btn{padding:8px 16px;background:#0E9F6E;color:#fff;border-radius:8px;font-weight:700;font-size:.85rem;text-decoration:none;white-space:nowrap}' +
    '#main-nav .nav-hamburger{display:none;background:none;border:none;cursor:pointer;padding:6px;border-radius:8px;color:#0F172A;font-size:1.4rem;flex-shrink:0;transition:color .3s}' +
    '#main-nav.scrolled .nav-hamburger{color:#fff}' +
    '#nav-drawer{display:none;position:fixed;top:64px;right:0;left:0;background:#fff;border-bottom:2px solid #E2E8F0;padding:16px 5%;z-index:998;box-shadow:0 8px 24px rgba(0,0,0,.1);max-height:calc(100vh - 64px);overflow-y:auto;font-family:"Cairo",sans-serif}' +
    '#nav-drawer.open{display:block}' +
    '#nav-drawer ul{list-style:none;display:flex;flex-direction:column;gap:4px;margin:0 0 14px;padding:0}' +
    '#nav-drawer ul a{display:flex;align-items:center;gap:10px;padding:11px 14px;border-radius:10px;color:#0F172A;text-decoration:none;font-size:.92rem;font-weight:600;transition:background .2s}' +
    '#nav-drawer ul a:hover,#nav-drawer ul a.sn-active{background:#EBF5FF;color:#1A56DB}' +
    '#nav-drawer .nav-drawer-btns{display:flex;gap:10px}' +
    '#nav-drawer .nav-drawer-btns a{flex:1;text-align:center;padding:12px;border-radius:10px;font-weight:700;font-size:.9rem;text-decoration:none;color:#fff}' +
    '@media(max-width:860px){#main-nav .nav-links,#main-nav .nav-btns{display:none}#main-nav .nav-hamburger{display:flex}#main-nav .nav-logo{font-size:1.1rem}}' +
    '@media(max-width:400px){#main-nav{padding:0 3%}#main-nav .btn-register{padding:7px 12px;font-size:.8rem}#main-nav .nav-logo{font-size:1rem}}' +
    '.sn-no-pricing a[href$="#pricing"],.sn-no-pricing li:has(> a[href$="#pricing"]){display:none!important}';

  var WA_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>';

  function loggedIn() {
    try { var v = JSON.parse(localStorage.getItem('sb-hjhoudwknwnxfndrgpfe-auth-token') || 'null'); return !!(v && (v.access_token || (v.currentSession && v.currentSession.access_token))); } catch (e) { return false; }
  }

  function linkHtml(n, extra) {
    var href = safeHref(n.href);
    var file = href.split('#')[0].split('?')[0].toLowerCase();
    var active = (file && file === page && href.indexOf('#') === -1) ? ' class="sn-active" aria-current="page"' : '';
    var st = COLORS[n.color] && !active ? ' style="color:' + COLORS[n.color] + ';font-weight:900"' : '';
    return '<li><a href="' + h(href) + '"' + active + st + (extra || '') + '>' + (n.icon ? h(n.icon) + ' ' : '') + h(n.label) + '</a></li>';
  }

  function renderShell(nav, drawer) {
    var acc = loggedIn();
    nav.innerHTML =
      '<div class="nav-inner">' +
        '<div class="nav-logo-group">' +
          '<a href="index.html" class="nav-logo"><div class="nav-logo-icon"><img src="/icon-192x192.png" alt="أكاديمية سليم"></div>أكاديمية سليم</a>' +
          '<div class="nav-priority-btns">' +
            '<a href="' + WA + '" target="_blank" rel="noopener" class="btn-wa" title="واتساب" aria-label="واتساب" data-noicon>' + WA_SVG + '</a>' +
            (acc ? '<a href="dashboard.html" class="btn-register acc">🎓 حسابي</a>' : '<a href="login.html" class="btn-register">تسجيل</a>') +
          '</div>' +
        '</div>' +
        '<ul class="nav-links"></ul>' +
        '<div class="nav-btns"><a href="free.html" class="nav-free-btn">🎁 مجاني</a></div>' +
        '<button class="nav-hamburger" id="nav-hamburger" type="button" aria-label="القائمة" aria-expanded="false">☰</button>' +
      '</div>';
    drawer.innerHTML = '<ul></ul><div class="nav-drawer-btns">' +
      (acc ? '<a href="dashboard.html" style="background:#1A56DB">🎓 حسابي</a>' : '<a href="login.html" style="background:#0E9F6E">تسجيل</a>') +
      '<a href="' + WA + '" target="_blank" rel="noopener" style="background:#25D366">واتساب</a></div>';
    var burger = nav.querySelector('.nav-hamburger');
    burger.addEventListener('click', function (e) { e.stopPropagation(); var o = drawer.classList.toggle('open'); burger.setAttribute('aria-expanded', o ? 'true' : 'false'); });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a')) drawer.classList.remove('open'); });
    document.addEventListener('click', function (e) { if (drawer.classList.contains('open') && !drawer.contains(e.target)) drawer.classList.remove('open'); });
  }

  function renderItems(items) {
    var vis = items.filter(function (n) { return n && n.visible !== false && n.label; });
    var ul = document.querySelector('#main-nav .nav-links');
    var dul = document.querySelector('#nav-drawer > ul');
    if (ul) ul.innerHTML = vis.map(function (n) { return linkHtml(n); }).join('');
    if (dul) dul.innerHTML = vis.map(function (n) { return linkHtml(n); }).join('');
    fitNav();
  }

  function fitNav() {
    var ul = document.querySelector('#main-nav .nav-links');
    if (!ul) return;
    var more = ul.querySelector(':scope > li.nav-more');
    if (more) {
      Array.prototype.slice.call(more.querySelectorAll('.nav-more-menu > li')).forEach(function (li) { ul.insertBefore(li, more); });
      more.remove();
    }
    if (window.innerWidth <= 860 || ul.scrollWidth <= ul.clientWidth + 1) return;
    more = document.createElement('li');
    more.className = 'nav-more';
    more.innerHTML = '<button type="button" class="nav-more-btn" aria-haspopup="true" aria-expanded="false">المزيد ▾</button><ul class="nav-more-menu"></ul>';
    var menu = more.querySelector('.nav-more-menu');
    ul.appendChild(more);
    var lis = Array.prototype.slice.call(ul.children).filter(function (li) { return li !== more; });
    while (ul.scrollWidth > ul.clientWidth + 1 && lis.length > 1) menu.insertBefore(lis.pop(), menu.firstChild);
    var btn = more.querySelector('.nav-more-btn');
    btn.addEventListener('click', function (e) { e.stopPropagation(); btn.setAttribute('aria-expanded', more.classList.toggle('open') ? 'true' : 'false'); });
  }

  function init() {
    var nav = document.getElementById('main-nav');
    var drawer = document.getElementById('nav-drawer');
    if (!nav) return;
    if (!drawer) { drawer = document.createElement('div'); drawer.className = 'nav-drawer'; drawer.id = 'nav-drawer'; nav.parentNode.insertBefore(drawer, nav.nextSibling); }
    var st = document.createElement('style'); st.id = 'site-nav-css'; st.textContent = css; document.head.appendChild(st);
    renderShell(nav, drawer);

    var cached = null;
    try { cached = JSON.parse(localStorage.getItem(CACHE) || 'null'); } catch (e) {}
    if (cached && cached.noPricing) document.documentElement.classList.add('sn-no-pricing');
    renderItems(cached && Array.isArray(cached.items) && cached.items.length ? cached.items : DEFAULT_ITEMS);

    // صفحات فيها دوال قديمة بتستدعي القائمة
    window.toggleNavDrawer = function () { drawer.classList.toggle('open'); };
    window.closeNavDrawer = function () { drawer.classList.remove('open'); };

    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fitNav, 150); }, { passive: true });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitNav);
    document.addEventListener('click', function () { var m = document.querySelector('#main-nav .nav-more.open'); if (m) m.classList.remove('open'); });

    fetch(SB + '/rest/v1/site_settings?select=id,value&id=in.(nav_items,pricing_visible)', { headers: { apikey: KEY, Authorization: 'Bearer ' + KEY } })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (rows) {
        if (!Array.isArray(rows)) return;
        var items = null, noPricing = false;
        rows.forEach(function (r) {
          if (r.id === 'nav_items' && Array.isArray(r.value) && r.value.length) items = r.value;
          if (r.id === 'pricing_visible' && r.value && r.value.visible === false) noPricing = true;
        });
        document.documentElement.classList.toggle('sn-no-pricing', noPricing);
        if (items) renderItems(items);
        try { localStorage.setItem(CACHE, JSON.stringify({ items: items, noPricing: noPricing })); } catch (e) {}
      }).catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
