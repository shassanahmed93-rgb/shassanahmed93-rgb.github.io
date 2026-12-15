/* Pure helpers for the homepage redesign. Browser: window.RedesignCore. Node: module.exports. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.RedesignCore = api;
})(typeof self !== "undefined" ? self : this, function () {
  var FEATURED_IDS = [
    "identity-asset-intelligence",
    "compliance-as-code",
    "soc2-audit-evidence-tracker",
    "ai-governance",
    "assurance",
    "vendor-risk"
  ];

  var LABELS = {
    assurance: "Assurance & audit",
    cloud: "Cloud engineering",
    engineering: "GRC engineering",
    governance: "Governance",
    security: "Security",
    practice: "Practice labs"
  };

  function labelFor(key) {
    return LABELS[key] || key.charAt(0).toUpperCase() + key.slice(1);
  }

  function categoryFilters(projects) {
    var counts = {}, order = [];
    projects.forEach(function (p) {
      var key = p.category || "governance";
      if (!(key in counts)) { counts[key] = 0; order.push(key); }
      counts[key]++;
    });
    return [{ key: "all", label: "All projects", count: projects.length }].concat(
      order.map(function (key) { return { key: key, label: labelFor(key), count: counts[key] }; })
    );
  }

  function pickFeatured(slides, projects, ids) {
    ids = ids || FEATURED_IDS;
    var out = [];
    ids.forEach(function (id) {
      var project = projects.find(function (p) { return p.presentation && p.presentation.id === id; });
      if (!project) return;
      var demo = project.presentation.demo;
      var slide = slides.find(function (s) { return s.title === project.name; }) ||
        (demo && slides.find(function (s) { return s.url && s.url.indexOf(demo) !== -1; }));
      if (slide) out.push(Object.assign({}, slide, { featuredId: id }));
    });
    return out;
  }

  function splitPoints(points, n) {
    n = n == null ? 3 : n;
    points = points || [];
    return { shown: points.slice(0, n), hidden: points.slice(n) };
  }

  return { FEATURED_IDS: FEATURED_IDS, categoryFilters: categoryFilters, pickFeatured: pickFeatured, splitPoints: splitPoints, labelFor: labelFor };
});
