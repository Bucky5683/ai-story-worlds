/* content.js의 내용을 화면으로 그리는 공통 기능. 새 작품을 만들 때 이 파일은 고치지 않습니다. */
(function () {
  "use strict";
  const W = window.WORLD;
  const root = document.getElementById("world");
  if (!W || !root) { if (root) root.textContent = "content.js를 불러오지 못했습니다. 파일 이름과 문법을 확인하세요."; return; }

  const h = (tag, attrs, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (v == null || v === false) continue;
      if (k === "style") for (const [p, x] of Object.entries(v)) { if (x) e.style.setProperty(p, x); }
      else if (k.startsWith("on")) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? "" : v);
    }
    kids.flat().forEach(c => { if (c != null && c !== false) e.append(c); });
    return e;
  };

  /* 이미지: 확장자 없이 이름만 적으면 webp, png, jpg 순서로 찾습니다. */
  const EXT = ["webp", "png", "jpg"];
  const missing = new Set();
  function picture(cls, name, alt) {
    const box = h("div", { class: cls, "data-label": alt ? alt + " 이미지 준비 중" : "이미지 준비 중", "data-empty": true });
    if (!name || missing.has(name)) return box;
    const list = /\.\w+$/.test(name) ? [name] : EXT.map(x => name + "." + x);
    const img = h("img", { alt: alt || "" });
    img.decoding = "async";
    let i = 0;
    img.onload = () => { box.removeAttribute("data-empty"); box.prepend(img); };
    img.onerror = () => { if (++i < list.length) img.src = "images/" + list[i]; else missing.add(name); };
    img.src = "images/" + list[0];
    return box;
  }

  const people = W.characters ? W.characters.list : [];
  const byId = id => people.find(p => p.id === id);
  const paras = t => [].concat(t || []).map(x => h("p", {}, x));

  /* 성장 단계: 글자만 적으면 막대로, 자세한 내용을 적으면 눌러서 보는 막대로 그립니다. */
  function stages(b) {
    if (typeof b.stages[0] === "string") return h("ol", { class: "stages" }, b.stages.map(x => h("li", {}, x)));
    const panel = h("div", { class: "stage-panel", id: "stage-panel", "aria-live": "polite" });
    const btns = b.stages.map((x, i) => h("button", { type: "button", "aria-pressed": "false", "aria-controls": "stage-panel", onclick: () => open(i) }, x.name));
    const items = btns.map(x => h("li", {}, x));
    const seen = new Set();   // 한 번 연 스포일러는 다른 단계를 보고 와도 열려 있습니다.
    function quote(x) {
      if (!x.quote) return null;
      const line = h("blockquote", { tabindex: "-1" }, x.quote);
      if (!x.spoiler || seen.has(x)) return line;
      const cover = h("button", { type: "button", class: "spoiler", onclick: () => { seen.add(x); cover.replaceWith(line); line.focus(); } },
        h("b", {}, "스포일러"), " 눌러서 대사 보기");
      return cover;
    }
    function open(n) {
      const x = b.stages[n];
      btns.forEach((e, i) => e.setAttribute("aria-pressed", String(i === n)));
      items.forEach((e, i) => e.classList.toggle("reached", i <= n));
      panel.replaceChildren(h("div", {}, h("h4", {}, x.name), quote(x),
        h("dl", {}, x.rows.map(([k, v]) => h("div", {}, h("dt", {}, k), h("dd", {}, v))))));
    }
    open(0);
    return h("div", {}, b.stagesNote && h("p", { class: "stages-note" }, b.stagesNote), h("ol", { class: "stages pick" }, items), panel, b.stagesFoot && h("p", { class: "hint" }, b.stagesFoot));
  }

  /* 장소 지도: 지도 그림 위의 이름표를 누르면 옆에 그 장소가 나옵니다. 지도는 여러 장을 둘 수 있습니다. */
  function placeMap(s, card) {
    const views = s.map.views, place = n => s.list.find(p => p.name === n);
    const board = h("div", { class: "board" }), info = h("div", { class: "map-info", "aria-live": "polite" });
    const tabs = views.map((v, i) => h("button", { type: "button", "aria-pressed": "false", onclick: () => view(i) }, v.name));
    let pins = [];
    const pick = name => {
      pins.forEach(([p, e]) => { if (p.place) e.setAttribute("aria-pressed", String(p.place === name)); });
      if (place(name)) info.replaceChildren(card(place(name)));
    };
    const view = (i, focus) => {
      const v = views[i];
      tabs.forEach((t, k) => t.setAttribute("aria-pressed", String(k === i)));
      pins = v.pins.map(p => [p, v.directory ? h("button", { type: "button", class: "zone", "aria-pressed": "false", onclick: () => pick(p.place) }, h("b", {}, p.label || p.place), h("span", {}, p.note)) : p.plain ? h("span", { class: "map-label", style: { left: p.x + "%", top: p.y + "%" } }, p.label) : h("button", {
        type: "button", class: "pin" + (p.view != null ? " go" : "") + (p.below ? " below" : ""), style: { left: p.x + "%", top: p.y + "%" },
        "aria-pressed": p.place ? "false" : null,
        onclick: () => p.view != null ? view(p.view, true) : pick(p.place)
      }, p.label || p.place, p.view != null && h("small", {}, "확대해서 보기"))]);
      board.classList.toggle("directory", !!v.directory);
      board.replaceChildren(...(v.directory ? [h("p", { class: "sign" }, v.directory)] : [h("img", { src: "images/" + v.image, alt: v.alt })]), ...pins.map(p => p[1]));
      pick(v.start);
      if (focus) tabs[i].focus({ preventScroll: true });
    };
    view(0);
    return h("div", { class: "atlas" }, h("div", {}, views.length > 1 && h("div", { class: "map-tabs" }, tabs), board,
      s.map.note && h("p", { class: "hint" }, s.map.note)), info);
  }

  const draw = {
    about: s => h("div", { class: "prose" }, paras(s.text)),

    you: s => h("div", { class: "split" }, s.columns.map(c =>
      h("div", {}, h("h3", {}, c.title), h("ul", {}, c.items.map(x => h("li", {}, x)))))),

    places: s => {
      const card = p => h("article", { class: "place" }, picture("pic", p.image, p.name), h("h3", {}, p.name), h("p", {}, p.text), p.more && h("div", { class: "place-more" }, picture("pic", p.more.image, p.more.label), h("p", { class: "hint" }, p.more.label)));
      return s.map ? placeMap(s, card) : h("div", { class: "places" }, s.list.map(card));
    },

    /* 세력처럼 이름, 대표, 설명이 나란히 가는 목록 */
    world: s => h("div", {}, h("div", { class: "prose" }, paras(s.text)),
      s.timeline && h("ol", { class: "timeline" }, s.timeline.map(([k, v]) => h("li", {}, h("b", {}, k), h("span", {}, v)))), h("dl", { class: "groups" }, (s.groups || []).map(g =>
      h("div", {}, h("dt", {}, g.name), h("dd", {}, h("b", {}, g.who), h("p", {}, g.text)))))),

    /* 적이나 괴물처럼 그림, 등급, 설명이 함께 가는 도감 */
    outside: s => h("div", {}, s.scenes && h("div", { class: "vista" }, s.scenes.map(x => picture("pic", x.image, x.alt))),
      h("div", { class: "prose" }, paras(s.text)),
      h("ul", { class: "threats" }, s.list.map(x => h("li", {}, picture("pic", x.image, x.name),
        h("div", {}, h("h3", {}, x.name), h("p", { class: "level" }, x.level), h("p", {}, x.text))))),
      s.note && h("p", { class: "hint" }, s.note)),

    /* 대사를 누르면 판정이 나오는 체험. verdict에는 verdicts에 적은 이름을 씁니다. */
    truth: s => h("ol", { class: "truths" }, s.lines.map(l => {
      const v = s.verdicts[l.verdict];
      const out = h("div", { class: "verdict", "aria-live": "polite" });
      const btn = h("button", { type: "button", onclick: () => {
        out.style.setProperty("--v", v.color);
        out.replaceChildren(h("b", {}, v.label), h("p", {}, l.note));
        out.classList.add("on"); btn.remove(); out.tabIndex = -1; out.focus({ preventScroll: true });
      } }, s.button);
      return h("li", {}, h("p", { class: "who" }, l.who), h("blockquote", {}, l.text), btn, out);
    })),

    characters: s => {
      const box = h("div");
      const panel = h("div", { id: "profile-panel", "aria-live": "polite" });
      const btns = {};
      const open = (id, move) => {
        const same = btns[id].getAttribute("aria-expanded") === "true";
        Object.values(btns).forEach(b => b.setAttribute("aria-expanded", "false"));
        panel.replaceChildren();
        if (same) return;
        btns[id].setAttribute("aria-expanded", "true");
        const p = byId(id);
        const q = p.quote || {};
        panel.append(h("article", { class: "profile", style: { "--cloth": p.color, "--spine-text": p.textColor } },
          picture("pic", p.image, p.name),
          h("div", { class: "in" },
            h("h3", {}, p.name), h("p", { class: "role" }, p.role),
            q.text && h("blockquote", { lang: q.lang }, q.text, q.translation && h("small", { lang: "ko" }, q.translation)),
            paras(p.text),
            h("dl", { class: "facts" }, (p.facts || []).flatMap(([k, v]) => [h("dt", {}, k), h("dd", {}, v)]))),
          p.scenes && h("ul", { class: "scenes" + (s.scenes === "tall" ? " tall" : "") }, p.scenes.map(x => h("li", {}, picture("pic", x.image, p.name + ", " + x.label), h("span", {}, x.label)))),
          p.board && h("figure", { class: "sheet" },
            h("a", { href: "images/" + p.board, target: "_blank", rel: "noopener" }, h("img", { src: "images/" + p.board, alt: p.name + " 디자인보드", width: 1620, height: 1080 })),
            h("figcaption", {}, "디자인보드를 누르면 크게 볼 수 있습니다."))));
        if (move) panel.scrollIntoView({ block: "nearest" });
      };
      const shelf = h("div", { class: s.layout === "cards" ? "cards" : "shelf" }, people.map(p =>
        btns[p.id] = h("button", {
          type: "button", class: "spine" + (p.apart ? " apart" : ""), "aria-expanded": "false", "aria-controls": "profile-panel",
          "aria-label": p.name + ", " + p.role + ". 프로필 보기",
          style: { "--cloth": p.color, "--focus": p.focus, "--spine-text": p.textColor }, onclick: () => open(p.id, true)
        }, picture("face", p.image, ""), h("span", { class: "bands" }), h("span", { class: "name" }, p.name))));
      /* 인물이 한 명이면 고르는 카드 없이 프로필을 바로 보여줍니다. */
      if (people.length === 1) { open(people[0].id); box.append(panel); return box; }
      box.append(shelf, h("p", { class: "hint" }, s.hint), panel);
      return box;
    },

    relations: s => {
      const C = [50, 44], main = people.filter(p => !p.apart), extra = people.filter(p => p.apart), pos = {};
      const order = s.order ? s.order.map(byId) : main;
      order.forEach((p, i) => {
        const a = ((order.length % 2 ? -90 : -135) + 360 / order.length * i) * Math.PI / 180;
        pos[p.id] = [Math.max(-2, Math.min(102, C[0] + 70 * Math.cos(a))), C[1] + 46 * Math.sin(a)];
      });
      extra.forEach((p, i) => { pos[p.id] = [extra.length > 2 ? 100 / extra.length * (i + .5) : 100 / (extra.length + 1) * (i + 1), 94]; });
      const NS = "http://www.w3.org/2000/svg";
      const svg = document.createElementNS(NS, "svg");
      svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none"); svg.setAttribute("aria-hidden", "true");
      const path = (a, b, cls, bend) => {
        const e = document.createElementNS(NS, "path");
        const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1];
        e.setAttribute("d", `M${a} Q${mx - dy * bend},${my + dx * bend} ${b}`);
        e.setAttribute("class", cls); svg.append(e); return e;
      };
      const lines = people.map(p => ({ ids: [p.id], el: path(C, pos[p.id], p.apart ? "tie dash" : "tie", 0) }));
      const peers = s.pairs.map(r => {
        const diagonal = Math.hypot(pos[r.a][0] - pos[r.b][0], pos[r.a][1] - pos[r.b][1]) > 80;
        return { ids: [r.a, r.b], el: path(pos[r.a], pos[r.b], "peer", diagonal ? .28 : 0) };
      });
      const list = h("div", { class: "ties", "aria-live": "polite" });
      const nodes = {};
      const row = (who, t) => h("li", {}, h("b", {}, who), h("span", {}, t));
      const pick = id => {
        const on = id && nodes[id].getAttribute("aria-pressed") !== "true" ? id : null;
        Object.entries(nodes).forEach(([k, n]) => n.setAttribute("aria-pressed", String(k === on)));
        lines.forEach(l => l.el.classList.toggle("off", !!on && !l.ids.includes(on)));
        peers.forEach(l => l.el.classList.toggle("on", !!on && l.ids.includes(on)));
        list.replaceChildren(...(on
          ? [h("h3", {}, byId(on).name), h("ul", {}, row(s.center, byId(on).tie),
              s.pairs.filter(r => r.a === on || r.b === on).map(r => row(byId(r.a === on ? r.b : r.a).name, r.text)))]
          : [h("h3", {}, s.overviewTitle), h("ul", {}, people.map(p => row(p.name, p.tie)))]));
      };
      const at = (e, p) => { e.style.left = 12 + p[0] * .76 + "%"; e.style.top = 6 + p[1] * .88 + "%"; return e; };
      svg.setAttribute("style", "left:12%;top:6%;width:76%;height:88%;overflow:visible");
      const map = h("div", { class: "map" }, svg, at(h("div", { class: "node center" }, s.center), C),
        people.map(p => at(nodes[p.id] = h("button", { type: "button", class: "node" + (p.apart ? " cand" : ""), "aria-pressed": "false", onclick: () => pick(p.id) },
          p.short || p.name, h("small", {}, p.tag)), pos[p.id])));
      pick(null);
      return h("div", {}, map, list);
    },

    guide: s => h("div", { class: "guide" }, s.blocks.map(b => h("div", { class: b.wide ? "wide" : null },
      h("h3", {}, b.title), paras(b.text),
      b.stages && stages(b),
      b.status && h("pre", { class: "status" }, b.status),
      b.commands && h("ul", { class: "cmds" }, b.commands.map(([k, v]) => h("li", {}, h("b", {}, k), h("span", {}, v)))))))
  };

  const play = () => W.playUrl
    ? h("a", { class: "play", href: W.playUrl }, "크랙에서 플레이하기")
    : h("p", { class: "play-wait" }, "크랙 공개를 준비하고 있습니다.");

  if (W.showPlaceholders === false) document.body.classList.add("no-placeholders");
  const shown = W.sections.filter(s => s.show !== false && W[s.id] && draw[s.id]);

  const hero = h("header", { class: "hero" + (W.hero.layout === "poster" ? " poster" : "") + (W.hero.imageSmall ? " has-small" : "") }, picture("art", W.hero.image, ""), W.hero.imageSmall && picture("art small", W.hero.imageSmall, ""),
    h("div", { class: "wrap hero-in" }, h("h1", {}, (W.hero.titleLines || [W.title]).flatMap((l, i) => i ? [h("br"), l] : [l])),
      h("div", { class: "hero-text" }, h("p", { class: "lead" }, W.hero.lead.flatMap((l, i) => i ? [h("br"), l] : [l])),
        W.hero.verdict && h("p", { class: "seal" }, W.hero.verdict), W.hero.sub && h("p", { class: "sub" }, W.hero.sub), play())));

  const links = {};
  const nav = h("nav", { class: "nav", "aria-label": "설정집 목차" }, h("div", { class: "wrap" }, h("ul", {},
    shown.map(s => h("li", {}, links[s.id] = h("a", { href: "#" + s.id }, s.menu))))));

  const main = h("main", { id: "main" }, shown.map(s => {
    const d = W[s.id];
    return h("section", { class: "sec", id: s.id, "aria-labelledby": s.id + "-t" }, h("div", { class: "wrap" },
      h("h2", { id: s.id + "-t" }, d.title), d.intro && h("p", { class: "intro" }, d.intro), h("div", { class: "body" }, draw[s.id](d))));
  }));

  root.replaceChildren(h("a", { class: "skip", href: "#main" }, "본문으로 건너뛰기"), hero, nav, main,
    h("footer", { class: "foot" }, h("div", { class: "wrap" }, h("p", {}, W.footer), h("p", {}, h("a", { href: "../../" }, "다른 작품 설정집 보기")))));

  const seen = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    Object.values(links).forEach(a => a.removeAttribute("aria-current"));
    links[e.target.id].setAttribute("aria-current", "true");
  }), { rootMargin: "-30% 0px -65% 0px" });
  main.querySelectorAll(".sec").forEach(s => seen.observe(s));
  if (location.hash.length > 1) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) t.scrollIntoView(); }
})();
