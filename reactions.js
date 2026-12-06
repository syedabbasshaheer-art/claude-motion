/* site-reactions icons. Copied from ncertshorts-internal web/ops/site-reactions/widget.js, with one change for Wonkpedia: data-only="mail" draws a single mail button whose panel offers both a note written here and the reader's own mail app. */
(function(){var __name=function(f){return f};(function widget() {
  var s = document.currentScript;
  if (!s) return;
  // data-api: where likes and feedback are saved. Set when a site hosts its own copy of this file
  // (so the icons draw even before the service is deployed); otherwise the script's own origin.
  var base = s.dataset.api || new URL(s.src).origin, site = s.dataset.site, email = s.dataset.email || "";
  var extra = s.dataset.btnClass || "", look = s.dataset.look || "tint", share = s.dataset.share === "1";
  var size = parseInt(s.dataset.size, 10) || 32, only = s.dataset.only || "";
  var KEY = "sr-like-" + site;

  var svg = function (body) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  };
  var ICON = {
    like: svg('<path class="sr-heart" d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z"/>'),
    fb: svg('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01" stroke-width="2.6"/>'),
    mail: svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>'),
    share: svg('<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>'),
  };

  if (!document.getElementById("sr-style")) {
    var st = document.createElement("style");
    st.id = "sr-style";
    st.textContent =
      ".sr-row{display:inline-flex;align-items:center;gap:0;vertical-align:middle}" +
      // :where() = zero specificity, so a host class passed in data-btn-class (size, colour, hover) wins.
      ":where(.sr-b){position:relative;display:inline-flex;align-items:center;justify-content:center;width:var(--sz,32px);height:var(--sz,32px);padding:0;border:0;border-radius:50%;background:transparent;color:inherit;cursor:pointer;transition:background .15s,transform .15s}" +
      ":where(.sr-b):hover{background:rgba(127,127,127,.14)}.sr-b:active{transform:scale(.9)}.sr-b:focus-visible{outline:2px solid #1a73e8;outline-offset:1px}" +
      ".sr-b svg{width:62%;height:62%;flex:none}.sr-row[data-look=line] .sr-b svg{width:19px;height:19px}" +
      // tint: the colour lives in the line itself
      ".sr-row[data-look=tint] .sr-b[data-a=like]{color:#e5484d}.sr-row[data-look=tint] .sr-b[data-a=fb]{color:#2f6fe4}" +
      ".sr-row[data-look=tint] .sr-b[data-a=mail]{color:#d97706}.sr-row[data-look=tint] .sr-b[data-a=share]{color:#0f9d6b}" +
      // chip: each icon in a soft disc the colour of the host's own controls, with a thin dark outline.
      // pill: all icons share one capsule, like a host's segmented control. Both read CSS variables the host
      // sets (--sr-ink, --sr-bg, --sr-bd, --sr-gap, --sr-sh), so the icons blend into that site instead of
      // bringing their own colours. Owner, 2026-11-06: "blended with the background", not attention-seeking.
      ".sr-row[data-look=chip]{gap:var(--sr-gap,4px)}" +
      ".sr-row[data-look=chip] .sr-b{color:var(--sr-ink,#2b2f33);background:var(--sr-bg,rgba(0,0,0,.05));box-shadow:inset 0 0 0 1px var(--sr-bd,rgba(0,0,0,.4))}" +
      ".sr-row[data-look=chip] .sr-b:hover{background:var(--sr-bg-h,rgba(0,0,0,.1))}" +
      ".sr-row[data-look=pill]{gap:var(--sr-gap,0);padding:var(--sr-pad,2px);border-radius:999px;color:var(--sr-ink,#3d434a);background:var(--sr-bg,#fff);box-shadow:var(--sr-sh,0 1px 2px rgba(0,0,0,.08),0 2px 8px rgba(0,0,0,.06))}" +
      ".sr-row[data-look=chip] .sr-b[aria-pressed=true],.sr-row[data-look=pill] .sr-b[aria-pressed=true]{color:var(--sr-liked,#d6455a)}" +
      ".sr-row[data-count=off] .sr-n{display:none}" +
      ".sr-b[aria-pressed=true] .sr-heart{fill:currentColor}.sr-row[data-look=line] .sr-b[aria-pressed=true]{color:#ff6b7f}" +
      ".sr-b.sr-pop-in svg{animation:sr-pop .4s cubic-bezier(.3,1.8,.5,1)}@keyframes sr-pop{0%{transform:scale(.7)}60%{transform:scale(1.2)}100%{transform:scale(1)}}" +
      ".sr-n{position:absolute;top:-1px;right:-3px;font:700 10px/1 Inter,system-ui,sans-serif;color:inherit;pointer-events:none}.sr-n:empty{display:none}.sr-row[data-look=line] .sr-n{top:7px;right:5px}" +
      "@media (prefers-reduced-motion:reduce){.sr-b,.sr-b svg{transition:none;animation:none!important}}" +
      ".sr-pop{position:fixed;z-index:2147483000;width:min(340px,calc(100vw - 24px));background:#fff;color:#1b1d20;border-radius:18px;padding:18px;font:15px/1.5 Inter,system-ui,sans-serif;text-align:left;" +
      "box-shadow:0 2px 4px rgba(16,24,40,.08),0 12px 28px rgba(16,24,40,.16),0 24px 48px rgba(16,24,40,.10)}" +
      ".sr-pop h3{margin:0 0 4px;font-size:16px;font-weight:700}.sr-pop p{margin:0 0 12px;color:#5c636b;font-size:14px}" +
      ".sr-pop textarea{box-sizing:border-box;width:100%;min-height:96px;border:0;border-radius:12px;background:#f1f3f5;color:#1b1d20;padding:12px;font:16px/1.4 Inter,system-ui,sans-serif;resize:vertical}" +
      ".sr-addr{font-weight:600;font-size:16px;background:#f1f3f5;border-radius:12px;padding:10px 12px;overflow-wrap:anywhere}" +
      ".sr-btns{display:flex;gap:8px;justify-content:flex-end;margin-top:12px;flex-wrap:wrap}" +
      ".sr-btn{height:40px;padding:0 16px;border:0;border-radius:20px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center}" +
      ".sr-pri{background:#1a73e8;color:#fff}.sr-gho{background:#eceef1;color:#1b1d20}" +
      ".sr-shares{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sr-shares .sr-btn{justify-content:center}" +
      ".sr-note{margin:10px 0 0!important;font-size:13px!important}.sr-hp{position:absolute;left:-9999px}";
    document.head.appendChild(st);
  }

  var btn = function (a, label, attrs, inner) {
    return '<button type="button" class="sr-b ' + extra + '" data-a="' + a + '" ' + attrs + ' aria-label="' + label + '" title="' + label + '">' + inner + "</button>";
  };
  var row = document.createElement("span");
  row.className = "sr-row";
  row.dataset.look = look;
  if (s.dataset.count === "off") row.dataset.count = "off";
  if (s.dataset.size) row.style.setProperty("--sz", size + "px");   // unset: the host's button class decides
  row.innerHTML = only === "mail" ? btn("mail", "Write to me", 'aria-expanded="false"', ICON.mail) :
    btn("like", "Like", 'aria-pressed="false"', ICON.like + '<span class="sr-n"></span>') +
    btn("fb", "Send feedback", 'aria-expanded="false"', ICON.fb) +
    btn("mail", "Email us", 'aria-expanded="false"', ICON.mail) +
    (share ? btn("share", "Share", 'aria-expanded="false"', ICON.share) : "");
  var mount = s.dataset.mount && document.querySelector(s.dataset.mount);
  (mount || document.body).appendChild(row);

  var like = row.querySelector('[data-a="like"]'), n = row.querySelector(".sr-n");
  if (like) {
  var liked = false, count = 0;
  try { liked = localStorage.getItem(KEY) === "1"; } catch (e) {}
  function paint() { like.setAttribute("aria-pressed", String(liked)); n.textContent = count > 0 ? String(count) : ""; }
  paint();
  fetch(base + "/like?site=" + site).then(function (r) { return r.json(); }).then(function (d) { count = d.count || 0; paint(); }).catch(function () {});
  like.onclick = function () {
    liked = !liked; count = Math.max(0, count + (liked ? 1 : -1)); paint();   // paint this frame, sync after
    like.classList.remove("sr-pop-in"); void like.offsetWidth; if (liked) like.classList.add("sr-pop-in");
    try { liked ? localStorage.setItem(KEY, "1") : localStorage.removeItem(KEY); } catch (e) {}
    fetch(base + "/like?site=" + site, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ delta: liked ? 1 : -1 }) })
      .then(function (r) { return r.json(); }).then(function (d) { if (typeof d.count === "number") { count = d.count; paint(); } }).catch(function () {});
  };
  }

  var pop = null, opener = null;
  function close() {
    if (pop) pop.remove();
    if (opener) opener.setAttribute("aria-expanded", "false");
    pop = opener = null;
  }
  function open(b, html) {
    var same = opener === b; close(); if (same) return;
    opener = b; b.setAttribute("aria-expanded", "true");
    pop = document.createElement("div"); pop.className = "sr-pop"; pop.setAttribute("role", "dialog"); pop.innerHTML = html;
    document.body.appendChild(pop);
    var r = b.getBoundingClientRect(), w = pop.offsetWidth, hgt = pop.offsetHeight;
    var left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), innerWidth - w - 12);
    var top = r.bottom + 8 + hgt > innerHeight - 12 ? Math.max(12, r.top - 8 - hgt) : r.bottom + 8;
    pop.style.left = left + "px"; pop.style.top = top + "px";
    pop.querySelectorAll("[data-close]").forEach(function (x) { x.onclick = close; });
    return pop;
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  document.addEventListener("mousedown", function (e) { if (pop && !pop.contains(e.target) && !row.contains(e.target)) close(); });
  var copy = function (p, text, done) {
    var note = p.querySelector(".sr-note"); note.hidden = false;
    navigator.clipboard.writeText(text).then(function () { note.textContent = done; }, function () { note.textContent = "Copy is blocked here. Select the text above."; });
  };

  var fbb = row.querySelector('[data-a="fb"]');
  if (fbb) fbb.onclick = function () {
    var p = open(this,
      "<h3>Send feedback</h3><p>What did you like, or what got in your way?</p>" +
      '<textarea maxlength="2000" placeholder="Type here" aria-label="Your feedback"></textarea>' +
      '<input class="sr-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<div class="sr-btns"><button class="sr-btn sr-gho" data-close>Cancel</button><button class="sr-btn sr-pri" data-send>Send</button></div>' +
      '<p class="sr-note" hidden></p>');
    if (!p) return;
    var ta = p.querySelector("textarea"), note = p.querySelector(".sr-note"); ta.focus();
    p.querySelector("[data-send]").onclick = function () {
      var text = ta.value.trim(); if (!text) { ta.focus(); return; }
      var b = this; b.disabled = true; b.textContent = "Sending";
      fetch(base + "/feedback?site=" + site, { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: text, page: location.pathname + location.hash, website: p.querySelector(".sr-hp").value }) })
        .then(function (r) { if (!r.ok) throw 0; note.hidden = false; note.textContent = "Thank you. Your message was sent."; ta.value = ""; b.textContent = "Sent"; setTimeout(close, 1600); })
        .catch(function () {
          // Service unreachable: never lose the message. Offer the same text as an email instead.
          note.hidden = false; b.disabled = false; b.textContent = "Send";
          note.innerHTML = 'That did not send. <a href="mailto:' + email + "?subject=" + encodeURIComponent("Feedback") + "&body=" + encodeURIComponent(text) + '">Email it to us instead</a>.';
        });
    };
  };

  row.querySelector('[data-a="mail"]').onclick = only === "mail" ? function () {
    var p = open(this,
      "<h3>Write to me</h3><p>Leave a note here, or write from your own mail app.</p>" +
      '<textarea maxlength="2000" placeholder="Your note" aria-label="Your note"></textarea>' +
      '<input class="sr-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<div class="sr-btns"><a class="sr-btn sr-gho" href="mailto:' + email + '">Open mail app</a><button class="sr-btn sr-pri" data-send>Send note</button></div>' +
      '<p class="sr-note" hidden></p>');
    if (!p) return;
    var ta = p.querySelector("textarea"), note = p.querySelector(".sr-note"); ta.focus();
    p.querySelector("[data-send]").onclick = function () {
      var text = ta.value.trim(); if (!text) { ta.focus(); return; }
      var b = this; b.disabled = true; b.textContent = "Sending";
      fetch(base + "/feedback?site=" + site, { method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: text, page: location.pathname + location.hash, website: p.querySelector(".sr-hp").value }) })
        .then(function (r) { if (!r.ok) throw 0; note.hidden = false; note.textContent = "Thank you. Your note was sent."; ta.value = ""; b.textContent = "Sent"; setTimeout(close, 1600); })
        .catch(function () {
          note.hidden = false; b.disabled = false; b.textContent = "Send note";
          note.innerHTML = 'That did not send. <a href="mailto:' + email + "?subject=" + encodeURIComponent("A note") + "&body=" + encodeURIComponent(text) + '">Send it from your mail app instead</a>.';
        });
    };
  } : function () {
    var p = open(this,
      "<h3>Email us</h3><p>Write to us from your own email app.</p>" +
      '<div class="sr-addr">' + email + "</div>" +
      '<div class="sr-btns"><button class="sr-btn sr-gho" data-copy>Copy address</button><a class="sr-btn sr-pri" href="mailto:' + email + '">Open email app</a></div>' +
      '<p class="sr-note" hidden></p>');
    if (p) p.querySelector("[data-copy]").onclick = function () { copy(p, email, "Copied."); };
  };

  var sh = row.querySelector('[data-a="share"]');
  if (sh) sh.onclick = function () {
    var url = location.href, title = document.title;
    // On phones, the system share sheet is the share button people already know.
    if (navigator.share && matchMedia("(pointer:coarse)").matches) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
    var u = encodeURIComponent(url), t = encodeURIComponent(title);
    var p = open(this,
      "<h3>Share this page</h3><p>Send it to someone who would like it.</p>" +
      '<div class="sr-shares">' +
      '<button class="sr-btn sr-pri" data-copy>Copy link</button>' +
      '<a class="sr-btn sr-gho" target="_blank" rel="noopener" href="https://wa.me/?text=' + t + "%20" + u + '">WhatsApp</a>' +
      '<a class="sr-btn sr-gho" target="_blank" rel="noopener" href="https://x.com/intent/post?url=' + u + "&text=" + t + '">X</a>' +
      '<a class="sr-btn sr-gho" target="_blank" rel="noopener" href="https://www.linkedin.com/sharing/share-offsite/?url=' + u + '">LinkedIn</a>' +
      "</div>" + '<p class="sr-note" hidden></p>');
    if (p) p.querySelector("[data-copy]").onclick = function () { copy(p, url, "Link copied."); };
  };
})();})();
