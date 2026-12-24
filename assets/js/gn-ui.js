/* =====================================================================
   GRADE NEXT — shared UI helpers (hyperscript, header, student switcher)
   ===================================================================== */
(function (w) {
  "use strict";

  function h(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") e.className = attrs[k];
      else if (k === "html") e.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on" && typeof attrs[k] === "function") e.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) {
      if (c == null || c === false) return;
      e.appendChild(typeof c === "string" || typeof c === "number" ? document.createTextNode(String(c)) : c);
    });
    return e;
  }

  function shade(hex, amt) {
    if (!hex || hex[0] !== "#") return hex || "#4c97ff";
    var n = parseInt(hex.slice(1), 16), r = (n >> 16) + amt, g = ((n >> 8) & 255) + amt, b = (n & 255) + amt;
    r = Math.max(0, Math.min(255, r)); g = Math.max(0, Math.min(255, g)); b = Math.max(0, Math.min(255, b));
    return "#" + (0x1000000 + r * 0x10000 + g * 0x100 + b).toString(16).slice(1);
  }

  function bar(pct, color) {
    return h("div", { class: "bar" }, [
      h("div", { class: "bar-fill", style: "width:" + Math.max(0, Math.min(100, pct)) + "%" +
        (color ? ";background:" + color : "") })
    ]);
  }

  function ring(pct, color, label) {
    var size = 92, r = 38, c = 2 * Math.PI * r, off = c * (1 - Math.max(0, Math.min(100, pct)) / 100);
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + size + " " + size);
    svg.setAttribute("class", "gn-ring");
    function circ(stroke, dash, dashoff, cls) {
      var el = document.createElementNS(ns, "circle");
      el.setAttribute("cx", size / 2); el.setAttribute("cy", size / 2); el.setAttribute("r", r);
      el.setAttribute("fill", "none"); el.setAttribute("stroke", stroke);
      el.setAttribute("stroke-width", "9"); el.setAttribute("stroke-linecap", "round");
      if (dash) { el.setAttribute("stroke-dasharray", dash); el.setAttribute("stroke-dashoffset", dashoff); }
      if (cls) el.setAttribute("class", cls);
      return el;
    }
    svg.appendChild(circ("var(--line)"));
    svg.appendChild(circ(color || "#4c97ff", c, off, "gn-ring-fg"));
    return h("div", { class: "gn-ringwrap" }, [svg,
      h("div", { class: "gn-ringtxt" }, [h("b", {}, [pct + "%"]), label ? h("span", {}, [label]) : null])]);
  }

  /* ---- brand mark + the full platform name, exactly as specified ---- */
  var marks = 0;
  function logoEl() {
    var mark = w.GNP.logo("m" + (++marks));
    return h("span", { class: "gn-brandline" }, [
      h("span", { class: "gn-markwrap", html: mark }),
      h("span", { class: "gn-brandtxt" }, [
        h("span", { class: "gn-brand-main" }, ["Scratch Academy"]),
        h("span", { class: "gn-brand-by" }, ["by GradeNext"])
      ])
    ]);
  }

  /* ---- header shared by every page ---- */
  function header(activeKey) {
    var nav = [
      ["index.html", "🏠 Home", "home"],
      ["curriculum.html", "📚 Curriculum", "curriculum"],
      ["puzzles.html", "🧩 Puzzles", "puzzles"],
      ["flashcards.html", "🃏 Cards", "cards"],
      ["blocklab.html", "🧪 Block Lab", "blocklab"],
      ["projects.html", "🚀 Projects", "projects"],
      ["report.html", "📊 Reports", "report"]
    ];
    initPaletteOnce();
    return h("header", { class: "c-head" }, [
      h("a", { class: "c-brand", href: "index.html" }, [logoEl()]),
      h("nav", { class: "c-nav" }, nav.map(function (n) {
        return h("a", { class: "c-navbtn" + (n[2] === activeKey ? " active" : ""), href: n[0], "data-k": n[2] }, [n[1]]);
      }).concat([moreBtn(activeKey)])),
      h("div", { class: "head-right" }, [
        themeBtn(),
        h("button", { class: "search-btn", title: "Search (Ctrl+K)", onclick: openPalette }, ["🔍"]),
        h("div", { class: "more-links" }, [h("a", { href: "blocklab.html" }, ["🧪 Block Lab"]), h("a", { href: "report.html" }, ["📊 Reports"])]),
        levelSwitch(), roleSwitch(), studentSwitcher()
      ])
    ]);
  }

  /* ---- phones: five buttons at the bottom, everything else under More ---- */
  function moreBtn(activeKey) {
    var b = h("button", { class: "c-navbtn c-more" + (/blocklab|report/.test(activeKey || "") ? " active" : ""), "aria-expanded": "false",
      html: '<span class="gi sp">' + w.GNP.ui("more") + "</span>More", onclick: function (e) {
        e.stopPropagation();
        var on = b.closest(".c-head").classList.toggle("more"); b.setAttribute("aria-expanded", on);
        if (on) setTimeout(function () { document.addEventListener("click", function off(ev) {
          if (ev.target.closest && ev.target.closest(".head-right")) { document.addEventListener("click", off, { once: true }); return; }
          var hd = document.querySelector(".c-head.more"); if (hd) hd.classList.remove("more"); }, { once: true }); });
      } });
    return b;
  }

  /* ---- one-tap light / dark switch; no reload needed ---- */
  function themeBtn() {
    var GN = w.GN;
    function icon(t) { return t === "dark" ? "☀️" : "🌙"; }
    function tip(t) { return t === "dark" ? "Switch to light theme" : "Switch to dark theme"; }
    var cur = GN.theme();
    var btn = h("button", { class: "theme-btn", title: tip(cur), "aria-label": tip(cur) }, [icon(cur)]);
    btn.addEventListener("click", function () {
      var next = GN.setTheme(GN.theme() === "dark" ? "light" : "dark");
      btn.textContent = icon(next);
      btn.title = tip(next);
      btn.setAttribute("aria-label", tip(next));
    });
    return btn;
  }

  /* ---- Level 1 / Level 2: the platform is split into two parts ----
     Students are pinned to their assigned level; the other side of the
     switch shows a lock. Tutors switch freely. */
  function levelSwitch() {
    var GN = w.GN, lv = GN.level(), pinned = !GN.isTutor();
    function btn(n, label) {
      var locked = pinned && lv !== n;
      return h("button", {
        class: "lv-btn" + (lv === n ? " on" : "") + (locked ? " locked" : ""),
        title: locked ? "Locked — your tutor moves you up when you're ready"
             : n === 1 ? "Level 1 — Foundations (sessions 1–50)"
                       : "Level 2 — Logic, Data & Game Engineering (sessions 1–50)",
        onclick: function () {
          if (lv === n) return;
          if (locked) {
            tell("Level " + n + " is locked", "You're a Level " + lv + " student. Your tutor moves you up when you're ready!");
            return;
          }
          GN.setLevel(n); location.reload();
        }
      }, [locked ? "🔒 " + label : label]);
    }
    return h("div", { class: "level-switch", role: "group", "aria-label": "Level" }, [
      btn(1, "Level 1"), btn(2, "Level 2")
    ]);
  }

  /* ---- global Tutor / Student switch (applies to every page) ---- */
  function roleSwitch() {
    var GN = w.GN, role = GN.role();
    function btn(r, label) {
      return h("button", {
        class: "role-btn" + (role === r ? " on " + r : ""),
        title: r === "tutor" ? "Tutor Mode — needs the tutor PIN. Solutions, answers and teaching notes become visible."
                             : "Student Mode — solutions hidden",
        onclick: function () {
          if (role === r) return;
          if (r === "tutor") {
            ask({ title: "Tutor PIN", text: "Enter the PIN to open Tutor Mode.", pin: true }).then(function (p) {
              if (p === null) return;
              if (!GN.checkPin(p)) { tell("That PIN isn't right", "Tutor Mode stays locked."); return; }
              GN.setRole(r); location.reload();
            });
            return;
          }
          GN.setRole(r); location.reload();
        }
      }, [label]);
    }
    return h("div", { class: "role-switch", role: "group", "aria-label": "Mode" }, [
      btn("student", "🧒 Student"), btn("tutor", "👩‍🏫 Tutor")
    ]);
  }

  /* Learn, Recall Test, Warm-up, Build, Boss build */
  function journey(S, active, extra) {
    var st = GN.stages(S.id);
    var steps = [
      { key: "learn", label: "Learn", icon: "📖", href: "learn.html?s=" + S.id, done: st.learn },
      { key: "quiz", label: "Recall Test", icon: "🧠", href: "quiz.html?s=" + S.id, done: st.quiz }
    ];
    if (S.content) steps.push({ key: "apply", label: S.tough ? "Warm-up" : "Build it", icon: "🛠", href: S.content.href, done: st.apply });
    if (S.tough) steps.push({ key: "tough", label: "Build", icon: "🎮", href: S.tough.href, done: st.tough });
    if (S.boss) steps.push({ key: "boss", label: "Boss build", icon: "🏆", href: S.boss.href, done: st.boss });
    return h("div", { class: "journey no-print j" + steps.length }, steps.map(function (s, i) {
      return h("a", { class: "jstep" + (s.key === active ? " on" : "") + (s.done ? " done" : ""), href: s.href }, [
        h("span", { class: "jn" }, [s.done ? "✓" : String(i + 1)]),
        h("span", { class: "jlabel" }, [s.icon + " " + s.label]),
        i < steps.length - 1 ? h("span", { class: "jarrow" }, ["→"]) : null
      ]);
    }).concat(extra || []));
  }
  /* the picture of a build, cut from its sheet */
  function cover(c, cls) {
    var m = c && /^(L\d)S\d+([ETB])$/.exec(c.ref || "");
    if (!m) return null;
    var k = m[1] + m[2], rows = (w.GN_PLATFORM.coverRows || {})[k] || 1, x = c.cover % 10, y = Math.floor(c.cover / 10);
    return h("span", { class: "cov " + (cls || ""), role: "img", "aria-label": c.title, style: "background-image:url(assets/library/covers-" + k + ".webp);background-size:1000% " + rows * 100 + "%;background-position:" + x / 9 * 100 + "% " + (rows > 1 ? y / (rows - 1) * 100 : 0) + "%" });
  }

  /* A banner making the current mode obvious, used on pages that gate content. */
  function modeBanner() {
    var GN = w.GN;
    if (GN.isTutor()) {
      return h("div", { class: "mode-banner tutor no-print" }, [
        h("b", {}, ["👩‍🏫 Tutor Mode"]),
        " · answers are visible",
        h("button", { class: "linkish", onclick: function () { GN.setRole("student"); location.reload(); } }, ["Switch to Student"])
      ]);
    }
    return h("div", { class: "mode-banner student no-print" }, [
      h("b", {}, ["🧒 Student Mode"]), " · solutions are hidden"
    ]);
  }

  /* ---- student switcher (drives all progress) ----
     Adding and switching students is a TUTOR task. A student never sees
     account management — at most, their own name. */
  function studentSwitcher() {
    var GN = w.GN;
    var list = GN.students(), active = GN.active();
    var wrap = h("div", { class: "gn-switch" });

    if (!GN.isTutor()) {
      if (active && active.name !== "My progress") wrap.appendChild(h("span", { class: "gn-whoami" }, ["👋 " + active.name]));
      return wrap;
    }

    if (!list.length) {
      wrap.appendChild(h("button", { class: "btn primary sm", onclick: function () { addStudentFlow(); } },
        ["＋ Add student"]));
      return wrap;
    }
    var sel = h("select", { class: "gn-select", title: "Active student",
      onchange: function () {
        if (sel.value === "__add") { addStudentFlow(); return; }
        GN.setActive(sel.value);
        // land the tutor on the chosen student's level
        var chosen = GN.students().filter(function (s) { return s.id === sel.value; })[0];
        if (chosen) GN.setLevel(chosen.level);
        location.reload();
      } });
    list.forEach(function (s) {
      var o = h("option", { value: s.id }, [s.name + " · L" + s.level]);
      if (active && s.id === active.id) o.selected = true;
      sel.appendChild(o);
    });
    sel.appendChild(h("option", { value: "__add" }, ["＋ Add student…"]));
    wrap.appendChild(sel);
    return wrap;
  }

  function addStudentFlow() {
    ask({ title: "Add a student", place: "First name", choices: [["1", "Level 1"], ["2", "Level 2"]], yes: "Add" }).then(function (r) {
      if (r === null) { var s = document.querySelector(".gn-select"); if (s && s.value === "__add") location.reload(); return; }
      var st = w.GN.addStudent(r.value || "New student", r.choice === "2" ? 2 : 1);
      w.GN.setActive(st.id);
      location.reload();
    });
  }

  /* ---- small windows that match the site (in place of the browser's grey boxes) ----
     ask({ title, text, value, place, pin, choices, yes, no, plain }) -> Promise: what was typed, true, or null */
  function ask(o) {
    return new Promise(function (done) {
      var pick = o.choices ? o.choices[0][0] : null, input = null;
      var typed = !o.plain;
      if (typed) input = h("input", { class: "ask-in" + (o.pin ? " pin" : ""), type: o.pin ? "password" : "text", inputmode: o.pin ? "numeric" : null,
        autocomplete: "off", maxlength: o.pin ? "6" : "40", placeholder: o.place || "", "aria-label": o.title });
      if (input && o.value) input.value = o.value;
      var row = o.choices ? h("div", { class: "ask-pick" }, o.choices.map(function (c, i) {
        return h("button", { type: "button", class: i ? "" : "on", onclick: function (e) { pick = c[0]; [].forEach.call(row.children, function (x) { x.classList.toggle("on", x === e.currentTarget); }); } }, [c[1]]);
      })) : null;
      var box = h("form", { class: "ask-box", role: "dialog", "aria-modal": "true", "aria-label": o.title, onsubmit: function (e) { e.preventDefault(); end(input ? (o.choices ? { value: input.value.trim(), choice: pick } : input.value.trim()) : true); } }, [
        h("h2", {}, [o.title]), o.text ? h("p", {}, [o.text]) : null, input, row,
        h("div", { class: "ask-go" }, [o.only ? null : h("button", { type: "button", class: "btn ghost", onclick: function () { end(null); } }, [o.no || "Cancel"]),
          h("button", { class: "btn primary" }, [o.yes || "OK"])])]);
      var ov = h("div", { class: "ask", onclick: function (e) { if (e.target === ov) end(null); } }, [box]);
      function key(e) { if (e.key === "Escape") { e.preventDefault(); end(null); } }
      function end(v) { document.removeEventListener("keydown", key, true); ov.classList.add("bye"); setTimeout(function () { ov.remove(); }, 180); done(v); }
      document.addEventListener("keydown", key, true);
      document.body.appendChild(ov); (input || box.querySelector(".primary")).focus();
    });
  }
  function tell(title, text) { return ask({ title: title, text: text, plain: true, only: true }); }

  function footer() {
    return h("footer", { class: "c-foot" }, [
      h("p", {}, ["Scratch Academy by GradeNext · 100 sessions across 2 levels · ",
        h("a", { href: "attribution.html" }, ["Attribution & licenses"])])
    ]);
  }

  /* the screen a student sees when a link points into the other level */
  function lockedHTML(wantLv, myLv) {
    return '<div style="padding:70px 20px;text-align:center">' +
      '<div style="font-size:46px">🔒</div>' +
      '<h1 style="font-size:22px;margin:12px 0 6px">This is a Level ' + wantLv + ' session</h1>' +
      '<p style="color:var(--ink-faint);max-width:420px;margin:0 auto 18px">You\'re a Level ' + myLv +
      ' student — your tutor unlocks the other level when you\'re ready.</p>' +
      '<a class="btn primary" href="curriculum.html">← Back to my level</a></div>';
  }

  function emptyState(msg, ctaLabel, ctaFn) {
    return h("div", { class: "gn-empty" }, [
      h("div", { class: "gn-empty-emoji" }, ["🎈"]),
      h("p", {}, [msg]),
      ctaLabel ? h("button", { class: "btn primary", onclick: ctaFn }, [ctaLabel]) : null
    ]);
  }

  /* ---- command palette: search sessions, blocks and projects (Ctrl+K) ---- */
  var paletteReady = false;
  function initPaletteOnce() {
    if (paletteReady) return;
    paletteReady = true;
    document.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
        e.preventDefault(); openPalette();
      }
    });
  }
  /* Students search ONLY their assigned level — sessions, blocks and
     projects from the other level never appear. Tutors search everything. */
  function paletteItems() {
    var items = [], P = w.GN_PLATFORM, R = w.GN_RPI, GN = w.GN;
    var tutor = GN.isTutor(), LV = GN.level();
    if (P && P.order) P.order.forEach(function (id) {
      var s = P.sessions[id];
      if (!tutor && s.level !== LV) return;
      items.push({ t: "Session", label: "L" + s.level + " S" + s.n + " · " + s.title,
                   sub: s.concept, href: "learn.html?s=" + id });
    });
    if (P && P.blocks) Object.keys(P.blocks).forEach(function (k) {
      var b = P.blocks[k];
      if (!tutor && b.sessions && b.sessions.length && !b.sessions.some(function (sid) {
        return P.sessions[sid] && P.sessions[sid].level === LV; })) return;
      items.push({ t: "Block", label: k, sub: b.category,
                   href: "blocklab.html?q=" + encodeURIComponent(k) });
    });
    if (P) P.order.forEach(function (sid) {
      var s = P.sessions[sid]; if (!tutor && s.level !== LV) return;
      [s.content, s.tough, s.boss].forEach(function (c) { if (c && c.story) items.push({ t: "Build", label: c.title, sub: "L" + s.level + " S" + s.n + " · " + c.difficulty, href: c.href }); });
    });
    if (R && R.projects) {
      var projLv = (P && P.projectLevels) || {};
      Object.keys(R.projects).forEach(function (k) {
        if (!tutor && (projLv[k] || 2) !== LV) return;
        var p = R.projects[k];
        items.push({ t: "Project", label: p.title, sub: p.concept, href: "projects.html#/p/" + k });
      });
    }
    return items;
  }
  function openPalette() {
    if (document.querySelector(".cmdk")) return;
    var items = paletteItems();
    if (!items.length) return;
    var sel = 0, shown = [];
    var input = h("input", { class: "cmdk-input", type: "text",
      placeholder: "Search sessions, blocks and projects…" });
    var list = h("div", { class: "cmdk-list" });
    var box = h("div", { class: "cmdk-box" }, [input, list,
      h("div", { class: "cmdk-hint" }, ["↑↓ choose · Enter open · Esc close"])]);
    var ov = h("div", { class: "cmdk", onclick: function (e) { if (e.target === ov) close(); } }, [box]);
    function close() { document.removeEventListener("keydown", onKey, true); ov.remove(); }
    function draw() {
      var q = input.value.trim().toLowerCase();
      shown = items.filter(function (it) {
        return !q || (it.label + " " + it.sub + " " + it.t).toLowerCase().indexOf(q) >= 0;
      }).slice(0, 12);
      if (sel >= shown.length) sel = Math.max(0, shown.length - 1);
      list.innerHTML = "";
      shown.forEach(function (it, i) {
        list.appendChild(h("a", { class: "cmdk-item" + (i === sel ? " sel" : ""), href: it.href,
          onclick: close }, [
          h("span", { class: "cmdk-tag t-" + it.t.toLowerCase() }, [it.t]),
          h("span", { class: "cmdk-label" }, [it.label]),
          h("span", { class: "cmdk-sub" }, [it.sub])
        ]));
      });
      if (!shown.length) list.appendChild(h("div", { class: "cmdk-none" }, ["Nothing matches."]));
    }
    function onKey(e) {
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowDown") { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); draw(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); sel = Math.max(sel - 1, 0); draw(); }
      else if (e.key === "Enter" && shown[sel]) { e.preventDefault(); location.href = shown[sel].href; close(); }
    }
    input.addEventListener("input", function () { sel = 0; draw(); });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(ov);
    input.focus(); draw();
  }

  /* ---- confetti celebration (no dependencies) ---- */
  function confetti() {
    var c = document.createElement("canvas");
    c.className = "gn-confetti";
    c.width = innerWidth; c.height = innerHeight;
    document.body.appendChild(c);
    var x = c.getContext("2d");
    var colors = ["#703D84", "#F5007E", "#7F5DF9", "#FF6AC6", "#FBDD80", "#89E6D5", "#9ECCFA"];
    var bits = [];
    for (var i = 0; i < 140; i++) bits.push({
      x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5,
      w: 6 + Math.random() * 6, s: 2 + Math.random() * 3.5,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.25,
      col: colors[i % colors.length]
    });
    var t0 = Date.now();
    (function tick() {
      x.clearRect(0, 0, c.width, c.height);
      bits.forEach(function (b) {
        b.y += b.s; b.x += Math.sin(b.y / 28) * 1.4; b.r += b.vr;
        x.save(); x.translate(b.x, b.y); x.rotate(b.r);
        x.fillStyle = b.col; x.fillRect(-b.w / 2, -b.w / 4, b.w, b.w / 2); x.restore();
      });
      if (Date.now() - t0 < 2600) requestAnimationFrame(tick); else c.remove();
    })();
  }

  /* ---- achievements panel, shared by dashboard and report ---- */
  function badgesPanel(P) {
    var GN = w.GN;
    var list = GN.achievements(P);
    var earned = list.filter(function (b) { return b.earned; }).length;
    return h("section", { class: "panel" }, [
      h("h2", { class: "panel-h" }, ["🏅 Achievements — " + earned + " of " + list.length]),
      h("div", { class: "badge-grid" }, list.map(function (b) {
        return h("div", { class: "badge" + (b.earned ? " earned" : ""), title: b.desc }, [
          h("span", { class: "badge-emoji" }, [b.emoji]),
          h("span", { class: "badge-name" }, [b.name]),
          h("span", { class: "badge-desc" }, [b.desc])
        ]);
      }))
    ]);
  }

  w.GNUI = { h: h, journey: journey, cover: cover, shade: shade, bar: bar, ring: ring, header: header, footer: footer,
             studentSwitcher: studentSwitcher, addStudentFlow: addStudentFlow, emptyState: emptyState,
             roleSwitch: roleSwitch, modeBanner: modeBanner, logoEl: logoEl, levelSwitch: levelSwitch,
             lockedHTML: lockedHTML,
             ask: ask, tell: tell, openPalette: openPalette, confetti: confetti, badgesPanel: badgesPanel };
})(window);
