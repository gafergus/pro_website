/* Next-Level 60fps Retina HTML5 Canvas Concept Animations
   Powers glenferguson.dev/ai_wiki/ (Contract, Memory, Loops, Graphs, Recovery, Vendors, RSI, RAG, LLM stages)
   and glenferguson.dev/llm-training/ (All 7 LLM training stages).
   Zero text overlap, smooth easing, glowing Bezier packets, live phase captions, Play/Pause + Restart. */
(function () {
  var CSS_ID = "gf-canvas-anim-css";
  if (!document.getElementById(CSS_ID)) {
    var st = document.createElement("style");
    st.id = CSS_ID;
    st.textContent =
      ".gf-anim-card{background:var(--mj-surface-elev,#14171f);border:1px solid var(--mj-border-strong,rgba(255,255,255,0.14));border-radius:14px;padding:14px 16px 12px;margin:20px 0 24px;box-shadow:0 10px 28px rgba(0,0,0,0.28);}" +
      ".gf-anim-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap;}" +
      ".gf-anim-title{font:600 11px/1.2 Inter,-apple-system,sans-serif;letter-spacing:0.11em;text-transform:uppercase;color:var(--mj-ink-muted,#9ca3af);}" +
      ".gf-anim-controls{display:flex;gap:6px;align-items:center;}" +
      ".gf-anim-canvas-wrap{position:relative;width:100%;aspect-ratio:16/6.2;border-radius:10px;overflow:hidden;background:#0a0c10;border:1px solid rgba(255,255,255,0.09);}" +
      ".gf-anim-canvas-wrap canvas{width:100%;height:100%;display:block;}" +
      ".gf-anim-caption{margin-top:9px;font:12.5px/1.45 Inter,-apple-system,sans-serif;color:var(--mj-ink-2,#a1a7b3);display:flex;align-items:center;gap:8px;min-height:20px;}" +
      ".gf-anim-dot{width:7px;height:7px;border-radius:50%;background:#10b981;flex:none;box-shadow:0 0 8px #10b981;}";
    document.head.appendChild(st);
  }

  // Drawing helpers (logical coordinate space: 720 x 280, generous spacing, zero overlap)
  var W = 720, H = 280;
  function rrect(ctx, x, y, w, h, r, fill, stroke, lw) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw || 1.5; ctx.stroke(); }
  }
  function txt(ctx, s, x, y, opts) {
    opts = opts || {};
    ctx.fillStyle = opts.color || "#e5e7eb";
    ctx.font = (opts.weight || "500") + " " + (opts.size || 12) + "px " + (opts.mono ? "ui-monospace,Menlo,monospace" : "Inter,-apple-system,sans-serif");
    ctx.textAlign = opts.align || "left";
    ctx.textBaseline = opts.base || "middle";
    ctx.fillText(s, x, y);
  }
  function glowDot(ctx, x, y, r, color) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function wire(ctx, x1, y1, x2, y2, color, dashed) {
    ctx.save();
    ctx.strokeStyle = color || "#334155";
    ctx.lineWidth = 2;
    if (dashed) ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function gridBg(ctx) {
    ctx.fillStyle = "#0a0c10";
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = "rgba(255,255,255,0.032)";
    ctx.lineWidth = 1;
    for (var x = 40; x < W; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke(); }
    for (var y = 40; y < H; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  }

  var SCENES = {
    // 1. HARNESS: CONTRACTS (Requirements vs Hypotheses + 4 Terminal States)
    "contract": {
      title: "Harness Pillar 1: Task Contract (Immutable Requirements vs. Pivoting Hypotheses)",
      caption: function (p) {
        if (p < 0.33) return "Phase 1: Hypothesis H1 (whitespace bug) is tested inside the immutable Contract boundary.";
        if (p < 0.66) return "Phase 2: H1 is disproven. Agent pivots to H2 (case-folding) without altering Requirements.";
        return "Phase 3: H2 passes all acceptance checks and emits explicit terminal state SUCCESS (never silent partial finish).";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.5) / 7.5;
        // Immutable Contract Wall
        rrect(ctx, 24, 24, 200, 232, 12, "#10b98114", "#10b981", 2);
        txt(ctx, "CONTRACT.YAML", 124, 48, { align: "center", color: "#10b981", weight: "700", size: 12, mono: true });
        txt(ctx, "IMMUTABLE BOUNDARY", 124, 66, { align: "center", color: "#6ee7b7", size: 10 });
        rrect(ctx, 40, 88, 168, 34, 6, "#11161f", "#10b98166"); txt(ctx, "✓ Preserve Public API", 52, 105, { size: 11 });
        rrect(ctx, 40, 132, 168, 34, 6, "#11161f", "#10b98166"); txt(ctx, "✓ No Schema Changes", 52, 149, { size: 11 });
        rrect(ctx, 40, 176, 168, 34, 6, "#11161f", "#10b98166"); txt(ctx, "✓ Repro -> Fix -> Pass", 52, 193, { size: 11 });
        txt(ctx, "Edit req? -> ESCALATE", 124, 232, { align: "center", color: "#f59e0b", size: 10.5, mono: true });

        // Working Hypotheses Box
        rrect(ctx, 268, 28, 214, 224, 12, "#131720", "#334155", 1.5);
        txt(ctx, "MUTABLE HYPOTHESES", 375, 50, { align: "center", color: "#94a3b8", weight: "700", size: 11, mono: true });
        var h1Done = p >= 0.33;
        var h2Active = p >= 0.33;
        var h2Pass = p >= 0.68;
        rrect(ctx, 286, 76, 178, 58, 8, h1Done ? "#f8717118" : "#f59e0b1a", h1Done ? "#f87171" : "#f59e0b", 1.6);
        txt(ctx, "H1: Trailing whitespace", 300, 96, { size: 11.5, color: "#f3f4f6" });
        txt(ctx, h1Done ? "REJECTED (test passed)" : "Testing hypothesis...", 300, 116, { size: 10.5, color: h1Done ? "#f87171" : "#fbbf24", mono: true });

        rrect(ctx, 286, 154, 178, 58, 8, h2Pass ? "#10b98122" : (h2Active ? "#38bdf81a" : "#181d27"), h2Pass ? "#10b981" : (h2Active ? "#38bdf8" : "#334155"), 1.6);
        txt(ctx, "H2: Email case-folding", 300, 174, { size: 11.5, color: h2Active ? "#f3f4f6" : "#64748b" });
        txt(ctx, h2Pass ? "CONFIRMED (fix passes)" : (h2Active ? "Testing pivot..." : "Queued"), 300, 194, { size: 10.5, color: h2Pass ? "#10b981" : (h2Active ? "#38bdf8" : "#64748b"), mono: true });

        // 4 Terminal States
        rrect(ctx, 526, 28, 170, 224, 12, "#131720", "#334155", 1.5);
        txt(ctx, "TERMINAL STATES", 611, 50, { align: "center", color: "#94a3b8", weight: "700", size: 11, mono: true });
        var states = [["SUCCESS", "#10b981", h2Pass], ["BLOCKED", "#f59e0b", false], ["BUDGET_EXHAUSTED", "#f43f5e", false], ["STALLED", "#a78bfa", false]];
        states.forEach(function (st, i) {
          var y = 76 + i * 42;
          rrect(ctx, 540, y, 142, 30, 6, st[2] ? st[1] + "28" : "#181d27", st[2] ? st[1] : "#2b3240", st[2] ? 2 : 1);
          txt(ctx, st[0], 611, y + 15, { align: "center", size: 10.5, mono: true, color: st[2] ? st[1] : "#64748b", weight: st[2] ? "700" : "500" });
        });

        // Animated signal packet
        wire(ctx, 224, 140, 268, 140, "#10b981");
        wire(ctx, 482, 182, 526, 91, h2Pass ? "#10b981" : "#334155", !h2Pass);
        if (p < 0.33) {
          var k = ease(p / 0.33);
          glowDot(ctx, lerp(224, 286, k), lerp(140, 105, k), 5.5, "#fbbf24");
        } else if (p < 0.68) {
          var k2 = ease((p - 0.33) / 0.35);
          glowDot(ctx, 375, lerp(134, 154, k2), 5.5, "#38bdf8");
        } else {
          var k3 = ease((p - 0.68) / 0.32);
          glowDot(ctx, lerp(482, 540, k3), lerp(182, 91, k3), 6, "#10b981");
        }
      }
    },

    // 2. HARNESS: MEMORY, STATE, CONTEXT & HISTORY
    "memory": {
      title: "Harness Pillar 2: Separating Context, Task State (Rejected Hypotheses), Memory TTL & History",
      caption: function (p) {
        if (p < 0.35) return "Active Context stays lean; confirmed facts & rejected hypotheses persist in TASK_STATE.yaml.";
        if (p < 0.70) return "Long-Term Memory (SQLite FTS5) enforces TTL expiry so stale environment facts auto-evict.";
        return "Event History records an immutable append-only audit log outside the prompt window.";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.2) / 7.2;
        var boxes = [
          { x: 24, y: 34, w: 158, h: 212, title: "1. CONTEXT", sub: "Working View", col: "#38bdf8" },
          { x: 196, y: 34, w: 164, h: 212, title: "2. TASK STATE", sub: "TASK_STATE.yaml", col: "#10b981" },
          { x: 374, y: 34, w: 164, h: 212, title: "3. MEMORY", sub: "SQLite FTS5 + TTL", col: "#f59e0b" },
          { x: 552, y: 34, w: 144, h: 212, title: "4. HISTORY", sub: "Append-Only Log", col: "#a78bfa" }
        ];
        boxes.forEach(function (b) {
          rrect(ctx, b.x, b.y, b.w, b.h, 10, "#12161f", b.col + "88", 1.5);
          txt(ctx, b.title, b.x + b.w / 2, b.y + 22, { align: "center", color: b.col, weight: "700", size: 11, mono: true });
          txt(ctx, b.sub, b.x + b.w / 2, b.y + 40, { align: "center", color: "#94a3b8", size: 10 });
        });
        // Context items
        rrect(ctx, 36, 92, 134, 28, 5, "#1b2230", "#38bdf866"); txt(ctx, "auth.py (L40-85)", 46, 106, { size: 10.5, mono: true });
        rrect(ctx, 36, 130, 134, 28, 5, "#1b2230", "#38bdf866"); txt(ctx, "CONTRACT.yaml", 46, 144, { size: 10.5, mono: true });
        rrect(ctx, 36, 168, 134, 28, 5, "#1b2230", "#334155"); txt(ctx, "No raw logs here", 46, 182, { size: 10, color: "#64748b" });

        // Task State items (Confirmed + Rejected!)
        rrect(ctx, 208, 92, 140, 34, 5, "#10b9811c", "#10b981"); txt(ctx, "✓ Case bug repro", 218, 109, { size: 10.5, color: "#6ee7b7" });
        rrect(ctx, 208, 136, 140, 44, 5, "#f871711a", "#f87171");
        txt(ctx, "✗ Rejected: space", 218, 152, { size: 10.5, color: "#fca5a5", weight: "600" });
        txt(ctx, "Never re-try on crash", 218, 168, { size: 9.5, color: "#f87171" });
        rrect(ctx, 208, 190, 140, 30, 5, "#1b2230", "#334155"); txt(ctx, "Next: lower() lookup", 218, 205, { size: 10, color: "#cbd5e1" });

        // Memory TTL bars (live countdown!)
        var ttl = Math.max(0.06, 1 - ((p * 1.35) % 1));
        txt(ctx, "repo: convention (∞)", 386, 102, { size: 10, color: "#e5e7eb" });
        rrect(ctx, 386, 112, 138, 8, 4, "#1e293b"); rrect(ctx, 386, 112, 138, 8, 4, "#10b981");
        txt(ctx, "env: port_5432 (TTL)", 386, 146, { size: 10, color: ttl < 0.25 ? "#f87171" : "#fbbf24" });
        rrect(ctx, 386, 156, 138, 8, 4, "#1e293b"); rrect(ctx, 386, 156, 138 * ttl, 8, 4, ttl < 0.25 ? "#f87171" : "#f59e0b");
        txt(ctx, ttl < 0.25 ? "EXPIRED -> auto-pruned" : "Valid (" + Math.round(ttl * 60) + "m left)", 386, 180, { size: 9.5, mono: true, color: ttl < 0.25 ? "#f87171" : "#94a3b8" });

        // History scroll
        ["#101 read auth.py", "#102 pytest (fail)", "#103 edit auth.py", "#104 pytest (pass)"].forEach(function (ev, idx) {
          var active = Math.floor(p * 4) === idx;
          rrect(ctx, 562, 92 + idx * 34, 124, 26, 4, active ? "#a78bfa28" : "#181d27", active ? "#a78bfa" : "#2b3240");
          txt(ctx, ev, 570, 105 + idx * 34, { size: 9.5, mono: true, color: active ? "#ddd6fe" : "#94a3b8" });
        });
        glowDot(ctx, lerp(103, 624, ease(p)), 256, 5, "#10b981");
      }
    },

    // 3. HARNESS: EVIDENCE LOOPS & FAILURE ENVELOPE
    "loops": {
      title: "Harness Pillar 3: Evidence-Driven Loop (Environment Failure vs. App Bug + 3-Fail RCA)",
      caption: function (p) {
        if (p < 0.45) return "Run 1: Test DB port fails -> Envelope emits environment_failure (0 checks run) -> Restarts DB, code untouched!";
        if (p < 0.80) return "Run 2: Real test fails -> Envelope emits application_failure -> Agent patches code cleanly.";
        return "Guardrail: 3 consecutive failures trip the Anti-Doom-Loop Breaker and force Root-Cause Analysis.";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.5) / 7.5;
        var isEnv = p < 0.45;
        rrect(ctx, 26, 98, 120, 56, 10, "#18202c", "#38bdf8", 1.8);
        txt(ctx, "PRODUCE", 86, 120, { align: "center", weight: "700", size: 12, color: "#38bdf8" });
        txt(ctx, "Patch / Run", 86, 138, { align: "center", size: 10, color: "#94a3b8" });

        rrect(ctx, 206, 98, 150, 56, 10, "#18202c", "#f59e0b", 1.8);
        txt(ctx, "TOOL ENVELOPE", 281, 120, { align: "center", weight: "700", size: 11.5, color: "#fbbf24" });
        txt(ctx, isEnv ? "environment_failure" : "application_failure", 281, 138, { align: "center", size: 10, mono: true, color: isEnv ? "#fbbf24" : "#f87171" });

        // Top branch: Infra restart (code untouched)
        rrect(ctx, 434, 34, 256, 62, 10, isEnv ? "#f59e0b22" : "#141821", isEnv ? "#f59e0b" : "#334155", 1.8);
        txt(ctx, "INFRA FIX (Restart Postgres)", 562, 56, { align: "center", weight: "700", size: 11.5, color: isEnv ? "#fbbf24" : "#64748b" });
        txt(ctx, "Code stays untouched (checks_executed=0)", 562, 76, { align: "center", size: 10, color: isEnv ? "#fde68a" : "#64748b" });

        // Bottom branch: Targeted code fix
        rrect(ctx, 434, 152, 256, 62, 10, !isEnv ? "#10b98122" : "#141821", !isEnv ? "#10b981" : "#334155", 1.8);
        txt(ctx, "TARGETED PATCH & RE-CHECK", 562, 174, { align: "center", weight: "700", size: 11.5, color: !isEnv ? "#10b981" : "#64748b" });
        txt(ctx, "Real bug evidence -> Pass + log_ref", 562, 194, { align: "center", size: 10, color: !isEnv ? "#a7f3d0" : "#64748b" });

        // Anti-doom-loop bar
        rrect(ctx, 26, 232, 664, 30, 6, "#141821", "#f43f5e55", 1);
        txt(ctx, "ANTI-DOOM-LOOP CIRCUIT BREAKER:  3 consecutive failures -> STOP patching & run Root-Cause Analysis", 358, 247, { align: "center", size: 10.5, mono: true, color: "#fda4af" });

        wire(ctx, 146, 126, 206, 126, "#38bdf8");
        wire(ctx, 356, 116, 434, 65, isEnv ? "#f59e0b" : "#334155", !isEnv);
        wire(ctx, 356, 136, 434, 183, !isEnv ? "#10b981" : "#334155", isEnv);

        var k = isEnv ? (p / 0.45) : ((p - 0.45) / 0.55);
        if (k < 0.45) {
          glowDot(ctx, lerp(146, 206, k / 0.45), 126, 5.5, "#38bdf8");
        } else {
          var k2 = ease((k - 0.45) / 0.55);
          glowDot(ctx, lerp(356, 434, k2), lerp(isEnv ? 116 : 136, isEnv ? 65 : 183, k2), 6, isEnv ? "#f59e0b" : "#10b981");
        }
      }
    },

    // 4. HARNESS: DEPENDENCY GRAPHS & PARTIAL RETURNS
    "graphs": {
      title: "Harness Pillar 4: Explicit Dependency Graph & Targeted Partial Rejection Returns",
      caption: function (p) {
        if (p < 0.45) return "Parallel fan-out: Code, Regression Tests, and Docs run in conflict-free branches.";
        if (p < 0.78) return "Docs fails review! REJECTION_RETURN.yaml loops ONLY Docs back while locking verified Code & Tests green.";
        return "Assembled boundary re-verified -> Ready for PR Delivery without destabilizing passing code.";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.5) / 7.5;
        var docsFail = p >= 0.42 && p < 0.80;
        var allDone = p >= 0.80;

        // Left start node
        rrect(ctx, 22, 108, 110, 52, 8, "#18202c", "#38bdf8", 1.6);
        txt(ctx, "REPRODUCE", 77, 134, { align: "center", weight: "700", size: 11, color: "#38bdf8" });

        // 3 Parallel branches
        var branches = [
          { y: 34, label: "CODE PATCH", sub: "✓ Verified & Locked", col: "#10b981" },
          { y: 108, label: "REGRESSION TEST", sub: "✓ Verified & Locked", col: "#10b981" },
          { y: 182, label: "DOCS UPDATE", sub: docsFail ? "✗ Rejected (scoped)" : (allDone ? "✓ Fixed & Verified" : "Running check..."), col: docsFail ? "#f43f5e" : (allDone ? "#10b981" : "#f59e0b") }
        ];
        branches.forEach(function (b) {
          wire(ctx, 132, 134, 210, b.y + 26, "#475569");
          wire(ctx, 396, b.y + 26, 470, 134, b.col);
          rrect(ctx, 210, b.y, 186, 52, 8, b.col + "1c", b.col, 1.8);
          txt(ctx, b.label, 303, b.y + 19, { align: "center", weight: "700", size: 11, color: b.col });
          txt(ctx, b.sub, 303, b.y + 37, { align: "center", size: 10, color: "#cbd5e1" });
        });

        // Verify & Deliver
        rrect(ctx, 470, 108, 102, 52, 8, "#18202c", allDone ? "#10b981" : "#f59e0b", 1.8);
        txt(ctx, "VERIFY", 521, 134, { align: "center", weight: "700", size: 11.5, color: allDone ? "#10b981" : "#fbbf24" });
        wire(ctx, 572, 134, 608, 134, allDone ? "#10b981" : "#334155");
        rrect(ctx, 608, 108, 92, 52, 8, allDone ? "#10b98126" : "#141821", allDone ? "#10b981" : "#334155", 1.8);
        txt(ctx, "PR READY", 654, 134, { align: "center", weight: "700", size: 11, color: allDone ? "#10b981" : "#64748b" });

        // Targeted return arc (ONLY to Docs!)
        if (docsFail) {
          ctx.save();
          ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
          ctx.beginPath(); ctx.moveTo(521, 160); ctx.quadraticCurveTo(430, 266, 303, 236); ctx.stroke();
          ctx.restore();
          txt(ctx, "REJECTION_RETURN.yaml (Code & Tests untouched!)", 430, 264, { align: "center", size: 10.5, mono: true, color: "#fda4af" });
          var rk = ease((p - 0.42) / 0.38);
          glowDot(ctx, lerp(521, 303, rk), 240 - Math.sin(rk * Math.PI) * 18, 5.5, "#f43f5e");
        } else if (p < 0.42) {
          var fk = ease(p / 0.42);
          glowDot(ctx, lerp(132, 210, fk), lerp(134, 60, fk), 4.5, "#10b981");
          glowDot(ctx, lerp(132, 210, fk), 134, 4.5, "#10b981");
          glowDot(ctx, lerp(132, 210, fk), lerp(134, 208, fk), 4.5, "#f59e0b");
        } else {
          var dk = ease((p - 0.80) / 0.20);
          glowDot(ctx, lerp(572, 608, dk), 134, 6, "#10b981");
        }
      }
    },

    // 5. HARNESS: RECONCILIATION RECOVERY
    "recovery": {
      title: "Harness Pillar 5: Reconciliation Recovery (Zero Duplicate External Side Effects)",
      caption: function (p) {
        if (p < 0.35) return "Step 1: External PR / Payment moves Planned -> Submitted with stable idempotency_key.";
        if (p < 0.70) return "Step 2: Network times out (Outcome_Unknown). Harness DOES NOT blindly retry; it queries the external ledger.";
        return "Step 3: External ledger confirms resource already exists -> State reconciles to Confirmed (0 duplicates!).";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.5) / 7.5;
        var steps = [
          { x: 26, label: "PLANNED", col: "#94a3b8", on: true },
          { x: 186, label: "SUBMITTED", col: "#38bdf8", on: p >= 0.15 },
          { x: 356, label: "OUTCOME\nUNKNOWN", col: "#f59e0b", on: p >= 0.35 },
          { x: 546, label: "CONFIRMED", col: "#10b981", on: p >= 0.72 }
        ];
        wire(ctx, 146, 86, 186, 86, "#38bdf8");
        wire(ctx, 316, 86, 356, 86, "#f59e0b", true);
        wire(ctx, 496, 86, 546, 86, p >= 0.72 ? "#10b981" : "#334155");

        steps.forEach(function (s, idx) {
          var w = idx === 2 ? 140 : 126;
          rrect(ctx, s.x, 54, w, 64, 10, s.on ? s.col + "20" : "#141821", s.on ? s.col : "#334155", s.on ? 2 : 1.2);
          var lines = s.label.split("\n");
          if (lines.length === 1) {
            txt(ctx, lines[0], s.x + w / 2, 86, { align: "center", weight: "700", size: 11.5, color: s.on ? s.col : "#64748b", mono: true });
          } else {
            txt(ctx, lines[0], s.x + w / 2, 76, { align: "center", weight: "700", size: 11, color: s.on ? s.col : "#64748b", mono: true });
            txt(ctx, lines[1], s.x + w / 2, 96, { align: "center", weight: "700", size: 11, color: s.on ? s.col : "#64748b", mono: true });
          }
        });

        // External Ledger box below
        rrect(ctx, 210, 176, 320, 74, 10, "#131823", "#10b98188", 1.6);
        txt(ctx, "EXTERNAL SYSTEM (GitHub / Bank Ledger)", 370, 198, { align: "center", size: 11, weight: "700", color: "#e5e7eb" });
        txt(ctx, p >= 0.55 ? "GET ?idempotency_key=k_91 -> FOUND (PR #42 exists!)" : "idempotency_key = k_91", 370, 224, { align: "center", size: 10.5, mono: true, color: p >= 0.55 ? "#10b981" : "#94a3b8" });

        // Reconcile query line
        wire(ctx, 426, 118, 426, 176, p >= 0.35 ? "#f59e0b" : "#334155", true);
        if (p >= 0.35 && p < 0.72) {
          var qk = (p - 0.35) / 0.37;
          var yDot = qk < 0.5 ? lerp(118, 176, qk * 2) : lerp(176, 118, (qk - 0.5) * 2);
          glowDot(ctx, 426, yDot, 6, qk < 0.5 ? "#f59e0b" : "#10b981");
        } else if (p < 0.35) {
          glowDot(ctx, lerp(146, 356, ease(p / 0.35)), 86, 5.5, "#38bdf8");
        } else {
          glowDot(ctx, lerp(496, 546, ease((p - 0.72) / 0.28)), 86, 6, "#10b981");
        }
      }
    },

    // 6. VENDORS: CLAUDE VS GEMINI VS CODEX
    "vendors": {
      title: "Single Source of Truth: config/harness.yaml Compiling to Claude, Gemini & Codex",
      caption: function () { return "Edit rules once in config/harness.yaml -> SHA-256 parity lock keeps all 3 coding agents synced across Global, Repo, and Subdir tiers."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 5.5) / 5.5;
        rrect(ctx, 30, 88, 210, 96, 12, "#10b98120", "#10b981", 2);
        txt(ctx, "config/harness.yaml", 135, 122, { align: "center", weight: "700", size: 13, mono: true, color: "#10b981" });
        txt(ctx, "Single Source of Truth", 135, 145, { align: "center", size: 11, color: "#a7f3d0" });
        txt(ctx, "SHA-256 Parity Verified", 135, 165, { align: "center", size: 10, mono: true, color: "#6ee7b7" });

        var targets = [
          { y: 34, name: "Gemini / Antigravity", files: "GEMINI.md · .agent/{rules,skills,hooks}", col: "#10b981" },
          { y: 110, name: "Claude Code", files: "CLAUDE.md · .claude/{settings.json,agents}", col: "#f43f5e" },
          { y: 186, name: "OpenAI Codex (GPT)", files: "AGENTS.md · codex_verify.sh", col: "#38bdf8" }
        ];
        targets.forEach(function (tg) {
          wire(ctx, 240, 136, 376, tg.y + 28, tg.col, true);
          rrect(ctx, 376, tg.y, 314, 56, 10, "#141822", tg.col, 1.7);
          txt(ctx, tg.name, 394, tg.y + 20, { weight: "700", size: 12.5, color: tg.col });
          txt(ctx, tg.files, 394, tg.y + 40, { size: 10.5, mono: true, color: "#cbd5e1" });
          glowDot(ctx, lerp(240, 376, ease(p)), lerp(136, tg.y + 28, ease(p)), 5, tg.col);
        });
      }
    },

    // 7. RSI: EVOLUTIONARY ARCHIVE
    "rsi": {
      title: "Recursive Self-Improvement (DGM & AlphaEvolve): Archive Evolution Against Exact Verifiers",
      caption: function (p) {
        if (p < 0.5) return "Meta-agent mutates its own harness/algorithm; failed mutations are discarded at the exact benchmark gate.";
        return "Verified breakthroughs (SWE-bench 20% -> 50%, AlphaEvolve 0.7% compute gain) are promoted into the archive.";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 6.5) / 6.5;
        var nodes = [
          { x: 76, y: 140, lbl: "A0", sub: "20%", col: "#94a3b8" },
          { x: 224, y: 74, lbl: "A1", sub: "31%", col: "#10b981" },
          { x: 224, y: 206, lbl: "bad", sub: "fail", col: "#f43f5e" },
          { x: 396, y: 140, lbl: "VERIFIER", sub: "exact", col: "#f59e0b" },
          { x: 604, y: 140, lbl: "A*", sub: "50%", col: "#10b981" }
        ];
        wire(ctx, 104, 140, 196, 74, "#10b981");
        wire(ctx, 104, 140, 196, 206, "#f43f5e", true);
        wire(ctx, 252, 74, 344, 140, "#10b981");
        wire(ctx, 448, 140, 570, 140, "#10b981");

        nodes.forEach(function (n, idx) {
          if (idx === 3) {
            rrect(ctx, 344, 106, 104, 68, 10, "#f59e0b1c", "#f59e0b", 2);
            txt(ctx, "EXACT", 396, 130, { align: "center", weight: "700", size: 11.5, color: "#fbbf24" });
            txt(ctx, "VERIFIER", 396, 148, { align: "center", weight: "700", size: 11.5, color: "#fbbf24" });
          } else {
            var rad = idx === 4 ? 34 : 28;
            ctx.beginPath(); ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
            ctx.fillStyle = n.col + "22"; ctx.fill();
            ctx.strokeStyle = n.col; ctx.lineWidth = 2; ctx.stroke();
            txt(ctx, n.lbl, n.x, n.y - 7, { align: "center", weight: "700", size: 12, color: n.col, mono: true });
            txt(ctx, n.sub, n.x, n.y + 10, { align: "center", size: 10.5, color: "#e5e7eb", mono: true });
          }
        });
        if (p < 0.35) {
          var k = ease(p / 0.35);
          glowDot(ctx, lerp(104, 196, k), lerp(140, 74, k), 5.5, "#10b981");
          glowDot(ctx, lerp(104, 196, k), lerp(140, 206, k), 4.5, "#f43f5e");
        } else if (p < 0.68) {
          var k2 = ease((p - 0.35) / 0.33);
          glowDot(ctx, lerp(252, 344, k2), lerp(74, 140, k2), 5.5, "#10b981");
        } else {
          var k3 = ease((p - 0.68) / 0.32);
          glowDot(ctx, lerp(448, 570, k3), 140, 6.5, "#10b981");
        }
      }
    },

    // 8. LLM STAGE 1: PRE-TRAINING
    "pretraining": {
      title: "Stage 01: Autoregressive Next-Token Prediction & Logit Gradient (p - 1)",
      caption: function () { return "Causal window slides over Darwin Ch. III BPE tokens; cross-entropy pulls the true next token UP and pushes competing tokens DOWN."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 5.5) / 5.5;
        var toks = ["I", "should", "premise", "that"];
        toks.forEach(function (tk, i) {
          var x = 28 + i * 94;
          var isTarget = i === 3;
          rrect(ctx, x, 72, 84, 46, 8, isTarget ? "#10b98122" : "#171d29", isTarget ? "#10b981" : "#334155", isTarget ? 2 : 1.4);
          txt(ctx, tk, x + 42, 95, { align: "center", mono: true, size: 12.5, weight: isTarget ? "700" : "500", color: isTarget ? "#10b981" : "#e5e7eb" });
        });
        wire(ctx, 394, 95, 452, 95, "#10b981", true);
        glowDot(ctx, lerp(394, 452, ease(p)), 95, 5.5, "#10b981");

        rrect(ctx, 456, 36, 238, 208, 12, "#131722", "#334155", 1.5);
        txt(ctx, "VOCAB LOGIT UPDATE", 575, 58, { align: "center", size: 11, weight: "700", mono: true, color: "#94a3b8" });
        var wGood = lerp(110, 198, ease(Math.sin(p * Math.PI)));
        var wBad = lerp(136, 34, ease(Math.sin(p * Math.PI)));
        txt(ctx, '"that" (true): grad = p - 1', 474, 94, { size: 11, mono: true, color: "#10b981" });
        rrect(ctx, 474, 108, wGood, 16, 4, "#10b981");
        txt(ctx, '"think" (wrong): grad = +p', 474, 156, { size: 11, mono: true, color: "#f87171" });
        rrect(ctx, 474, 170, wBad, 16, 4, "#f87171");
        txt(ctx, "L = -ln(p_θ) -> PPL = exp(L)", 474, 218, { size: 10.5, mono: true, color: "#94a3b8" });
      }
    },

    // 9. LLM STAGE 2: SFT MASKING
    "sft": {
      title: "Stage 02: Supervised Fine-Tuning: Assistant-Only (-100) Loss Masking",
      caption: function () { return "Backward gradients deflect off dashed -100 prompt shields and flow 100% into the green assistant response tokens."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 5.0) / 5.0;
        rrect(ctx, 28, 66, 276, 84, 10, "#171c26", "#475569", 1.5);
        txt(ctx, "USER PROMPT TOKENS", 166, 94, { align: "center", weight: "700", size: 12, color: "#94a3b8", mono: true });
        txt(ctx, "labels = -100 (MASKED SHIELD)", 166, 120, { align: "center", size: 11, color: "#f87171", mono: true });

        rrect(ctx, 328, 66, 364, 84, 10, "#10b9811c", "#10b981", 2);
        txt(ctx, "ASSISTANT RESPONSE + <|endoftext|>", 510, 94, { align: "center", weight: "700", size: 12, color: "#10b981", mono: true });
        txt(ctx, "100% of cross-entropy gradients update π_θ(y | x)", 510, 120, { align: "center", size: 11, color: "#a7f3d0" });

        // Animated gradient pulse strictly under response
        wire(ctx, 328, 194, 692, 194, "#10b981");
        glowDot(ctx, lerp(692, 328, ease(p)), 194, 6.5, "#10b981");
        // Blocked X under prompt
        rrect(ctx, 134, 178, 64, 32, 6, "#f8717122", "#f87171", 1.4);
        txt(ctx, "0 grad", 166, 194, { align: "center", size: 11, mono: true, color: "#fca5a5" });
        txt(ctx, "Prevents prompt memorization and stops fake follow-up user turns.", 360, 244, { align: "center", size: 11.5, color: "#94a3b8" });
      }
    },

    // 10. LLM STAGE 3: RLHF PPO-CLIP
    "rlhf": {
      title: "Stage 03: Online PPO-Clip Trust Region & Frozen Reference KL Tether",
      caption: function () { return "Policy π_θ pushes toward higher reward r_φ, bounces off the red 1+ε clip wall, and stays anchored to π_ref via -β KL."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 5.5) / 5.5;
        rrect(ctx, 196, 48, 280, 152, 10, "#10b98114", "#10b98188", 1.6);
        txt(ctx, "SAFE TRUST REGION  [0.80, 1.20]", 336, 70, { align: "center", weight: "700", size: 11, color: "#10b981", mono: true });
        wire(ctx, 64, 132, 656, 132, "#475569");
        // Clip wall
        wire(ctx, 476, 44, 476, 206, "#f43f5e");
        txt(ctx, "CLIP WALL 1+ε", 548, 70, { align: "center", weight: "700", size: 11, color: "#f43f5e", mono: true });

        var xDot = p < 0.55 ? lerp(336, 486, ease(p / 0.55)) : lerp(486, 456, ease((p - 0.55) / 0.45));
        // KL spring tether from pi_ref (336) to pi_theta (xDot)
        wire(ctx, 336, 132, xDot, 132, "#38bdf8", true);
        glowDot(ctx, 336, 132, 7, "#38bdf8");
        txt(ctx, "π_ref", 336, 158, { align: "center", size: 11, mono: true, color: "#38bdf8" });
        glowDot(ctx, Math.min(xDot, 476), 132, 10, xDot >= 474 ? "#f43f5e" : "#f97316");
        txt(ctx, "π_θ", Math.min(xDot, 476), 106, { align: "center", size: 11.5, weight: "700", mono: true, color: "#fff" });
        txt(ctx, "R_t = -β(log π_θ - log π_ref) + 1[t=T] · r_φ(x, y)", 360, 240, { align: "center", size: 11.5, mono: true, color: "#cbd5e1" });
      }
    },

    // 11. LLM STAGE 4: LORA & DPO
    "lora-dpo": {
      title: "Stage 04: LoRA Low-Rank Adapter (0.39% Params) & Closed-Form DPO Merge",
      caption: function () { return "Base matrix W_0 stays frozen (99.6%); gradients flow only through slim rank-8 matrices A and B, then merge into W_merged at 0 ms latency."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 5.5) / 5.5;
        rrect(ctx, 26, 102, 74, 54, 8, "#18202c", "#94a3b8", 1.5); txt(ctx, "x", 63, 129, { align: "center", size: 14, mono: true });
        rrect(ctx, 166, 36, 224, 62, 10, "#1e2532", "#64748b", 1.5); txt(ctx, "Frozen W_0 (16.78M)", 278, 67, { align: "center", size: 12, mono: true, color: "#94a3b8" });
        rrect(ctx, 178, 154, 88, 44, 8, "#10b98122", "#10b981", 1.8); txt(ctx, "A (r=8)", 222, 176, { align: "center", size: 11.5, mono: true, color: "#10b981", weight: "700" });
        rrect(ctx, 294, 154, 88, 44, 8, "#10b98122", "#10b981", 1.8); txt(ctx, "B (r=8)", 338, 176, { align: "center", size: 11.5, mono: true, color: "#10b981", weight: "700" });
        wire(ctx, 100, 129, 166, 67, "#475569");
        wire(ctx, 100, 129, 178, 176, "#10b981", true);
        wire(ctx, 266, 176, 294, 176, "#10b981", true);
        wire(ctx, 382, 176, 476, 129, "#10b981", true);
        wire(ctx, 390, 67, 476, 129, "#475569");
        rrect(ctx, 476, 92, 212, 74, 10, "#131926", "#10b981", 2);
        txt(ctx, "W_merged = W_0 + (α/r)BA", 582, 118, { align: "center", size: 11.5, mono: true, color: "#f3f4f6", weight: "700" });
        txt(ctx, "0 ms extra serving latency", 582, 142, { align: "center", size: 11, color: "#10b981" });
        glowDot(ctx, lerp(100, 476, ease(p)), p < 0.25 ? lerp(129, 176, p * 4) : (p < 0.75 ? 176 : lerp(176, 129, (p - 0.75) * 4)), 6, "#10b981");
        txt(ctx, "DPO eliminates both Critic and Reward Model: L_DPO = -ln σ(β Δlog_ratio)", 360, 244, { align: "center", size: 11, mono: true, color: "#94a3b8" });
      }
    },

    // 12. LLM STAGE 5: DISTILLATION
    "distillation": {
      title: "Stage 05: Knowledge Distillation: Reverse KL Crushing Student Hallucinations",
      caption: function () { return "70B Teacher transfers softened dark knowledge to a 0.5B Student; Reverse KL ruthlessly collapses hallucinated tail tokens."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 5.5) / 5.5;
        var k = ease(Math.sin(p * Math.PI));
        rrect(ctx, 24, 34, 276, 186, 10, "#131722", "#334155", 1.5);
        txt(ctx, "70B TEACHER  p_T (τ = 2.0)", 162, 58, { align: "center", size: 11, weight: "700", mono: true, color: "#e5e7eb" });
        [["flowers", 0.74, "#10b981"], ["plants", 0.16, "#64748b"], ["wolves", 0.01, "#f87171"]].forEach(function (row, i) {
          var y = 96 + i * 38;
          txt(ctx, row[0], 40, y, { size: 11, mono: true, color: row[2] });
          rrect(ctx, 114, y - 7, Math.max(6, row[1] * 165), 14, 4, row[2]);
        });

        wire(ctx, 300, 127, 404, 127, "#10b981", true);
        glowDot(ctx, lerp(300, 404, ease(p)), 127, 6, "#10b981");
        txt(ctx, "τ² Reverse KL", 352, 108, { align: "center", size: 10.5, weight: "700", color: "#10b981" });

        rrect(ctx, 408, 34, 286, 186, 10, "#131722", "#10b981", 1.8);
        txt(ctx, "0.5B STUDENT  p_S (Live Update)", 551, 58, { align: "center", size: 11, weight: "700", mono: true, color: "#10b981" });
        var sF = lerp(0.54, 0.76, k), sP = 0.16, sW = lerp(0.25, 0.02, k);
        [["flowers", sF, "#10b981"], ["plants", sP, "#64748b"], ["wolves", sW, "#f87171"]].forEach(function (row, i) {
          var y = 96 + i * 38;
          txt(ctx, row[0], 424, y, { size: 11, mono: true, color: row[2] });
          rrect(ctx, 498, y - 7, Math.max(6, row[1] * 175), 14, 4, row[2]);
        });
        txt(ctx, "Reverse KL is 2.4x harsher on 'wolves' hallucination than Forward KL.", 360, 248, { align: "center", size: 11.5, color: "#94a3b8" });
      }
    },

    // 13. LLM STAGE 6: RFT & RLOO
    "rft-rloo": {
      title: "Stage 06: Verifiable Rewards: RFT Filtering vs. Unbiased RLOO Leave-One-Out",
      caption: function () { return "Python verifier grades K=4 rollouts; RFT keeps only winners while RLOO reinforces wins (+0.67) and suppresses errors (-0.67)."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 6.0) / 6.0;
        rrect(ctx, 22, 102, 118, 56, 10, "#18202c", "#e5e7eb", 1.6);
        txt(ctx, "Darwin 2^20", 81, 124, { align: "center", weight: "700", size: 11.5 });
        txt(ctx, "Gold=1048576", 81, 142, { align: "center", size: 10, mono: true, color: "#10b981" });

        var rows = [
          { y: 34, txt: "y1: 2^20 = 1048576 ✓", ok: true, adv: "+0.667 ↑" },
          { y: 92, txt: "y2: 2 * 20 = 40    ✗", ok: false, adv: "-0.667 ↓" },
          { y: 150, txt: "y3: 1024^2=1048576 ✓", ok: true, adv: "+0.667 ↑" },
          { y: 208, txt: "y4: 2^19 = 524288  ✗", ok: false, adv: "-0.667 ↓" }
        ];
        rows.forEach(function (r) {
          var col = r.ok ? "#10b981" : "#f87171";
          wire(ctx, 140, 130, 212, r.y + 18, col, !r.ok);
          rrect(ctx, 212, r.y, 238, 36, 6, col + "1c", col, 1.5);
          txt(ctx, r.txt, 226, r.y + 18, { size: 11, mono: true, color: col });
          wire(ctx, 450, r.y + 18, 514, r.y + 18, col);
          rrect(ctx, 514, r.y, 178, 36, 6, "#131722", col, 1.5);
          txt(ctx, "RLOO A = " + r.adv, 603, r.y + 18, { align: "center", size: 11, mono: true, weight: "700", color: col });
          if (p < 0.5) glowDot(ctx, lerp(140, 212, ease(p * 2)), lerp(130, r.y + 18, ease(p * 2)), 4.5, col);
          else glowDot(ctx, lerp(450, 514, ease((p - 0.5) * 2)), r.y + 18, 4.5, col);
        });
      }
    },

    // 14. LLM STAGE 7: GRPO & SCHULMAN K3 KL
    "grpo": {
      title: "Stage 07: GRPO Critic-Free Group Curve & Non-Negative Schulman k3 KL",
      caption: function () { return "Completions are ranked against their group mean (0 Critic memory), while the orange policy orb glides inside the strictly non-negative k3 KL bowl."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 6.0) / 6.0;
        // Left: Group advantage bars
        rrect(ctx, 22, 28, 304, 224, 10, "#131722", "#334155", 1.5);
        txt(ctx, "GROUP ADVANTAGES (G = 4)", 174, 50, { align: "center", size: 11, weight: "700", mono: true, color: "#94a3b8" });
        wire(ctx, 174, 70, 174, 232, "#475569");
        var advs = [1.0, -0.89, 1.0, -1.10];
        advs.forEach(function (a, i) {
          var y = 84 + i * 36;
          var w = Math.abs(a) * 92 * (0.75 + 0.25 * Math.sin(p * Math.PI * 2));
          var col = a >= 0 ? "#10b981" : "#f87171";
          rrect(ctx, a >= 0 ? 174 : 174 - w, y, w, 18, 4, col);
          txt(ctx, "o" + (i + 1) + " " + (a >= 0 ? "+" : "") + a.toFixed(2), a >= 0 ? 166 : 182, y + 9, { align: a >= 0 ? "right" : "left", size: 10.5, mono: true, color: "#e5e7eb" });
        });

        // Right: Schulman k3 convex bowl
        rrect(ctx, 350, 28, 346, 224, 10, "#131722", "#10b98188", 1.6);
        txt(ctx, "SCHULMAN k3 KL = exp(u) - u - 1 ≥ 0", 523, 50, { align: "center", size: 11, weight: "700", mono: true, color: "#10b981" });
        wire(ctx, 376, 212, 670, 212, "#475569");
        wire(ctx, 523, 72, 523, 212, "#334155", true);
        ctx.save();
        ctx.strokeStyle = "#10b981"; ctx.lineWidth = 2.5;
        ctx.beginPath();
        for (var u = -1.5; u <= 1.51; u += 0.08) {
          var cx = 523 + (u / 1.5) * 136;
          var k3 = Math.exp(u) - u - 1;
          var cy = 212 - Math.min(2.2, k3) * 58;
          if (u === -1.5) ctx.moveTo(cx, cy); else ctx.lineTo(cx, cy);
        }
        ctx.stroke();
        ctx.restore();
        var curU = Math.sin(p * Math.PI * 2) * 1.15;
        var curK3 = Math.exp(curU) - curU - 1;
        glowDot(ctx, 523 + (curU / 1.5) * 136, 212 - Math.min(2.2, curK3) * 58, 7.5, "#f97316");
        txt(ctx, "u=" + curU.toFixed(2) + " -> k3=" + curK3.toFixed(3) + " (>= 0 always)", 523, 232, { align: "center", size: 10.5, mono: true, color: "#fbbf24" });
      }
    },

    // 15. HYBRID RAG
    "rag": {
      title: "Hybrid RAG: BM25 Exact Keywords + Dense Vectors → RRF Fusion",
      caption: function () { return "User query fans out to BM25 (exact statute/SKU codes) and Dense Vectors (meaning), fusing via RRF to lift grounded citations to #1."; },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 5.5) / 5.5;
        rrect(ctx, 22, 108, 114, 52, 8, "#18202c", "#e5e7eb", 1.5); txt(ctx, "User Query", 79, 134, { align: "center", size: 11.5, weight: "600" });
        rrect(ctx, 204, 48, 162, 48, 8, "#38bdf81c", "#38bdf8", 1.6); txt(ctx, "BM25 Exact Match", 285, 72, { align: "center", size: 11.5, color: "#7dd3fc", weight: "600" });
        rrect(ctx, 204, 174, 162, 48, 8, "#10b9811c", "#10b981", 1.6); txt(ctx, "Dense Embeddings", 285, 198, { align: "center", size: 11.5, color: "#6ee7b7", weight: "600" });
        rrect(ctx, 434, 102, 114, 64, 10, "#f59e0b1e", "#f59e0b", 1.8); txt(ctx, "RRF Fusion", 491, 126, { align: "center", size: 11.5, color: "#fbbf24", weight: "700" }); txt(ctx, "+ Reranker", 491, 146, { align: "center", size: 10, color: "#fde68a" });
        rrect(ctx, 594, 108, 104, 52, 8, "#10b98122", "#10b981", 1.8); txt(ctx, "Cited #1", 646, 134, { align: "center", size: 11.5, color: "#10b981", weight: "700" });
        wire(ctx, 136, 134, 204, 72, "#38bdf8"); wire(ctx, 136, 134, 204, 198, "#10b981");
        wire(ctx, 366, 72, 434, 134, "#38bdf8"); wire(ctx, 366, 198, 434, 134, "#10b981");
        wire(ctx, 548, 134, 594, 134, "#10b981");
        if (p < 0.45) {
          var k = ease(p / 0.45);
          glowDot(ctx, lerp(136, 204, k), lerp(134, 72, k), 5, "#38bdf8");
          glowDot(ctx, lerp(136, 204, k), lerp(134, 198, k), 5, "#10b981");
        } else if (p < 0.8) {
          var k2 = ease((p - 0.45) / 0.35);
          glowDot(ctx, lerp(366, 434, k2), lerp(72, 134, k2), 5, "#38bdf8");
          glowDot(ctx, lerp(366, 434, k2), lerp(198, 134, k2), 5, "#10b981");
        } else {
          glowDot(ctx, lerp(548, 594, ease((p - 0.8) / 0.2)), 134, 6, "#10b981");
        }
      }
    },

    // 15. PORTFOLIO: AGENTIC BLUEPRINT (5-AGENT + ADD-BACK + SHA-256 LEDGER)
    "portfolio-agentic": {
      title: "Agentic Blueprint: 5-Agent Procurement Risk Stack + Add-Back Safety + SHA-256 Ledger",
      caption: function (p) {
        if (p < 0.35) return "Invoice with hidden prompt injection enters: PII redactor strips bank account numbers before any LLM call.";
        if (p < 0.72) return "Even if the LLM is fooled into APPROVE, the deterministic Add-Back layer catches bank drift and forces HOLD (84/84).";
        return "Final decision is sealed into a tamper-evident SHA-256 hash-chained audit ledger with zero-model replay.";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.2) / 7.2;
        var nodes = [
          { x: 24, w: 122, title: "INVOICE + PII", sub: "Redact ACCT-#", col: "#38bdf8" },
          { x: 174, w: 130, title: "5-AGENT ORCH.", sub: "Fooled: APPROVE?", col: "#f43f5e" },
          { x: 332, w: 162, title: "ADD-BACK LAYER", sub: "84/84 Holds Kept", col: "#f59e0b" },
          { x: 522, w: 174, title: "SHA-256 LEDGER", sub: "prev -> hash -> HOLD", col: "#10b981" }
        ];
        wire(ctx, 146, 132, 174, 132, "#38bdf8");
        wire(ctx, 304, 132, 332, 132, p >= 0.35 ? "#f59e0b" : "#334155");
        wire(ctx, 494, 132, 522, 132, p >= 0.72 ? "#10b981" : "#334155");

        nodes.forEach(function (n, idx) {
          var active = (idx === 0) || (idx === 1 && p >= 0.18) || (idx === 2 && p >= 0.42) || (idx === 3 && p >= 0.72);
          rrect(ctx, n.x, 82, n.w, 100, 10, active ? n.col + "1c" : "#141822", active ? n.col : "#334155", active ? 2 : 1.2);
          txt(ctx, n.title, n.x + n.w / 2, 114, { align: "center", weight: "700", size: 11, color: active ? n.col : "#64748b", mono: true });
          txt(ctx, n.sub, n.x + n.w / 2, 144, { align: "center", size: 10.5, color: active ? "#e5e7eb" : "#64748b", mono: true });
        });

        // Top badge showing safety metric
        rrect(ctx, 180, 22, 360, 34, 8, "#10b98118", "#10b98166", 1.2);
        txt(ctx, "Ablation Verified: 84/84 Holds Kept | pass^5 = 100% | Replayable", 360, 39, { align: "center", size: 10.5, weight: "600", color: "#6ee7b7", mono: true });

        if (p < 0.35) glowDot(ctx, lerp(146, 174, ease(p / 0.35)), 132, 5.5, "#38bdf8");
        else if (p < 0.72) glowDot(ctx, lerp(304, 332, ease((p - 0.35) / 0.37)), 132, 6, "#f59e0b");
        else glowDot(ctx, lerp(494, 522, ease((p - 0.72) / 0.28)), 132, 6, "#10b981");
      }
    },

    // 16. PORTFOLIO: ENTERPRISE HEALTHCARE ENTITY RESOLUTION (OFFLINE COMPILER + 0 LLM HOT PATH)
    "portfolio-er": {
      title: "Enterprise Healthcare EMPI: Offline LLM Compiler -> Zero-LLM 100M+ Hot Path",
      caption: function (p) {
        if (p < 0.35) return "Offline (Build Time): LLM compiles schema, blocking rules & hard-negative tests into static YAML. Never called in prod.";
        if (p < 0.72) return "Production Hot Path (< 1 ms): O(N) Multi-Pass Blocking cuts pairs by 99.9%; Fellegi-Sunter + Hard SSN Veto score candidates.";
        return "Graph Clustering & Survivorship merge true duplicates while splitting twins (0 LLM calls, REST API + MCP).";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.5) / 7.5;
        // Top offline compiler band
        rrect(ctx, 28, 22, 664, 58, 10, "#f59e0b16", "#f59e0b88", 1.5);
        txt(ctx, "OFFLINE BUILD TIME ONLY (NEVER IN PROD)", 46, 42, { weight: "700", size: 10.5, color: "#fbbf24", mono: true });
        txt(ctx, "LLM Config Compiler -> schema.yaml + blocking_rules.yaml + hard_negatives.json", 46, 63, { size: 11, color: "#fde68a", mono: true });
        wire(ctx, 360, 80, 360, 120, "#f59e0b", true);

        // Bottom production hot path
        rrect(ctx, 28, 120, 664, 134, 12, "#10b98110", "#10b98188", 1.8);
        txt(ctx, "PRODUCTION HOT PATH: 100M+ RECORDS | 0 LLM CALLS | < 1 ms LATENCY", 46, 140, { weight: "700", size: 10.5, color: "#10b981", mono: true });

        var stages = [
          { x: 46, w: 138, t: "O(N) Blocking", s: "99.9% pruned", c: "#38bdf8" },
          { x: 206, w: 156, t: "Fellegi-Sunter", s: "+ Hard SSN Veto", c: "#10b981" },
          { x: 384, w: 138, t: "Graph Cluster", s: "Survivorship", c: "#a78bfa" },
          { x: 544, w: 130, t: "API + MCP", s: "Golden EMPI", c: "#10b981" }
        ];
        wire(ctx, 184, 200, 206, 200, "#38bdf8");
        wire(ctx, 362, 200, 384, 200, "#10b981");
        wire(ctx, 522, 200, 544, 200, "#a78bfa");

        stages.forEach(function (st, idx) {
          var on = p >= 0.2 + idx * 0.18;
          rrect(ctx, st.x, 162, st.w, 76, 9, on ? st.c + "20" : "#141822", on ? st.c : "#334155", on ? 1.8 : 1.2);
          txt(ctx, st.t, st.x + st.w / 2, 188, { align: "center", weight: "700", size: 11.5, color: on ? st.c : "#64748b", mono: true });
          txt(ctx, st.s, st.x + st.w / 2, 214, { align: "center", size: 10.5, color: on ? "#e5e7eb" : "#64748b" });
        });

        var dotX = lerp(60, 650, ease(p));
        glowDot(ctx, dotX, 200, 5.5, "#10b981");
      }
    },

    // 17. PORTFOLIO: VIA IRB PRE-REVIEW PIPELINE
    "portfolio-via": {
      title: "VIA: Deterministic 6-Stage IRB Pre-Review Pipeline (Advisory, Cited to 45 CFR 46)",
      caption: function (p) {
        if (p < 0.4) return "Stages 1-3: Parse IRB protocol & consent, run HIPAA Safe Harbor De-ID, and check Common Rule jurisdiction.";
        if (p < 0.78) return "Stages 4-5: Walk pinned 45 CFR 46.116 criteria; every advisory finding quotes exact document text and regulation section.";
        return "Stage 6: Human IRB analyst reviews grounded findings and owns every formal disposition (never auto-decided).";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.2) / 7.2;
        var cols = [
          { x: 26, w: 148, h: "STAGES 1-2", b: "Parse + HIPAA De-ID", c: "#38bdf8" },
          { x: 198, w: 148, h: "STAGES 3-4", b: "Jurisdiction + Path", c: "#a78bfa" },
          { x: 370, w: 158, h: "STAGE 5", b: "45 CFR 46 Citations", c: "#f59e0b" },
          { x: 552, w: 142, h: "STAGE 6", b: "Analyst Owns Call", c: "#10b981" }
        ];
        wire(ctx, 174, 118, 198, 118, "#38bdf8");
        wire(ctx, 346, 118, 370, 118, "#a78bfa");
        wire(ctx, 528, 118, 552, 118, "#f59e0b");

        cols.forEach(function (c, idx) {
          var on = p >= idx * 0.24;
          rrect(ctx, c.x, 74, c.w, 88, 10, on ? c.c + "20" : "#141822", on ? c.c : "#334155", on ? 2 : 1.2);
          txt(ctx, c.h, c.x + c.w / 2, 102, { align: "center", weight: "700", size: 11, color: on ? c.c : "#64748b", mono: true });
          txt(ctx, c.b, c.x + c.w / 2, 130, { align: "center", size: 10.5, color: on ? "#e5e7eb" : "#64748b" });
        });

        rrect(ctx, 74, 194, 572, 54, 10, "#141822", "#f59e0b66", 1.4);
        txt(ctx, "GROUNDED FINDING: 45 CFR 46.116(b)(8) Voluntary Withdrawal -> Missing in Consent Form", 360, 214, { align: "center", size: 11, weight: "600", color: "#fbbf24", mono: true });
        txt(ctx, "Advisory Only · Pinned Prompt Version · Full Analyst Audit Trail", 360, 234, { align: "center", size: 10, color: "#94a3b8" });

        glowDot(ctx, lerp(40, 675, ease(p)), 118, 5.5, "#10b981");
      }
    },

    // 18. PORTFOLIO: LLM TRAINING HANDBOOK (7-STAGE PIPELINE)
    "portfolio-llm": {
      title: "LLM Training Handbook: One Book Flowing Through All 7 Stages (Pre-training to GRPO)",
      caption: function (p) {
        if (p < 0.45) return "Part I (Stages 1-3): Raw Book BPE Pre-training -> SFT Assistant-Only Masking -> RLHF (Bradley-Terry RM + PPO-Clip).";
        return "Part II (Stages 4-7): LoRA & DPO -> Reverse-KL Distillation -> Verifiable RFT/RLOO -> Critic-Free GRPO + Schulman k3 KL.";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 7.5) / 7.5;
        var st = [
          { x: 24, lbl: "01 Pretrain", sub: "Next-Token", c: "#38bdf8" },
          { x: 122, lbl: "02 SFT", sub: "-100 Mask", c: "#10b981" },
          { x: 220, lbl: "03 RLHF", sub: "RM + PPO", c: "#f59e0b" },
          { x: 318, lbl: "04 LoRA", sub: "+ DPO", c: "#a78bfa" },
          { x: 416, lbl: "05 Distill", sub: "Rev-KL", c: "#f43f5e" },
          { x: 514, lbl: "06 RLOO", sub: "Oracle", c: "#38bdf8" },
          { x: 612, lbl: "07 GRPO", sub: "k3 >= 0", c: "#10b981" }
        ];
        var activeIdx = Math.min(6, Math.floor(p * 7));
        for (var i = 0; i < st.length; i++) {
          if (i < st.length - 1) wire(ctx, st[i].x + 84, 134, st[i + 1].x, 134, i < activeIdx ? "#10b981" : "#334155");
          var on = i <= activeIdx;
          rrect(ctx, st[i].x, 90, 84, 88, 9, on ? st[i].c + "22" : "#141822", on ? st[i].c : "#334155", i === activeIdx ? 2.2 : 1.2);
          txt(ctx, st[i].lbl, st[i].x + 42, 120, { align: "center", weight: "700", size: 10.5, color: on ? st[i].c : "#64748b", mono: true });
          txt(ctx, st[i].sub, st[i].x + 42, 146, { align: "center", size: 10, color: on ? "#e5e7eb" : "#64748b" });
        }
        rrect(ctx, 150, 212, 420, 38, 8, "#10b98118", "#10b98166", 1.2);
        txt(ctx, "Runnable PyTorch on Apple MPS, CUDA & CPU + In-Browser Pyodide", 360, 231, { align: "center", size: 10.5, weight: "600", color: "#6ee7b7", mono: true });
        glowDot(ctx, lerp(66, 654, ease(p)), 134, 6, "#10b981");
      }
    },

    // 19. PORTFOLIO: AGENT FRAMEWORK EXAMPLES (MULTI-AGENT CENSUS CHOROPLETH)
    "portfolio-census": {
      title: "Agent Framework Examples: Multi-Agent US Census Density Choropleth Pipeline",
      caption: function (p) {
        if (p < 0.4) return "Data Agent fetches US Census state population + land area and computes persons/sq-mi density cleanly.";
        if (p < 0.75) return "Map Agent joins FIPS codes to state polygons and renders an interactive Choropleth heatmap.";
        return "Verifier Agent checks all 50 states + DC are non-null and palette bounds match before publishing.";
      },
      draw: function (ctx, t) {
        gridBg(ctx);
        var p = (t % 6.8) / 6.8;
        var agents = [
          { x: 26, w: 146, t: "CENSUS AGENT", s: "Pop / Area API", c: "#38bdf8" },
          { x: 198, w: 146, t: "GEO JOINER", s: "FIPS -> Polygons", c: "#a78bfa" },
          { x: 370, w: 146, t: "MAP RENDERER", s: "Choropleth SVG", c: "#10b981" },
          { x: 542, w: 152, t: "VERIFIER AGENT", s: "50 States + DC OK", c: "#f59e0b" }
        ];
        wire(ctx, 172, 128, 198, 128, "#38bdf8");
        wire(ctx, 344, 128, 370, 128, "#a78bfa");
        wire(ctx, 516, 128, 542, 128, "#10b981");

        agents.forEach(function (a, idx) {
          var on = p >= idx * 0.24;
          rrect(ctx, a.x, 78, a.w, 100, 10, on ? a.c + "20" : "#141822", on ? a.c : "#334155", on ? 2 : 1.2);
          txt(ctx, a.t, a.x + a.w / 2, 110, { align: "center", weight: "700", size: 11, color: on ? a.c : "#64748b", mono: true });
          txt(ctx, a.s, a.x + a.w / 2, 140, { align: "center", size: 10.5, color: on ? "#e5e7eb" : "#64748b" });
        });

        // Mini density color scale legend at bottom
        var palette = ["#064e3b", "#047857", "#10b981", "#34d399", "#6ee7b7"];
        for (var k = 0; k < palette.length; k++) {
          rrect(ctx, 210 + k * 60, 210, 52, 22, 4, palette[k], "rgba(255,255,255,0.2)", 1);
        }
        txt(ctx, "Low Density (AK)", 196, 221, { align: "right", size: 10, color: "#94a3b8", mono: true });
        txt(ctx, "High Density (NJ / DC)", 524, 221, { align: "left", size: 10, color: "#6ee7b7", mono: true });
        glowDot(ctx, lerp(40, 675, ease(p)), 128, 5.5, "#10b981");
      }
    }
  };

  var WIKI_MAP = {
    "business-problems-to-agents": "vendors",
    "agentic-blueprint": "portfolio-agentic",
    "enterprise-er-and-agentic-decisions": "portfolio-er",
    "irb-explorer": "portfolio-via",
    "llm-training-handbook": "portfolio-llm",
    "distilling_sparse_data_SLM": "distillation",
    "agent-framework-examples": "portfolio-census",
    "harness-contracts": "contract",
    "harness-memory-state": "memory",
    "harness-loops": "loops",
    "harness-graphs": "graphs",
    "harness-recovery": "recovery",
    "harness-claude-gemini-gpt": "vendors",
    "harness-evals-and-safety": "loops",
    "rsi-concepts-and-mechanisms": "rsi",
    "rsi-published-research": "rsi",
    "llm-lifecycle-unified": "distillation",
    "modern-pretraining-mechanics": "pretraining",
    "supervised-fine-tuning": "sft",
    "rlhf-reward-modeling-ppo": "rlhf",
    "dpo-and-peft-variants": "lora-dpo",
    "knowledge-distillation-llms": "distillation",
    "rl-finetuning-rft-rloo": "rft-rloo",
    "grpo-group-relative-policy-opt": "grpo",
    "transformer-arch": "pretraining",
    "retrieval-rag": "rag",
    "llm-systems": "lora-dpo"
  };

  var activeRunners = [];
  function startLoop(canvas, scene, capEl, cardEl) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    var ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    var state = { paused: false, elapsed: 0, lastTs: null, dead: false };
    activeRunners.push(state);

    function frame(ts) {
      if (state.dead || !document.body.contains(canvas)) { state.dead = true; return; }
      if (state.lastTs === null) state.lastTs = ts;
      if (!state.paused) state.elapsed += Math.min(0.05, (ts - state.lastTs) / 1000);
      state.lastTs = ts;
      scene.draw(ctx, state.elapsed);
      if (capEl && scene.caption) {
        var nextCap = scene.caption((state.elapsed % 7.5) / 7.5);
        if (capEl.textContent !== nextCap) capEl.textContent = nextCap;
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    var pauseBtn = cardEl.querySelector("[data-act='pause']");
    var resetBtn = cardEl.querySelector("[data-act='reset']");
    if (pauseBtn) {
      pauseBtn.addEventListener("click", function () {
        state.paused = !state.paused;
        pauseBtn.textContent = state.paused ? "▶ Play" : "⏸ Pause";
      });
    }
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        state.elapsed = 0;
        state.paused = false;
        if (pauseBtn) pauseBtn.textContent = "⏸ Pause";
      });
    }
  }

  window.GF_MOUNT_ANIMS = function (container) {
    var nodes = (container || document).querySelectorAll("[data-gf-anim]:not([data-mounted])");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      el.setAttribute("data-mounted", "1");
      var key = el.getAttribute("data-gf-anim");
      var scene = SCENES[key] || SCENES[WIKI_MAP[key]] || SCENES.contract;
      var canvas = el.querySelector("canvas");
      var capEl = el.querySelector(".gf-anim-cap-text");
      if (canvas) startLoop(canvas, scene, capEl, el);
    }
  };

  window.GF_RENDER_ANIM = function (keyOrArticleId) {
    var key = SCENES[keyOrArticleId] ? keyOrArticleId : (WIKI_MAP[keyOrArticleId] || "contract");
    var scene = SCENES[key];
    if (!scene) return "";
    return (
      '<div class="gf-anim-card" data-gf-anim="' + key + '">' +
        '<div class="gf-anim-head">' +
          '<span class="gf-anim-title">' + scene.title + '</span>' +
          '<div class="gf-anim-controls">' +
            '<button type="button" class="mj-pill-btn" style="padding:3px 10px;font-size:11px;" data-act="reset">↺ Replay</button>' +
            '<button type="button" class="mj-pill-btn" style="padding:3px 10px;font-size:11px;" data-act="pause">⏸ Pause</button>' +
          '</div>' +
        '</div>' +
        '<div class="gf-anim-canvas-wrap"><canvas></canvas></div>' +
        '<div class="gf-anim-caption"><span class="gf-anim-dot"></span><span class="gf-anim-cap-text"></span></div>' +
      '</div>'
    );
  };
})();
