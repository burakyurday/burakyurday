/**
 * Studio Layers: a three-tier isometric registration stack — pre-press print
 * plate, UI design grid slab, and stepped runtime modules. Hovering a tier
 * lifts and separates the stack on staggered 700ms tweens while horizontal
 * pointer motion breathes the spread on a spring.
 */
const {
  Cam, clamp, extremes, facing, fit, poly, prism, proj, rings, rrect, seg, unproj,
  spring, stepS, tdone, tset, tval, tween, disposer, flatDot, mk, place, pointer, put, reflect, register, solid,
} = HL;

const STAG = 55, H0 = 4, H1 = 8, H2 = 3.5, BASE_Z = [0, 20, 42];
const MODS = [
  [-31, -24, -4, -2, 4, 1.3, 21, 5.5],
  [3, -24, 29, -1, 4, 1.3, 13, 3.8],
  [-29, 5, 24, 22, 3.5, 1.2, 8.5, 2.2],
];
const TARGETS = {
  "-1": { dz: [0, 0, 0], dx: [0, 0, 0], br: 0 },
  0: { dz: [2, 15, 24], dx: [12, -3, -5], br: 0 },
  1: { dz: [0, 9, 22], dx: [-3, 12, -4], br: 0 },
  2: { dz: [0, 4, 18], dx: [-3, -1, 10], br: 1 },
};
const READOUT = ["01 · plate · 0mm", "02 · ui · 12px", "03 · rust + ts"];
const CORNERS = [[55, 39], [-55, 39], [55, -39], [-55, -39]];

