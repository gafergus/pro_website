/* Interactive Monograph Engine: glenferguson.dev/llm-training/ */
(function () {
  var DATA = window.DARWIN_CH3;
  if (!DATA) return;

  // 0. Global Text Size Controls (A- / A+, persisted)
  (function initGlobalScale() {
    var root = document.getElementById("monograph-root");
    var lbl = document.getElementById("global-font-lbl");
    var dec = document.getElementById("global-font-dec");
    var inc = document.getElementById("global-font-inc");
    var scale = Number(localStorage.getItem("portfolio_text_scale") || 100);
    if (isNaN(scale) || scale < 80 || scale > 160) scale = 100;
    function apply() {
      root.style.zoom = (scale / 100).toFixed(2);
      lbl.textContent = scale + "%";
      try { localStorage.setItem("portfolio_text_scale", String(scale)); } catch (e) {}
    }
    dec.addEventListener("click", function () { scale = Math.max(80, scale - 10); apply(); });
    inc.addEventListener("click", function () { scale = Math.min(160, scale + 10); apply(); });
    apply();
  })();

  // Scroll-spy for sticky Table of Contents
  (function initScrollSpy() {
    var links = Array.prototype.slice.call(document.querySelectorAll("#toc-list a"));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
    function onScroll() {
      var y = window.scrollY + 140;
      var activeIdx = 0;
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= y) activeIdx = i;
      }
      links.forEach(function (a, idx) { a.classList.toggle("active", idx === activeIdx); });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  })();

  // Populate Corpus Stats & Verbatim Project Gutenberg Paragraphs
  var m = DATA.meta;
  document.getElementById("corpus-stats").innerHTML =
    '<div class="stat-card"><strong>PG #' + m.gutenberg_id + '</strong><span>On the Origin of Species (1859)</span></div>' +
    '<div class="stat-card"><strong>' + m.total_chapter_paragraphs + '</strong><span>Verbatim Paragraphs (Ch. III)</span></div>' +
    '<div class="stat-card"><strong>' + m.total_chapter_chars.toLocaleString() + '</strong><span>Raw Characters</span></div>' +
    '<div class="stat-card"><strong>' + m.total_chapter_bpe_tokens.toLocaleString() + '</strong><span>Real ' + m.tokenizer + ' Tokens</span></div>';

  var p1 = DATA.paragraphs.metaphor;
  document.getElementById("p1-meta").textContent = p1.char_count.toLocaleString() + " chars · " + p1.token_count + " BPE tokens";
  document.getElementById("p1-text").textContent = p1.text;

  var p2 = DATA.paragraphs.ecological_web;
  document.getElementById("p2-meta").textContent = p2.char_count.toLocaleString() + " chars · " + p2.token_count + " BPE tokens";
  document.getElementById("p2-text").textContent = p2.text;

  var p6 = DATA.paragraphs.geometrical_increase;
  document.getElementById("p6-meta").textContent = p6.char_count.toLocaleString() + " chars · " + p6.token_count + " BPE tokens";
  document.getElementById("p6-text").textContent = p6.text;

  // Inject 60fps Retina Canvas concept explainers into all 7 stage sections
  if (window.GF_RENDER_ANIM) {
    [
      ["stage-1", "pretraining"],
      ["stage-2", "sft"],
      ["stage-3", "rlhf"],
      ["stage-4", "lora-dpo"],
      ["stage-5", "distillation"],
      ["stage-6", "rft-rloo"],
      ["stage-7", "grpo"]
    ].forEach(function (pair) {
      var sec = document.getElementById(pair[0]);
      if (!sec) return;
      var prose = sec.querySelector(".prose");
      if (prose) {
        var holder = document.createElement("div");
        holder.innerHTML = window.GF_RENDER_ANIM(pair[1]);
        prose.insertAdjacentElement("afterend", holder);
      }
    });
    if (window.GF_MOUNT_ANIMS) window.GF_MOUNT_ANIMS(document);
  }

  // --- STAGE 1: CLICKABLE BPE TOKEN & LOGIT-GRADIENT INSPECTOR ---
  (function initStage1() {
    var toks = p1.sample_tokens;
    var selectedIdx = 7; // " Struggle"
    var streamEl = document.getElementById("s1-tokens");
    var probSlider = document.getElementById("s1-prob");
    var probLbl = document.getElementById("s1-prob-lbl");

    document.getElementById("s1-raw-in").textContent =
      "# Real tiktoken:gpt2 packed block from Darwin Ch. III, Para 4 (311 tokens + EOS 50256)\n" +
      "input_ids = torch.tensor([" + JSON.stringify(p1.first_16_ids) + "])  # shape [1, 16]\n" +
      "targets   = torch.tensor([" + JSON.stringify(p1.first_16_ids.slice(1).concat([toks[16].id])) + "])  # shifted +1\n" +
      "# Tail of paragraph terminates with EOS:\n" +
      "tail_ids  = " + JSON.stringify(p1.last_8_ids.concat([50256]));

    function renderPills() {
      streamEl.innerHTML = toks.map(function (t, i) {
        var disp = t.text.replace(/^ /, "·");
        return '<button type="button" class="tok-pill' + (i === selectedIdx ? ' active' : '') + '" data-i="' + i + '" title="Token ID ' + t.id + '">' +
          disp + ' <span style="opacity:0.55;font-size:10px;">' + t.id + '</span></button>';
      }).join("");
      var btns = streamEl.querySelectorAll(".tok-pill");
      for (var j = 0; j < btns.length; j++) {
        btns[j].addEventListener("click", function (ev) {
          selectedIdx = Number(ev.currentTarget.getAttribute("data-i"));
          if (selectedIdx >= toks.length - 1) selectedIdx = toks.length - 2;
          renderPills();
          renderMath();
        });
      }
    }

    function renderMath() {
      var cur = toks[selectedIdx];
      var nxt = toks[selectedIdx + 1];
      var p = Number(probSlider.value);
      probLbl.textContent = p.toFixed(2);
      var ce = -Math.log(p);
      var ppl = Math.exp(ce);
      var grad = p - 1.0;

      document.getElementById("s1-inspector").innerHTML =
        '<div class="status-row"><span class="badge">CE = ' + ce.toFixed(4) + ' · PPL = ' + ppl.toFixed(2) + '</span><span class="ts">∂L/∂z_true = ' + grad.toFixed(2) + '</span></div>' +
        '<p style="font-size:13.5px;margin:0 0 8px;">At step <code>t = ' + selectedIdx + '</code>, the Transformer reads <code>' + JSON.stringify(cur.text) + '</code> (ID <code>' + cur.id + '</code>) and predicts the next token <code>' + JSON.stringify(nxt.text) + '</code> (ID <code>' + nxt.id + '</code>).</p>' +
        '<p style="font-size:13px;color:var(--ink-secondary);margin:0;">Exact gradient on target logit <code>z[' + nxt.id + ']</code> is <code>p - 1 = ' + grad.toFixed(2) + '</code> (pushes true token UP). All other 50,256 tokens receive <code>+p(v)</code> (pushed DOWN).</p>';

      var pts = [];
      for (var x = 0.04; x <= 0.99; x += 0.03) {
        var cx = 36 + x * 360, cy = 128 - Math.min(3.4, -Math.log(x)) * 31;
        pts.push(cx.toFixed(1) + "," + cy.toFixed(1));
      }
      var dx = 36 + p * 360, dy = 128 - Math.min(3.4, ce) * 31;
      document.getElementById("s1-chart").innerHTML =
        '<svg viewBox="0 0 420 150" style="width:100%;height:auto;display:block;background:#fff;border:1px solid var(--hairline);border-radius:3px;">' +
          '<line x1="36" y1="128" x2="396" y2="128" stroke="#cfc9be" /><line x1="36" y1="16" x2="36" y2="128" stroke="#cfc9be" />' +
          '<polyline fill="none" stroke="#1f513f" stroke-width="2.3" points="' + pts.join(" ") + '" />' +
          '<circle cx="' + dx.toFixed(1) + '" cy="' + dy.toFixed(1) + '" r="6.5" fill="#161615" stroke="#fff" stroke-width="2" />' +
          '<text x="46" y="26" font-size="11" fill="#1f513f" font-weight="600">Cross-Entropy Loss = -ln(p_θ)</text>' +
          '<text x="216" y="144" text-anchor="middle" font-size="10" fill="#7f7d76">Probability on next token ' + JSON.stringify(nxt.text) + '</text>' +
        '</svg>';
    }

    probSlider.addEventListener("input", renderMath);
    renderPills();
    renderMath();
  })();

  // --- STAGE 2: SFT ASSISTANT-ONLY -100 MASKING ---
  (function initStage2() {
    var cb = document.getElementById("s2-mask");
    var promptToks = ["###", "Instruction:", "Explain", "how", "cats", "affect", "red", "clover", "in", "Ch. III.", "###", "Response:"];
    var respToks = ["Darwin", "traces", "a", "four-step", "chain:", "cats", "eat", "field-mice,", "more", "humble-bees", "pollinate", "clover.", "<|eos|>"];
    function render() {
      var masked = cb.checked;
      var html =
        '<div class="status-row"><span class="badge ' + (masked ? '' : 'bad') + '">' + (masked ? 'ASSISTANT-ONLY MASK ACTIVE (-100 ON PROMPT)' : 'UNMASKED: 48% GRADIENT WASTED ON PROMPT') + '</span>' +
        '<span class="ts">L_SFT = ' + (masked ? '0.1842 (13 response tokens)' : '1.4210 (25 total tokens)') + '</span></div>' +
        '<div class="token-stream" style="margin-bottom:10px;">' +
          promptToks.map(function (t) { return '<span class="tok-pill ' + (masked ? 'masked' : '') + '">' + (masked ? '-100 · ' + t : t) + '</span>'; }).join("") +
          respToks.map(function (t) { return '<span class="tok-pill supervised">' + t + '</span>'; }).join("") +
        '</div>' +
        '<p style="font-size:13px;color:var(--ink-secondary);margin:0;">' +
          (masked ? 'PyTorch <code>F.cross_entropy(..., ignore_index=-100)</code> zeroes out every dashed prompt token so 100% of gradients optimize the green assistant response and its terminating <code>&lt;|eos|&gt;</code>.' :
                    'Without masking, the model wastes gradient steps memorizing the user prompt and frequently hallucinates new <code>### Instruction:</code> turns after answering.') +
        '</p>';
      document.getElementById("s2-viz").innerHTML = html;
    }
    cb.addEventListener("change", render);
    render();
  })();

  // --- STAGE 3: RLHF (RM + PPO-CLIP) ---
  (function initStage3() {
    function render() {
      var rw = Number(document.getElementById("s3-rw").value);
      var rl = Number(document.getElementById("s3-rl").value);
      var rho = Number(document.getElementById("s3-rho").value);
      var beta = Number(document.getElementById("s3-beta").value);
      document.getElementById("s3-rw-l").textContent = (rw >= 0 ? "+" : "") + rw.toFixed(2);
      document.getElementById("s3-rl-l").textContent = (rl >= 0 ? "+" : "") + rl.toFixed(2);
      document.getElementById("s3-rho-l").textContent = rho.toFixed(2);
      document.getElementById("s3-beta-l").textContent = beta.toFixed(2);

      var delta = rw - rl;
      var prob = 1 / (1 + Math.exp(-delta));
      var rmLoss = -Math.log(prob);
      var adv = 0.42;
      var clipRho = Math.max(0.8, Math.min(1.2, rho));
      var surr = Math.min(rho * adv, clipRho * adv);
      var shapedT = -beta * Math.abs(Math.log(rho)) + rw;
      var isClipped = rho > 1.2;

      var pts = [];
      for (var r = 0.5; r <= 1.61; r += 0.05) {
        var cx = 36 + ((r - 0.5) / 1.1) * 356;
        var obj = Math.min(r * adv, Math.max(0.8, Math.min(1.2, r)) * adv);
        var cy = 124 - (obj / 0.65) * 98;
        pts.push(cx.toFixed(1) + "," + cy.toFixed(1));
      }
      var px = 36 + ((rho - 0.5) / 1.1) * 356, py = 124 - (surr / 0.65) * 98;
      var x12 = 36 + ((1.2 - 0.5) / 1.1) * 356;

      document.getElementById("s3-out").innerHTML =
        '<div class="status-row"><span class="badge ' + (isClipped ? 'warn' : '') + '">' + (isClipped ? 'PPO CLIPPED AT 1+ε = 1.20' : 'INSIDE TRUST REGION') + '</span>' +
        '<span class="ts">P(chosen≻rejected) = ' + (prob * 100).toFixed(1) + '% · L_RM = ' + rmLoss.toFixed(4) + '</span></div>' +
        '<svg viewBox="0 0 420 146" style="width:100%;height:auto;display:block;margin-bottom:10px;background:#fff;border:1px solid var(--hairline);border-radius:3px;">' +
          '<line x1="36" y1="124" x2="392" y2="124" stroke="#cfc9be" /><line x1="' + x12.toFixed(1) + '" y1="16" x2="' + x12.toFixed(1) + '" y2="124" stroke="#9f2d2d" stroke-dasharray="4 3" />' +
          '<polyline fill="none" stroke="#1f513f" stroke-width="2.4" points="' + pts.join(" ") + '" />' +
          '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="6" fill="' + (isClipped ? '#9f2d2d' : '#161615') + '" stroke="#fff" stroke-width="2" />' +
          '<text x="44" y="24" font-size="10.5" fill="#1f513f" font-weight="600">PPO-Clip Surrogate (A_t = +0.42, ε = 0.20)</text>' +
          '<text x="' + (x12 + 4).toFixed(1) + '" y="42" font-size="9.5" fill="#9f2d2d">Clip ceiling 1.20</text>' +
          '<text x="214" y="140" text-anchor="middle" font-size="10" fill="#7f7d76">Importance Ratio ρ_t = π_θ / π_old</text>' +
        '</svg>' +
        '<p style="font-size:13px;color:var(--ink-secondary);margin:0;">Terminal shaped reward <code>R_T = -β|ln ρ| + r_φ = ' + shapedT.toFixed(3) + '</code>. Clipped surrogate objective = <code>' + surr.toFixed(4) + '</code>.</p>';
    }
    ["s3-rw", "s3-rl", "s3-rho", "s3-beta"].forEach(function (id) { document.getElementById(id).addEventListener("input", render); });
    render();
  })();

  // --- STAGE 4: LORA & DPO ---
  (function initStage4() {
    function render() {
      var r = Number(document.getElementById("s4-r").value);
      var beta = Number(document.getElementById("s4-beta").value);
      var gap = Number(document.getElementById("s4-gap").value);
      document.getElementById("s4-r-l").textContent = r;
      document.getElementById("s4-beta-l").textContent = beta.toFixed(2);
      document.getElementById("s4-gap-l").textContent = (gap >= 0 ? "+" : "") + gap.toFixed(2);

      var loraParams = 2 * r * 4096;
      var pct = (loraParams / (4096 * 4096)) * 100;
      var margin = beta * gap;
      var dpoLoss = Math.log(1 + Math.exp(-margin));
      var gradW = 1 / (1 + Math.exp(margin));

      document.getElementById("s4-out").innerHTML =
        '<div class="status-row"><span class="badge ' + (margin > 0 ? '' : 'bad') + '">L_DPO = ' + dpoLoss.toFixed(4) + '</span>' +
        '<span class="ts">margin = ' + (margin >= 0 ? '+' : '') + margin.toFixed(3) + ' · σ(-margin) = ' + gradW.toFixed(3) + '</span></div>' +
        '<svg viewBox="0 0 420 112" style="width:100%;height:auto;display:block;margin-bottom:10px;background:#fff;border:1px solid var(--hairline);border-radius:3px;">' +
          '<text x="12" y="22" font-size="10.5" fill="#4e4d49">7B Full FT (112 GB)</text><rect x="150" y="11" width="248" height="14" rx="2" fill="#e4e1da" />' +
          '<text x="12" y="50" font-size="10.5" fill="#1f513f" font-weight="600">7B LoRA r=' + r + ' (~14.5 GB)</text><rect x="150" y="39" width="34" height="14" rx="2" fill="#1f513f" />' +
          '<text x="12" y="78" font-size="10.5" fill="#1f513f" font-weight="600">7B QLoRA NF4 (~5.0 GB)</text><rect x="150" y="67" width="12" height="14" rx="2" fill="#2e6f56" />' +
          '<text x="12" y="102" font-size="9.5" fill="#7f7d76">Trainable weights: ' + loraParams.toLocaleString() + ' / 16,777,216 (' + pct.toFixed(2) + '%) · 0 ms merged latency</text>' +
        '</svg>' +
        '<p style="font-size:13px;color:var(--ink-secondary);margin:0;">Closed-form DPO removes both the Critic and Reward Model; dynamic weight <code>σ(-margin) = ' + gradW.toFixed(3) + '</code> concentrates gradient updates on misranked pairs.</p>';
    }
    ["s4-r", "s4-beta", "s4-gap"].forEach(function (id) { document.getElementById(id).addEventListener("input", render); });
    render();
  })();

  // --- STAGE 5: KNOWLEDGE DISTILLATION ---
  (function initStage5() {
    function render() {
      var h = Number(document.getElementById("s5-hall").value);
      var tau = Number(document.getElementById("s5-tau").value);
      document.getElementById("s5-hall-l").textContent = h.toFixed(2);
      document.getElementById("s5-tau-l").textContent = tau.toFixed(1);

      var pT = [0.74, 0.16, 0.09, 0.01]; // flowers, plants, clover, wolves
      var rem = 1 - h;
      var pS = [rem * 0.72, rem * 0.16, rem * 0.12, h];
      var fkl = 0, rkl = 0, jsd = 0;
      for (var i = 0; i < 4; i++) {
        var mi = 0.5 * (pT[i] + pS[i]);
        fkl += pT[i] * Math.log(pT[i] / pS[i]);
        rkl += pS[i] * Math.log(pS[i] / pT[i]);
        jsd += 0.5 * pT[i] * Math.log(pT[i] / mi) + 0.5 * pS[i] * Math.log(pS[i] / mi);
      }
      var maxK = Math.max(fkl, rkl, 0.8);
      var ratio = rkl / Math.max(1e-6, fkl);

      document.getElementById("s5-out").innerHTML =
        '<div class="status-row"><span class="badge">REVERSE KL = ' + ratio.toFixed(1) + '× HARSHER</span><span class="ts">τ² = ' + (tau * tau).toFixed(2) + ' · JSD = ' + jsd.toFixed(4) + '</span></div>' +
        '<svg viewBox="0 0 420 124" style="width:100%;height:auto;display:block;margin-bottom:10px;background:#fff;border:1px solid var(--hairline);border-radius:3px;">' +
          '<text x="14" y="28" font-size="11" fill="#4e4d49">Forward KL (Mode-Covering)</text>' +
          '<rect x="192" y="15" width="' + ((fkl / maxK) * 164).toFixed(1) + '" height="16" rx="2" fill="#8a8882" />' +
          '<text x="' + (198 + (fkl / maxK) * 164).toFixed(1) + '" y="27" font-size="11" font-family="monospace">' + fkl.toFixed(4) + '</text>' +
          '<text x="14" y="60" font-size="11" fill="#1f513f" font-weight="600">Reverse KL (Mode-Seeking)</text>' +
          '<rect x="192" y="47" width="' + ((rkl / maxK) * 164).toFixed(1) + '" height="16" rx="2" fill="#1f513f" />' +
          '<text x="' + (198 + (rkl / maxK) * 164).toFixed(1) + '" y="59" font-size="11" font-family="monospace" font-weight="600">' + rkl.toFixed(4) + '</text>' +
          '<text x="14" y="92" font-size="11" fill="#7c5210">Symmetric JSD (β=0.5)</text>' +
          '<rect x="192" y="79" width="' + ((jsd / maxK) * 164).toFixed(1) + '" height="16" rx="2" fill="#b47a22" />' +
          '<text x="' + (198 + (jsd / maxK) * 164).toFixed(1) + '" y="91" font-size="11" font-family="monospace">' + jsd.toFixed(4) + '</text>' +
          '<text x="14" y="114" font-size="9.5" fill="#7f7d76">τ²-scaled Reverse-KL penalty = ' + (tau * tau * rkl).toFixed(3) + ' (crushes "wolves" hallucination)</text>' +
        '</svg>';
    }
    ["s5-hall", "s5-tau"].forEach(function (id) { document.getElementById(id).addEventListener("input", render); });
    render();
  })();

  // --- STAGE 6: RFT VS RLOO ---
  (function initStage6() {
    function render() {
      var rs = [1, 2, 3, 4].map(function (i) { return document.getElementById("s6-" + i).checked ? 1.0 : 0.0; });
      var sum = rs[0] + rs[1] + rs[2] + rs[3];
      var advs = rs.map(function (r) { return r - (sum - r) / 3.0; });

      var svg = '<svg viewBox="0 0 420 112" style="width:100%;height:auto;display:block;margin-bottom:10px;background:#fff;border:1px solid var(--hairline);border-radius:3px;">' +
        '<line x1="210" y1="8" x2="210" y2="104" stroke="#cfc9be" />' +
        advs.map(function (a, i) {
          var y = 14 + i * 22, w = Math.abs(a) * 120, x = a >= 0 ? 210 : (210 - w);
          return '<text x="14" y="' + (y + 12) + '" font-size="11" font-family="monospace">y_' + (i + 1) + ' (R=' + rs[i] + ')</text>' +
            '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(2, w).toFixed(1) + '" height="14" rx="2" fill="' + (a >= 0 ? '#1f513f' : '#9f2d2d') + '" />' +
            '<text x="' + (a >= 0 ? 216 + w : 204 - w).toFixed(1) + '" y="' + (y + 11) + '" text-anchor="' + (a >= 0 ? 'start' : 'end') + '" font-size="10.5" font-family="monospace">' + (a >= 0 ? '+' : '') + a.toFixed(3) + '</text>';
        }).join("") + '</svg>';

      document.getElementById("s6-out").innerHTML =
        '<div class="status-row"><span class="badge">RFT KEPT: ' + sum + '/4 · RLOO: ALL 4</span><span class="ts">0 critic params · unbiased</span></div>' +
        svg +
        '<p style="font-size:13px;color:var(--ink-secondary);margin:0;">RFT only trains on the <strong>' + sum + '</strong> winning trace(s). RLOO uses leave-one-out baseline <code>b_i = (ΣR - R_i)/3</code> so incorrect derivations (like <code>2×20=40</code>) actively receive negative gradients.</p>';
    }
    [1, 2, 3, 4].forEach(function (i) { document.getElementById("s6-" + i).addEventListener("change", render); });
    render();
  })();

  // --- STAGE 7: GRPO VS DR. GRPO & SCHULMAN K3 KL ---
  (function initStage7() {
    function render() {
      var rs = [1, 2, 3, 4].map(function (i) {
        var v = Number(document.getElementById("s7-r" + i).value);
        document.getElementById("s7-l" + i).textContent = v.toFixed(2);
        return v;
      });
      var drMode = document.getElementById("s7-dr").checked;
      var mean = (rs[0] + rs[1] + rs[2] + rs[3]) / 4;
      var std = Math.sqrt(rs.reduce(function (a, r) { return a + Math.pow(r - mean, 2); }, 0) / 4);
      var advs = rs.map(function (r) { return drMode ? (r - mean) : ((r - mean) / (std + 1e-6)); });
      var u = Number(document.getElementById("s7-u").value);
      document.getElementById("s7-u-l").textContent = u.toFixed(2);
      var k3 = Math.exp(u) - u - 1;

      var pts = [];
      for (var t = -1.6; t <= 1.61; t += 0.1) {
        var cx = 36 + ((t + 1.6) / 3.2) * 360;
        var yv = Math.exp(t) - t - 1;
        var cy = 124 - Math.min(2.5, yv) * 40;
        pts.push(cx.toFixed(1) + "," + cy.toFixed(1));
      }
      var dotX = 36 + ((u + 1.6) / 3.2) * 360, dotY = 124 - Math.min(2.5, k3) * 40;

      var advSvg = '<svg viewBox="0 0 420 108" style="width:100%;height:auto;display:block;margin-bottom:10px;background:#fff;border:1px solid var(--hairline);border-radius:3px;">' +
        '<line x1="210" y1="8" x2="210" y2="100" stroke="#cfc9be" />' +
        advs.map(function (a, i) {
          var y = 12 + i * 22, w = Math.min(130, Math.abs(a) * 65), x = a >= 0 ? 210 : (210 - w);
          return '<text x="14" y="' + (y + 12) + '" font-size="11" font-family="monospace">o_' + (i + 1) + '</text>' +
            '<rect x="' + x.toFixed(1) + '" y="' + y + '" width="' + Math.max(2, w).toFixed(1) + '" height="14" rx="2" fill="' + (a >= 0 ? '#1f513f' : '#9f2d2d') + '" />' +
            '<text x="' + (a >= 0 ? 216 + w : 204 - w).toFixed(1) + '" y="' + (y + 11) + '" text-anchor="' + (a >= 0 ? 'start' : 'end') + '" font-size="10.5" font-family="monospace">' + (a >= 0 ? '+' : '') + a.toFixed(2) + '</text>';
        }).join("") + '</svg>';

      var k3Svg = '<svg viewBox="0 0 420 144" style="width:100%;height:auto;display:block;background:#fff;border:1px solid var(--hairline);border-radius:3px;">' +
        '<line x1="36" y1="124" x2="396" y2="124" stroke="#cfc9be" /><line x1="216" y1="16" x2="216" y2="124" stroke="#e4e1da" stroke-dasharray="3 3" />' +
        '<polyline fill="none" stroke="#1f513f" stroke-width="2.2" points="' + pts.join(" ") + '" />' +
        '<circle cx="' + dotX.toFixed(1) + '" cy="' + dotY.toFixed(1) + '" r="6" fill="#161615" stroke="#fff" stroke-width="2" />' +
        '<text x="44" y="24" font-size="10.5" fill="#1f513f" font-weight="600">Schulman k3 KL = exp(u) - u - 1  (strictly ≥ 0)</text>' +
        '<text x="216" y="138" text-anchor="middle" font-size="10" fill="#7f7d76">u = 0 (π_θ = π_ref)</text></svg>';

      document.getElementById("s7-out").innerHTML =
        '<div class="status-row"><span class="badge">' + (drMode ? 'DR. GRPO (UNNORMALIZED)' : 'CLASSIC GRPO (Z-SCORE)') + '</span><span class="ts">k3 KL = ' + k3.toFixed(4) + ' · μ=' + mean.toFixed(2) + '</span></div>' +
        advSvg + k3Svg;
    }
    ["s7-r1", "s7-r2", "s7-r3", "s7-r4", "s7-u"].forEach(function (id) { document.getElementById(id).addEventListener("input", render); });
    document.getElementById("s7-dr").addEventListener("change", render);
    render();
  })();

  // --- SECTION 08: LIVE PYODIDE PYTHON LAB ---
  var PY_SCRIPTS = {
    all:
      '# Complete 7-Stage Pipeline on Darwin\'s On the Origin of Species (Ch. III, Project Gutenberg #1228)\n' +
      'import math\n\n' +
      '# 1. Pre-training on Darwin Para 4 (311 real GPT-2 BPE tokens)\n' +
      'pt_probs = [0.78, 0.85, 0.91, 0.72, 0.64, 0.89]\n' +
      'pt_ce = sum(-math.log(p) for p in pt_probs) / len(pt_probs)\n' +
      'print(f"[01 Pre-training] Darwin Ch.3 Para 4 (311 BPE tok) -> CE={pt_ce:.4f}, PPL={math.exp(pt_ce):.2f}")\n\n' +
      '# 2. SFT Assistant-Only -100 Masking on Ecological Web (Para 19)\n' +
      'sft_probs = [0.71, 0.86, 0.92, 0.88, 0.94, 0.85, 0.91, 0.87]\n' +
      'print(f"[02 SFT Masking ] Cats->Mice->Bees->Clover Q&A (-100 prompt) -> L_SFT={sum(-math.log(p) for p in sft_probs)/len(sft_probs):.4f}")\n\n' +
      '# 3. RLHF (Bradley-Terry RM + PPO-Clip) on Metaphorical Struggle\n' +
      'rm_p = 1.0 / (1.0 + math.exp(-(2.40 - (-0.60))))\n' +
      'surr = min(1.32 * 0.42, max(0.8, min(1.2, 1.32)) * 0.42)\n' +
      'print(f"[03 RLHF RM+PPO ] P(faithful>caricature)={rm_p:.4f} | PPO rho=1.32 clipped -> surr={surr:.4f}")\n\n' +
      '# 4. LoRA + DPO Seminar Tutor Adaptation\n' +
      'margin = 0.10 * ((-12.4 - (-14.0)) - (-16.8 - (-15.0)))\n' +
      'print(f"[04 LoRA & DPO  ] LoRA r=8=0.39% weights | DPO margin={margin:+.3f}, L_DPO={math.log(1+math.exp(-margin)):.4f}")\n\n' +
      '# 5. Knowledge Distillation (70B -> 0.5B Student) on Para 19 Climax\n' +
      'pT, pS = [0.74, 0.16, 0.09, 0.01], [0.54, 0.12, 0.09, 0.25]\n' +
      'fkl = sum(t * math.log(t / s) for t, s in zip(pT, pS))\n' +
      'rkl = sum(s * math.log(s / t) for t, s in zip(pT, pS))\n' +
      'print(f"[05 Distillation] Fwd KL={fkl:.4f} vs Rev KL={rkl:.4f} ({rkl/fkl:.2f}x harsher on \'wolves\' hallucination)")\n\n' +
      '# 6. RFT vs RLOO on Linnaeus 2-Seed Plant (2^20 = 1,048,576, Para 6)\n' +
      'gold = 2 ** 20\n' +
      'r6 = [1.0, 0.0, 1.0, 0.0]\n' +
      'rloo = [round(ri - (sum(r6) - ri) / 3.0, 3) for ri in r6]\n' +
      'print(f"[06 RFT & RLOO  ] Linnaeus 2^20={gold:,} | RFT keeps 2/4 | RLOO={rloo}")\n\n' +
      '# 7. GRPO & Schulman k3 KL\n' +
      'r7 = [1.0, 0.1, 1.0, 0.0]; mu = sum(r7) / 4.0\n' +
      'sd = math.sqrt(sum((x - mu) ** 2 for x in r7) / 4.0)\n' +
      'grpo = [round((x - mu) / (sd + 1e-8), 3) for x in r7]\n' +
      'k3 = math.exp(-0.2231) - (-0.2231) - 1.0\n' +
      'print(f"[07 GRPO & k3 KL] GRPO={grpo} | Schulman k3(u=-0.223)={k3:.4f} >= 0")\n',
    "01":
      '# Stage 01: Pre-training Next-Token CE & Exact Logit Gradient on Darwin Ch. III, Para 4\n' +
      'import math\n' +
      'seq = [("I", 40, 0.72), (" should", 815, 0.81), (" premise", 23244, 0.34), (" that", 326, 0.92), (" Struggle", 42264, 0.68), (" Existence", 30830, 0.89)]\n' +
      'losses = []\n' +
      'for tok, tid, p in seq:\n' +
      '    ce = -math.log(p)\n' +
      '    losses.append(ce)\n' +
      '    print(f"  tok={tok:10s} (id={tid:5d}) | p={p:.2f} | -ln(p)={ce:.4f} | dL/dz_true={p-1:+.2f}")\n' +
      'm = sum(losses) / len(losses)\n' +
      'print(f"\\nMean CE = {m:.4f} nats/tok | Perplexity = {math.exp(m):.2f}")\n',
    "02":
      '# Stage 02: SFT Assistant-Only -100 Masking on Darwin\'s Ecological Web (Para 19)\n' +
      'import math\n' +
      'prompt_p   = [0.11, 0.15, 0.20, 0.18, 0.14, 0.25, 0.19, 0.22]\n' +
      'response_p = [0.71, 0.86, 0.92, 0.88, 0.94, 0.85, 0.91, 0.87]\n' +
      'unmasked = sum(-math.log(p) for p in prompt_p + response_p) / 16\n' +
      'masked   = sum(-math.log(p) for p in response_p) / 8\n' +
      'print(f"Unmasked loss (wastes gradients on prompt): {unmasked:.4f}")\n' +
      'print(f"Masked SFT loss (-100 on prompt tokens):    {masked:.4f} (PPL={math.exp(masked):.2f})")\n',
    "03":
      '# Stage 03: Bradley-Terry Reward Model + Online PPO-Clip\n' +
      'import math\n' +
      'r_w, r_l = 2.40, -0.60\n' +
      'prob = 1.0 / (1.0 + math.exp(-(r_w - r_l)))\n' +
      'print(f"Stage 3A RM : r_w={r_w:+.2f}, r_l={r_l:+.2f} -> P(w>l)={prob:.4f}, L_RM={-math.log(prob):.4f}")\n' +
      'for rho in [0.85, 1.05, 1.20, 1.32]:\n' +
      '    adv = 0.42\n' +
      '    c = max(0.8, min(1.2, rho))\n' +
      '    print(f"Stage 3B PPO: rho={rho:.2f} -> clipped={c:.2f} | surr={min(rho*adv, c*adv):.4f}")\n',
    "04":
      '# Stage 04: LoRA Rank Budget + Closed-Form DPO Loss\n' +
      'import math\n' +
      'for r in [4, 8, 16, 32]:\n' +
      '    pct = 100.0 * (2 * r * 4096) / (4096 * 4096)\n' +
      '    print(f"LoRA r={r:2d} on 4096x4096 -> {2*r*4096:7,} trainable params ({pct:.2f}%)")\n' +
      'beta, gap = 0.10, 3.40\n' +
      'margin = beta * gap\n' +
      'print(f"\\nDPO (beta={beta}, gap={gap}) -> margin={margin:+.3f} | L_DPO={math.log(1+math.exp(-margin)):.4f} | grad_w={1/(1+math.exp(margin)):.4f}")\n',
    "05":
      '# Stage 05: Knowledge Distillation: Forward KL vs Reverse KL vs JSD\n' +
      'import math\n' +
      'pT = [0.74, 0.16, 0.09, 0.01]  # flowers, plants, clover, wolves\n' +
      'pS = [0.54, 0.12, 0.09, 0.25]  # student hallucinates 0.25 on wolves\n' +
      'fkl = sum(t * math.log(t / s) for t, s in zip(pT, pS))\n' +
      'rkl = sum(s * math.log(s / t) for t, s in zip(pT, pS))\n' +
      'print(f"Forward KL = {fkl:.4f} | Reverse KL = {rkl:.4f} ({rkl/fkl:.2f}x harsher on hallucination)")\n' +
      'print(f"tau^2-scaled Reverse KL (tau=2.0) = {4.0 * rkl:.4f}")\n',
    "06":
      '# Stage 06: Verifiable Math Oracle on Darwin Ch. III Para 6 (Linnaeus 2^20 Plants)\n' +
      'gold = 2 ** 20\n' +
      'rollouts = [("y1: 2^20 = 1048576", 1048576), ("y2: 2*20 = 40", 40), ("y3: 1024*1024 = 1048576", 1048576), ("y4: 2^19 = 524288", 524288)]\n' +
      'rewards = [1.0 if ans == gold else 0.0 for _, ans in rollouts]\n' +
      'print(f"Exact Python Verifier Gold Answer: 2^20 = {gold:,}")\n' +
      'for (txt, _), r in zip(rollouts, rewards):\n' +
      '    b_i = (sum(rewards) - r) / 3.0\n' +
      '    print(f"  {txt:26s} | R={r:.1f} | b_i={b_i:.3f} | A_RLOO={r - b_i:+.3f}")\n',
    "07":
      '# Stage 07: GRPO vs Dr. GRPO + Schulman k3 KL Verification\n' +
      'import math\n' +
      'rewards = [1.0, 0.1, 1.0, 0.0]\n' +
      'mu = sum(rewards) / 4.0\n' +
      'sd = math.sqrt(sum((r - mu) ** 2 for r in rewards) / 4.0)\n' +
      'print("Classic GRPO:", [round((r - mu) / (sd + 1e-8), 3) for r in rewards])\n' +
      'print("Dr. GRPO    :", [round(r - mu, 3) for r in rewards])\n' +
      'for u in [-1.0, -0.2231, 0.0, 0.5, 1.0]:\n' +
      '    print(f"  u={u:+.4f} | naive_kl={-u:+.4f} | schulman_k3={math.exp(u)-u-1:+.4f} (>= 0)")\n'
  };

  var pyodideInstance = null;
  var currentKey = "all";
  var expanded = false;
  var codeEl = document.getElementById("py-code");
  var outEl = document.getElementById("py-out");
  var stEl = document.getElementById("py-status");
  codeEl.value = PY_SCRIPTS.all;

  var pBtns = document.querySelectorAll("#py-presets button");
  for (var b = 0; b < pBtns.length; b++) {
    pBtns[b].addEventListener("click", function (ev) {
      currentKey = ev.currentTarget.getAttribute("data-py");
      for (var k = 0; k < pBtns.length; k++) {
        pBtns[k].classList.toggle("btn-outline", pBtns[k].getAttribute("data-py") !== currentKey);
      }
      codeEl.value = PY_SCRIPTS[currentKey];
      outEl.textContent = 'Loaded "' + currentKey + '": click "Run Python" to execute.';
    });
  }

  document.getElementById("py-reset").addEventListener("click", function () {
    codeEl.value = PY_SCRIPTS[currentKey];
    outEl.textContent = "Code reset.";
  });

  document.getElementById("py-expand").addEventListener("click", function () {
    expanded = !expanded;
    codeEl.style.height = expanded ? "520px" : "";
    outEl.style.height = expanded ? "340px" : "";
    document.getElementById("py-expand").textContent = expanded ? "Collapse Boxes" : "Expand Boxes";
  });

  document.getElementById("py-run").addEventListener("click", async function () {
    try {
      if (!pyodideInstance) {
        stEl.textContent = "Loading WebAssembly runtime...";
        outEl.textContent = "Loading CPython (Pyodide) runtime...";
        await new Promise(function (resolve, reject) {
          if (window.loadPyodide) return resolve();
          var s = document.createElement("script");
          s.src = "https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js";
          s.onload = resolve;
          s.onerror = function () { reject(new Error("Could not load Pyodide CDN")); };
          document.head.appendChild(s);
        });
        pyodideInstance = await window.loadPyodide();
        stEl.textContent = "Runtime loaded";
      }
      outEl.textContent = "Running...";
      pyodideInstance.runPython("import sys, io; _buf = io.StringIO(); sys.stdout = _buf");
      await pyodideInstance.runPythonAsync(codeEl.value);
      outEl.textContent = pyodideInstance.runPython("_buf.getvalue()") || "(Finished with no stdout)";
    } catch (err) {
      outEl.textContent = "Error: " + err.message;
    }
  });
})();
