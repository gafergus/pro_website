/* Lightweight 60fps Animated Vector Concept Explainers (SVG + CSS Keyframes)
   Shared by glenferguson.dev/llm-training/ and glenferguson.dev/ai_wiki/
   Adapts automatically to Dark & Light mode with Play/Pause control. */
(function () {
  var STYLE_ID = "gf-concept-anim-css";
  if (!document.getElementById(STYLE_ID)) {
    var st = document.createElement("style");
    st.id = STYLE_ID;
    st.textContent =
      ".gf-anim-card{background:var(--mj-surface-elev,#171a21);border:1px solid var(--mj-border-strong,rgba(255,255,255,0.14));border-radius:12px;padding:14px 16px;margin:18px 0 22px;overflow:hidden;}" +
      ".gf-anim-head{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;flex-wrap:wrap;}" +
      ".gf-anim-title{font-size:11px;letter-spacing:0.11em;text-transform:uppercase;color:var(--mj-ink-muted,#8a909e);font-weight:600;}" +
      ".gf-anim-card svg{width:100%;height:auto;display:block;border-radius:8px;background:var(--mj-code-bg,#0d0f13);border:1px solid var(--mj-border,rgba(255,255,255,0.08));}" +
      ".gf-anim-card.paused *{animation-play-state:paused !important;}" +
      "@keyframes gfDash{to{stroke-dashoffset:-48;}}" +
      "@keyframes gfPulse{0%,100%{opacity:0.35;transform:scale(0.96);}50%{opacity:1;transform:scale(1.03);}}" +
      "@keyframes gfSlideX{0%,100%{transform:translateX(0);}50%{transform:translateX(118px);}}" +
      "@keyframes gfClipHit{0%{transform:translateX(0);}55%{transform:translateX(132px);}75%{transform:translateX(112px);}100%{transform:translateX(0);}}" +
      "@keyframes gfShrinkBad{0%,20%{transform:scaleX(1);}65%,100%{transform:scaleX(0.08);}}" +
      "@keyframes gfGrowGood{0%,20%{transform:scaleX(0.68);}65%,100%{transform:scaleX(1);}}" +
      "@keyframes gfScan{0%{transform:translateX(0);}100%{transform:translateX(270px);}}" +
      "@keyframes gfBounce{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}" +
      "@keyframes gfOrbit{0%{offset-distance:0%;}100%{offset-distance:100%;}}" +
      ".ga-dash{stroke-dasharray:6 6;animation:gfDash 1.4s linear infinite;}" +
      ".ga-pulse{transform-box:fill-box;transform-origin:center;animation:gfPulse 2.2s ease-in-out infinite;}" +
      ".ga-delay1{animation-delay:0.45s;}.ga-delay2{animation-delay:0.9s;}.ga-delay3{animation-delay:1.35s;}" +
      ".ga-clip-dot{animation:gfClipHit 3.4s ease-in-out infinite;}" +
      ".ga-shrink{transform-box:fill-box;transform-origin:left;animation:gfShrinkBad 3.2s ease-in-out infinite;}" +
      ".ga-grow{transform-box:fill-box;transform-origin:left;animation:gfGrowGood 3.2s ease-in-out infinite;}" +
      ".ga-scan{animation:gfScan 3.2s ease-in-out infinite alternate;}" +
      ".ga-bounce{animation:gfBounce 2s ease-in-out infinite;}";
    document.head.appendChild(st);
  }

  function svgShell(inner) {
    return '<svg viewBox="0 0 640 185" xmlns="http://www.w3.org/2000/svg" font-family="Inter,-apple-system,sans-serif">' + inner + '</svg>';
  }

  var ANIMATIONS = {
    "pretraining": {
      label: "Motion Explainer: Next-Token Prediction & Logit Gradient",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">AUTOREGRESSIVE CONTEXT WINDOW (DARWIN CH. III)</text>' +
          '<rect x="20" y="42" width="66" height="34" rx="6" fill="#1b2029" stroke="#374151"/><text x="53" y="64" text-anchor="middle" fill="#e5e7eb" font-size="12" font-family="monospace">I</text>' +
          '<rect x="94" y="42" width="84" height="34" rx="6" fill="#1b2029" stroke="#374151"/><text x="136" y="64" text-anchor="middle" fill="#e5e7eb" font-size="12" font-family="monospace">should</text>' +
          '<rect x="186" y="42" width="96" height="34" rx="6" fill="#1b2029" stroke="#374151"/><text x="234" y="64" text-anchor="middle" fill="#e5e7eb" font-size="12" font-family="monospace">premise</text>' +
          '<rect x="290" y="42" width="74" height="34" rx="6" fill="#10b98122" stroke="#10b981" class="ga-pulse"/><text x="327" y="64" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700" font-family="monospace">that ?</text>' +
          '<line x1="368" y1="59" x2="430" y2="59" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<rect x="436" y="34" width="184" height="128" rx="8" fill="#13161d" stroke="#2d3340"/>' +
          '<text x="450" y="54" fill="#9ca3af" font-size="10.5" font-weight="600">GRADIENT UPDATE (p - 1)</text>' +
          '<text x="450" y="78" fill="#10b981" font-size="11" font-family="monospace">"that" (true)</text>' +
          '<rect x="450" y="84" width="150" height="13" rx="3" fill="#10b981" class="ga-grow"/>' +
          '<text x="450" y="118" fill="#f87171" font-size="11" font-family="monospace">"think" (wrong)</text>' +
          '<rect x="450" y="124" width="110" height="13" rx="3" fill="#f87171" class="ga-shrink"/>' +
          '<text x="20" y="114" fill="#9ca3af" font-size="11">1. Slide causal window across packed BPE tokens.</text>' +
          '<text x="20" y="134" fill="#10b981" font-size="11">2. True token logit is pulled UP by (p - 1); wrong tokens pushed DOWN.</text>' +
          '<text x="20" y="154" fill="#9ca3af" font-size="11">3. Minimizes cross-entropy -ln(p) across 50,257 vocabulary tokens.</text>'
        );
      }
    },
    "sft": {
      label: "Motion Explainer: Assistant-Only -100 Loss Masking",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">GRADIENT FLOW ACROSS PROMPT VS. ASSISTANT RESPONSE</text>' +
          '<rect x="20" y="44" width="250" height="44" rx="8" fill="#1b1e26" stroke="#4b5563" stroke-dasharray="5 4"/>' +
          '<text x="145" y="64" text-anchor="middle" fill="#9ca3af" font-size="11.5" font-family="monospace">USER PROMPT TOKENS</text>' +
          '<text x="145" y="80" text-anchor="middle" fill="#6b7280" font-size="10.5" font-family="monospace">labels = -100 (0 gradient)</text>' +
          '<rect x="292" y="44" width="328" height="44" rx="8" fill="#10b98120" stroke="#10b981" stroke-width="1.6"/>' +
          '<text x="456" y="64" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700" font-family="monospace">ASSISTANT RESPONSE + &lt;|eos|&gt;</text>' +
          '<text x="456" y="80" text-anchor="middle" fill="#a7f3d0" font-size="10.5" font-family="monospace">100% of cross-entropy gradients flow here</text>' +
          '<line x1="292" y1="112" x2="620" y2="112" stroke="#10b981" stroke-width="2.5" class="ga-dash"/>' +
          '<circle cx="145" cy="112" r="9" fill="#f8717133" stroke="#f87171"/><text x="145" y="116" text-anchor="middle" fill="#f87171" font-size="11" font-weight="700">×</text>' +
          '<text x="20" y="148" fill="#9ca3af" font-size="11">Masked (-100) prompt tokens block wasted gradients and prevent fake follow-up questions.</text>' +
          '<text x="20" y="166" fill="#10b981" font-size="11">Supervised green tokens teach structured Q&amp;A and clean EOS stopping.</text>'
        );
      }
    },
    "rlhf": {
      label: "Motion Explainer: PPO-Clip Trust Region & KL Tether",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">ONLINE PPO-CLIP: PREVENTING POLICY OVERSHOOT</text>' +
          '<line x1="44" y1="96" x2="596" y2="96" stroke="#374151" stroke-width="2"/>' +
          '<rect x="200" y="54" width="220" height="84" rx="6" fill="#10b98114" stroke="#10b981" stroke-dasharray="4 4"/>' +
          '<text x="310" y="46" text-anchor="middle" fill="#10b981" font-size="10.5" font-weight="600">SAFE TRUST REGION [1 - ε, 1 + ε]</text>' +
          '<line x1="420" y1="50" x2="420" y2="144" stroke="#f43f5e" stroke-width="2.5"/>' +
          '<text x="428" y="66" fill="#f43f5e" font-size="11" font-weight="700">CLIP WALL (1.20)</text>' +
          '<g class="ga-clip-dot"><circle cx="310" cy="96" r="11" fill="#f97316" stroke="#fff" stroke-width="2"/><text x="310" y="100" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700">π_θ</text></g>' +
          '<text x="20" y="168" fill="#9ca3af" font-size="11">Policy ratio ρ_t pushes toward higher reward r_φ, hits the red clip wall, and stays tethered to π_ref via -β KL.</text>'
        );
      }
    },
    "lora-dpo": {
      label: "Motion Explainer: LoRA Low-Rank Bypass (0.39% Params) + Lossless Merge",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">FROZEN BASE WEIGHTS W_0 + TINY TRAINABLE ADAPTER (B · A)</text>' +
          '<rect x="22" y="66" width="66" height="44" rx="6" fill="#1b2029" stroke="#6b7280"/><text x="55" y="92" text-anchor="middle" fill="#e5e7eb" font-size="12" font-family="monospace">x</text>' +
          '<rect x="150" y="38" width="180" height="50" rx="8" fill="#1f2937" stroke="#6b7280"/><text x="240" y="67" text-anchor="middle" fill="#9ca3af" font-size="12" font-family="monospace">Frozen W_0 (99.6%)</text>' +
          '<rect x="158" y="106" width="68" height="32" rx="6" fill="#10b98122" stroke="#10b981" class="ga-pulse"/><text x="192" y="126" text-anchor="middle" fill="#10b981" font-size="11" font-family="monospace">A (r=8)</text>' +
          '<rect x="252" y="106" width="68" height="32" rx="6" fill="#10b98122" stroke="#10b981" class="ga-pulse ga-delay1"/><text x="286" y="126" text-anchor="middle" fill="#10b981" font-size="11" font-family="monospace">B (r=8)</text>' +
          '<line x1="88" y1="88" x2="150" y2="63" stroke="#6b7280" stroke-width="1.5"/>' +
          '<line x1="88" y1="88" x2="158" y2="122" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<line x1="226" y1="122" x2="252" y2="122" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<line x1="320" y1="122" x2="404" y2="88" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<line x1="330" y1="63" x2="404" y2="88" stroke="#6b7280" stroke-width="1.5"/>' +
          '<circle cx="420" cy="88" r="15" fill="#10b98122" stroke="#10b981"/><text x="420" y="93" text-anchor="middle" fill="#10b981" font-size="16">+</text>' +
          '<line x1="436" y1="88" x2="478" y2="88" stroke="#e5e7eb" stroke-width="2" class="ga-dash"/>' +
          '<rect x="484" y="58" width="136" height="60" rx="8" fill="#13161d" stroke="#e5e7eb"/><text x="552" y="84" text-anchor="middle" fill="#f3f4f6" font-size="11.5" font-weight="600">W_merged</text><text x="552" y="102" text-anchor="middle" fill="#10b981" font-size="10.5">0 ms serving cost</text>' +
          '<text x="20" y="168" fill="#9ca3af" font-size="11">Paired with closed-form DPO: cuts 7B VRAM from 112 GB to 14.5 GB (or 5 GB QLoRA) with zero Critic or RM.</text>'
        );
      }
    },
    "distillation": {
      label: "Motion Explainer: Reverse KL Crushing Student Hallucinations",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">70B TEACHER DARK KNOWLEDGE → 0.5B STUDENT (REVERSE KL)</text>' +
          '<rect x="20" y="42" width="230" height="104" rx="8" fill="#13161d" stroke="#374151"/>' +
          '<text x="34" y="62" fill="#e5e7eb" font-size="11" font-weight="600">Teacher p_T (70B)</text>' +
          '<text x="34" y="84" fill="#10b981" font-size="10.5" font-family="monospace">flowers 0.74</text><rect x="130" y="74" width="104" height="12" rx="3" fill="#10b981"/>' +
          '<text x="34" y="108" fill="#9ca3af" font-size="10.5" font-family="monospace">plants  0.16</text><rect x="130" y="98" width="28" height="12" rx="3" fill="#6b7280"/>' +
          '<text x="34" y="132" fill="#f87171" font-size="10.5" font-family="monospace">wolves  0.01</text><rect x="130" y="122" width="4" height="12" rx="2" fill="#f87171"/>' +
          '<line x1="256" y1="94" x2="366" y2="94" stroke="#10b981" stroke-width="2.5" class="ga-dash"/>' +
          '<text x="311" y="84" text-anchor="middle" fill="#10b981" font-size="10" font-weight="600">τ² Reverse KL</text>' +
          '<rect x="372" y="42" width="248" height="104" rx="8" fill="#13161d" stroke="#10b981"/>' +
          '<text x="386" y="62" fill="#e5e7eb" font-size="11" font-weight="600">Student p_S (0.5B — live update)</text>' +
          '<text x="386" y="84" fill="#10b981" font-size="10.5" font-family="monospace">flowers</text><rect x="454" y="74" width="144" height="12" rx="3" fill="#10b981" class="ga-grow"/>' +
          '<text x="386" y="108" fill="#9ca3af" font-size="10.5" font-family="monospace">plants</text><rect x="454" y="98" width="32" height="12" rx="3" fill="#6b7280"/>' +
          '<text x="386" y="132" fill="#f87171" font-size="10.5" font-family="monospace">wolves</text><rect x="454" y="122" width="88" height="12" rx="3" fill="#f87171" class="ga-shrink"/>' +
          '<text x="20" y="168" fill="#9ca3af" font-size="11">Reverse KL is mode-seeking: it collapses the red hallucination bar while focusing student capacity on primary modes.</text>'
        );
      }
    },
    "rft-rloo": {
      label: "Motion Explainer: Verifiable Rewards & Unbiased RLOO Leave-One-Out",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">K = 4 ROLLOUTS → PYTHON VERIFIER → UNBIASED RLOO SIGNAL</text>' +
          '<rect x="20" y="68" width="110" height="44" rx="8" fill="#1b2029" stroke="#e5e7eb"/><text x="75" y="94" text-anchor="middle" fill="#f3f4f6" font-size="11.5" font-weight="600">Prompt q</text>' +
          '<line x1="130" y1="90" x2="210" y2="50" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<line x1="130" y1="90" x2="210" y2="80" stroke="#f87171" stroke-width="2" class="ga-dash"/>' +
          '<line x1="130" y1="90" x2="210" y2="110" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<line x1="130" y1="90" x2="210" y2="140" stroke="#f87171" stroke-width="2" class="ga-dash"/>' +
          '<rect x="214" y="38" width="190" height="22" rx="4" fill="#10b98122" stroke="#10b981"/><text x="224" y="53" fill="#10b981" font-size="10.5" font-family="monospace">y₁: 2^20 = 1048576 ✓</text>' +
          '<rect x="214" y="68" width="190" height="22" rx="4" fill="#f8717122" stroke="#f87171"/><text x="224" y="83" fill="#f87171" font-size="10.5" font-family="monospace">y₂: 2 * 20 = 40    ✗</text>' +
          '<rect x="214" y="98" width="190" height="22" rx="4" fill="#10b98122" stroke="#10b981"/><text x="224" y="113" fill="#10b981" font-size="10.5" font-family="monospace">y₃: 1024^2=1048576 ✓</text>' +
          '<rect x="214" y="128" width="190" height="22" rx="4" fill="#f8717122" stroke="#f87171"/><text x="224" y="143" fill="#f87171" font-size="10.5" font-family="monospace">y₄: 2^19 = 524288  ✗</text>' +
          '<rect x="434" y="38" width="186" height="112" rx="8" fill="#13161d" stroke="#374151"/>' +
          '<text x="448" y="58" fill="#e5e7eb" font-size="11" font-weight="600">RLOO Update (0 Critic)</text>' +
          '<text x="448" y="80" fill="#10b981" font-size="11" font-family="monospace" class="ga-pulse">y₁, y₃: A = +0.667 ↑</text>' +
          '<text x="448" y="104" fill="#f87171" font-size="11" font-family="monospace" class="ga-pulse ga-delay1">y₂, y₄: A = -0.667 ↓</text>' +
          '<text x="448" y="132" fill="#9ca3af" font-size="10">RFT ignores errors;</text>' +
          '<text x="448" y="144" fill="#9ca3af" font-size="10">RLOO learns from both.</text>' +
          '<text x="20" y="172" fill="#9ca3af" font-size="11">Leave-one-out baseline b_i = mean(other K-1 rewards) gives exact unbiased policy gradients.</text>'
        );
      }
    },
    "grpo": {
      label: "Motion Explainer: GRPO Critic-Free Group Curve & Non-Negative k3 KL",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">GRPO: GROUP Z-SCORE ADVANTAGES + SCHULMAN k3 KL (≥ 0 EVERYWHERE)</text>' +
          '<line x1="160" y1="42" x2="160" y2="142" stroke="#4b5563"/>' +
          '<rect x="160" y="48" width="108" height="16" rx="3" fill="#10b981" class="ga-grow"/><text x="152" y="60" text-anchor="end" fill="#e5e7eb" font-size="10.5" font-family="monospace">o₁ (+1.00)</text>' +
          '<rect x="66" y="72" width="94" height="16" rx="3" fill="#f87171" class="ga-pulse ga-delay1"/><text x="168" y="84" fill="#f87171" font-size="10.5" font-family="monospace">o₂ (-0.89)</text>' +
          '<rect x="160" y="96" width="108" height="16" rx="3" fill="#10b981" class="ga-grow"/><text x="152" y="108" text-anchor="end" fill="#e5e7eb" font-size="10.5" font-family="monospace">o₃ (+1.00)</text>' +
          '<rect x="44" y="120" width="116" height="16" rx="3" fill="#f87171" class="ga-pulse ga-delay2"/><text x="168" y="132" fill="#f87171" font-size="10.5" font-family="monospace">o₄ (-1.10)</text>' +
          '<rect x="330" y="40" width="290" height="108" rx="8" fill="#13161d" stroke="#374151"/>' +
          '<text x="346" y="58" fill="#10b981" font-size="10.5" font-weight="600">Schulman k3 = exp(u) - u - 1 ≥ 0</text>' +
          '<path d="M 356 72 Q 475 170 594 72" fill="none" stroke="#10b981" stroke-width="2.4"/>' +
          '<line x1="348" y1="126" x2="602" y2="126" stroke="#4b5563" stroke-dasharray="3 3"/>' +
          '<circle cx="475" cy="121" r="6" fill="#f97316" class="ga-bounce"/>' +
          '<text x="20" y="168" fill="#9ca3af" font-size="11">Drops PPO\'s Critic network completely (half the VRAM) while keeping multi-epoch clipping and non-negative k3 KL.</text>'
        );
      }
    },
    "harness": {
      label: "Motion Explainer: v3.0 Harness Control Loop & Reconciliation",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">GOVERNED AGENT LOOP: CONTRACT → GATE → ENVELOPE → VERIFIED SHA</text>' +
          '<rect x="18" y="64" width="102" height="46" rx="8" fill="#1b2029" stroke="#e5e7eb"/><text x="69" y="85" text-anchor="middle" fill="#f3f4f6" font-size="11" font-weight="600">CONTRACT</text><text x="69" y="100" text-anchor="middle" fill="#9ca3af" font-size="9.5">Req ≠ Hyp</text>' +
          '<line x1="120" y1="87" x2="152" y2="87" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<rect x="156" y="64" width="108" height="46" rx="8" fill="#10b9811c" stroke="#10b981" class="ga-pulse"/><text x="210" y="85" text-anchor="middle" fill="#10b981" font-size="11" font-weight="600">TIER GATE</text><text x="210" y="100" text-anchor="middle" fill="#a7f3d0" font-size="9.5">0 / 1 / 2 + Hooks</text>' +
          '<line x1="264" y1="87" x2="296" y2="87" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<rect x="300" y="64" width="124" height="46" rx="8" fill="#1b2029" stroke="#f59e0b"/><text x="362" y="85" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="600">ENVELOPE</text><text x="362" y="100" text-anchor="middle" fill="#fde68a" font-size="9.5">env vs app fail</text>' +
          '<line x1="424" y1="87" x2="456" y2="87" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<rect x="460" y="64" width="160" height="46" rx="8" fill="#10b98122" stroke="#10b981"/><text x="540" y="85" text-anchor="middle" fill="#10b981" font-size="11" font-weight="600">VERIFIED SHA</text><text x="540" y="100" text-anchor="middle" fill="#e5e7eb" font-size="9.5">SUCCESS / BLOCKED</text>' +
          '<path d="M 362 112 L 362 140 L 210 140 L 210 112" fill="none" stroke="#f59e0b" stroke-width="1.6" class="ga-dash"/>' +
          '<text x="286" y="135" text-anchor="middle" fill="#f59e0b" font-size="9.5">Rejected hypotheses saved to TASK_STATE.yaml</text>' +
          '<text x="20" y="168" fill="#9ca3af" font-size="11">Separates environment outages from code bugs and reconciles external writes via idempotency keys.</text>'
        );
      }
    },
    "vendors": {
      label: "Motion Explainer: Single Source of Truth → Claude, Gemini & Codex",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">ONE HARNESS.YAML → ZERO DRIFT ACROSS ALL 3 VENDORS</text>' +
          '<rect x="24" y="62" width="176" height="58" rx="10" fill="#10b98122" stroke="#10b981" stroke-width="2" class="ga-pulse"/>' +
          '<text x="112" y="86" text-anchor="middle" fill="#10b981" font-size="12" font-weight="700" font-family="monospace">config/harness.yaml</text>' +
          '<text x="112" y="105" text-anchor="middle" fill="#a7f3d0" font-size="10">SHA-256 Parity Lock</text>' +
          '<line x1="200" y1="91" x2="360" y2="52" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<line x1="200" y1="91" x2="360" y2="91" stroke="#f43f5e" stroke-width="2" class="ga-dash"/>' +
          '<line x1="200" y1="91" x2="360" y2="130" stroke="#60a5fa" stroke-width="2" class="ga-dash"/>' +
          '<rect x="366" y="36" width="250" height="30" rx="6" fill="#1b2029" stroke="#10b981"/><text x="380" y="55" fill="#e5e7eb" font-size="11" font-family="monospace">GEMINI.md + .agent/skills &amp; hooks</text>' +
          '<rect x="366" y="76" width="250" height="30" rx="6" fill="#1b2029" stroke="#f43f5e"/><text x="380" y="95" fill="#e5e7eb" font-size="11" font-family="monospace">CLAUDE.md + .claude/settings.json</text>' +
          '<rect x="366" y="116" width="250" height="30" rx="6" fill="#1b2029" stroke="#60a5fa"/><text x="380" y="135" fill="#e5e7eb" font-size="11" font-family="monospace">AGENTS.md + codex_verify.sh</text>' +
          '<text x="20" y="168" fill="#9ca3af" font-size="11">Supports System → User Global (~) → Repo Local → Subdirectory tiers with non-destructive skip/merge/adopt.</text>'
        );
      }
    },
    "rsi": {
      label: "Motion Explainer: Evolutionary Archive RSI (DGM & AlphaEvolve)",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">OPEN-ENDED ARCHIVE EVOLUTION: MUTATE → BENCHMARK VERIFIER → PROMOTE</text>' +
          '<circle cx="72" cy="92" r="22" fill="#1b2029" stroke="#9ca3af" stroke-width="2"/><text x="72" y="96" text-anchor="middle" fill="#e5e7eb" font-size="11" font-family="monospace">A₀ 20%</text>' +
          '<line x1="94" y1="92" x2="184" y2="54" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<line x1="94" y1="92" x2="184" y2="128" stroke="#f87171" stroke-width="1.5" stroke-dasharray="3 4"/>' +
          '<circle cx="206" cy="54" r="22" fill="#10b98122" stroke="#10b981" class="ga-pulse"/><text x="206" y="58" text-anchor="middle" fill="#10b981" font-size="11" font-family="monospace">A₁ 31%</text>' +
          '<circle cx="206" cy="128" r="18" fill="#f8717118" stroke="#f87171"/><text x="206" y="132" text-anchor="middle" fill="#f87171" font-size="10">fail ✗</text>' +
          '<line x1="228" y1="54" x2="342" y2="90" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<rect x="346" y="64" width="128" height="52" rx="8" fill="#13161d" stroke="#f59e0b"/><text x="410" y="86" text-anchor="middle" fill="#f59e0b" font-size="11" font-weight="700">EXACT VERIFIER</text><text x="410" y="103" text-anchor="middle" fill="#9ca3af" font-size="9.5">SWE-bench / Speed</text>' +
          '<line x1="474" y1="90" x2="534" y2="90" stroke="#10b981" stroke-width="2.5" class="ga-dash"/>' +
          '<circle cx="566" cy="90" r="28" fill="#10b9812a" stroke="#10b981" stroke-width="2" class="ga-pulse ga-delay1"/><text x="566" y="88" text-anchor="middle" fill="#10b981" font-size="11.5" font-weight="700">A* 50%</text><text x="566" y="102" text-anchor="middle" fill="#a7f3d0" font-size="9">promoted</text>' +
          '<text x="20" y="168" fill="#9ca3af" font-size="11">Archive diversity prevents local optima; exact automated benchmarks prevent Goodhart reward hacking.</text>'
        );
      }
    },
    "rag": {
      label: "Motion Explainer: Hybrid RAG (BM25 + Dense Vector → RRF Fusion)",
      svg: function () {
        return svgShell(
          '<text x="20" y="24" fill="#9ca3af" font-size="11" font-weight="600">HYBRID RETRIEVAL: EXACT KEYWORDS + SEMANTIC VECTORS → RRF</text>' +
          '<rect x="20" y="68" width="110" height="44" rx="8" fill="#1b2029" stroke="#e5e7eb"/><text x="75" y="94" text-anchor="middle" fill="#f3f4f6" font-size="11">User Query</text>' +
          '<line x1="130" y1="90" x2="188" y2="58" stroke="#60a5fa" stroke-width="2" class="ga-dash"/>' +
          '<line x1="130" y1="90" x2="188" y2="122" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<rect x="192" y="40" width="144" height="34" rx="6" fill="#60a5fa1a" stroke="#60a5fa"/><text x="264" y="61" text-anchor="middle" fill="#93c5fd" font-size="11" font-weight="600">BM25 Exact Match</text>' +
          '<rect x="192" y="104" width="144" height="34" rx="6" fill="#10b9811a" stroke="#10b981"/><text x="264" y="125" text-anchor="middle" fill="#a7f3d0" font-size="11" font-weight="600">Dense Embeddings</text>' +
          '<line x1="336" y1="57" x2="404" y2="90" stroke="#60a5fa" stroke-width="2" class="ga-dash"/>' +
          '<line x1="336" y1="121" x2="404" y2="90" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<rect x="408" y="62" width="102" height="56" rx="8" fill="#13161d" stroke="#f59e0b" class="ga-pulse"/><text x="459" y="86" text-anchor="middle" fill="#f59e0b" font-size="11.5" font-weight="700">RRF Fusion</text><text x="459" y="103" text-anchor="middle" fill="#9ca3af" font-size="9.5">+ Reranker</text>' +
          '<line x1="510" y1="90" x2="544" y2="90" stroke="#10b981" stroke-width="2" class="ga-dash"/>' +
          '<rect x="548" y="66" width="76" height="48" rx="8" fill="#10b98122" stroke="#10b981"/><text x="586" y="88" text-anchor="middle" fill="#10b981" font-size="11" font-weight="700">Cited</text><text x="586" y="103" text-anchor="middle" fill="#a7f3d0" font-size="10">Answer</text>' +
          '<text x="20" y="168" fill="#9ca3af" font-size="11">BM25 catches exact codes/SKUs; Dense vectors catch meaning; RRF elevates exact grounded citations to #1.</text>'
        );
      }
    }
  };

  // Map AI Wiki article IDs to their matching animation key
  var WIKI_MAP = {
    "harness-architecture-11-lessons": "harness",
    "harness-claude-gemini-gpt": "vendors",
    "harness-evals-and-safety": "harness",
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

  window.GF_RENDER_ANIM = function (keyOrArticleId) {
    var key = ANIMATIONS[keyOrArticleId] ? keyOrArticleId : (WIKI_MAP[keyOrArticleId] || "harness");
    var spec = ANIMATIONS[key];
    if (!spec) return "";
    var uid = "ga-" + key + "-" + Math.random().toString(36).slice(2, 7);
    return (
      '<div class="gf-anim-card" id="' + uid + '">' +
        '<div class="gf-anim-head">' +
          '<span class="gf-anim-title">' + spec.label + '</span>' +
          '<button type="button" class="mj-pill-btn" style="padding:3px 10px;font-size:11px;" onclick="(function(b){var c=document.getElementById(\'' + uid + '\');c.classList.toggle(\'paused\');b.textContent=c.classList.contains(\'paused\')?\'▶ Play\':\'⏸ Pause\';})(this)">⏸ Pause</button>' +
        '</div>' +
        spec.svg() +
      '</div>'
    );
  };
})();
