/* Maquillage Beauty: shared behaviour for every page */
(function () {
  "use strict";
  var bookUrl = document.body.getAttribute("data-booking") || "#";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var setText = function (id, v) { var el = document.getElementById(id); if (el && v) el.textContent = v; };

  $$(".yr").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- Mobile menu ---------- */
  var header = $("#header"), burger = header && $(".burger", header);
  if (burger) {
    var closeMenu = function () {
      header.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
      burger.setAttribute("aria-label", "Open menu");
      document.body.style.overflow = "";
    };
    burger.addEventListener("click", function () {
      document.documentElement.style.setProperty("--hdr", header.getBoundingClientRect().bottom + "px");
      var open = header.classList.toggle("open");
      burger.setAttribute("aria-expanded", open);
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    $$(".mainnav a", header).forEach(function (a) { a.addEventListener("click", closeMenu); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && header.classList.contains("open")) { closeMenu(); burger.focus(); } });
  }

  /* ---------- Home hero slideshow (slide 1 is the video) ---------- */
  var hero = $(".hero"), hv = $("#hero-video");
  var playVideo = function () { if (hv && hv.isConnected) { var pr = hv.play(); if (pr && pr.catch) pr.catch(function () {}); } };
  var pauseVideo = function () { if (hv && hv.isConnected) hv.pause(); };
  if (hero) {
    var slides = $$(".slide", hero), dots = $$(".dots button", hero), pauseBtn = $("#pause");
    var cur = 0, timer = null, paused = reduced, held = false;
    var syncVideo = function () {
      if (!paused && slides[cur].contains(hv)) playVideo(); else pauseVideo();
    };
    var go = function (i) {
      slides[cur].classList.remove("active"); dots[cur].removeAttribute("aria-current");
      cur = (i + slides.length) % slides.length;
      slides[cur].classList.add("active"); dots[cur].setAttribute("aria-current", "true");
      syncVideo(); schedule();
    };
    // the video slide stays up longer than the photo slides
    var schedule = function () {
      clearTimeout(timer);
      if (paused || held) return;
      timer = setTimeout(function () { go(cur + 1); }, slides[cur].contains(hv) ? 10000 : 6500);
    };
    var setPaused = function (p) {
      paused = p;
      pauseBtn.textContent = p ? "▶" : "❚❚";
      pauseBtn.setAttribute("aria-label", p ? "Play slideshow" : "Pause slideshow");
      syncVideo(); schedule();
    };
    dots.forEach(function (d, i) { d.addEventListener("click", function () { go(i); }); });
    pauseBtn.addEventListener("click", function () { setPaused(!paused); });
    hero.addEventListener("mouseenter", function () { held = true; clearTimeout(timer); });
    hero.addEventListener("mouseleave", function () { held = false; schedule(); });
    hero.addEventListener("focusin", function () { held = true; clearTimeout(timer); });
    hero.addEventListener("focusout", function (e) { if (!hero.contains(e.relatedTarget)) { held = false; schedule(); } });
    var sx = null;
    hero.addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; }, { passive: true });
    hero.addEventListener("touchend", function (e) {
      if (sx === null) return;
      var dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) go(cur + (dx < 0 ? 1 : -1));
      sx = null;
    });
    setPaused(paused);
  }

  /* ---------- Most booked rail ---------- */
  var rail = $("#rail");
  if (rail) $$(".rail-arrows button").forEach(function (b) {
    b.addEventListener("click", function () {
      rail.scrollBy({ left: +b.getAttribute("data-dir") * rail.clientWidth * 0.8, behavior: reduced ? "auto" : "smooth" });
    });
  });

  /* ---------- Video: drop it if no source plays (poster photo stays) ---------- */
  $$("video").forEach(function (v) {
    var gone = function () { v.remove(); };
    if (reduced) { gone(); return; }
    v.addEventListener("error", function () { if (v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) gone(); }, true);
  });

  /* ---------- Price menu (services page) ---------- */
  var keyOf = function (name) {
    var n = String(name).toLowerCase();
    if (n.indexOf("cluster") > -1) return "cluster";
    if (n.indexOf("lash") > -1) return "lash";
    if (n.indexOf("brow") > -1 || n.indexOf("permanent") > -1) return "brow";
    if (n.indexOf("wax") > -1) return "wax";
    if (n.indexOf("invasive") > -1 || n.indexOf("body") > -1) return "body";
    if (n.indexOf("makeup") > -1) return "makeup";
    if (n.indexOf("consult") > -1) return "consult";
    return n.replace(/\W+/g, "-");
  };
  var tabsEl = $("#tabs"), menuEl = $("#svc-grid");
  var selectTab = function (i) {
    $$("#tabs button").forEach(function (b, j) { b.setAttribute("aria-selected", j === i); b.tabIndex = j === i ? 0 : -1; });
    $$("#svc-grid .panel").forEach(function (p, j) { p.hidden = j !== i; });
  };
  var selectFromHash = function () {
    var key = (location.hash || "").slice(1);
    if (!key || !tabsEl) return false;
    var i = $$("#tabs button").map(function (b) { return b.getAttribute("data-key"); }).indexOf(key);
    if (i < 0) return false;
    selectTab(i);
    return true;
  };
  var wireTabs = function () {
    var btns = $$("#tabs button");
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () {
        selectTab(i);
        if (history.replaceState) history.replaceState(null, "", "#" + b.getAttribute("data-key"));
      });
      b.addEventListener("keydown", function (e) {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        var n = (i + (e.key === "ArrowRight" ? 1 : -1) + btns.length) % btns.length;
        selectTab(n); btns[n].focus();
      });
    });
    selectFromHash();
  };
  var renderMenu = function (services) {
    tabsEl.innerHTML = services.map(function (c, i) {
      return '<button role="tab" id="tab-' + i + '" data-key="' + keyOf(c.category) + '" aria-controls="panel-' + i +
        '" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '">' + esc(c.category) + "</button>";
    }).join("");
    menuEl.innerHTML = services.map(function (c, i) {
      var items = (c.items || []).map(function (it) {
        var p = String(it.price || "").trim();
        var price = p.toLowerCase() === "view menu"
          ? '<a class="pr book-link" href="' + esc(bookUrl) + '" target="_blank" rel="noopener">See price</a>'
          : '<span class="pr">' + esc(p) + "</span>";
        return "<li><span>" + esc(it.name) + "</span>" + price + "</li>";
      }).join("");
      return '<div class="panel" role="tabpanel" id="panel-' + i + '" aria-labelledby="tab-' + i + '"' + (i ? " hidden" : "") + ">" +
        '<h2 class="display">' + esc(c.category) + "</h2><ul>" + items + "</ul>" +
        '<div class="panel-foot"><span>We offer 52 services in total. The full menu with live prices is on Fresha.</span>' +
        '<a class="btn btn-black book-link" href="' + esc(bookUrl) + '" target="_blank" rel="noopener">Book now</a></div></div>';
    }).join("");
    wireTabs();
  };
  if (tabsEl) {
    wireTabs();
    window.addEventListener("hashchange", function () { if (selectFromHash()) tabsEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" }); });
  }

  /* ---------- Gallery: filters + lightbox ---------- */
  var catOf = function (label) {
    var n = String(label).toLowerCase();
    if (n.indexOf("lash") > -1) return "lashes";
    if (n.indexOf("brow") > -1 || n.indexOf("pmu") > -1) return "brows";
    if (n.indexOf("wax") > -1) return "waxing";
    return "more";
  };
  var shotHTML = function (p) {
    return '<figure class="shot" role="button" tabindex="0" data-cat="' + catOf(p.label) + '"><div class="frame"><img src="' + esc(p.image) +
      '" alt="' + esc(p.label) + ' by Maquillage Beauty" loading="lazy"></div><figcaption>' + esc(p.label) + "</figcaption></figure>";
  };
  var lb = $("#lightbox"), lbImg = lb && $("img", lb), lbCap = lb && $("p", lb), lbList = [], lbIdx = 0;
  var showLb = function (i) {
    lbIdx = (i + lbList.length) % lbList.length;
    var s = lbList[lbIdx], img = $("img", s);
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
    lbCap.textContent = $("figcaption", s).textContent;
  };
  var wireGallery = function () {
    $$(".shot").forEach(function (s) {
      var open = function () {
        lbList = $$(".shot").filter(function (x) { return !x.hidden && x.offsetParent !== null; });
        showLb(lbList.indexOf(s));
        if (!lb.open) lb.showModal();
      };
      s.addEventListener("click", open);
      s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
    });
  };
  if (lb) {
    $(".lb-close", lb).addEventListener("click", function () { lb.close(); });
    $(".lb-prev", lb).addEventListener("click", function () { showLb(lbIdx - 1); });
    $(".lb-next", lb).addEventListener("click", function () { showLb(lbIdx + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") showLb(lbIdx + 1);
      if (e.key === "ArrowLeft") showLb(lbIdx - 1);
    });
    wireGallery();
  }
  var filters = $("#filters");
  var applyFilter = function (f) {
    $$("#filters button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-filter") === f); });
    $$(".shot").forEach(function (s) { s.hidden = f !== "all" && s.getAttribute("data-cat") !== f; });
  };
  if (filters) $$("#filters button").forEach(function (b) {
    b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); });
  });

  /* ---------- Hours: highlight today (Trinidad time) ---------- */
  var markToday = function () {
    var today = new Date().toLocaleDateString("en-US", { weekday: "long", timeZone: "America/Port_of_Spain" });
    $$(".hours-row").forEach(function (r) {
      r.classList.toggle("today", r.firstElementChild && r.firstElementChild.textContent.trim() === today);
    });
  };
  markToday();

  /* ---------- Editable content from content.json (Pages CMS) ---------- */
  if (!window.fetch) return;
  fetch("content.json", { cache: "no-store" })
    .then(function (r) { if (!r.ok) throw new Error("no content"); return r.json(); })
    .then(function (data) {
      if (data.booking_url) bookUrl = data.booking_url;

      if (data.hero) {
        var h = data.hero;
        $$("[data-tag='1']").forEach(function (el) { if (h.tagline_line1) el.textContent = h.tagline_line1; });
        $$("[data-tag='2']").forEach(function (el) { if (h.tagline_line2) el.textContent = h.tagline_line2; });
        setText("hero-sub", h.subheading);
        setText("stat-rating", h.rating);
        setText("stat-reviews", h.reviews);
      }

      setText("services-intro", data.services_intro);
      if (tabsEl && Array.isArray(data.services) && data.services.length) renderMenu(data.services);

      var grid = $("#pf-grid");
      if (grid && Array.isArray(data.portfolio) && data.portfolio.length) {
        var limit = +grid.getAttribute("data-limit") || data.portfolio.length;
        var fallbacks = $$("img", grid).map(function (i) { return i.src; });
        grid.innerHTML = data.portfolio.slice(0, limit).map(shotHTML).join("");
        $$("img", grid).forEach(function (img, i) {
          img.addEventListener("error", function () {
            if (fallbacks[i] && img.src !== fallbacks[i]) img.src = fallbacks[i];
            else img.closest(".shot").remove();
          });
        });
        if (lb) wireGallery();
        var pressed = filters && $("#filters button[aria-pressed='true']");
        if (pressed) applyFilter(pressed.getAttribute("data-filter"));
      }

      if (data.about) {
        $$("[data-about='heading']").forEach(function (el) { if (data.about.heading) el.textContent = data.about.heading; });
        $$("[data-about='accent']").forEach(function (el) { if (data.about.heading_accent) el.textContent = data.about.heading_accent; });
        $$("[data-about='p1']").forEach(function (el) { if (data.about.paragraph1) el.textContent = data.about.paragraph1; });
        $$("[data-about='p2']").forEach(function (el) { if (data.about.paragraph2) el.textContent = data.about.paragraph2; });
      }

      var hours = $("#hours-rows");
      if (hours && Array.isArray(data.hours) && data.hours.length) {
        hours.innerHTML = data.hours.map(function (r) {
          var closed = String(r.time || "").trim().toLowerCase() === "closed";
          return '<div class="hours-row"><span>' + esc(r.day) + "</span><span" + (closed ? ' class="closed"' : "") + ">" + esc(r.time) + "</span></div>";
        }).join("");
        markToday();
      }
      $$("[data-loc]").forEach(function (el) { if (data.location_note) el.textContent = data.location_note; });

      $$(".book-link").forEach(function (a) { a.href = bookUrl; });
    })
    .catch(function () { /* opened without content.json: the built-in content stays */ });
})();
