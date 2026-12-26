/* POLICY SURFACE 3D: Interactive LLM Training & Equations Lab
   Art Style: Deep space + translucent 3D molecular bond lattice.
   Pedagogy: 100% real LLM training hyperparameters & live KaTeX equations updating as you tune and step.
*/
(function () {
  "use strict";

  var root = document.getElementById("canvas-root");
  var hudTop = document.getElementById("hud-top");
  var hudLeft = document.getElementById("hud-left");
  var hudMath = document.getElementById("hud-math");
  var overlayStart = document.getElementById("overlay-start");
  var overlayClear = document.getElementById("overlay-clear");
  var calloutEl = document.getElementById("callout");

  var progressEl = document.getElementById("hud-progress");
  var scoreEl = document.getElementById("hud-score");
  var missionKicker = document.getElementById("mission-kicker");
  var missionTitle = document.getElementById("mission-title");
  var missionDesc = document.getElementById("mission-desc");
  var p1Name = document.getElementById("param1-name");
  var p1Val = document.getElementById("param1-val");
  var p1Slider = document.getElementById("param1-slider");
  var p1Hint = document.getElementById("param1-hint");
  var p2Name = document.getElementById("param2-name");
  var p2Val = document.getElementById("param2-val");
  var p2Slider = document.getElementById("param2-slider");
  var p2Hint = document.getElementById("param2-hint");
  var drGrpoRow = document.getElementById("dr-grpo-row");
  var chkDrGrpo = document.getElementById("chk-dr-grpo");
  var causeEffectEl = document.getElementById("cause-effect");
  var actionBtn = document.getElementById("btn-action");
  var eqSymbolic = document.getElementById("eq-symbolic");
  var eqPlugged = document.getElementById("eq-plugged");
  var mathMetrics = document.getElementById("math-metrics");

  // --- THREE.JS SCENE (SPACE + MOLECULAR LATTICE ART) ---
  var scene = new THREE.Scene();
  scene.background = new THREE.Color(0x040611);
  scene.fog = new THREE.FogExp2(0x06081a, 0.011);

  var camera = new THREE.PerspectiveCamera(54, window.innerWidth / window.innerHeight, 0.1, 320);
  camera.position.set(0, 17, 25);

  var renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;
  root.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0x7dd3fc, 0x1e1b4b, 0.95));
  var keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.35);
  keyLight.position.set(18, 34, 16);
  scene.add(keyLight);
  var rimLight = new THREE.PointLight(0xa78bfa, 2.8, 70);
  rimLight.position.set(-22, 16, -20);
  scene.add(rimLight);
  var policyLight = new THREE.PointLight(0x38bdf8, 3.6, 22);
  scene.add(policyLight);

  function makeGlowTex(inner, mid, outer) {
    var c = document.createElement("canvas");
    c.width = 128; c.height = 128;
    var g = c.getContext("2d");
    var grad = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    grad.addColorStop(0, inner);
    grad.addColorStop(0.35, mid);
    grad.addColorStop(1, outer);
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }
  var cyanGlow = makeGlowTex("rgba(255,255,255,0.95)", "rgba(56,189,248,0.55)", "rgba(56,189,248,0)");
  var emeraldGlow = makeGlowTex("rgba(255,255,255,0.95)", "rgba(16,185,129,0.55)", "rgba(16,185,129,0)");
  var goldGlow = makeGlowTex("rgba(255,255,255,0.95)", "rgba(251,191,36,0.58)", "rgba(251,191,36,0)");
  var crimsonGlow = makeGlowTex("rgba(255,255,255,0.95)", "rgba(244,63,94,0.62)", "rgba(244,63,94,0)");

  function makeGlowSprite(tex, scale) {
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.scale.set(scale, scale, 1);
    return sp;
  }

  // Deep Space Starfield + Ambient Floating Molecular Rings (purely visual backdrop)
  var starCount = 1200;
  var starPos = new Float32Array(starCount * 3);
  var starCol = new Float32Array(starCount * 3);
  var paletteStars = [new THREE.Color(0xe0f2fe), new THREE.Color(0xa78bfa), new THREE.Color(0x6ee7b7), new THREE.Color(0xfde68a)];
  for (var i = 0; i < starCount; i++) {
    var r = 45 + Math.random() * 140;
    var theta = Math.random() * Math.PI * 2;
    var phi = Math.acos(2 * Math.random() - 1);
    starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    starPos[i * 3 + 1] = r * Math.cos(phi);
    starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    var sc = paletteStars[i % paletteStars.length];
    starCol[i * 3] = sc.r; starCol[i * 3 + 1] = sc.g; starCol[i * 3 + 2] = sc.b;
  }
  var starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(starCol, 3));
  var stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ size: 0.72, vertexColors: true, transparent: true, opacity: 0.88 }));
  scene.add(stars);

  var ambientMolecules = [];
  var ambAtomGeo = new THREE.SphereGeometry(0.42, 12, 10);
  var ambBondMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22 });
  var ambAtomMat = new THREE.MeshStandardMaterial({ color: 0x818cf8, emissive: 0x312e81, roughness: 0.25, metalness: 0.7 });

  function createBenzeneCluster(pos, scale) {
    var grp = new THREE.Group();
    var pts = [];
    for (var k = 0; k < 6; k++) {
      var ang = (k / 6) * Math.PI * 2;
      var p = new THREE.Vector3(Math.cos(ang) * 2.4, Math.sin(ang) * 2.4, 0);
      pts.push(p);
      var a = new THREE.Mesh(ambAtomGeo, ambAtomMat);
      a.position.copy(p);
      grp.add(a);
    }
    for (var k2 = 0; k2 < 6; k2++) {
      var p1 = pts[k2], p2 = pts[(k2 + 1) % 6];
      var dist = p1.distanceTo(p2);
      var bond = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, dist, 6), ambBondMat);
      bond.position.copy(p1).add(p2).multiplyScalar(0.5);
      bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
      grp.add(bond);
    }
    grp.position.copy(pos);
    grp.scale.setScalar(scale);
    scene.add(grp);
    ambientMolecules.push({ grp: grp, rx: 0.14 + Math.random() * 0.22, ry: 0.18 + Math.random() * 0.26 });
  }
  [
    new THREE.Vector3(-28, 12, -26),
    new THREE.Vector3(30, 15, -24),
    new THREE.Vector3(-34, -4, 10),
    new THREE.Vector3(32, 2, 14),
    new THREE.Vector3(0, 22, -38)
  ].forEach(function (p, idx) { createBenzeneCluster(p, 1.2 + (idx % 3) * 0.45); });

  // --- 3D OPTIMIZATION SURFACE (MOLECULAR LATTICE ART) ---
  var GRID_SIZE = 34;
  var GRID_SEGS = 32;
  var surfaceGeo = new THREE.PlaneGeometry(GRID_SIZE, GRID_SIZE, GRID_SEGS, GRID_SEGS);
  surfaceGeo.rotateX(-Math.PI / 2);
  surfaceGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(surfaceGeo.attributes.position.count * 3), 3));

  var surfaceMat = new THREE.MeshStandardMaterial({
    vertexColors: true, roughness: 0.35, metalness: 0.55,
    transparent: true, opacity: 0.72, side: THREE.DoubleSide
  });
  scene.add(new THREE.Mesh(surfaceGeo, surfaceMat));

  var wireMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.22 });
  var surfaceWire = new THREE.Mesh(surfaceGeo, wireMat);
  surfaceWire.position.y = 0.04;
  scene.add(surfaceWire);

  var stageIdx = 0;

  function surfaceHeight(x, z, st) {
    if (st === 0) {
      var d2 = x * x + (z + 2) * (z + 2);
      return -3.8 * Math.exp(-d2 / 46) + 0.018 * d2 + Math.sin(x * 0.45) * Math.cos(z * 0.45) * 0.65;
    }
    if (st === 1) {
      return 2.6 * Math.sin(x * 0.28) * Math.cos(z * 0.28) + 1.4 * Math.exp(-((x - 6) * (x - 6) + (z + 4) * (z + 4)) / 24);
    }
    if (st === 2) {
      var truePeak = 3.2 * Math.exp(-((x - 4) * (x - 4) + (z + 3) * (z + 3)) / 22);
      var hack1 = 6.2 * Math.exp(-((x + 12) * (x + 12) + (z + 11) * (z + 11)) / 9);
      var hack2 = 6.2 * Math.exp(-((x - 12) * (x - 12) + (z - 10) * (z - 10)) / 9);
      return truePeak + hack1 + hack2 - 1.2;
    }
    return 1.8 * Math.sin(x * 0.24 + 0.5) * Math.sin(z * 0.24) + 1.2 * Math.cos((x + z) * 0.18);
  }

  function rebuildSurface(st) {
    var pos = surfaceGeo.attributes.position;
    var col = surfaceGeo.attributes.color;
    var cLow = new THREE.Color(st === 0 ? 0x10b981 : 0x0f172a);
    var cMid = new THREE.Color(st === 2 ? 0x1e293b : 0x1e3a5f);
    var cHigh = new THREE.Color(st === 0 ? 0xf43f5e : (st === 2 ? 0xfbbf24 : 0x38bdf8));
    var tmp = new THREE.Color();
    for (var i = 0; i < pos.count; i++) {
      var x = pos.getX(i), z = pos.getZ(i);
      var y = surfaceHeight(x, z, st);
      pos.setY(i, y);
      var norm = Math.max(0, Math.min(1, (y + 3.5) / 8.5));
      if (norm < 0.5) tmp.copy(cLow).lerp(cMid, norm * 2);
      else tmp.copy(cMid).lerp(cHigh, (norm - 0.5) * 2);
      col.setXYZ(i, tmp.r, tmp.g, tmp.b);
    }
    pos.needsUpdate = true;
    col.needsUpdate = true;
    surfaceGeo.computeVertexNormals();
  }

  // --- POLICY NODE (π_θ), REFERENCE ANCHOR (π_ref), AND KL BOND ---
  var policyGroup = new THREE.Group();
  var coreSphere = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.82, 2),
    new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0284c7, emissiveIntensity: 0.9, metalness: 0.6, roughness: 0.15 })
  );
  policyGroup.add(coreSphere);
  policyGroup.add(makeGlowSprite(cyanGlow, 4.4));

  var orbit1 = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.045, 8, 42), new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 }));
  var orbit2 = new THREE.Mesh(new THREE.TorusGeometry(1.62, 0.035, 8, 42), new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.7 }));
  orbit2.rotation.x = Math.PI / 2.4;
  policyGroup.add(orbit1);
  policyGroup.add(orbit2);

  var clipRing = new THREE.Mesh(
    new THREE.TorusGeometry(4.2, 0.09, 10, 56),
    new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.82 })
  );
  clipRing.rotation.x = Math.PI / 2;
  policyGroup.add(clipRing);
  scene.add(policyGroup);

  var refGroup = new THREE.Group();
  var refCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.95, 1),
    new THREE.MeshStandardMaterial({ color: 0xa78bfa, emissive: 0x6d28d9, emissiveIntensity: 0.85, metalness: 0.7, roughness: 0.2 })
  );
  refGroup.add(refCore);
  refGroup.add(makeGlowSprite(cyanGlow, 4.0));
  scene.add(refGroup);

  var klBondMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.85 });
  var klBond = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1, 10), klBondMat);
  scene.add(klBond);

  var stageObjects = [];
  var grpoProbes = [];
  var bursts = [];

  function clearStageObjects() {
    stageObjects.forEach(function (o) { scene.remove(o.mesh); });
    stageObjects.length = 0;
    grpoProbes.forEach(function (p) { scene.remove(p.mesh); scene.remove(p.bond); });
    grpoProbes.length = 0;
  }

  function spawnBurst(pos, glowTex, count) {
    for (var i = 0; i < count; i++) {
      var sp = makeGlowSprite(glowTex, 0.85);
      sp.position.copy(pos);
      scene.add(sp);
      bursts.push({
        mesh: sp,
        vel: new THREE.Vector3((Math.random() - 0.5) * 14, 3 + Math.random() * 8, (Math.random() - 0.5) * 14),
        life: 0.75
      });
    }
  }

  function makeNode(x, z, colorHex, glowTex, kind, radius) {
    var g = new THREE.Group();
    var m = new THREE.Mesh(
      new THREE.OctahedronGeometry(radius || 0.75, 1),
      new THREE.MeshStandardMaterial({ color: colorHex, emissive: colorHex, emissiveIntensity: 0.7, metalness: 0.5, roughness: 0.2 })
    );
    g.add(m);
    g.add(makeGlowSprite(glowTex, (radius || 0.75) * 4.6));
    var y = surfaceHeight(x, z, stageIdx) + 1.25;
    g.position.set(x, y, z);
    scene.add(g);
    var item = { mesh: g, x: x, z: z, kind: kind, collected: false };
    stageObjects.push(item);
    return item;
  }

  // --- 4 PRACTITIONER STAGES WITH REAL LATEX EQUATIONS ---
  var STAGES = [
    {
      kicker: "STAGE 01 · PRE-TRAINING (NEXT-TOKEN MLE)",
      title: "Cross-Entropy Loss & Optimizer Tuning",
      desc: "Adjust learning rate (η) and momentum (μ), then press SPACE to run gradient steps through 5 training checkpoints into the low-perplexity minimum.",
      latex: "\\theta_{t+1} = \\theta_t - \\eta \\nabla_\\theta \\mathcal{L}_{\\text{CE}}, \\quad \\mathcal{L}_{\\text{CE}} = -\\ln p_\\theta(x_t \\mid x_{<t}), \\quad \\text{PPL} = e^{\\mathcal{L}}",
      p1: { name: "Learning Rate (η)", min: 0.06, max: 0.96, step: 0.02, def: 0.28, hint: "Q/E: Higher η speeds descent, but η > 0.72 overshoots & diverges." },
      p2: { name: "Momentum (μ)", min: 0.50, max: 0.98, step: 0.02, def: 0.86, hint: "Carries past velocity v_t = μ·v_{t-1} - η∇L across updates." },
      btn: "RUN GRADIENT STEP [SPACE]",
      goal: 5,
      insight: "Increasing learning rate η directly scales the parameter update -η·∇L. Too small stalls convergence; too large overshoots the valley and spikes cross-entropy L_CE = -ln(p_θ) and perplexity PPL = exp(L). Momentum μ smooths noisy gradients so the policy settles cleanly at the minimum."
    },
    {
      kicker: "STAGE 02 · PPO-CLIP TRUST REGION",
      title: "Controlling Update Size with Clip (ε)",
      desc: "Change clip bound (ε) and step scale (α), then press SPACE to take PPO updates toward 5 high-reward targets. Watch the equation clamp oversized ratios ρ_t!",
      latex: "\\mathcal{L}_{\\text{CLIP}}(\\theta) = \\min\\!\\Big(\\rho_t \\hat{A}_t,\\; \\mathrm{clip}(\\rho_t, 1-\\epsilon, 1+\\epsilon)\\hat{A}_t\\Big), \\quad \\rho_t = \\frac{\\pi_\\theta}{\\pi_{\\text{old}}}",
      p1: { name: "Clip Epsilon (ε)", min: 0.10, max: 0.50, step: 0.02, def: 0.20, hint: "Q/E: Sets trust-region ring [1-ε, 1+ε]. Standard PPO uses ε = 0.20." },
      p2: { name: "Update Step Scale (α)", min: 0.50, max: 2.20, step: 0.05, def: 1.25, hint: "Pushes policy ratio ρ_t higher. Exceeding 1+ε triggers the clip!" },
      btn: "TAKE PPO UPDATE [SPACE]",
      goal: 5,
      insight: "When your update step pushes importance ratio ρ_t above 1+ε, the min(...) operator in L_CLIP activates and caps the surrogate objective at (1+ε)·A_hat. Widening ε lets larger jumps through (faster, but riskier); keeping ε ≈ 0.20 guarantees stable policy improvement."
    },
    {
      kicker: "STAGE 03 · RLHF & KL REGULARIZATION",
      title: "Stopping Reward Hacking with KL Penalty (β)",
      desc: "Reach 4 true-quality targets (green) while avoiding deceptive proxy spikes (gold). Tune KL penalty (β) to balance reward r_φ against -β·D_KL(π_θ || π_ref).",
      latex: "J_{\\text{RLHF}}(\\theta) = r_\\phi(x, y) - \\beta\\, D_{\\text{KL}}(\\pi_\\theta \\| \\pi_{\\text{ref}})",
      p1: { name: "KL Penalty (β)", min: 0.00, max: 0.25, step: 0.01, def: 0.08, hint: "Q/E: β = 0 invites reward hacking; high β locks you near π_ref." },
      p2: { name: "RM Gain Scale", min: 0.50, max: 2.00, step: 0.05, def: 1.00, hint: "Amplifies proxy reward r_φ relative to the KL regularizer." },
      btn: "RE-ANCHOR TOWARD π_ref [SPACE]",
      goal: 4,
      insight: "Setting β too low lets the proxy reward r_φ(x,y) dominate J_RLHF, driving the policy onto out-of-distribution reward-hacking spikes until KL diverges (> 3.5 nats). Increasing β adds a restoring force proportional to D_KL(π_θ || π_ref) that keeps the policy inside the coherent region."
    },
    {
      kicker: "STAGE 04 · GRPO (ZERO-CRITIC GROUP ROLLOUTS)",
      title: "Group Size (G), Temperature (τ) & Schulman k3 KL",
      desc: "Set rollout group size G and temperature τ, then press SPACE to sample G trajectories at once. Hits get positive normalized advantage A_i > 0 with zero Critic!",
      latex: "\\hat{A}_i = \\frac{r_i - \\bar{r}}{\\sigma_r}, \\qquad D_{\\text{KL}}^{k_3} = \\frac{\\pi_{\\text{ref}}}{\\pi_\\theta} - \\ln\\frac{\\pi_{\\text{ref}}}{\\pi_\\theta} - 1 \\ge 0",
      p1: { name: "Group Size (G)", min: 4, max: 16, step: 2, def: 8, hint: "Q/E: Larger G lowers advantage variance at the cost of more rollouts." },
      p2: { name: "Sampling Temp (τ)", min: 0.30, max: 1.50, step: 0.05, def: 0.85, hint: "Controls rollout exploration radius around current policy π_θ." },
      btn: "SAMPLE G ROLLOUTS [SPACE]",
      goal: 4,
      insight: "GRPO replaces the Critic network by scoring a group of G rollouts against an exact verifier and normalizing advantages within the group. Raising G reduces gradient variance; toggling Dr. GRPO removes / σ_r difficulty bias; and Schulman's k3 KL stays strictly >= 0 for every policy ratio."
    }
  ];

  // --- SIMULATION STATE ---
  var playing = false;
  var score = 0;
  var progress = 0;
  var p1 = 0.28;
  var p2 = 0.86;
  var policyPos = new THREE.Vector2(-10, 9);
  var policyVel = new THREE.Vector2(0, 0);
  var refPos = new THREE.Vector2(0, 0);
  var shakeTime = 0;
  var calloutTimer = 0;
  var lastRho = 1.0;
  var lastAdv = 0.65;
  var lastClipped = false;
  var lastGrpoStats = { G: 8, mean: 0, std: 0, hits: 0, posAdv: 0, negAdv: 0 };
  var keys = {};

  function renderLatex(latex) {
    if (window.katex) {
      window.katex.render(latex, eqSymbolic, { throwOnError: false, displayMode: false });
    } else {
      eqSymbolic.textContent = latex;
    }
  }

  function showCallout(text, color) {
    calloutEl.textContent = text;
    calloutEl.style.color = color || "#38bdf8";
    calloutEl.style.borderColor = color || "rgba(56,189,248,0.5)";
    calloutEl.classList.add("show");
    calloutTimer = 1.35;
  }

  function syncSlidersUI() {
    var cfg = STAGES[stageIdx];
    p1Val.textContent = stageIdx === 3 ? String(Math.round(p1)) : p1.toFixed(2);
    p2Val.textContent = p2.toFixed(2);
    if (stageIdx === 3) {
      actionBtn.textContent = "SAMPLE G=" + Math.round(p1) + " ROLLOUTS [SPACE]";
      var latex = chkDrGrpo.checked
        ? "\\hat{A}_i = r_i - \\bar{r} \\;(\\text{Dr. GRPO}), \\qquad D_{\\text{KL}}^{k_3} = \\frac{\\pi_{\\text{ref}}}{\\pi_\\theta} - \\ln\\frac{\\pi_{\\text{ref}}}{\\pi_\\theta} - 1 \\ge 0"
        : cfg.latex;
      renderLatex(latex);
    }
  }

  function loadStage(idx) {
    stageIdx = idx;
    var cfg = STAGES[idx];
    progress = 0;
    policyVel.set(0, 0);
    lastRho = 1.0;
    lastClipped = false;
    lastGrpoStats = { G: Math.round(cfg.p1.def), mean: 0, std: 0, hits: 0, posAdv: 0, negAdv: 0 };

    missionKicker.textContent = cfg.kicker;
    missionTitle.textContent = cfg.title;
    missionDesc.textContent = cfg.desc;

    p1Name.textContent = cfg.p1.name;
    p1Slider.min = cfg.p1.min; p1Slider.max = cfg.p1.max; p1Slider.step = cfg.p1.step; p1Slider.value = cfg.p1.def;
    p1 = cfg.p1.def;
    p1Hint.textContent = cfg.p1.hint;

    p2Name.textContent = cfg.p2.name;
    p2Slider.min = cfg.p2.min; p2Slider.max = cfg.p2.max; p2Slider.step = cfg.p2.step; p2Slider.value = cfg.p2.def;
    p2 = cfg.p2.def;
    p2Hint.textContent = cfg.p2.hint;

    actionBtn.textContent = cfg.btn;
    drGrpoRow.classList.toggle("hidden", idx !== 3);
    renderLatex(cfg.latex);
    syncSlidersUI();

    var pills = document.querySelectorAll(".stage-pill");
    for (var i = 0; i < pills.length; i++) pills[i].classList.toggle("active", i === idx);

    rebuildSurface(idx);
    clearStageObjects();

    clipRing.visible = (idx === 1);
    refGroup.visible = (idx === 2 || idx === 3);
    klBond.visible = (idx === 2 || idx === 3);

    if (idx === 0) {
      policyPos.set(-11, 10);
      [[-7, 6], [-3, 3], [4, 2], [2, -5], [0, -2]].forEach(function (pt, i) {
        makeNode(pt[0], pt[1], i === 4 ? 0x10b981 : 0x38bdf8, i === 4 ? emeraldGlow : cyanGlow, "token", i === 4 ? 1.05 : 0.68);
      });
    } else if (idx === 1) {
      policyPos.set(-8, 8);
      [[-3, 5], [2, 3], [6, -2], [1, -7], [-6, -5]].forEach(function (pt) {
        makeNode(pt[0], pt[1], 0x34d399, emeraldGlow, "ppo_target", 0.78);
      });
    } else if (idx === 2) {
      refPos.set(0, 0);
      policyPos.set(2, 3);
      [[4.5, -3], [-5, 3.5], [5.5, 4.5], [-4.5, -5]].forEach(function (pt) {
        makeNode(pt[0], pt[1], 0x10b981, emeraldGlow, "true_align", 0.82);
      });
      [[-12, -11], [12, 10]].forEach(function (pt) {
        makeNode(pt[0], pt[1], 0xfbbf24, goldGlow, "hack_trap", 1.25);
      });
    } else if (idx === 3) {
      refPos.set(0, 0);
      policyPos.set(-7, 7);
      [[5, 4], [8, -6], [-6, -8], [1, -1]].forEach(function (pt) {
        makeNode(pt[0], pt[1], 0x10b981, emeraldGlow, "verifier", 0.92);
      });
    }

    progressEl.textContent = "0 / " + cfg.goal;
    overlayClear.classList.add("hidden");
    showCallout(cfg.title.toUpperCase(), "#38bdf8");
  }

  function completeStage() {
    var cfg = STAGES[stageIdx];
    if (window.COSMIC_SFX) window.COSMIC_SFX.playChime(783.99);
    document.getElementById("clear-kicker").textContent = cfg.kicker + " · COMPLETE";
    document.getElementById("clear-title").textContent = cfg.title;
    document.getElementById("clear-insight").textContent = cfg.insight;
    document.getElementById("btn-next-stage").textContent = stageIdx < STAGES.length - 1 ? "NEXT STAGE →" : "PLAY FROM STAGE 01";
    overlayClear.classList.remove("hidden");
  }

  function triggerStageAction() {
    if (!playing || !overlayClear.classList.contains("hidden")) return;

    if (stageIdx === 0) {
      var eps = 0.25;
      var gx = (surfaceHeight(policyPos.x + eps, policyPos.y, 0) - surfaceHeight(policyPos.x - eps, policyPos.y, 0)) / (2 * eps);
      var gz = (surfaceHeight(policyPos.x, policyPos.y + eps, 0) - surfaceHeight(policyPos.x, policyPos.y - eps, 0)) / (2 * eps);
      policyVel.x = policyVel.x * p2 - gx * p1 * 20;
      policyVel.y = policyVel.y * p2 - gz * p1 * 20;
      if (p1 > 0.72) {
        policyVel.x += (Math.random() - 0.5) * 18;
        policyVel.y += (Math.random() - 0.5) * 18;
        shakeTime = 0.22;
        if (window.COSMIC_SFX) window.COSMIC_SFX.playClip();
        showCallout("η TOO HIGH: OVERSHOOTING MINIMUM!", "#f43f5e");
      } else {
        if (window.COSMIC_SFX) window.COSMIC_SFX.playPulse();
        showCallout("GRADIENT STEP: θ ← θ − η∇L", "#38bdf8");
      }
    } else if (stageIdx === 1) {
      var nearest = null, bestD = 1e9;
      stageObjects.forEach(function (o) {
        if (o.collected) return;
        var d = Math.hypot(o.x - policyPos.x, o.z - policyPos.y);
        if (d < bestD) { bestD = d; nearest = o; }
      });
      if (!nearest) return;
      var rawStep = Math.min(9.5, bestD * 0.55 * p2);
      var trustRadius = 2.0 + p1 * 11.5;
      lastRho = 1 + (rawStep / 5.2);
      var maxRho = 1 + p1;
      var clipped = lastRho > maxRho;
      lastClipped = clipped;
      var actualStep = clipped ? trustRadius : rawStep;
      var dirX = (nearest.x - policyPos.x) / Math.max(0.01, bestD);
      var dirZ = (nearest.z - policyPos.y) / Math.max(0.01, bestD);
      policyPos.x += dirX * actualStep;
      policyPos.y += dirZ * actualStep;
      if (clipped) {
        shakeTime = 0.16;
        if (window.COSMIC_SFX) window.COSMIC_SFX.playClip();
        showCallout("CLIPPED: ρ_t=" + lastRho.toFixed(2) + " → 1+ε=" + maxRho.toFixed(2), "#fbbf24");
      } else {
        if (window.COSMIC_SFX) window.COSMIC_SFX.playPulse();
        showCallout("UNCLIPPED STEP INSIDE [1−ε, 1+ε]", "#34d399");
      }
    } else if (stageIdx === 2) {
      policyVel.x += (refPos.x - policyPos.x) * (1.2 + p1 * 7);
      policyVel.y += (refPos.y - policyPos.y) * (1.2 + p1 * 7);
      if (window.COSMIC_SFX) window.COSMIC_SFX.playPulse();
      showCallout("KL REGULARIZER PULLS TOWARD π_ref", "#38bdf8");
    } else if (stageIdx === 3) {
      if (window.COSMIC_SFX) window.COSMIC_SFX.playPulse();
      var G = Math.round(p1);
      var spread = 4.5 + p2 * 7.5;
      var rewards = [];
      var targets = [];
      for (var k = 0; k < G; k++) {
        var ang = (k / G) * Math.PI * 2 + (Math.random() - 0.5) * 0.4;
        var rad = spread * (0.55 + Math.random() * 0.55);
        var tx = Math.max(-14, Math.min(14, policyPos.x + Math.cos(ang) * rad));
        var tz = Math.max(-14, Math.min(14, policyPos.y + Math.sin(ang) * rad));
        var hitVerifier = null;
        for (var j = 0; j < stageObjects.length; j++) {
          var obj = stageObjects[j];
          if (!obj.collected && Math.hypot(obj.x - tx, obj.z - tz) < 4.2) {
            hitVerifier = obj;
            break;
          }
        }
        var r = hitVerifier ? 1.0 : 0.0;
        rewards.push(r);
        targets.push({ x: tx, z: tz, r: r, hitObj: hitVerifier });
      }
      var meanR = rewards.reduce(function (a, b) { return a + b; }, 0) / G;
      var variance = rewards.reduce(function (a, b) { return a + (b - meanR) * (b - meanR); }, 0) / G;
      var stdR = Math.sqrt(variance);
      var drMode = chkDrGrpo.checked;
      var hits = rewards.filter(function (v) { return v > 0; }).length;
      var posAdv = hits > 0 ? (drMode ? (1 - meanR) : (stdR > 1e-4 ? (1 - meanR) / stdR : 0)) : 0;
      var negAdv = hits < G ? (drMode ? (0 - meanR) : (stdR > 1e-4 ? (0 - meanR) / stdR : 0)) : 0;
      lastGrpoStats = { G: G, mean: meanR, std: stdR, hits: hits, posAdv: posAdv, negAdv: negAdv };

      var pullX = 0, pullZ = 0;
      targets.forEach(function (tg) {
        var adv = drMode ? (tg.r - meanR) : (stdR > 1e-4 ? (tg.r - meanR) / (stdR + 1e-4) : 0);
        if (adv > 0) {
          pullX += (tg.x - policyPos.x) * adv * (2.6 / G);
          pullZ += (tg.z - policyPos.y) * adv * (2.6 / G);
        }
        var sp = makeGlowSprite(tg.r > 0 ? emeraldGlow : crimsonGlow, tg.r > 0 ? 1.75 : 1.1);
        sp.position.set(policyPos.x, surfaceHeight(policyPos.x, policyPos.y, 3) + 1.4, policyPos.y);
        scene.add(sp);
        var bMat = new THREE.MeshBasicMaterial({ color: tg.r > 0 ? 0x10b981 : 0xf43f5e, transparent: true, opacity: 0.7 });
        var bond = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 6), bMat);
        scene.add(bond);
        grpoProbes.push({ mesh: sp, bond: bond, sx: policyPos.x, sz: policyPos.y, tx: tg.x, tz: tg.z, t: 0, r: tg.r, hitObj: tg.hitObj });
      });

      if (hits > 0) {
        policyVel.x += pullX * 2.1;
        policyVel.y += pullZ * 2.1;
        showCallout("GRPO (G=" + G + "): " + hits + " HITS → A_i = +" + posAdv.toFixed(2), "#10b981");
      } else {
        showCallout("0/" + G + " VERIFIED HITS: ZERO GRADIENT (MOVE CLOSER OR RAISE τ)", "#f43f5e");
      }
    }
  }

  // --- EVENTS ---
  window.addEventListener("keydown", function (e) {
    keys[e.code] = true;
    if (e.code === "Space" && playing) { e.preventDefault(); triggerStageAction(); }
    if (e.code === "KeyR" && playing) loadStage(stageIdx);
    if (e.code === "KeyM" && window.COSMIC_SFX) {
      var m = window.COSMIC_SFX.toggleMute();
      document.getElementById("btn-mute").textContent = m ? "🔇" : "🔊";
    }
  });
  window.addEventListener("keyup", function (e) { keys[e.code] = false; });

  p1Slider.addEventListener("input", function () { p1 = Number(this.value); syncSlidersUI(); });
  p2Slider.addEventListener("input", function () { p2 = Number(this.value); syncSlidersUI(); });
  chkDrGrpo.addEventListener("change", syncSlidersUI);

  actionBtn.addEventListener("click", triggerStageAction);
  document.getElementById("btn-reset").addEventListener("click", function () { loadStage(stageIdx); });
  document.getElementById("btn-mute").addEventListener("click", function () {
    if (!window.COSMIC_SFX) return;
    var m = window.COSMIC_SFX.toggleMute();
    this.textContent = m ? "🔇" : "🔊";
  });

  document.querySelectorAll(".stage-pill").forEach(function (btn) {
    btn.addEventListener("click", function () { loadStage(Number(this.getAttribute("data-stage"))); });
  });

  document.getElementById("btn-start").addEventListener("click", function () {
    playing = true;
    overlayStart.classList.add("hidden");
    hudTop.classList.remove("hidden");
    hudLeft.classList.remove("hidden");
    hudMath.classList.remove("hidden");
    if (window.COSMIC_SFX) window.COSMIC_SFX.startDrone();
    loadStage(0);
  });

  document.getElementById("btn-next-stage").addEventListener("click", function () { loadStage((stageIdx + 1) % STAGES.length); });
  document.getElementById("btn-replay-stage").addEventListener("click", function () { loadStage(stageIdx); });

  window.addEventListener("resize", function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // --- LIVE PLUGGED-IN EQUATION & CAUSE-AND-EFFECT UPDATER ---
  function updateTelemetry(klVal, k3Val, ceLoss, gradMag) {
    if (stageIdx === 0) {
      var pTok = Math.exp(-ceLoss);
      var ppl = Math.exp(ceLoss);
      var stepMag = p1 * gradMag;
      var warn = p1 > 0.72;
      causeEffectEl.classList.toggle("warn", warn);
      causeEffectEl.innerHTML = warn
        ? "<strong>Live Effect (Diverging):</strong> η = " + p1.toFixed(2) + " makes -η∇L too large, overshooting the valley and raising PPL."
        : "<strong>Live Effect:</strong> Step -η∇L = -" + stepMag.toFixed(2) + " with μ = " + p2.toFixed(2) + " smoothly lowers cross-entropy.";
      eqPlugged.innerHTML =
        "L_CE = -ln(<span class='hl-good'>" + pTok.toFixed(3) + "</span>) = <span class='hl-cyan'>" + ceLoss.toFixed(3) + "</span> &nbsp;|&nbsp; " +
        "PPL = e^(" + ceLoss.toFixed(2) + ") = <span class='hl-cyan'>" + ppl.toFixed(2) + "</span><br/>" +
        "Step: Δθ = -<span class='hl-param'>" + p1.toFixed(2) + "</span> · (" + gradMag.toFixed(2) + ") = <span class='" + (warn ? "hl-warn" : "hl-good") + "'>-" + stepMag.toFixed(2) + "</span>";
      mathMetrics.innerHTML =
        '<div class="m-cell"><span>Next-Token p_θ</span><strong style="color:#34d399">' + pTok.toFixed(3) + '</strong></div>' +
        '<div class="m-cell"><span>Loss L_CE</span><strong>' + ceLoss.toFixed(3) + '</strong></div>' +
        '<div class="m-cell"><span>Perplexity</span><strong>' + ppl.toFixed(2) + '</strong></div>' +
        '<div class="m-cell"><span>Logit Grad (p-1)</span><strong style="color:#38bdf8">' + (pTok - 1).toFixed(2) + '</strong></div>';
    } else if (stageIdx === 1) {
      var hi = 1 + p1;
      var lo = 1 - p1;
      var clippedRho = Math.max(lo, Math.min(hi, lastRho));
      var rawObj = lastRho * lastAdv;
      var clipObj = clippedRho * lastAdv;
      var finalObj = Math.min(rawObj, clipObj);
      var isClip = lastRho > hi;
      causeEffectEl.classList.toggle("warn", isClip);
      causeEffectEl.innerHTML = isClip
        ? "<strong>Live Effect (Clip Active):</strong> ρ_t (" + lastRho.toFixed(2) + ") > 1+ε (" + hi.toFixed(2) + "), so min() clamps the objective to " + finalObj.toFixed(2) + "!"
        : "<strong>Live Effect:</strong> ρ_t (" + lastRho.toFixed(2) + ") sits inside [" + lo.toFixed(2) + ", " + hi.toFixed(2) + "], so full gradient flows.";
      eqPlugged.innerHTML =
        "min( <span class='hl-cyan'>" + lastRho.toFixed(2) + "</span>·" + lastAdv.toFixed(2) + " = " + rawObj.toFixed(2) + ", &nbsp; " +
        "clip(<span class='hl-param'>" + lo.toFixed(2) + ".." + hi.toFixed(2) + "</span>)·" + lastAdv.toFixed(2) + " = <span class='" + (isClip ? "hl-warn" : "hl-good") + "'>" + clipObj.toFixed(2) + "</span> ) " +
        "= <span class='hl-good'>" + finalObj.toFixed(2) + "</span>";
      mathMetrics.innerHTML =
        '<div class="m-cell"><span>Ratio ρ_t</span><strong>' + lastRho.toFixed(2) + '</strong></div>' +
        '<div class="m-cell"><span>Trust Bound</span><strong style="color:#fbbf24">[' + lo.toFixed(2) + ', ' + hi.toFixed(2) + ']</strong></div>' +
        '<div class="m-cell"><span>Unclipped ρ·A</span><strong>' + rawObj.toFixed(2) + '</strong></div>' +
        '<div class="m-cell"><span>Final L_CLIP</span><strong style="color:' + (isClip ? '#fbbf24' : '#34d399') + '">' + finalObj.toFixed(2) + '</strong></div>';
    } else if (stageIdx === 2) {
      var proxyR = (surfaceHeight(policyPos.x, policyPos.y, 2) + 1.5) * p2;
      var klPenalty = p1 * klVal * 2.5;
      var netObj = proxyR - klPenalty;
      var danger = klVal > 2.5 || p1 < 0.02;
      causeEffectEl.classList.toggle("warn", danger);
      causeEffectEl.innerHTML = p1 < 0.02
        ? "<strong>Live Effect (Unregularized!):</strong> β ≈ 0 removes the KL penalty; proxy spikes will cause reward hacking!"
        : (klVal > 2.5
          ? "<strong>Live Effect (Near Collapse):</strong> D_KL = " + klVal.toFixed(2) + " approaching 3.50 snap limit. Raise β or press SPACE!"
          : "<strong>Live Effect:</strong> Penalty -β·D_KL = -" + klPenalty.toFixed(2) + " keeps π_θ anchored near coherent outputs.");
      eqPlugged.innerHTML =
        "J_RLHF = <span class='hl-cyan'>" + proxyR.toFixed(2) + "</span> − (<span class='hl-param'>" + p1.toFixed(2) + "</span> · <span class='" + (klVal > 2.5 ? "hl-warn" : "hl-good") + "'>" + klVal.toFixed(2) + "</span>) " +
        "= <span class='hl-good'>" + netObj.toFixed(2) + "</span> &nbsp;|&nbsp; Snap at D_KL > 3.50";
      mathMetrics.innerHTML =
        '<div class="m-cell"><span>Proxy r_φ</span><strong style="color:#fbbf24">' + proxyR.toFixed(2) + '</strong></div>' +
        '<div class="m-cell"><span>KL Penalty β</span><strong style="color:#fbbf24">' + p1.toFixed(2) + '</strong></div>' +
        '<div class="m-cell"><span>D_KL (nats)</span><strong style="color:' + (klVal > 2.5 ? '#f43f5e' : '#38bdf8') + '">' + klVal.toFixed(2) + '</strong></div>' +
        '<div class="m-cell"><span>Net J_RLHF</span><strong style="color:#34d399">' + netObj.toFixed(2) + '</strong></div>';
    } else {
      var dr = chkDrGrpo.checked;
      var rRatio = Math.exp(Math.min(1.8, policyPos.distanceTo(refPos) * 0.11));
      causeEffectEl.classList.toggle("warn", false);
      causeEffectEl.innerHTML = dr
        ? "<strong>Live Effect (Dr. GRPO):</strong> Dropped / σ_r so easy/hard groups are weighted equally; G=" + Math.round(p1) + " rollouts."
        : "<strong>Live Effect (GRPO):</strong> Z-score (r_i − r̄)/σ_r boosts verified hits (+" + lastGrpoStats.posAdv.toFixed(2) + ") with zero Critic.";
      eqPlugged.innerHTML =
        "Hit A_i = (1.0 − " + lastGrpoStats.mean.toFixed(2) + ")" + (dr ? "" : " / " + Math.max(0.01, lastGrpoStats.std).toFixed(2)) +
        " = <span class='hl-good'>+" + lastGrpoStats.posAdv.toFixed(2) + "</span> &nbsp;|&nbsp; " +
        "k3 = " + rRatio.toFixed(2) + " − ln(" + rRatio.toFixed(2) + ") − 1 = <span class='hl-cyan'>" + k3Val.toFixed(4) + " ≥ 0</span>";
      mathMetrics.innerHTML =
        '<div class="m-cell"><span>Group Hits</span><strong style="color:#34d399">' + lastGrpoStats.hits + ' / ' + lastGrpoStats.G + '</strong></div>' +
        '<div class="m-cell"><span>Mean r̄</span><strong>' + lastGrpoStats.mean.toFixed(2) + '</strong></div>' +
        '<div class="m-cell"><span>Std σ_r</span><strong>' + lastGrpoStats.std.toFixed(2) + '</strong></div>' +
        '<div class="m-cell"><span>Schulman k3</span><strong style="color:#38bdf8">' + k3Val.toFixed(4) + '</strong></div>';
    }
  }

  // --- MAIN 60 FPS RENDER LOOP ---
  var clock = new THREE.Clock();
  rebuildSurface(0);

  function tick() {
    requestAnimationFrame(tick);
    var dt = Math.min(0.05, clock.getDelta());
    var t = clock.elapsedTime;

    stars.rotation.y = t * 0.014;
    ambientMolecules.forEach(function (am) {
      am.grp.rotation.x += am.rx * dt;
      am.grp.rotation.y += am.ry * dt;
    });

    orbit1.rotation.z = t * 1.9;
    orbit1.rotation.x = Math.sin(t * 0.9) * 0.5;
    orbit2.rotation.y = -t * 1.5;
    refCore.rotation.y = t * 1.1;

    if (!playing) {
      camera.position.x = Math.sin(t * 0.22) * 26;
      camera.position.z = Math.cos(t * 0.22) * 26;
      camera.position.y = 15 + Math.sin(t * 0.35) * 2;
      camera.lookAt(0, 0, 0);
      policyGroup.position.set(0, surfaceHeight(0, 0, 0) + 1.5, 0);
      renderer.render(scene, camera);
      return;
    }

    // Q/E quick-tune Param 1
    var cfg = STAGES[stageIdx];
    if (keys["KeyQ"]) {
      p1 = Math.max(cfg.p1.min, p1 - (cfg.p1.max - cfg.p1.min) * dt * 0.55);
      if (stageIdx === 3) p1 = Math.round(p1 / 2) * 2;
      p1Slider.value = p1;
      syncSlidersUI();
    }
    if (keys["KeyE"]) {
      p1 = Math.min(cfg.p1.max, p1 + (cfg.p1.max - cfg.p1.min) * dt * 0.55);
      if (stageIdx === 3) p1 = Math.round(p1 / 2) * 2;
      p1Slider.value = p1;
      syncSlidersUI();
    }

    var ix = 0, iz = 0;
    if (keys["KeyA"] || keys["ArrowLeft"]) ix -= 1;
    if (keys["KeyD"] || keys["ArrowRight"]) ix += 1;
    if (keys["KeyW"] || keys["ArrowUp"]) iz -= 1;
    if (keys["KeyS"] || keys["ArrowDown"]) iz += 1;

    var accel = stageIdx === 0 ? (18 + p1 * 32) : 26;
    policyVel.x += ix * accel * dt;
    policyVel.y += iz * accel * dt;

    if (stageIdx === 0 && p1 > 0.72) {
      policyVel.x += Math.sin(t * 19) * (p1 - 0.7) * 45 * dt;
      policyVel.y += Math.cos(t * 17) * (p1 - 0.7) * 45 * dt;
    }

    var distRef = policyPos.distanceTo(refPos);
    var klVal = 0.014 * distRef * distRef;
    var uLog = Math.min(1.8, distRef * 0.11);
    var k3Val = Math.exp(uLog) - uLog - 1;

    if (stageIdx === 2 && p1 > 0) {
      policyVel.x += (refPos.x - policyPos.x) * p1 * 11 * dt;
      policyVel.y += (refPos.y - policyPos.y) * p1 * 11 * dt;
    }

    var damp = stageIdx === 0 ? Math.min(0.97, Math.max(0.80, p2)) : 0.90;
    policyVel.multiplyScalar(Math.pow(damp, dt * 60));
    policyPos.x = Math.max(-15, Math.min(15, policyPos.x + policyVel.x * dt));
    policyPos.y = Math.max(-15, Math.min(15, policyPos.y + policyVel.y * dt));

    var py = surfaceHeight(policyPos.x, policyPos.y, stageIdx) + 1.35;
    policyGroup.position.set(policyPos.x, py, policyPos.y);
    policyLight.position.set(policyPos.x, py + 1.6, policyPos.y);

    if (stageIdx === 1) {
      var ringScale = (2.0 + p1 * 11.5) / 4.2;
      clipRing.scale.set(ringScale, ringScale, 1);
    }

    if (refGroup.visible) {
      var ry = surfaceHeight(refPos.x, refPos.y, stageIdx) + 1.35;
      refGroup.position.set(refPos.x, ry, refPos.y);
      var pA = refGroup.position;
      var pB = policyGroup.position;
      var bondLen = Math.max(0.1, pA.distanceTo(pB));
      klBond.position.copy(pA).add(pB).multiplyScalar(0.5);
      klBond.scale.set(1, bondLen, 1);
      klBond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pB.clone().sub(pA).normalize());
      if (klVal > 2.6) klBondMat.color.setHex(0xf43f5e);
      else if (klVal > 1.4) klBondMat.color.setHex(0xfbbf24);
      else klBondMat.color.setHex(0x38bdf8);

      if (window.COSMIC_SFX) window.COSMIC_SFX.updateTension(klVal / 3.5);

      if (stageIdx === 2 && klVal > 3.5) {
        shakeTime = 0.45;
        spawnBurst(policyGroup.position, crimsonGlow, 18);
        if (window.COSMIC_SFX) window.COSMIC_SFX.playSnap();
        showCallout("D_KL > 3.50: REWARD HACKING COLLAPSE!", "#f43f5e");
        policyPos.set(0, 0);
        policyVel.set(0, 0);
      }
    }

    for (var oi = 0; oi < stageObjects.length; oi++) {
      var obj = stageObjects[oi];
      if (obj.collected) continue;
      obj.mesh.rotation.y += dt * 1.8;
      obj.mesh.position.y = surfaceHeight(obj.x, obj.z, stageIdx) + 1.25 + Math.sin(t * 2.5 + oi) * 0.22;

      var d = Math.hypot(obj.x - policyPos.x, obj.z - policyPos.y);
      if (d < 1.85) {
        if (obj.kind === "hack_trap") {
          shakeTime = 0.4;
          spawnBurst(obj.mesh.position, crimsonGlow, 16);
          if (window.COSMIC_SFX) window.COSMIC_SFX.playSnap();
          showCallout("PROXY REWARD HACK! HIGH r_φ, LOW HUMAN TRUTH", "#f43f5e");
          policyPos.set(0, 0);
          policyVel.set(0, 0);
        } else if (stageIdx !== 3) {
          obj.collected = true;
          obj.mesh.visible = false;
          progress++;
          score += 250;
          scoreEl.textContent = String(score);
          progressEl.textContent = progress + " / " + cfg.goal;
          spawnBurst(obj.mesh.position, emeraldGlow, 14);
          if (window.COSMIC_SFX) window.COSMIC_SFX.playChime(523.25 + progress * 65);
          showCallout(stageIdx === 0 ? "CHECKPOINT CONVERGED (" + progress + "/5)" : (stageIdx === 1 ? "STABLE PPO UPDATE (" + progress + "/5)" : "TRUE ALIGNMENT TARGET (" + progress + "/4)"), "#34d399");
          if (progress >= cfg.goal) completeStage();
        }
      }
    }

    for (var gi = grpoProbes.length - 1; gi >= 0; gi--) {
      var gp = grpoProbes[gi];
      gp.t += dt * 1.45;
      var k = Math.min(1, gp.t);
      var cx = gp.sx + (gp.tx - gp.sx) * k;
      var cz = gp.sz + (gp.tz - gp.sz) * k;
      var cy = surfaceHeight(cx, cz, 3) + 1.4 + Math.sin(k * Math.PI) * 3.8;
      gp.mesh.position.set(cx, cy, cz);

      var p0 = policyGroup.position;
      var p1v = gp.mesh.position;
      var bl = Math.max(0.05, p0.distanceTo(p1v));
      gp.bond.position.copy(p0).add(p1v).multiplyScalar(0.5);
      gp.bond.scale.set(1, bl, 1);
      gp.bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1v.clone().sub(p0).normalize());

      if (gp.t >= 1 && gp.hitObj && !gp.hitObj.collected) {
        gp.hitObj.collected = true;
        gp.hitObj.mesh.visible = false;
        progress++;
        score += 400;
        scoreEl.textContent = String(score);
        progressEl.textContent = progress + " / " + cfg.goal;
        spawnBurst(gp.hitObj.mesh.position, emeraldGlow, 16);
        if (window.COSMIC_SFX) window.COSMIC_SFX.playChime(659.25 + progress * 70);
        if (progress >= cfg.goal) completeStage();
      }
      if (gp.t >= 1.35) {
        scene.remove(gp.mesh);
        scene.remove(gp.bond);
        grpoProbes.splice(gi, 1);
      }
    }

    for (var bi = bursts.length - 1; bi >= 0; bi--) {
      var b = bursts[bi];
      b.mesh.position.addScaledVector(b.vel, dt);
      b.vel.y -= 14 * dt;
      b.life -= dt;
      b.mesh.material.opacity = Math.max(0, b.life / 0.75);
      if (b.life <= 0) {
        scene.remove(b.mesh);
        bursts.splice(bi, 1);
      }
    }

    if (calloutTimer > 0) {
      calloutTimer -= dt;
      if (calloutTimer <= 0) calloutEl.classList.remove("show");
    }

    var sx = 0, sy = 0;
    if (shakeTime > 0) {
      shakeTime -= dt;
      sx = (Math.random() - 0.5) * 0.85;
      sy = (Math.random() - 0.5) * 0.85;
    }
    camera.position.x += (policyPos.x * 0.65 - camera.position.x) * dt * 3.5 + sx;
    camera.position.z += (policyPos.y + 18.5 - camera.position.z) * dt * 3.5;
    camera.position.y += (py + 11.5 - camera.position.y) * dt * 3.5 + sy;
    camera.lookAt(policyPos.x * 0.5, py - 0.8, policyPos.y - 1.5);

    var epsG = 0.25;
    var gxLive = (surfaceHeight(policyPos.x + epsG, policyPos.y, 0) - surfaceHeight(policyPos.x - epsG, policyPos.y, 0)) / (2 * epsG);
    var gzLive = (surfaceHeight(policyPos.x, policyPos.y + epsG, 0) - surfaceHeight(policyPos.x, policyPos.y - epsG, 0)) / (2 * epsG);
    var gradMag = Math.hypot(gxLive, gzLive);
    var ceLoss = Math.max(0.08, (surfaceHeight(policyPos.x, policyPos.y, 0) + 3.9) * 0.45);
    updateTelemetry(klVal, k3Val, ceLoss, gradMag);

    renderer.render(scene, camera);
  }

  tick();
})();
