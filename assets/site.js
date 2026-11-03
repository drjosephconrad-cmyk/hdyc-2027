/* HDYC 2027 — Shared Core with PWA Install (assets/site.js) */
(function () {
  "use strict";
  var SUPABASE_URL = "https://llzykehvmyigfvyxezkl.supabase.co";
  var SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsenlrZWh2bXlpZ2Z2eXhlemtsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTIxNDgzMjksImV4cCI6MjEwNzcyNDMyOX0.Icz93oMKn_ivhbqGZWwe3DrrtaxXu5Lre5NlflWf3lM";
  var EVENT_START = "2027-01-05T00:00:00+03:00";
  var WHATSAPP = "https://chat.whatsapp.com/1NvPlUWOOc50jV3ZUBkDWf";
  var CONTACTS = [["Chaplain","0774097086"],["Coordinator","0778221371"],["Youth Leader","0762235149"],["Chairperson","0754365487"]];
  var LOGO_DYC = "/assets/logo-dyc.jpg";
  var LOGO_YOUTH = "/assets/logo-youth.jpg";

  var CSS = `
:root{--navy:#0b1f3a;--navy-2:#13305a;--gold:#c9a227;--gold-2:#e2bd4a;--white:#fff;--bg:#f5f7fb;--ink:#1b2433;--muted:#5b667a;--line:#dfe5ef;--ok:#1f8f4e;--warn:#c77700;--bad:#c0392b;--radius:14px;--shadow:0 4px 18px rgba(11,31,58,.10)}
*{box-sizing:border-box}html{scroll-behavior:smooth}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;background:var(--bg);color:var(--ink);line-height:1.55;-webkit-text-size-adjust:100%}
img{max-width:100%;height:auto}a{color:var(--navy-2)}
h1,h2,h3{line-height:1.2;margin:0 0 .5em;color:var(--navy)}
h1{font-size:1.9rem}h2{font-size:1.5rem}h3{font-size:1.15rem}p{margin:0 0 1em}
.container{width:100%;max-width:1080px;margin:0 auto;padding:0 16px}
.section{padding:40px 0}.section.alt{background:var(--white)}
.center{text-align:center}.muted{color:var(--muted)}.small{font-size:.88rem}
.logo-tile{background:#fff;border-radius:18px;padding:6px;object-fit:contain}
.hd{position:sticky;top:0;z-index:50;background:var(--navy);color:#fff;border-bottom:3px solid var(--gold)}
.hd-in{display:flex;align-items:center;justify-content:space-between;height:62px}
.brand{display:flex;align-items:center;gap:10px;color:#fff;text-decoration:none;font-weight:700}
.brand img{width:42px;height:42px;border-radius:10px;background:#fff;padding:2px;object-fit:contain;flex:none}
.brand span{font-size:.95rem;line-height:1.1}.brand small{display:block;font-weight:500;color:var(--gold-2);font-size:.7rem}
.burger{background:none;border:0;color:#fff;font-size:1.8rem;padding:6px 10px;cursor:pointer}
.nav{display:none;position:absolute;left:0;right:0;top:62px;background:var(--navy);padding:8px 16px 16px;border-bottom:3px solid var(--gold);max-height:calc(100vh - 62px);overflow-y:auto}
.nav.open{display:block}
.nav a{display:block;color:#fff;text-decoration:none;padding:12px 4px;border-bottom:1px solid rgba(255,255,255,.12);font-weight:500}
.nav a.active{color:var(--gold-2)}
.nav a.cta{margin-top:12px;background:var(--gold);color:var(--navy);text-align:center;border-radius:10px;font-weight:700;border:0}
@media(min-width:1020px){.burger{display:none}.nav{display:flex!important;position:static;padding:0;border:0;background:none;align-items:center;gap:2px;max-height:none;overflow:visible}.nav a{border:0;padding:8px 9px;font-size:.9rem;white-space:nowrap}.nav a.cta{margin:0 0 0 8px;padding:9px 16px}}
.hero{background:linear-gradient(160deg,var(--navy) 0%,var(--navy-2) 100%);color:#fff;padding:48px 0 56px;text-align:center}
.hero h1{color:#fff;font-size:2rem}.hero .verse{color:var(--gold-2);font-style:italic;margin-bottom:1.2em}
.hero .meta{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px 0 24px}
.pill{background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2);padding:6px 12px;border-radius:999px;font-size:.88rem}
.countdown{display:flex;gap:10px;justify-content:center;margin:20px 0}
.countdown div{background:rgba(255,255,255,.1);border:1px solid var(--gold);border-radius:12px;min-width:68px;padding:10px 6px}
.countdown b{display:block;font-size:1.6rem;color:var(--gold-2)}
.countdown span{font-size:.72rem;text-transform:uppercase;letter-spacing:.06em}
@media(min-width:700px){.hero h1{font-size:2.8rem}.hero{padding:72px 0}}
.btn{display:inline-block;border:0;border-radius:10px;padding:13px 22px;font-size:1rem;font-weight:700;text-decoration:none;cursor:pointer;text-align:center}
.btn-gold{background:var(--gold);color:var(--navy)}.btn-gold:hover{background:var(--gold-2)}
.btn-navy{background:var(--navy);color:#fff}
.btn-ghost{background:transparent;color:#fff;border:2px solid #fff}
.btn-ghost.dark{color:var(--navy);border-color:var(--navy)}
.btn-block{display:block;width:100%}.btn[disabled]{opacity:.55;cursor:not-allowed}
.btn-row{display:flex;flex-wrap:wrap;gap:10px;justify-content:center}
.card{background:#fff;border-radius:var(--radius);box-shadow:var(--shadow);padding:20px;border:1px solid var(--line)}
.grid{display:grid;gap:16px}
@media(min-width:700px){.grid.c2{grid-template-columns:1fr 1fr}.grid.c3{grid-template-columns:repeat(3,1fr)}.grid.c4{grid-template-columns:repeat(4,1fr)}}
.card .icon{font-size:1.7rem;margin-bottom:6px}
.field{margin-bottom:14px}.field label{display:block;font-weight:600;margin-bottom:5px;font-size:.93rem}
.field .req{color:var(--bad)}
input,select,textarea{width:100%;padding:12px;font-size:1rem;border:1.5px solid var(--line);border-radius:10px;background:#fff;color:var(--ink);font-family:inherit}
input:focus,select:focus,textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(201,162,39,.25)}
.check{display:flex;gap:10px;align-items:flex-start}.check input{width:auto;margin-top:5px}
.hint{font-size:.82rem;color:var(--muted);margin-top:4px}
.stepper{display:flex;gap:6px;margin-bottom:20px}
.stepper div{flex:1;text-align:center;font-size:.72rem;padding:8px 2px;border-radius:8px;background:var(--line);color:var(--muted);font-weight:600}
.stepper div.on{background:var(--navy);color:#fff}.stepper div.done{background:var(--gold);color:var(--navy)}
.tbl-wrap{overflow-x:auto;border-radius:var(--radius);border:1px solid var(--line);background:#fff}
table{border-collapse:collapse;width:100%;font-size:.9rem}
th,td{padding:10px 12px;text-align:left;border-bottom:1px solid var(--line);white-space:nowrap}
th{background:var(--navy);color:#fff;font-weight:600}
.badge{display:inline-block;padding:3px 10px;border-radius:999px;font-size:.78rem;font-weight:700}
.badge.ok{background:#dff5e8;color:var(--ok)}.badge.warn{background:#fff0d6;color:var(--warn)}.badge.bad{background:#fde3e0;color:var(--bad)}
.alert{padding:12px 14px;border-radius:10px;margin-bottom:14px;font-size:.93rem}
.alert.err{background:#fde3e0;color:var(--bad)}.alert.ok{background:#dff5e8;color:var(--ok)}.alert.info{background:#e6eefb;color:var(--navy-2)}
#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%) translateY(120px);background:var(--navy);color:#fff;padding:12px 20px;border-radius:10px;z-index:99;transition:transform .3s;max-width:90%;text-align:center;box-shadow:var(--shadow)}
#toast.show{transform:translateX(-50%) translateY(0)}#toast.err{background:var(--bad)}#toast.ok{background:var(--ok)}
details{background:#fff;border:1px solid var(--line);border-radius:10px;padding:12px 16px;margin-bottom:10px}
summary{font-weight:600;cursor:pointer;color:var(--navy)}details[open] summary{margin-bottom:8px}
.ft{background:var(--navy);color:#cfd8e8;padding:32px 0 20px;border-top:3px solid var(--gold);font-size:.92rem}
.ft h4{color:var(--gold-2);margin:0 0 8px}.ft a{color:#cfd8e8;text-decoration:none;display:block;padding:3px 0}
.ft a:hover{color:var(--gold-2)}.ft .cols{display:grid;gap:22px}
@media(min-width:700px){.ft .cols{grid-template-columns:2fr 1fr 1.3fr}}
.ft-logos{display:flex;gap:10px;margin-bottom:12px}
.ft-logos img{width:58px;height:58px;border-radius:12px;background:#fff;padding:3px;object-fit:contain}
.ft a.wa{display:inline-block;margin-top:8px;background:#25D366;color:#fff;padding:8px 14px;border-radius:999px;font-weight:700}
.ft .copy{margin-top:22px;padding-top:14px;border-top:1px solid rgba(255,255,255,.15);font-size:.8rem;text-align:center}
.fab{position:fixed;right:16px;bottom:16px;background:#25D366;color:#fff;width:56px;height:56px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:1.8rem;text-decoration:none;box-shadow:0 4px 16px rgba(0,0,0,.3);z-index:80}
.ticker{background:var(--navy);color:var(--gold-2);padding:8px 0;overflow:hidden;font-size:.85rem;border-bottom:2px solid var(--gold)}
.ticker-in{display:inline-block;padding-left:100%;animation:scroll 30s linear infinite;white-space:nowrap}
@keyframes scroll{0%{transform:translateX(0)}100%{transform:translateX(-100%)}}
.hidden{display:none!important}
#install-bar{position:fixed;left:10px;right:10px;top:72px;z-index:95;background:#0b1f3a;color:#fff;border:2px solid #c9a227;border-radius:12px;padding:6px 10px;display:flex;align-items:center;gap:8px;box-shadow:0 4px 16px rgba(0,0,0,.3);font-size:.8rem}
#install-bar .ibtn{background:#c9a227;color:#0b1f3a;border:0;border-radius:6px;padding:5px 10px;font-weight:700;cursor:pointer;font-size:.78rem}
#install-bar .ix{background:none;border:0;color:#fff;font-size:1.1rem;cursor:pointer;padding:0 4px;line-height:1}
@media print{.hd,.ft,.btn,#toast,.fab,.noprint,#install-bar{display:none!important}body{background:#fff}}
`;
  var st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);

  var fav = document.createElement("link"); fav.rel = "icon"; fav.href = "/assets/favicon.png"; document.head.appendChild(fav);
  var appleIcon = document.createElement("link"); appleIcon.rel = "apple-touch-icon"; appleIcon.href = "/assets/icon-192.png"; document.head.appendChild(appleIcon);
  var mf = document.createElement("link"); mf.rel = "manifest"; mf.href = "/manifest.webmanifest"; document.head.appendChild(mf);

  // Register Service Worker
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }

  var HDYC = (window.HDYC = {});
  HDYC.sb = null;
  if (window.supabase) HDYC.sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  HDYC.contacts = CONTACTS;
  HDYC.whatsapp = WHATSAPP;
  HDYC.eventStart = EVENT_START;

  // ===== PWA INSTALL =====
  var deferredPrompt = null;
  function isStandalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  }
  var isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  function hideInstallBar() { var b = document.getElementById("install-bar"); if (b) b.remove(); }

  function showInstallBar() {
    if (isStandalone() || document.getElementById("install-bar")) return;
    try { var t = +localStorage.getItem("hdyc_inst_dismiss") || 0; if (Date.now() - t < 14 * 864e5) return; } catch (e) {}
    var bar = document.createElement("div");
    bar.id = "install-bar";
    bar.innerHTML = '<span style="flex:1">📲 Install the <b>DYC 2027</b> app on your phone</span>'
      + '<button class="ibtn" id="ibtn">' + (deferredPrompt ? "Install" : "How") + '</button>'
      + '<button class="ix" id="ix" aria-label="Close">×</button>';
    document.body.appendChild(bar);
    document.getElementById("ibtn").onclick = function () { HDYC.install(); };
    document.getElementById("ix").onclick = function () {
      try { localStorage.setItem("hdyc_inst_dismiss", String(Date.now())); } catch (e) {}
      hideInstallBar();
    };
  }

  function helpInstallModal() {
    var m = document.createElement("div");
    m.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:200;display:flex;align-items:center;justify-content:center;padding:18px";
    var steps = isIOS
      ? "<ol style='padding-left:20px;line-height:1.8'><li>Open this site in <b>Safari</b>.</li><li>Tap the <b>Share</b> button <span style='display:inline-block;border:1px solid #888;border-radius:6px;padding:1px 6px;font-size:.9em'>⬆</span> (square with an arrow).</li><li>Choose <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li></ol>"
      : "<ol style='padding-left:20px;line-height:1.8'><li>Open this site in <b>Chrome</b>.</li><li>Tap the <b>⋮</b> menu at the top right.</li><li>Choose <b>Install app</b> (or <b>Add to Home screen</b>).</li><li>Tap <b>Install</b>.</li></ol>";
    m.innerHTML = "<div style='background:#fff;color:#1b2433;border-radius:16px;padding:22px;max-width:400px;width:100%'><h3 style='margin:0 0 8px;color:#0b1f3a'>📲 Install DYC 2027</h3><p style='margin:0 0 10px'>Add the conference app to your home screen for one-tap access and offline pass viewing.</p>" + steps
      + "<button style='width:100%;background:#0b1f3a;color:#fff;border:0;border-radius:10px;padding:12px;font-weight:700;cursor:pointer;margin-top:8px'>Got it</button></div>";
    m.onclick = function (e) { if (e.target === m || e.target.tagName === "BUTTON") m.remove(); };
    document.body.appendChild(m);
  }

  HDYC.install = async function () {
    if (isStandalone()) return HDYC.toast("The app is already installed.", "ok");
    if (deferredPrompt) {
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (e) {}
      deferredPrompt = null;
      hideInstallBar();
      return;
    }
    helpInstallModal();
  };

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    showInstallBar();
  });
  window.addEventListener("appinstalled", function () {
    deferredPrompt = null;
    hideInstallBar();
    if (window.HDYC) HDYC.toast("🎉 App installed successfully!", "ok");
  });

  // Show install bar after 8 seconds on mobile (iOS or if no prompt fired)
  if (!isStandalone() && (isIOS || /mobile|android/i.test(navigator.userAgent))) {
    setTimeout(function () { if (!deferredPrompt) showInstallBar(); }, 8000);
  }

  // ===== HELPERS =====
  HDYC.esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  HDYC.fmtUGX = function (n) { return "UGX " + Number(n || 0).toLocaleString("en-UG"); };
  HDYC.fmtDates = function (s) {
    if (!s || !s.start_date) return "5–9 January 2027";
    var a = new Date(s.start_date + "T00:00:00"), b = new Date(s.end_date + "T00:00:00");
    return a.getDate() + "–" + b.getDate() + " " + b.toLocaleString("en-GB", { month: "long" }) + " " + b.getFullYear();
  };
  HDYC.toast = function (msg, type) {
    var t = document.getElementById("toast");
    if (!t) { t = document.createElement("div"); t.id = "toast"; document.body.appendChild(t); }
    t.className = type || ""; t.textContent = msg;
    requestAnimationFrame(function () { t.classList.add("show"); });
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 3500);
  };
  HDYC.countdown = function (el) {
    if (!el) return;
    var target = new Date(EVENT_START).getTime();
    function tick() {
      var d = target - Date.now();
      if (d <= 0) { el.innerHTML = "<div><b>🎉</b><span>It has begun</span></div>"; return; }
      var days = Math.floor(d / 864e5), h = Math.floor(d % 864e5 / 36e5), m = Math.floor(d % 36e5 / 6e4), s = Math.floor(d % 6e4 / 1e3);
      el.innerHTML = [["Days",days],["Hours",h],["Mins",m],["Secs",s]].map(function (x) { return "<div><b>" + x[1] + "</b><span>" + x[0] + "</span></div>"; }).join("");
    }
    tick(); setInterval(tick, 1000);
  };
  HDYC.getSettings = (function () {
    var p = null;
    return function () {
      if (p) return p;
      p = (async function () {
        var D = { theme: "Take Courage, I Have Overcome the World", bible_verse: "John 16:33", start_date: "2027-01-05", end_date: "2027-01-09", venue: "Mpasaana Parish", vicariate: "Kibaale Vicariate", fee: 10000, contribution_host: 1000000, contribution_other: 400000, host_vicariate: "Kibaale" };
        if (!HDYC.sb) return D;
        try { var r = await HDYC.sb.from("event_settings").select("*").eq("id", 1).single(); return r.data ? Object.assign({}, D, r.data) : D; } catch (e) { return D; }
      })();
      return p;
    };
  })();

  var NAV = [
    ["home","/index.html","Home"],["programme","/programme.html","Programme"],
    ["venue","/venue.html","Venue"],["donate","/donate.html","Donate"],
    ["about","/about.html","About"],["contact","/contact.html","Contact"],["signin","/signin.html","Sign In"]
  ];

  function build() {
    var page = document.body.getAttribute("data-page") || "";
    var h = document.getElementById("site-header");
    if (h) {
      h.className = "hd";
      h.innerHTML = '<div class="container hd-in"><a class="brand" href="/index.html"><img src="' + LOGO_DYC + '" alt="DYC" onerror="this.style.display=\'none\'"><span>DYC 2027<small>Hoima Diocesan Youth Conference</small></span></a>'
        + '<button class="burger" id="burger" aria-label="Menu">☰</button><nav class="nav" id="nav">'
        + NAV.map(function (n) { return '<a href="' + n[1] + '"' + (n[0] === page ? ' class="active"' : "") + ">" + n[2] + "</a>"; }).join("")
        + '<a class="cta" href="/register.html">Register</a></nav></div>';
      var nav = document.getElementById("nav");
      document.getElementById("burger").onclick = function () { nav.classList.toggle("open"); };
      nav.addEventListener("click", function (e) { if (e.target.tagName === "A") nav.classList.remove("open"); });
    }
    var f = document.getElementById("site-footer");
    if (f) {
      f.className = "ft";
      f.innerHTML = '<div class="container"><div class="cols"><div><div class="ft-logos"><img src="' + LOGO_DYC + '" alt="DYC" onerror="this.style.display=\'none\'"><img src="' + LOGO_YOUTH + '" alt="Youth" onerror="this.style.display=\'none\'"></div>'
        + '<h4>Hoima Diocesan Youth Conference 2027</h4><p id="ft-theme"></p><p id="ft-when"></p></div>'
        + '<div><h4>Quick Links</h4><a href="/register.html">Register</a><a href="/pass.html">My Portal</a><a href="/donate.html">Donate</a><a href="/contribute.html">Parish Contribution</a><a href="/sponsors.html">Sponsors</a><a href="/programme.html">Programme</a><a href="/faqs.html">FAQs</a><a href="/privacy.html">Privacy</a><a href="#" id="ft-install">📲 Install the app</a></div>'
        + '<div><h4>Contact</h4>' + CONTACTS.map(function (c) { return '<a href="tel:' + c[1] + '">📞 ' + c[0] + ": " + c[1] + "</a>"; }).join("")
        + '<a class="wa" href="' + WHATSAPP + '" target="_blank" rel="noopener">💬 WhatsApp Group</a></div></div>'
        + '<div class="copy">© 2027 Hoima Catholic Diocese Youth Office</div></div>';
      var ftInst = document.getElementById("ft-install");
      if (ftInst) {
        if (isStandalone()) ftInst.style.display = "none";
        else ftInst.addEventListener("click", function (e) { e.preventDefault(); HDYC.install(); });
      }
      HDYC.getSettings().then(function (s) {
        var t = document.getElementById("ft-theme"), w = document.getElementById("ft-when");
        if (t) t.textContent = "“" + s.theme + "” — " + s.bible_verse;
        if (w) w.textContent = HDYC.fmtDates(s) + " · " + s.venue;
      });
    }
    if (!document.querySelector(".fab")) {
      var fab = document.createElement("a");
      fab.className = "fab"; fab.href = WHATSAPP; fab.target = "_blank"; fab.rel = "noopener"; fab.title = "Chat on WhatsApp"; fab.textContent = "💬";
      document.body.appendChild(fab);
    }
    document.dispatchEvent(new Event("hdyc-ready"));
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
// Add this to the HDYC object in site.js
HDYC.setupNotifications = function(userId) {
  if (!HDYC.sb) return;

  // Create the bell UI (simplified)
  const bell = document.createElement('div');
  bell.id = 'notif-bell';
  bell.innerHTML = '🔔 <span id="notif-badge" style="display:none;background:red;color:white;border-radius:50%;padding:2px 6px;font-size:12px;">0</span>';
  bell.style.cssText = 'position:fixed;top:70px;right:20px;font-size:24px;cursor:pointer;z-index:100;';
  document.body.appendChild(bell);

  // Listen for new notifications
  const channel = HDYC.sb.channel('notifications-channel')
    .on('postgres_changes', 
      { event: 'INSERT', schema: 'public', table: 'notifications' },
      (payload) => {
        const n = payload.new;
        // Check if it's for everyone or specifically for this user
        if (n.user_id === null || n.user_id === userId) {
          const badge = document.getElementById('notif-badge');
          let count = parseInt(badge.textContent) + 1;
          badge.textContent = count;
          badge.style.display = 'inline-block';
          HDYC.toast(`New: ${n.title}`, 'info');
        }
      }
    )
    .subscribe();

  // Click to clear badge (simplified logic)
  bell.onclick = () => {
    document.getElementById('notif-badge').style.display = 'none';
    document.getElementById('notif-badge').textContent = '0';
  };
};
HDYC.subscribeToPush = async function(userId) {
  if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;
  const registration = await navigator.serviceWorker.ready;
  const permission = await Notification.requestPermission();
  if (permission !== 'granted') return;

  const subscription = await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array('YOUR_VAPID_PUBLIC_KEY')
  });

  await HDYC.sb.from('push_subscriptions').insert({
    user_id: userId,
    subscription: subscription.toJSON()
  });
};
// Helper function to convert key
function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/\-/g, '+').replace(/_/g, '/');
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map(char => char.charCodeAt(0)));
}
