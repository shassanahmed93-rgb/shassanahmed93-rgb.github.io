/* Homepage redesign: hero loop, project grid + filters, experience timeline, contact panel. */
(function () {
  "use strict";
  var S = typeof SITE !== "undefined" ? SITE : window.SITE;
  var core = window.RedesignCore;
  if (!S || !core) return;
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text, parent) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  function link(parent, cls, text, href) {
    var a = el("a", cls, text, parent);
    a.href = href;
    if (/^http/.test(href)) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  }

  /* ---------- Hero loop ---------- */
  function setupHero() {
    var video = document.querySelector(".hero-video");
    if (!video) return;
    if (reduced.matches) { video.remove(); return; }
    var figure = video.closest("figure");
    var sources = JSON.parse(video.dataset.sources || "[]").map(function (s) {
      var source = el("source", null, null, video);
      source.src = s[0];
      source.type = s[1];
      return source;
    });
    // Give up only when the last source fails, so the browser can fall back from WebM to MP4.
    var toggle = el("button", "hero-pause", "Pause animation", figure);
    toggle.type = "button";
    toggle.hidden = true;
    toggle.setAttribute("aria-pressed", "false");
    function drop() { video.remove(); toggle.remove(); figure.classList.remove("is-playing"); }
    if (sources.length) sources[sources.length - 1].addEventListener("error", drop);
    video.addEventListener("playing", function () { figure.classList.add("is-playing"); toggle.hidden = false; });
    toggle.addEventListener("click", function () {
      var pause = !video.paused;
      if (pause) video.pause(); else video.play();
      toggle.setAttribute("aria-pressed", String(pause));
      toggle.textContent = pause ? "Play animation" : "Pause animation";
    });
    video.hidden = false;
    video.load();
    var p = video.play();
    if (p && p.catch) p.catch(drop);
    reduced.addEventListener && reduced.addEventListener("change", function () {
      if (reduced.matches && video.isConnected) { video.pause(); drop(); }
    });
  }

  function srOnly(text, parent) { return el("span", "sr-only", text, parent); }

  /* The legacy motion script runs before this file, so reveal the elements created here ourselves. */
  function revealNew() {
    if (!document.documentElement.classList.contains("motion-on") || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("motion-enter");
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    document.querySelectorAll("#projectsBox .tile, #expBox .co").forEach(function (item, i) {
      item.style.setProperty("--enter-delay", (i % 3) * 32 + "ms");
      io.observe(item);
    });
  }

  /* ---------- Project grid ---------- */
  var STORIES = {
    "ai-governance": ["How can a remote marketing team use AI responsibly?", "12 gaps · 10 risks · 24 synthetic checks"],
    "ai-vulnerability-explainer": ["What does this finding actually prove?", "23 automated tests · Local AI integration"],
    "vendor-risk": ["Can this vendor be onboarded?", "30 assessment questions"],
    "aws-soc2": ["What evidence would support this control?", "12 control workpapers"],
    "incident-tabletop": ["What would the team do after a credential leak?", "8 incident injects"],
    "internal-audit": ["How does missing evidence change an audit conclusion?", "10 audit workpapers"],
    "assurance": ["Which cloud risks should leadership address first?", "8 risks and 5 findings"],
    "oscal": ["How can cloud findings be traced to controls?", "OSCAL security plan"],
    "isms": ["How does a fictional manufacturer organize its security program?", "75 risk scenarios"],
    "journal": ["How do you ship an API to AWS with federated CI/CD?", "Terraform, EKS, and RDS"],
    "phishing-ir": ["How do you contain a phish and verify recovery?", "6 response phases"]
  };

  function coverFor(p, m) {
    return m.image || "media/covers/" + (p.category || "governance") + ".webp";
  }

  function setOpen(tile, open) {
    var btn = tile.querySelector(".tile-toggle");
    var more = tile.querySelector(".tile-more");
    tile.classList.toggle("is-open", open);
    more.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    btn.querySelector(".tile-toggle-label").textContent = open ? "Close details" : "Details";
  }

  function renderProjects() {
    var box = $("projectsBox");
    if (!box) return;
    box.classList.add("tile-grid");
    var template = $("assurance-risk-example");
    (S.projects || []).forEach(function (p, index) {
      var m = p.presentation || {};
      var id = m.id || "p" + index;
      var tile = el("article", "card project-card tile", null, box);
      tile.id = "project-" + id;
      tile.dataset.category = p.category || "governance";

      var cover = el("div", "tile-cover", null, tile);
      var img = el("img", null, null, cover);
      img.src = coverFor(p, m);
      img.alt = "";
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", function () { img.src = "media/covers/" + tile.dataset.category + ".webp"; }, { once: true });

      var body = el("div", "tile-body", null, tile);
      el("p", "project-kicker", core.labelFor(tile.dataset.category), body);
      el("h3", null, p.name, body);
      el("p", "tile-summary", m.summary || p.subtitle || "", body);
      var tags = el("div", "tags", null, body);
      (p.tags || []).slice(0, 3).forEach(function (t) { el("span", "tag", t, tags); });

      var btn = el("button", "tile-toggle", null, body);
      btn.type = "button";
      el("span", "tile-toggle-label", "Details", btn);
      srOnly(" for " + p.name, btn);
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", tile.id + "-more");

      var more = el("div", "tile-more", null, body);
      more.id = tile.id + "-more";
      more.hidden = true;
      var story = STORIES[id];
      if (story) { el("p", "case-question", story[0], more); el("p", "case-proof", story[1], more); }
      else if (m.metric) el("p", "case-proof", m.metric, more);
      if (m.kind) el("p", "tile-kind", m.kind, more);
      if (m.route) el("p", "tile-kind", m.route, more);
      if ((p.tags || []).length > 3) {
        var allTags = el("div", "tags", null, more);
        p.tags.slice(3).forEach(function (t) { el("span", "tag", t, allTags); });
      }
      if (id === "assurance" && template) more.appendChild(template.content.cloneNode(true));
      if (p.subtitle) el("p", "sub", p.subtitle, more);
      if (p.points && p.points.length) {
        var ul = el("ul", "pts", null, more);
        p.points.forEach(function (t) { el("li", null, t, ul); });
      }
      var actions = el("div", "project-actions", null, more);
      if (m.demo) link(actions, "btn p", "Open project ↗", m.demo);
      if (m.study) link(actions, m.demo ? "btn" : "btn p", "Read case study ↗", m.study);
      if (p.link) link(actions, "btn", "GitHub ↗", p.link);

      btn.addEventListener("click", function () { setOpen(tile, !tile.classList.contains("is-open")); });
    });
  }

  function renderFilters() {
    var wrap = $("projectFilters");
    var count = $("projectCount");
    if (!wrap) return;
    var filters = core.categoryFilters(S.projects || []);
    function apply(key) {
      var shown = 0;
      wrap.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.filter === key)); });
      document.querySelectorAll(".tile").forEach(function (tile) {
        var show = key === "all" || tile.dataset.category === key;
        tile.hidden = !show;
        if (show) shown++;
      });
      if (count) count.textContent = key === "all" ? shown + " projects" : shown + " of " + S.projects.length + " projects shown";
    }
    filters.forEach(function (f) {
      var b = el("button", "filter-button", null, wrap);
      b.type = "button";
      b.dataset.filter = f.key;
      b.append(f.label + " ");
      el("span", "filter-count", String(f.count), b);
      b.addEventListener("click", function () { apply(f.key); });
    });
    apply("all");
    return apply;
  }

  function openFromHash(applyFilter) {
    var hash = decodeURIComponent(location.hash || "");
    if (hash.indexOf("#project-") !== 0 || hash === "#project-catalog") return;
    var tile = document.getElementById(hash.slice(1));
    if (!tile || !tile.classList.contains("tile")) return;
    if (tile.hidden && applyFilter) applyFilter("all");
    setOpen(tile, true);
    tile.scrollIntoView({ block: "start", behavior: reduced.matches ? "auto" : "smooth" });
  }

  /* ---------- Experience timeline ---------- */
  function renderExperience() {
    var box = $("expBox");
    if (!box) return;
    box.textContent = "";
    box.classList.add("timeline");
    (S.experience || []).forEach(function (e) {
      var c = el("article", "co", null, box);
      el("h3", null, e.company, c);
      el("div", "meta", [e.location, e.dates].filter(Boolean).join(" · "), c);
      if (e.description) el("p", "company-description", e.description, c);
      var roles = el("div", "roles", null, c);
      (e.roles || []).forEach(function (ro, ri) {
        var d = el("div", "role", null, roles);
        el("h4", null, ro.title, d);
        if (ro.dates) el("p", "meta", ro.dates, d);
        var split = core.splitPoints(ro.points);
        var ul = el("ul", "pts", null, d);
        split.shown.forEach(function (t) { el("li", null, t, ul); });
        if (!split.hidden.length) return;
        var extra = el("ul", "pts pts-more", null, d);
        extra.id = "role-" + box.children.length + "-" + ri + "-more";
        extra.hidden = true;
        split.hidden.forEach(function (t) { el("li", null, t, extra); });
        var t = el("button", "more-toggle", null, d);
        t.type = "button";
        t.setAttribute("aria-expanded", "false");
        t.setAttribute("aria-controls", extra.id);
        var label = el("span", null, "Show all " + ro.points.length, t);
        srOnly(" — " + ro.title + ", " + e.company, t);
        t.addEventListener("click", function () {
          var open = extra.hidden;
          extra.hidden = !open;
          t.setAttribute("aria-expanded", String(open));
          label.textContent = open ? "Show fewer" : "Show all " + ro.points.length;
        });
      });
    });
  }

  /* ---------- Contact panel ---------- */
  function setupContact() {
    var li = $("liLink");
    if (li) { if (S.linkedin) li.href = S.linkedin; else li.remove(); }
    var btn = $("copyEmail");
    var status = $("copyStatus");
    if (!btn || !S.email) { if (btn) btn.remove(); return; }
    btn.addEventListener("click", function () {
      function done(ok) { status.textContent = ok ? "Copied " + S.email : "Email: " + S.email; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(S.email).then(function () { done(true); }, function () { done(false); });
      } else done(false);
    });
  }

  setupHero();
  renderProjects();
  var applyFilter = renderFilters();
  renderExperience();
  revealNew();
  setupContact();
  openFromHash(applyFilter);
  window.addEventListener("hashchange", function () { openFromHash(applyFilter); });
})();
