/*
 * All site content lives here. Edit this file only; index.html and main.js render it.
 * Source of truth: Academic CV, revised 5 December 2026.
 *
 * Inline tokens in prose (abstract, intro, captions, footnotes):
 *   {cite:4}  {cite:6,7}   citation to publication id(s)
 *   {fig:1}   {eq:1}       figure / equation reference
 *   {sec:research}         section reference (publications, research, experience, honors, cv)
 *   {fn:1}                 footnote marker (text in `footnotes`)
 *   {count:publications|accepted|review|preprint|research}   numbers computed from this file
 */
window.SITE = {
  person: {
    name: "Mayank Sharma",
    role: "Undergraduate researcher",
    affiliation: "Indian Institute of Technology Jodhpur",
    affiliationShort: "IIT Jodhpur",
    email: "may1729int@gmail.com",
    website: "https://mayank172900.github.io/",
    github: "https://github.com/mayank172900",
    orcid: "https://orcid.org/0009-0005-4249-3733",
  },

  // The page is set as a paper. When the title is the person's name, the author block shows the role instead.
  paper: {
    title: "Mayank Sharma",
    stamp: "mayank172900.github.io   [cs.LG]   5 Dec 2026",
    file: "mayank_sharma.tex",
  },

  abstract:
    "I am an undergraduate researcher at the Indian Institute of Technology Jodhpur, pursuing a B.Tech. in Engineering Science with majors in Computer Science and Electrical Engineering (expected May 2027). My research interests are latent reasoning, mechanistic interpretability, world models (state tracking), reliable ML evaluation, and scientific machine learning. This document collects {count:publications} papers and manuscripts ({count:accepted} accepted, {count:review} under review, {count:preprint} preprints), {count:research} research projects, industry experience, and selected honors.",

  keywords: [
    "Latent reasoning",
    "Mechanistic interpretability",
    "World models",
    "Reliable ML evaluation",
    "Scientific machine learning",
  ],

  intro: [
    "My current B.Tech. project, supervised by Prof. Deeksha Varshney, covers finite-precision RoPE position verification in KV caches {cite:4} and length generalization on synthetic modular state-tracking tasks, varying positional spacing, attention access, and answer format while keeping the underlying state-update rule fixed. {fig:1} illustrates a task of this kind{fn:1}: each input token updates a hidden state as in {eq:1}, and the answer is the final state.",
    "Other projects ({sec:research}) cover execution-guided code agents {cite:1} and a local macOS coding agent (Hearth), bit-exact unit transport in stateful safe RL {cite:2}, Zak-OTFS channel estimation {cite:3}, singleton test-time adaptation {cite:5}, open-set recognition {cite:6}, bidirectional invertible seismic inversion, exact samplers under shared randomness, near-critical market making {cite:7}, and financial news sentiment trading {cite:8}. {fig:2} maps how the projects connect.",
  ],

  footnotes: {
    1: "Illustration only, not experimental data. In {fig:1}, lines mark the positions each token updates, and “gap” inserts filler tokens between updates.",
  },

  figures: {
    1: "An illustrative state-tracking task. Each input token swaps two positions of the hidden state ({eq:1}); the answer is the final state. Use the controls to step through it, add filler tokens between updates, or change the number of updates.",
    2: "How the projects in {sec:research} connect research interests (left) to papers in {sec:publications} (right). Links follow each project’s topics and related papers in data.js. Hover a node to trace its path; select it to jump there.",
  },

  tables: {
    1: "Education and industry experience.",
    2: "Technical skills.",
    3: "Selected honors.",
  },

  // Submission history on the title page, newest first. Dates are only as precise as the record allows.
  history: [
    { date: "Dec 2026", text: "Finite-precision RoPE verifier {cite:4} submitted to the PAKDD 2027 Research Track." },
    { date: "Sep 2026", text: "UnitScope {cite:2} accepted as a poster at the NewInML Workshop @ NeurIPS 2026." },
    { date: "2026", text: "Zak-OTFS estimator {cite:3} accepted for presentation at IEEE ANTS 2026 (IIT Roorkee, 17–20 December)." },
    { date: "2026", text: "MacCode Lab {cite:1} accepted at the Agentic AI Evaluation Workshop @ ACM KDD 2026." },
    { date: "Aug 2026", text: "Logit-Origin Centering {cite:5} posted to arXiv (2608.01074); under review at Neurocomputing." },
    { date: "Jun 2026", text: "Balanced Prototype Codes {cite:6} posted to arXiv (2606.01883)." },
  ],

  cv: {
    file: "assets/Mayank_Sharma_CV.pdf",
    updated: "5 December 2026",
    pages: 2,
  },

  groups: {
    accepted: "Accepted",
    review: "Under review",
    preprint: "Preprint",
  },

  // The author string to highlight in author lists.
  self: "M. Sharma",

  publications: [
    {
      id: 1,
      group: "accepted",
      short: "MacCode Lab",
      authors: ["M. Sharma", "R. K. Mourya"],
      title: "MacCode Lab: A Reproducible Single-Machine Harness for Execution-Guided Code Agents, and When Repair Actually Helps",
      venue: "Agentic AI Evaluation Workshop at ACM KDD 2026",
      status: "Accepted workshop paper, 2026",
      link: {
        label: "Paper PDF",
        url: "https://kdd-eval-workshop.github.io/agenticai-evaluation-kdd2026/assets/papers/15_MacCode_Lab_A_Reproducible_.pdf",
      },
    },
    {
      id: 2,
      group: "accepted",
      short: "UnitScope",
      authors: ["M. Sharma", "A. Kamboj"],
      title: "UnitScope: Limits and Conditions for Bit-Exact Unit Transport in Stateful Safe RL",
      venue: "NewInML Workshop at NeurIPS 2026",
      status: "Accepted poster, 2026 (non-archival workshop)",
      link: { label: "OpenReview", url: "https://openreview.net/forum?id=J7e4G57xX0" },
    },
    {
      id: 3,
      group: "accepted",
      short: "Zak-OTFS estimator",
      authors: ["M. Sharma", "R. K. Mourya", "S. Srivastava"],
      title: "Physics-Induced Compressibility in CNN-Aided Zak-OTFS Channel Estimation: A Compact Estimator and Its Limits",
      venue: "IEEE ANTS 2026",
      status: "Accepted for presentation, 2026",
      link: null,
    },
    {
      id: 4,
      group: "review",
      short: "RoPE KV-cache verifier",
      authors: ["M. Sharma", "R. K. Mourya", "J. S. Rathore", "D. Varshney"],
      title: "Certifying and Diagnosing Encoded Rotary Positions in KV Caches under Finite Precision",
      venue: "PAKDD 2027 Research Track",
      status: "Submitted December 2026",
      link: null,
    },
    {
      id: 5,
      group: "review",
      short: "Logit-origin centering",
      authors: ["M. Sharma", "R. K. Mourya", "P. Mazumder"],
      title: "Logit-Origin Centering for Singleton Test-Time Adaptation",
      venue: "Neurocomputing",
      status: "Under journal review, 2026",
      link: { label: "arXiv:2608.01074", url: "https://arxiv.org/abs/2608.01074" },
    },
    {
      id: 6,
      group: "preprint",
      short: "Balanced prototype codes",
      authors: ["M. Sharma", "R. K. Mourya"],
      title: "Balanced Prototype Codes Beyond the Simplex Barrier for Open-Set Recognition",
      venue: "arXiv",
      status: "Preprint, 2026",
      link: { label: "arXiv:2606.01883", url: "https://arxiv.org/abs/2606.01883" },
    },
    {
      id: 7,
      group: "preprint",
      short: "Hawkes ambiguity",
      authors: ["M. Sharma", "R. K. Mourya"],
      title: "Structural Hawkes Ambiguity in Near-Critical Market Making",
      venue: "SSRN 6777719",
      status: "Preprint, 2026",
      link: { label: "Zenodo", url: "https://zenodo.org/records/20341461" },
    },
    {
      id: 8,
      group: "preprint",
      short: "Leakage-safe news trading",
      authors: ["M. Sharma", "M. Baruah"],
      title: "Leakage-Safe Financial News Sentiment Trading in United States Equities",
      venue: "SSRN 6813859",
      status: "Preprint, 2026 (subsequently self-audited; comparator and matching issues documented)",
      link: { label: "SSRN", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=6813859" },
    },
  ],

  // `topics` are keyword indices (0-4 in `keywords`) and `related` are publication ids;
  // together they draw Figure 2.
  research: [
    {
      title: "Latent reasoning and mechanistic evaluation",
      short: "Latent reasoning",
      dates: "Aug 2026 – Present",
      meta: "B.Tech. project, IIT Jodhpur · Supervisor: Prof. Deeksha Varshney",
      bullets: [
        "Co-developed a finite-precision RoPE verifier certifying 32,768 absolute positions from 4 BF16 key coordinates (pre-rotation reference) and 262,143 signed shifts from 6 coordinates (stored reference) on Granite-4.2-3B's pinned CPU writer; caught silent position-indexing faults in replays of real Transformers and llama.cpp serving bugs and proved single-plane, repair-ambiguity, and rounded-softmax limits.",
        "Studying length generalization on synthetic modular state-tracking tasks by varying positional spacing, attention access, and answer format while keeping the underlying state-update rule fixed.",
        "Across three paired seeds of a 0.87M-parameter transformer trained on lengths 1–7, wider positional spacing lifted median length-64 accuracy from 2.5% to 93.1% (two seeds near 93%, one near 67%); a single-seed Qwen2.5-0.5B LoRA pilot reached 97.3% versus 2.5%.",
        "In a frozen-weight test-time follow-up on three narrow-gap checkpoints solving 15–18/512 length-64 sequences ordinarily, restricting ordinary key attention to a local window of 10 (retaining start markers) recovered 512/512 complete traces at length 64 (and 252–256/256 at length 160 under the supplied step schedule).",
        "Conversely, changing only the test-time operand gap from 1 to 2 dropped wide-gap median length-64 accuracy from 93.6% to 2.6%; currently designing controlled attribution and activation-patching tests to separate learned computation from operand routing.",
      ],
      topics: [0, 1, 2],
      related: [4],
    },
    {
      title: "ML evaluation, code agents, and efficient implementations",
      short: "ML eval & code agents",
      dates: "Jan 2026 – Present",
      meta: "Independent research, IIT Jodhpur",
      bullets: [
        "Co-developed MacCode Lab (ACM KDD 2026 workshop), a reproducible harness evaluating when execution-guided repair improves hidden-test pass rates on LiveCodeBench versus overfitting public test feedback.",
        "Built Hearth (interactive showcase), a local macOS coding agent with sandboxed tool execution, inspectable step traces, and regression tests for stale helper state.",
        "Studied balanced prototype geometry for open-set recognition (arXiv:2606.01883) and compact CNN-aided Zak-OTFS channel estimation limits (accepted at IEEE ANTS 2026, with Prof. Suraj Srivastava).",
        "Developed llama.cpp Metal kernels on Apple Silicon (flash-attention prefill, grouped-query decode, Q8_0 matmul), giving a local 27B model 2.4× faster 128k-token prefill and 20–60% faster generation with identical greedy outputs.",
      ],
      links: [
        { text: "interactive showcase", url: "https://mayank172900.github.io/hearth-showcase/" },
      ],
      topics: [3],
      related: [1, 6, 3],
    },
    {
      title: "Singleton test-time adaptation",
      short: "Singleton TTA",
      dates: "Dec 2025 – Present",
      meta: "IIT Jodhpur · Advisor: Prof. Pratik Mazumder",
      bullets: [
        "Co-developed PLOC (arXiv:2608.01074), a label-free correction for streaming tabular classification keeping source weights frozen with one running scalar per logit across five TableShift benchmarks, three architectures, and five source checkpoints.",
        "Formulated a deferred full-stream variant that preserves binary source ranking and AUROC exactly, distinguishing threshold-shift gains from true class-separation improvements.",
      ],
      topics: [3],
      related: [5],
    },
    {
      title: "UnitScope and safe reinforcement learning",
      short: "UnitScope / safe RL",
      dates: "Aug 2026 – Present",
      meta: "Independent research with Abhinav Kamboj",
      bullets: [
        "Derived conditions for bit-exact power-of-two unit rescaling under a fixed execution graph and safe numerical range; audited repaired FSRL and OmniSafe adapters on PointGoal over 60,000 post-switch steps per branch across two seeds per library.",
        "Ran preregistered local and closed-loop audits showing why finite-tolerance update certificates alone do not guarantee equivalent training trajectories.",
      ],
      topics: [3],
      related: [2],
    },
    {
      title: "Full-waveform inversion and uncertainty quantification",
      short: "Seismic inversion",
      dates: "May 2026 – Present",
      meta: "Research collaboration · Stanford × SLB (manuscript in preparation)",
      bullets: [
        "Evaluated bidirectional Invertible X-Net (26.1M params, native Cayley backward fix) across all eight EFWI elastic seismic families without physics penalties (15/16 velocity SSIM gains; 99.9992% unclipped admissibility), decomposed 61.8%–94.2% log-velocity error cancellation in Poisson's ratio (showing pointwise error and ratio SSIM rank models oppositely on paired 5K splits), and recovered two fault-family Adam inverse shocks via 1.85M-update telemetry.",
      ],
      topics: [4],
      related: [],
    },
    {
      title: "Shared randomness and sampler implementations",
      short: "Shared randomness",
      dates: "Sep 2026 – Present",
      meta: "Independent research · Manuscript in development",
      bullets: [
        "Studying when exact samplers need memory to optimize paired evaluations under shared randomness; built exact-arithmetic proof checks and a held-out scheduling benchmark exposing compiler limits.",
      ],
      topics: [3],
      related: [],
    },
    {
      title: "Financial machine learning",
      short: "Financial ML",
      dates: "May 2025 – Jul 2026",
      meta: "University of Birmingham, Dubai Campus · Advisor: Prof. Monita Baruah",
      bullets: [
        "Built news-sentiment pipelines over 33 US equities with out-of-fold predictions, embargoed time splits, and transaction-cost backtests; later audited the pipeline, identified comparator contamination and issuer-matching flaws, and documented them rather than reporting unverified gains.",
      ],
      topics: [3],
      related: [8],
    },
  ],

  education: [
    {
      school: "Indian Institute of Technology Jodhpur",
      dates: "Aug 2023 – May 2027 (expected)",
      degree: "B.Tech. in Engineering Science; majors in Computer Science and Electrical Engineering",
      coursework: [
        "Machine Learning",
        "Deep Learning",
        "Computer Vision",
        "Probability and Stochastic Processes",
        "Statistical Inference",
        "Algorithms",
        "Operating Systems",
        "Signals and Systems",
        "Modelling and Simulation",
      ],
    },
  ],

  industry: [
    {
      role: "Quantitative Data Engineering Intern",
      org: "Detachmint Ventures Pvt. Ltd.",
      place: "Hybrid, India",
      dates: "May 2025 – Jul 2025",
      bullets: [
        "Built Python/pandas pipelines for 80+ parallel one-minute equity data streams and evaluated liquidity, seasonality, and volatility filters out of sample.",
      ],
    },
    {
      role: "BRAIN Research Consultant",
      org: "WorldQuant",
      place: "Remote",
      dates: "Dec 2023 – Sep 2025",
      bullets: [
        "Researched and backtested 2,000+ equity alpha candidates over ten years of data, focusing on out-of-sample stability, turnover, and signal decay.",
      ],
    },
  ],

  // `figure` is the highlighted result; a leading integer ticks up when the table is ruled in.
  honors: [
    {
      figure: "40",
      figureLabel: "selected nationwide",
      title: "STEMS Residential Camp, Chennai Mathematical Institute (2026)",
      detail: "Selected among 40 students nationwide for a fully funded mathematics camp.",
    },
    {
      figure: "192",
      figureLabel: "global rank",
      title: "ICPC 2025 Online Winter Challenge (Huawei)",
      detail: "Global Rank 192.",
    },
    {
      figure: "40",
      figureLabel: "selected worldwide",
      title: "Baruch Pre-MFE Linear Algebra Program",
      detail: "Selected among 40 worldwide; earned Distinction.",
    },
    {
      figure: "6th",
      figureLabel: "of 631 teams",
      title: "IIT Roorkee Trading Heist 2025",
      detail: "6th of 631 teams.",
    },
    {
      figure: "1736",
      figureLabel: "peak rating",
      title: "Codeforces Expert",
      detail: "Peak rating 1736.",
    },
  ],

  skills: [
    { label: "Languages", items: ["Python", "C++", "TypeScript", "SQL", "Bash"] },
    { label: "ML frameworks", items: ["PyTorch", "MLX", "scikit-learn", "XGBoost"] },
    { label: "Scientific stack", items: ["NumPy", "SciPy", "pandas", "statsmodels"] },
    { label: "Tools", items: ["Git", "Linux", "Jupyter", "LaTeX"] },
    { label: "Methods", items: ["Controlled experiment design", "Mechanistic probing", "Apple Silicon profiling"] },
  ],
};