const drops = (P, ext, dx, zTop, zBot) => ext.map((q) => seg(P(q.u + dx, q.v, zTop), P(q.u + dx, q.v, zBot))).join("");
const flatRect = (P, ring, dx, z) => poly(ring.map((q) => P(q.u + dx, q.v, z)));
const inBox = ([x, y], x0, y0, x1, y1) => x >= x0 && x <= x1 && y >= y0 && y <= y1;

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let amp = value, act = -1;

  // Fit the camera to the most extreme lifted/slid pose at intensity 1 (amp = 1.8).
  const C = Cam(45, 0.5, 1.58);
  fit(C, [[-70, -48, 0], [84, 48, 0], [84, -48, 0], [-70, 48, 0], [64, 48, -12], [-34, -24, 104]], 200, 160);
  const P = proj(C), front = facing(C);

  const [r0, i0] = rings(-64, -48, 64, 48, 6, 1.8);
  const [r1, i1] = rings(-50, -38, 46, 34, 5.5, 1.6);
  const [r2, i2] = rings(-38, -30, 36, 28, 5, 1.4);
  const ext1 = extremes(P, r1), ext2 = extremes(P, r2);

  // Surface geometry for Tier 0 (pre-press plate) and Tier 1 (UI editorial grid).
  const pTrim = rrect(-50, -34, 50, 34, 2.5, 4);
  const pSlots = [rrect(54.5, -18, 59, -4, 1.8, 4), rrect(54.5, 4, 59, 18, 1.8, 4)];
  const gMain = [rrect(-42, -31, 38, -23, 2, 4), rrect(-42, -19, 5, 8, 2.5, 4), rrect(10, -19, 38, 26, 2.5, 4)];
  const gSub = [rrect(-42, 13, -21, 26, 2, 4), rrect(-16, 13, 5, 26, 2, 4)];
  const modRings = MODS.map(([x0, y0, x1, y1, r, b, h, boost]) => ({ r: rings(x0, y0, x1, y1, r, b), h, boost }));

  // Paint back to front: reflection -> Tier 0 -> dashes -> Tier 1 -> dashes -> Tier 2 (bus, traces, modules A-B-C).
  const root = mk("g", {}, svg);
  reflect(svg, root, P, front, r0, 0, 12);

  const g0 = mk("g", {}, root), s0 = solid(g0);
  const pTrimEl = mk("path", { class: "nf lo" }, g0), pMarksEl = mk("path", { class: "nf lo" }, g0);
  const pNotchEl = mk("path", { class: "nf" }, g0);
  const pDots = [0, 1, 2, 3].map((k) => flatDot(g0, C, 1.35, k === 0 ? "dot m" : "dot off"));

  const dash1 = mk("path", { class: "dash" }, root);
  const g1 = mk("g", {}, root), s1 = solid(g1);
  const gPrimaryEl = mk("path", { class: "nf" }, g1), gDetailEl = mk("path", { class: "nf lo" }, g1);
  const gDot = flatDot(g1, C, 1.35, "dot off");

  const dash2 = mk("path", { class: "dash" }, root);
  const g2 = mk("g", {}, root), s2 = solid(g2);
  const busTraceEl = mk("path", { class: "nf lo" }, g2);
  const modEls = modRings.map(() => solid(g2));
  const crownDot = flatDot(g2, C, 1.45, "dot");

  // Clocks: 700ms lift/slide tweens per tier + continuous spring for horizontal scrub.
  const tiers = [0, 1, 2].map((i) => ({ z: tween(BASE_Z[i]), x: tween(0), lz: NaN, lx: NaN }));
  const brTw = tween(0), scrub = spring(0, { eps: 0.002 });
  let lastBr = NaN, lastSc = NaN;

  // Static rest-pose hit test, top to bottom (Rule 01: hit areas never move).
  function hit([sx, sy]) {
    if (inBox(unproj(C, sx, sy, BASE_Z[2] + 15), -40, -32, 38, 30) || inBox(unproj(C, sx, sy, BASE_Z[2] + H2), -40, -32, 38, 30)) return 2;
    if (inBox(unproj(C, sx, sy, BASE_Z[1] + H1), -52, -40, 48, 36) || inBox(unproj(C, sx, sy, BASE_Z[1]), -52, -40, 48, 36)) return 1;
    if (inBox(unproj(C, sx, sy, BASE_Z[0] + H0), -66, -50, 66, 50) || inBox(unproj(C, sx, sy, BASE_Z[0]), -66, -50, 66, 50)) return 0;
    return -1;
  }

  function applyHighlight() {
    s0.sil.classList.toggle("hi", act === 0);
    pDots[0].setAttribute("class", act === 0 ? "dot" : "dot m");
    s1.sil.classList.toggle("hi", act === 1);
    gDot.setAttribute("class", act === 1 ? "dot" : "dot off");
    s2.sil.classList.toggle("hi", act === 2);
    modEls.forEach((el, k) => el.sil.classList.toggle("hi", act === 2 || (act === -1 && k === 0)));
    crownDot.setAttribute("class", act === -1 || act === 2 ? "dot" : "dot off");
  }

  function drawTier0(z, dx) {
    const Px = (x, y, zz) => P(x + dx, y, zz), top = z + H0;
    put(s0, prism(Px, front, r0, i0, z, top));
    pTrimEl.setAttribute("d", flatRect(P, pTrim, dx, top));
    pNotchEl.setAttribute("d", pSlots.map((s) => flatRect(P, s, dx, top)).join(""));
    pMarksEl.setAttribute("d", CORNERS.map(([cx, cy]) =>
      seg(Px(cx - 3.5, cy, top), Px(cx + 3.5, cy, top)) + seg(Px(cx, cy - 3.5, top), Px(cx, cy + 3.5, top))
    ).join(""));
    pDots.forEach((d, k) => place(d, Px(-30 + k * 9.5, 41, top)));
  }

  function drawTier1(z, dx) {
    const Px = (x, y, zz) => P(x + dx, y, zz), top = z + H1;
    put(s1, prism(Px, front, r1, i1, z, top));
    gPrimaryEl.setAttribute("d", gMain.map((r) => flatRect(P, r, dx, top)).join(""));
    gDetailEl.setAttribute("d", gSub.map((r) => flatRect(P, r, dx, top)).join("") +
      seg(Px(15, -10, top), Px(33, -10, top)) + seg(Px(15, -2, top), Px(33, -2, top)) +
      seg(Px(15, 6, top), Px(28, 6, top)) + seg(Px(-36, -27, top), Px(-18, -27, top)));
    place(gDot, Px(31, -27, top));
  }

  function drawTier2(z, dx, br) {
    const Px = (x, y, zz) => P(x + dx, y, zz), deck = z + H2;
    put(s2, prism(Px, front, r2, i2, z, deck));
    busTraceEl.setAttribute("d", seg(Px(-17, -2, deck), Px(-17, 5, deck)) +
      seg(Px(16, -1, deck), Px(16, 5, deck)) + seg(Px(-4, -13, deck), Px(3, -13, deck)));
    modRings.forEach((m, k) => put(modEls[k], prism(Px, front, m.r[0], m.r[1], deck, deck + m.h + br * m.boost)));
    place(crownDot, Px(-17.5, -13, deck + modRings[0].h + br * modRings[0].boost));
  }

  const B = register(stage, (dt, now) => {
    let moving = stepS(scrub, dt);
    const sc = clamp(scrub.x, -1, 1), br = tval(brTw, now);
    if (!tdone(brTw, now)) moving = true;
    const z = [], x = [];
    for (let i = 0; i < 3; i++) {
      const t = tiers[i];
      if (!tdone(t.z, now) || !tdone(t.x, now)) moving = true;
      z[i] = tval(t.z, now) + i * sc * 2.2;
      x[i] = tval(t.x, now) + (i - 1) * sc * 3.5;
    }
    const scMoved = Math.abs(sc - lastSc) > 1e-4;
    if (z[0] !== tiers[0].lz || x[0] !== tiers[0].lx) { drawTier0(z[0], x[0]); tiers[0].lz = z[0]; tiers[0].lx = x[0]; }
    if (z[1] !== tiers[1].lz || x[1] !== tiers[1].lx) { drawTier1(z[1], x[1]); tiers[1].lz = z[1]; tiers[1].lx = x[1]; }
    if (z[2] !== tiers[2].lz || x[2] !== tiers[2].lx || br !== lastBr) { drawTier2(z[2], x[2], br); tiers[2].lz = z[2]; tiers[2].lx = x[2]; lastBr = br; }
    if (moving || scMoved || Number.isNaN(lastSc)) {
      dash1.setAttribute("d", drops(P, ext1, x[1], z[1], z[0] + H0));
      dash2.setAttribute("d", drops(P, ext2, x[2], z[2], z[1] + H1));
      lastSc = sc;
    }
    return moving;
  });
  bag.add(B.unregister);

  function retarget(from) {
    const now = performance.now(), cfg = TARGETS[act], scale = clamp(amp, 0.4, 1.8);
    for (let i = 0; i < 3; i++) {
      const delay = from < 0 ? i * STAG : Math.abs(i - from) * STAG;
      tset(tiers[i].z, BASE_Z[i] + cfg.dz[i] * scale, now, delay);
      tset(tiers[i].x, cfg.dx[i] * scale, now, delay);
    }
    tset(brTw, cfg.br * scale, now, from < 0 ? 0 : Math.abs(2 - from) * STAG);
    applyHighlight();
    read.textContent = act < 0 ? "rest" : READOUT[act];
    B.wake();
  }

  applyHighlight();
  bag.add(pointer(stage, {
    move: (p) => {
      const next = hit(p);
      scrub.t = next < 0 ? 0 : clamp((p[0] - 200) / 140, -1, 1);
      if (next !== act) { const from = next >= 0 ? next : act; act = next; retarget(from); }
      B.wake();
    },
    leave: () => {
      scrub.t = 0;
      if (act !== -1) { const from = act; act = -1; retarget(from); } else B.wake();
    },
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { amp = v; if (act >= 0) retarget(act); }, destroy: bag.dispose };
}

hairline({
  name: "studio-layers",
  means: "Three isometric layers — pre-press plate, interface grid, and code modules — separate as the pointer inspects the stack.",
  rules: [1, 2, 4, 6, 8, 9],
  range: [0.4, 1, 1.8],
  tour: [[206, 252], [201, 199], [187, 100], null],
  mount,
});
