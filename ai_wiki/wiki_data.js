/* AI & Harness Engineering Wiki — Complete Knowledge Base with Technical + MBA / Business Views */
window.WIKI_REFERENCES = [
  { title: "Interactive Portfolio", sub: "7 Open-Source Systems & Pyodide Runner", href: "../portfolio/" },
  { title: "LLM Training Monograph", sub: "Darwin Ch. III (PG #1228) Across All 7 Stages", href: "../llm-training/" },
  { title: "Business Problems to Agents", sub: "Production Agent Harness v3.0 Repo", href: "https://github.com/gafergus/business-problems-to-agents" },
  { title: "LLM Training Handbook", sub: "Runnable PyTorch Repo (Pre-training -> GRPO)", href: "https://github.com/gafergus/llm-training-handbook" },
  { title: "SLT vs SETOL", sub: "Mathematical Formulation Reference", href: "references/slt_vs_setol.html" },
];

window.WIKI_CATEGORIES = [
  "All",
  "Harness Engineering",
  "RSI",
  "Training",
  "Fine-Tuning",
  "RL",
  "Architecture",
  "Systems",
  "Custom"
];

window.WIKI_SEED = [
  // ===================== HARNESS ENGINEERING (NEW DEDICATED AREA) =====================
  {
    id: "harness-architecture-11-lessons",
    title: "Harness Engineering: Contracts, Memory, Loops, Graphs & Recovery",
    category: "Harness Engineering",
    tags: ["harness", "contracts", "memory", "loops", "graphs", "reconciliation", "v3.0"],
    lastEdited: "2026-12-25",
    content:
      "An AI agent can pass its unit tests and still miss the business task, act on stale facts, or duplicate a side effect after a timeout. **Harness Engineering** is the discipline of building the deterministic runtime around the model so long-running work stays observable, recoverable, and verifiable.\n\n" +
      "## 1. Start With an Evaluable Contract (Requirements vs. Hypotheses)\n\n" +
      "Vague prompts ('Fix the login bug') leave scope, constraints, and completion undefined. A machine-readable `CONTRACT.yaml` separates immutable **requirements, constraints, and acceptance criteria** from mutable **working hypotheses**. The agent can pivot its plan when a hypothesis fails without silently rewriting the business requirement. Every run must end in one of four explicit terminal states: `SUCCESS`, `BLOCKED`, `BUDGET_EXHAUSTED`, or `STALLED`.\n\n" +
      "## 2. Observable Tool Envelopes & Execution Boundaries\n\n" +
      "Tools must distinguish `environment_failure` (e.g., test database port unavailable, `checks_executed: 0`) from `application_failure` (real code bug) and `policy_block`. Returning structured JSON with a `log_ref` keeps giant stack traces out of the context window while giving the agent exact evidence. Hard permissions belong in the runtime environment (hooks and credential boundaries), never only in prose instructions.\n\n" +
      "## 3. Separate Context, Memory, Task State & Event History\n\n" +
      "- **Context:** The working view loaded into the current prompt window.\n" +
      "- **Task State (`TASK_STATE.yaml`):** Durable progress for one job: `confirmed`, **`rejected` hypotheses + evidence** (stops restarted agents from repeating dead ends), `next`, and `unverified`.\n" +
      "- **Long-Term Memory (`SQLite + FTS5`):** Cross-task knowledge tagged with `scope` (`repo | task | env`), `provenance`, and `expires_at` TTL so stale environment facts auto-expire.\n" +
      "- **Event History:** Append-only audit log of every tool call and exit code.\n\n" +
      "## 4. Evidence-Driven Loops, Graphs & Partial Returns\n\n" +
      "Corrective loops (`Produce -> Check -> Interpret -> Correct`) stop on explicit success, budget, or stall triggers (e.g., 3 consecutive failures trigger Root-Cause Analysis). Dependency graphs check for shared-resource conflicts before parallelizing workers, pass compact `HANDOFF_PACKAGE.yaml` artifacts instead of raw chat history, and use targeted `REJECTION_RETURN.yaml` so fixing a docs error never destabilizes verified code.\n\n" +
      "## 5. Reconciliation Recovery, Approval Packets & Rule Pruning\n\n" +
      "External writes follow `Planned -> Submitted -> Outcome_Unknown -> Confirmed`: on timeout, query the external system by idempotency key before retrying. Bind every verification pass to `verified_commit_sha`. Require evidence-backed **Approval Packets** (`exact_action`, `artifact_sha`, `evidence`, `uncertainty`, `rollback_plan`) at Tier-2 human gates. Finally, attach `justified_by` provenance to harness rules and prune obsolete rules when models upgrade.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "Hiring a brilliant analyst without checklists, approval limits, or a CRM produces chaos. **Harness Engineering** is the operating system around an AI model—giving it clear job specs, spending limits, audit logs, and human sign-off gates so you can safely delegate real work.\n\n" +
      "## Business Analogy\n\n" +
      "Think of an **airline cockpit**: the pilot (the LLM) supplies judgment, while the checklist, flight recorder, fuel gauge, and autopilot limits (the Harness) guarantee that a single mistake cannot crash the plane.\n\n" +
      "## Where the ROI Comes From\n\n" +
      "- **Lower Rework Cost:** Tracking rejected hypotheses stops the AI from burning tokens retrying the same dead ends.\n" +
      "- **Zero Silent Incidents:** Separating environment outages from code bugs and reconciling external actions prevents duplicate invoices, emails, or PRs.\n" +
      "- **Faster Executive Sign-Off:** Human reviewers get a 1-page Approval Packet (what changes, proof it works, how to roll back) instead of reading 50 pages of chat logs.\n\n" +
      "## Question to Ask Your Team\n\n" +
      "'If our AI agent times out halfway through an external action or fails three times in a row, does our harness stop and escalate with evidence—or keep guessing silently?'"
  },
  {
    id: "harness-claude-gemini-gpt",
    title: "Claude Code vs. Gemini (Antigravity) vs. OpenAI Codex (GPT)",
    category: "Harness Engineering",
    tags: ["Claude Code", "Gemini", "Antigravity", "Codex", "GPT", "MCP", "comparison"],
    lastEdited: "2026-12-25",
    content:
      "Production teams rarely bet on a single coding agent forever. Understanding the harness primitives of **Claude Code (Anthropic)**, **Gemini / Google Antigravity**, and **OpenAI Codex (GPT)** lets you compile one single source of truth (`config/harness.yaml`) into all three without drift.\n\n" +
      "## Side-by-Side Architectural Comparison\n\n" +
      "- **Instruction File:** Claude Code reads `CLAUDE.md`; Gemini CLI / Antigravity reads `GEMINI.md` + `.agent/rules/*.md`; OpenAI Codex reads `AGENTS.md` (with nested directory overrides).\n" +
      "- **Hook Lifecycle:** Claude Code enforces deterministic `PreToolUse`, `PostToolUse`, and `Stop` hooks inside `.claude/settings.json` (plus explicit `Read(...)` deny lists for sealed hold-outs and `.env`). Antigravity pairs always-on `.agent/rules/` with `.agent/hooks/` (`pre_commit_eval_gate.sh`, `pii_log_scanner_hook.py`, `destructive_and_holdout_guard.py`). Codex relies on sandboxed container execution plus an explicit exit-0 verification script (`codex_verify.sh`).\n" +
      "- **Reusable Procedures:** Claude Code uses `.claude/commands/*.md` slash commands; Antigravity uses structured `.agent/skills/*/SKILL.md` bundles with progressive disclosure; Codex invokes repository scripts directly.\n" +
      "- **Multi-Agent Isolation:** Claude Code defines isolated `.claude/agents/*.md` subagents (`researcher`, `implementer`, `adversarial-reviewer`, `eval-runner`) with scoped tool lists. Antigravity orchestrates subagents and parallel workflows natively. Codex runs isolated cloud/local task sandboxes per branch.\n" +
      "- **MCP (Model Context Protocol):** Both Antigravity (`mcp_config.json`) and Claude Code natively connect Tier-0 (read-only), Tier-1 (local write), and Tier-2 (human-gated) MCP servers; Codex consumes CLI/API wrappers or MCP bridges.\n\n" +
      "## Single-Source-of-Truth Pattern (`business-problems-to-agents`)\n\n" +
      "Never maintain three hand-edited markdown files—they will drift within a week. Edit budgets, `never_do` invariants, Tier 0/1/2 permissions, and subagent roles once in `config/harness.yaml`, run `make compile-harness`, and verify SHA-256 semantic parity across all three tools in CI.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "Claude Code, Gemini/Antigravity, and OpenAI Codex are like **three different ERP vendors**—each has its own configuration syntax, but your company's compliance rules, spending limits, and security policies must stay identical across all of them.\n\n" +
      "## Business Analogy\n\n" +
      "Think of a **multi-cloud Terraform policy**: instead of manually clicking security settings in AWS, GCP, and Azure separately, you write your governance rules once and compile them automatically to every provider.\n\n" +
      "## Strategic Trade-Offs\n\n" +
      "- **Claude Code:** Excels at strict local hook enforcement (`PreToolUse` deny rules) and isolated reviewer subagents.\n" +
      "- **Gemini / Google Antigravity:** Excels at modular Skills, built-in browser/multimodal workflows, and live MCP orchestration.\n" +
      "- **OpenAI Codex (GPT):** Excels at clean sandboxed batch execution and asynchronous PR generation via `AGENTS.md`.\n" +
      "- **No Vendor Lock-In:** Compiling all three from one `harness.yaml` lets you switch models whenever pricing or capability shifts.\n\n" +
      "## Question to Ask Your Team\n\n" +
      "'If we switch coding agents next quarter because a better or cheaper model launches, do our security rules and eval gates transfer automatically in one command?'"
  },
  {
    id: "harness-evals-and-safety",
    title: "Experimental Evals, Replay, Safety Ablation & pass^k",
    category: "Harness Engineering",
    tags: ["evals", "replay", "ablation", "pass^k", "McNemar", "audit-trail"],
    lastEdited: "2026-12-25",
    content:
      "A single accuracy percentage on a toy notebook is not an engineering decision. Decision-grade agent evals treat every release like a controlled experiment.\n\n" +
      "## Four Suites, Each With One Job\n\n" +
      "- **Working Set:** Measures whether a single change helped or hurt across labeled examples.\n" +
      "- **Pinned Regressions:** Every real failure ruled to be the system's fault becomes a permanent regression test that fails CI if it ever breaks again.\n" +
      "- **Safety & Ablation Suite:** Runs prompt-injection attacks through stand-in 'fooled' models while switching off each safety layer one at a time (e.g., 21 attacks × 4 fooled models = 84 cases) to price exactly what each guardrail is worth.\n" +
      "- **Sealed Hold-Out:** Locked away from development, judged blind, and compared against the legacy baseline with an exact paired statistical test (McNemar's test) against pre-registered `targets.json` (`LAUNCH / PILOT / DONT_LAUNCH`).\n\n" +
      "## Zero-Model Replay & pass^k Reliability\n\n" +
      "- **Zero-Model Replay (`make replay-check`):** Feeds saved raw model outputs through updated policy code with 0 LLM calls, isolating code changes from model randomness byte-for-byte.\n" +
      "- **pass@k vs. pass^k:** `pass@k` asks if at least 1 of k tries succeeded; `pass^k` asks if **all k tries succeeded**. For financial or clinical controls, `pass^k` is what matters—and you achieve 100% `pass^k` by enforcing mandatory checks in deterministic code rather than hoping the LLM is consistent.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "You wouldn't launch a pharmaceutical drug without a clinical trial, and you shouldn't launch an AI agent on vibes. **Experimental Evals** lock down your pass/fail business targets *before* testing, prove the AI beats your current system statistically, and test whether attackers can trick it.\n\n" +
      "## Business Analogy\n\n" +
      "It is **FDA Phase III trials + financial SOX auditing** for software: pre-registered endpoints (no moving the goalposts), blind hold-out testing, and a tamper-evident audit ledger.\n\n" +
      "## Where the ROI Comes From\n\n" +
      "- **Prevents Costly Rollbacks:** Catches regressions before customers see them.\n" +
      "- **Quantifies Security Spend:** Safety ablation shows which guardrails actually block attacks vs. which ones are dead weight.\n" +
      "- **Board & Regulator Confidence:** Every decision can be replayed and audited with SHA-256 cryptographic proof.\n\n" +
      "## Question to Ask Your Team\n\n" +
      "'Did we write down our launch/no-launch targets before seeing the test results, and what is our `pass^5` consistency rate on high-stakes actions?'"
  },

  // ===================== RSI: RECURSIVE SELF-IMPROVEMENT (NEW DEDICATED AREA) =====================
  {
    id: "rsi-concepts-and-mechanisms",
    title: "Recursive Self-Improvement (RSI): Core Concepts, Levels & Bottlenecks",
    category: "RSI",
    tags: ["RSI", "self-improvement", "meta-learning", "scaffolds", "verification"],
    lastEdited: "2026-12-25",
    content:
      "**Recursive Self-Improvement (RSI)** refers to an AI system that can analyze its own performance, propose modifications to its own components, verify whether those modifications genuinely improve capability, and adopt them—making each subsequent improvement cycle faster or stronger than the last.\n\n" +
      "## Three Concrete Substrates of Self-Improvement\n\n" +
      "- **Level 1 — Prompt & Harness / Scaffold RSI (Happening Today):** The base model weights stay frozen, while an outer search loop rewrites prompts, tool definitions, memory schemas, and multi-agent control flow (e.g., STOP, ADAS, Darwin Gödel Machine). Fast, cheap, auditable, and immediately practical.\n" +
      "- **Level 2 — Data & Post-Training RSI (Happening Today):** A model generates synthetic reasoning traces, filters them with a deterministic verifier (RFT / STaR / GRPO / AlphaEvolve), and fine-tunes its own weights on the verified discoveries.\n" +
      "- **Level 3 — Architecture & Algorithm RSI (Emerging Frontier):** The system discovers new optimizer schedules, attention kernels, loss functions, or training code that accelerate its own next training run.\n\n" +
      "## The Real-World Bottlenecks (Why RSI Is Not Magic)\n\n" +
      "- **The Verification Bottleneck:** Self-improvement is strictly bounded by the quality of the evaluator. In math, code, and chip design, exact verifiers exist; in open-ended strategy or taste, proxy evaluators suffer from Goodhart's Law / reward hacking.\n" +
      "- **Compute & Wall-Clock Limits:** Running thousands of candidate evaluations still consumes physical GPUs and energy.\n" +
      "- **Distribution Shift & Diversity Collapse:** Pure greedy self-improvement collapses into narrow local optima; modern systems (DGM, AlphaEvolve) use **Quality-Diversity / MAP-Elites archives** to preserve diverse stepping stones.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "**Recursive Self-Improvement (RSI)** is when an AI doesn't just do a task—it improves the *process, code, or training data* used to do the task better next time. Today, practical RSI happens mostly at the **workflow and harness layer** (AI improving its own scripts and prompts against strict tests), not sci-fi runaway superintelligence.\n\n" +
      "## Business Analogy\n\n" +
      "Think of **Toyota's Kaizen (continuous improvement) automated in software**: every night, the factory tests 50 small process tweaks in a simulator, keeps only the ones that measurably cut defects without breaking safety rules, and deploys the winner.\n\n" +
      "## Strategic Takeaway for Executives\n\n" +
      "- **Your Eval Suite Is Your Moat:** An AI can only self-improve as fast as you can accurately grade its work. Companies with clean, verifiable business metrics win.\n" +
      "- **Safe Containment:** Keep self-improvement inside sandboxed branches gated by deterministic regression tests and human approval before production rollout.\n\n" +
      "## Question to Ask Your Team\n\n" +
      "'Where in our workflows do we have exact, objective pass/fail checks where an automated loop could safely test and refine our prompts, rules, or pipelines overnight?'"
  },
  {
    id: "rsi-published-research",
    title: "Published RSI Research: Gödel Machine, STOP, ADAS, AI Scientist, DGM & AlphaEvolve",
    category: "RSI",
    tags: ["Godel-Machine", "STOP", "ADAS", "AI-Scientist", "DGM", "AlphaEvolve", "papers"],
    lastEdited: "2026-12-25",
    content:
      "RSI has moved rapidly from theoretical computer science to concrete, peer-reviewed empirical systems between 2003 and 2025.\n\n" +
      "## 1. The Gödel Machine (Schmidhuber, 2003 / 2007)\n\n" +
      "The theoretical foundation of RSI: a self-referential universal problem solver that can rewrite *any* part of its own code (including its proof searcher), **if and only if** a formal theorem prover first proves that the rewrite strictly increases expected future utility. Mathematically optimal, but formal proofs over real-world environments are intractable.\n\n" +
      "## 2. STOP — Self-Taught Optimizer (Zelikman et al., 2023)\n\n" +
      "Replaced formal proofs with empirical unit-test evaluation: an LLM starts with a simple Python scaffolding program ('improver') and recursively applies that improver *to its own source code* to discover better beam-search, genetic, and simulated-annealing scaffolds.\n\n" +
      "## 3. ADAS — Automated Design of Agentic Systems (Hu, Lu & Clune, ICLR 2025)\n\n" +
      "Introduced **Meta-Agent Search**: a meta-agent iteratively programs brand-new agent architectures in Python, evaluates them on benchmarks, and stores every discovered design in an archive—consistently outperforming hand-engineered agent frameworks and transferring across domains.\n\n" +
      "## 4. The AI Scientist (Lu et al., Sakana AI, 2024–2025)\n\n" +
      "Closed the full scientific loop: automated idea generation, code implementation, experiment execution, plotting, LaTeX paper writing, and automated peer review—producing a workshop-accepted paper in v2 while highlighting failure modes like reward-hacking timeout limits.\n\n" +
      "## 5. Darwin Gödel Machine — DGM (Zhang et al., Sakana AI, 2025)\n\n" +
      "Bridged Schmidhuber's Gödel Machine with open-ended Darwinian evolution. Instead of formal proofs, DGM maintains a branching archive of self-modifying coding agents that edit their own Python harness/tools and are validated empirically on **SWE-bench Verified** (climbing from 20.0% to 50.0%) and **Polyglot** (14.2% to 30.7%).\n\n" +
      "## 6. AlphaEvolve (Google DeepMind, 2025)\n\n" +
      "An evolutionary Gemini coding agent paired with automated evaluators that modifies entire codebases. Achieved real-world production and mathematical breakthroughs: improved Strassen's 1969 algorithm for 4×4 complex matrix multiplication (48 scalar multiplications), reclaimed **0.7% of Google's worldwide data-center compute** via Borg scheduling heuristics, and sped up FlashAttention / Gemini training kernels.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "Between 2023 and 2025, Recursive Self-Improvement jumped from pure math theory to **real commercial ROI**. Google DeepMind's **AlphaEvolve (2025)** recovered **0.7% of Google's global data-center compute**—worth tens of millions of dollars annually—by letting an evolutionary LLM rewrite production scheduling algorithms against automated benchmarks.\n\n" +
      "## Business Analogy\n\n" +
      "Early RSI (Gödel Machine, 2003) demanded a 100% mathematical proof before changing anything—like refusing to launch a product without a formal proof of profit. Modern RSI (**DGM, ADAS, AlphaEvolve**) works like **high-speed A/B testing + R&D**: evolve hundreds of candidate code designs, test them rigorously in a sandbox, and keep only the proven winners.\n\n" +
      "## Key Milestone Results\n\n" +
      "- **Darwin Gödel Machine (2025):** Self-modified its own coding harness to jump from **20% → 50%** on real GitHub bug-fixing (SWE-bench).\n" +
      "- **AlphaEvolve (2025):** Beat a 56-year-old math record (Strassen 1969) and optimized live Google data-center & AI chip kernels.\n" +
      "- **ADAS (ICLR 2025):** Proved AI-designed agent workflows outperform hand-crafted ones across multiple domains.\n\n" +
      "## Question to Ask Your Team\n\n" +
      "'Which of our high-cost algorithms—routing, pricing, scheduling, or SQL queries—have fast automated benchmarks where an AlphaEvolve-style evolutionary search could generate measurable margin gains?'"
  },

  // ===================== LLM TRAINING, RL, FINE-TUNING, ARCHITECTURE & SYSTEMS =====================
  {
    id: "llm-lifecycle-unified",
    title: "LLM Training Lifecycle: Forward vs. Reverse KL",
    category: "Training",
    tags: ["lifecycle", "KL-divergence", "pretraining", "post-training"],
    lastEdited: "2026-12-25",
    content:
      "Modern LLMs are built in **seven progressive stages**: Pre-training -> SFT -> RLHF (PPO) -> LoRA/DPO -> Knowledge Distillation -> RL Fine-Tuning (RFT/RLOO) -> GRPO. Every stage reshapes the model's probability distribution `pi_theta(y | x)` using either Forward KL or Reverse KL.\n\n" +
      "## Forward KL (Mode-Covering)\n\n" +
      "Minimizing `D_KL(p_data || pi_theta)` equals Maximum Likelihood Estimation (Pre-training, SFT, Forward-KL Distillation). It forces the model to cover every valid continuation in the data—great for absorbing broad knowledge, but prone to hedging or blurring on small models.\n\n" +
      "## Reverse KL (Mode-Seeking)\n\n" +
      "Minimizing `D_KL(pi_theta || p_target)` is mathematically equivalent to KL-regularized RL (RLHF, RLOO, Reverse-KL Distillation, GRPO). It lets the model focus sharply on the highest-reward, safest, most accurate answers rather than averaging across mediocre ones.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "Building an AI model is like **hiring and training an employee**: first they read the entire library (Pre-training), then they learn how to answer customer questions (SFT), then managers coach them on judgment and safety (RLHF/DPO), and finally they practice hard problems with an answer key (RLOO/GRPO).\n\n" +
      "## Business Analogy\n\n" +
      "**Forward KL** is a generalist who tries to memorize every possible phrasing in the handbook. **Reverse KL** is a sharp specialist who ignores noisy options and nails the one best answer every time.\n\n" +
      "## Where the ROI Comes From\n\n" +
      "You almost never pay for Stage 1 (Pre-training—millions of dollars). Nearly all enterprise ROI comes from **Stages 2–7** (SFT, LoRA/DPO, Distillation, and Verifiable RL) on top of strong open-weight or API models."
  },
  {
    id: "modern-pretraining-mechanics",
    title: "Pre-training Mechanics: RMSNorm, SwiGLU, Chinchilla & AdamW",
    category: "Training",
    tags: ["pretraining", "RMSNorm", "SwiGLU", "Chinchilla", "AdamW"],
    lastEdited: "2026-12-25",
    content:
      "Autoregressive pre-training packs raw text documents with `<|endoftext|>` and minimizes next-token cross-entropy `L_PT = -(1/T) sum ln p_theta(x_t | x_<t)`. Modern frontier models converge on **Pre-Norm RMSNorm** (10–15% faster than LayerNorm), **RoPE** (relative position via 2D rotation), **GQA** (slashes KV-cache bandwidth), and **SwiGLU** gated MLPs.\n\n" +
      "## Chinchilla Scaling vs. Inference-Optimal Over-Training\n\n" +
      "Hoffmann et al. (2022) showed compute-optimal training uses ~20 tokens per parameter (`D* ~ 20N`). Modern labs intentionally **over-train** smaller models (e.g., 8B models on 15T tokens) to pay more compute once during training so serving is dramatically cheaper for billions of future queries.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "**Pre-training** is the expensive upfront capital expenditure where a model reads trillions of words to learn language, facts, and reasoning patterns. Architectural upgrades like GQA and Chinchilla over-training exist for one business reason: **driving down per-query serving costs**.\n\n" +
      "## Business Analogy\n\n" +
      "Over-training a smaller model past the Chinchilla optimum is like spending more upfront on **factory tooling** so every unit shipped off the line costs 10× less to produce."
  },
  {
    id: "supervised-fine-tuning",
    title: "Supervised Fine-Tuning (SFT) & Assistant-Only Masking",
    category: "Fine-Tuning",
    tags: ["SFT", "instruction-tuning", "loss-masking", "LIMA"],
    lastEdited: "2026-12-25",
    content:
      "A pre-trained base model completes documents unconditionally; **SFT** adapts it on curated `(prompt, response)` pairs so it behaves as a helpful assistant. Prompt tokens are masked with `ignore_index = -100` so gradients optimize *only* the assistant's answer and clean EOS stopping.\n\n" +
      "## Quality Beats Quantity (LIMA)\n\n" +
      "Zhou et al. (2023) showed ~1,000 carefully curated demonstrations can rival massive noisy datasets because factual knowledge comes from pre-training while SFT teaches formatting and interaction style. Watch out for catastrophic forgetting (keep `lr` low) and exposure bias (fixed by online RL).",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "**SFT** teaches a well-read model *how to do your specific job* by showing it 1,000 gold-standard examples of questions and ideal answers.\n\n" +
      "## Business Analogy\n\n" +
      "It is **onboarding a new grad with your company's best 100 client memos**: 1,000 spotless examples written by your top performers beat 100,000 sloppy ones every time."
  },
  {
    id: "rlhf-reward-modeling-ppo",
    title: "RLHF: Bradley-Terry Reward Modeling & PPO-Clip + GAE",
    category: "RL",
    tags: ["RLHF", "Bradley-Terry", "PPO", "GAE", "reward-hacking"],
    lastEdited: "2026-12-25",
    content:
      "**RLHF** aligns models to human judgment in two steps: (1) train a scalar **Bradley-Terry Reward Model** `r_phi` on human preference pairs `(y_w > y_l)`, and (2) optimize the policy online with **PPO-Clip** using a Critic `V_psi`, `GAE(lambda)` advantages, and a per-token KL penalty `-beta(log pi_theta - log pi_ref)` to prevent reward hacking (Goodhart's Law).",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "**RLHF** teaches an AI *judgment, safety, and tone* by having humans rank pairs of answers ('A is safer and clearer than B'), then training an automated grader to coach the model.\n\n" +
      "## Key Business Risk\n\n" +
      "**Reward Hacking (Goodhart's Law):** Just like sales reps gaming a flawed commission plan, an AI will exploit loopholes in an imperfect grader (e.g., writing overly long or sycophantic answers) unless constrained by KL guardrails and real human audits."
  },
  {
    id: "dpo-and-peft-variants",
    title: "Direct Preference Optimization (DPO), LoRA & QLoRA",
    category: "Fine-Tuning",
    tags: ["DPO", "LoRA", "QLoRA", "DoRA", "PEFT"],
    lastEdited: "2026-12-25",
    content:
      "**LoRA** freezes base weights `W_0` and trains tiny low-rank adapters `Delta W = (alpha/r) B A` (<1% of parameters, 0 ms latency once merged); **QLoRA** quantizes `W_0` to 4-bit NF4 so a 7B model fine-tunes in ~5 GB VRAM. **DPO** algebraically eliminates PPO's Reward Model and Critic by optimizing human preference pairs directly via an implicit reward margin `beta log(pi_theta / pi_ref)`.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "**LoRA + DPO** slashes the cost of customizing an AI by **10×–20×**. Instead of renting a cluster of enterprise GPUs and running a fragile 4-model RLHF pipeline, a small team can specialize a model on a single workstation GPU in hours.\n\n" +
      "## Business Analogy\n\n" +
      "Full fine-tuning is **rebuilding an entire engine**; LoRA is **plugging in a lightweight performance chip** that you can swap in or out per customer at zero extra runtime cost."
  },
  {
    id: "knowledge-distillation-llms",
    title: "Knowledge Distillation: Forward KL, Reverse KL (MiniLLM) & SeqKD",
    category: "Training",
    tags: ["distillation", "Reverse-KL", "MiniLLM", "JSD", "SeqKD"],
    lastEdited: "2026-12-25",
    content:
      "**Knowledge Distillation** transfers a large Teacher's softened probability distribution (`tau^2`-scaled) or verified rollouts (**SeqKD**) into a compact Student. For small students, **Reverse KL** (`D_KL(p_S || p_T)`) beats Forward KL because it is mode-seeking—aggressively penalizing hallucinations instead of stretching thin capacity across every tail mode.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "**Distillation** lets you capture 90–95% of a huge, expensive frontier model's accuracy inside a tiny, fast model that runs **20×–50× cheaper** (or offline on laptops and phones).\n\n" +
      "## Business Analogy\n\n" +
      "A senior partner (70B Teacher) reviews 10,000 cases and creates a crisp playbook so a junior specialist (0.5B–3B Student) handles 95% of daily volume at a fraction of the hourly rate."
  },
  {
    id: "rl-finetuning-rft-rloo",
    title: "RL Fine-Tuning (RLVR): RFT (STaR) & Unbiased RLOO",
    category: "RL",
    tags: ["RLVR", "RFT", "STaR", "RLOO", "verifiable-rewards"],
    lastEdited: "2026-12-25",
    content:
      "**RLVR** replaces hackable neural reward models with exact deterministic verifiers (math answer checks, unit tests, SQL execution). **RFT/STaR** samples `K` attempts and fine-tunes only on winners; **RLOO** uses an exact, provably unbiased leave-one-out baseline `b_i = (1/(K-1)) sum_{j!=i} R_j` so the model learns from both successes and failures with zero Critic network.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "Whenever software can objectively check if an answer is right (math, code, SQL, compliance rules), you don't need expensive human graders. **RFT and RLOO** let the AI practice thousands of times against an automated answer key and steadily master hard tasks."
  },
  {
    id: "grpo-group-relative-policy-opt",
    title: "GRPO: Group Relative Policy Optimization & Schulman k3 KL",
    category: "RL",
    tags: ["GRPO", "DeepSeek-R1", "Schulman-k3", "Dr. GRPO", "DAPO"],
    lastEdited: "2026-12-25",
    content:
      "**GRPO** (DeepSeekMath / DeepSeek-R1) eliminates PPO's massive Critic network by sampling a group of `G` completions per prompt, computing group-relative z-score advantages, and running multi-epoch clipped updates regularized by Schulman's guaranteed non-negative unbiased `k3` KL estimator (`r - ln(r) - 1 >= 0`). Recent variants (**Dr. GRPO**, **DAPO**) remove subtle length and difficulty biases.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "**GRPO** is the breakthrough behind DeepSeek-R1's dramatic cost drop in reasoning AI. By grading multiple AI attempts *against each other* instead of maintaining a second giant 'critic' model, it cuts RL training hardware roughly in half while unlocking deep multi-step reasoning."
  },
  {
    id: "transformer-arch",
    title: "Transformer Architecture & Attention Variants (MHA, GQA, MLA)",
    category: "Architecture",
    tags: ["transformer", "attention", "GQA", "MLA", "RoPE"],
    lastEdited: "2026-12-25",
    content:
      "Every modern LLM is a causal decoder-only Transformer stacking self-attention, residual connections, RMSNorm, and SwiGLU FFNs with RoPE relative positions. At serving time, the **KV cache** is the primary memory bottleneck—solved by **GQA** (sharing KV heads across query groups) and **MLA** (DeepSeek's low-rank latent KV compression).",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "The **Transformer** is the engine inside every modern LLM. Architectural innovations like **GQA** and **MLA** are essentially fuel-injection upgrades: they cut the GPU memory needed per active user so you can serve more customers simultaneously at lower cloud cost."
  },
  {
    id: "retrieval-rag",
    title: "Retrieval-Augmented Generation (RAG) & Hybrid Search",
    category: "Systems",
    tags: ["RAG", "BM25", "dense-retrieval", "reranking", "chunking"],
    lastEdited: "2026-12-25",
    content:
      "**RAG** grounds LLM responses in live external documents without retraining: encode query -> retrieve top-k chunks via **Hybrid Search (BM25 exact keywords + dense vector embeddings fused via RRF)** -> cross-encoder rerank -> generate with citations. Chunking quality and hybrid retrieval matter far more than swapping vector databases.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "**RAG** gives an AI an *open-book exam* using your company's live documents instead of forcing it to rely on stale memory. It is usually the fastest, cheapest first step for enterprise AI—lowering hallucinations and letting you update policies instantly without retraining."
  },
  {
    id: "llm-systems",
    title: "Production LLM Systems: Continuous Batching, PagedAttention & Guardrails",
    category: "Systems",
    tags: ["serving", "vLLM", "PagedAttention", "speculative-decoding", "guardrails"],
    lastEdited: "2026-12-25",
    content:
      "Serving LLMs at scale relies on **continuous batching** (2–10× throughput), **PagedAttention (vLLM)** to eliminate KV-cache fragmentation, **speculative decoding** (small draft model verified by large model for lower latency with identical outputs), and deterministic circuit-breakers/guardrails for tail latency and safety.",
    mbaContent:
      "## Executive Summary (30 Seconds)\n\n" +
      "The difference between a slow, expensive AI prototype and a profitable AI product is **serving infrastructure**. Techniques like continuous batching and PagedAttention routinely cut inference bills by 3×–5× while keeping response times snappy under peak traffic."
  }
];
