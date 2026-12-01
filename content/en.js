// English site copy — VolMax Commercial Alignment R1.0
const en = {
  meta: {
    title: "VolMax Studio Lab — Independent Technical Verification",
    description: "Independent verification of AI models, software, technical data and battery & energy systems. Frozen rules. Reproducible evidence. Bounded conclusions.",
    ogDescription: "You build the system. We independently verify whether the evidence supports trusting it."
  },
  nav: {
    services: "Services",
    receive: "Deliverables",
    process: "How it works",
    evidence: "Evidence",
    method: "Method",
    about: "About",
    contact: "Engage"
  },
  hero: {
    badge: "Independent Technical Verification",
    title: "You build the system. We independently verify whether the evidence supports trusting it.",
    sub: "Independent audits of AI models, software, technical data and engineering systems.",
    method: "Frozen rules. Reproducible evidence. Bounded conclusions.",
    cta1: "Request a verification",
    cta2: "Explore our evidence"
  },
  services: {
    eyebrow: "What we verify",
    title: "Four service areas. One method.",
    subtitle: "For engineering teams, AI and software companies, energy developers, investors, lenders' advisors and insurers who need an independent check before they rely on a result.",
    items: [
      {
        name: "AI & ML Verification",
        desc: "Model validation, data leakage, evaluation integrity and reproducibility.",
        points: ["Model validation and reproducibility", "Train/test leakage and evaluation integrity", "Scientific and experimental claim verification"]
      },
      {
        name: "Software & Data Integrity",
        desc: "Repository audits, numerical correctness and reproducible defects.",
        points: ["Independent Python repository audits", "Data-pipeline and numerical correctness", "Reproducible defects with regression tests"]
      },
      {
        name: "Battery & Energy Systems",
        desc: "SOH/RUL, telemetry, performance and acceptance evidence.",
        points: ["SOH/RUL model verification", "BESS telemetry and performance evidence", "Commissioning and acceptance evidence review, including exported SCADA, BMS and EMS records"]
      },
      {
        name: "Technical Evidence & Documentation",
        desc: "Claim verification, traceability and evidence sufficiency.",
        points: ["Traceability between claims, requirements and evidence", "Evidence-sufficiency assessment", "Technical and scientific documentation review"]
      }
    ]
  },
  receive: {
    eyebrow: "What you receive",
    title: "You know the deliverables before we start.",
    subtitle: "Every engagement ends in a written, reproducible report. What it contains is fixed in advance; what it concludes is not.",
    items: [
      { name: "Defined verification scope", desc: "The exact claim, system or repository under review — and what is out of scope." },
      { name: "Evidence-based findings", desc: "Each finding tied to the specific data, code or document it rests on." },
      { name: "Reproducible test cases", desc: "Scripts, tests or procedures that regenerate the findings, where applicable." },
      { name: "Severity assessment", desc: "How much each finding matters for the claim you rely on." },
      { name: "Independent verdict", desc: "A conclusion within the agreed scope — not beyond it." },
      { name: "Prioritized recommendations", desc: "What to fix or document first." },
      { name: "Explicit limitations", desc: "What the evidence cannot establish, and which questions remain open." }
    ],
    outcomesTitle: "Possible outcomes",
    outcomes: [
      { label: "Supported", desc: "The evidence supports the evaluated claim.", tone: "green" },
      { label: "Contradicted", desc: "The evidence contradicts the evaluated claim.", tone: "red" },
      { label: "Not demonstrated", desc: "The available evidence does not justify a definitive conclusion. This does not mean the claim is false.", tone: "amber" }
    ],
    outcomesNote: "Detailed reports use a finer verdict vocabulary (for example: Verified with Limitations, Inconsistent, Deferred).",
    noGuaranteeTitle: "What we do not promise",
    noGuarantee: "Neither a favorable result nor a defect. Our conclusions are not predetermined by the desired outcome. If the system holds up, that is a valid result. If the evidence is insufficient, that is a valid result too.",
    remediationTitle: "Verification and remediation are kept separate",
    remediation: "Fixing what a review finds is a separate engagement, scoped after the report. We never present a review of our own fix as independent verification."
  },
  process: {
    eyebrow: "How it works",
    title: "A fixed-scope engagement in four steps.",
    subtitle: "No certification, accreditation or regulatory approval is implied. What you get is an independent, reproducible technical assessment.",
    steps: [
      { name: "Scope", desc: "We agree the claim, system or repository under review, the evidence you can share and the deliverables." },
      { name: "Freeze", desc: "Evaluation rules and verdict criteria are written down before the evidence is examined." },
      { name: "Verify", desc: "Independent analysis, reproduction and testing. We do not build or tune the system under review." },
      { name: "Report", desc: "Findings, reproducible tests, severity, a bounded verdict and explicit limitations." }
    ]
  },
  evidence: {
    eyebrow: "Public evidence",
    title: "Organized by the question you need answered.",
    subtitle: "Public, inspectable work on open data and open-source software. These are independent demonstrations and research — not client engagements.",
    groups: [
      {
        question: "Does the software produce correct results?",
        service: "Software & Data Integrity",
        intro: "Reproducible defects found in open-source software we did not write, reported upstream with tests. For open pull requests, the finding is as reported in the PR under its stated reproduction conditions and has not yet been confirmed by the maintainers. Status as of December 2026.",
        items: [
          { title: "PowSyBl — MatpowerImporter", desc: "Pure resistive shunts (Gs ≠ 0, Bs = 0) were silently dropped on import. Fix merged upstream.", status: "Merged upstream", kind: "merged", links: [{ label: "PR #4241", url: "https://github.com/powsybl/powsybl-core/pull/4241" }] },
          { title: "PyProBE — BioLogic imports", desc: "Ambiguous unit-column matching in multi-file imports could make the computed capacity depend on the hash seed. Fix merged upstream.", status: "Merged upstream", kind: "merged", links: [{ label: "PR #418", url: "https://github.com/ImperialCollegeLondon/PyProBE/pull/418" }] },
          { title: "FlexMeasures — PandasReporter", desc: "Input unit conversion used the original sensor resolution after resampling, giving resolution-dependent energy totals. Fix and regression tests submitted.", status: "Submitted — open", kind: "review", links: [{ label: "PR #2876", url: "https://github.com/FlexMeasures/flexmeasures/pull/2876" }] },
          { title: "battery-data-toolkit — SignConventionChecker", desc: "The check mutated raw battery data in place, causing a later HDF5 export to fail.", status: "Submitted — open", kind: "review", links: [{ label: "PR #150", url: "https://github.com/ROVI-org/battery-data-toolkit/pull/150" }] },
          { title: "canopen — integer packing", desc: "Silent overflow when packing 24/40/48/56-bit integers.", status: "Submitted — open", kind: "review", links: [{ label: "PR #687", url: "https://github.com/canopen-python/canopen/pull/687" }] },
          { title: "ocpp — OCPP 2.1 SoC/SoH", desc: "SoC/SoH values serialized under the wrong schema-specific wire keys.", status: "Submitted — open", kind: "review", links: [{ label: "PR #796", url: "https://github.com/mobilityhouse/ocpp/pull/796" }] },
          { title: "lightcone-cli (ASTRA) — recipe environment", desc: "An inherited BASH_ENV variable let the host's shell initialization run before every recipe, outside the declared environment.", status: "Submitted — open", kind: "review", links: [{ label: "PR #298", url: "https://github.com/LightconeResearch/lightcone-cli/pull/298" }] },
          { title: "Power_Signal_Tools_Portfolio", desc: "Our own test-covered signal-processing library (RMS, THD, DWT, Hilbert), used as the measurement layer of our audits. Shows how we build and test software — not an independent audit.", status: "Author-generated software", kind: "author", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/Power_Signal_Tools_Portfolio" }] }
        ]
      },
      {
        question: "Does the ML evaluation hold up?",
        service: "AI & ML Verification",
        intro: "Checks of how a model or dataset was evaluated, not only of the reported score.",
        items: [
          { title: "OscGrid measurement audit", desc: "Independent reproduction of the published train/test split of a public oscillogram dataset: source-recording grouping, class concentration and input-channel coverage. Reported upstream; an optional grouped split was proposed.", status: "Independent audit · upstream PR open", kind: "independent", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/oscgrid-measurement-audit" }, { label: "Issue #15", url: "https://github.com/AIRI-Institute/oscgrid/issues/15" }, { label: "PR #16", url: "https://github.com/AIRI-Institute/oscgrid/pull/16" }] },
          { title: "Battery_Health_Portfolio", desc: "SOH/RUL work on NASA PCoE and Severson/Attia data, led by its limits: where early prognosis breaks and where our own pipeline overclaimed.", status: "Author-generated research", kind: "author", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/Battery_Health_Portfolio" }] }
        ]
      },
      {
        question: "Does the energy system meet its claims?",
        service: "Battery & Energy Systems",
        intro: "Public operational claims reconstructed from independent public telemetry. Each finding is reported separately.",
        items: [
          { title: "ERCOT — Anole (240 MW / 480 MWh)", desc: "Power and energy demonstrated at SCED limits. SoC consistency inconsistent under the strict rule; SoC field interpretation deferred.", status: "Independent audit · DOI", kind: "independent", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/volmax-ercot-anole-audit" }, { label: "DOI", url: "https://doi.org/10.5281/zenodo.21304135" }] },
          { title: "ERCOT — Bat Cave (100 MW / 100 MWh)", desc: "Highest observed output was 72.61 MW, and dispatch instructions never exceeded 84.5 MW, so 100 MW capability was not demonstrated from public telemetry — which is not evidence that the asset cannot reach it. Energy not verified. SoC interpretation deferred.", status: "Independent audit · DOI", kind: "independent", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/volmax-ercot-batcave-audit" }, { label: "DOI (v1.0.4)", url: "https://doi.org/10.5281/zenodo.21416615" }] },
          { title: "AEMO NEM fleet dispatch audit", desc: "16 units evaluated for dispatch conformance, with an FCAS auditability finding.", status: "Independent audit · DOI", kind: "independent", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/volmax-aemo-dispatch-audit" }, { label: "DOI", url: "https://doi.org/10.5281/zenodo.21190094" }] },
          { title: "BESS field evidence (PNNL/EPRI ENW)", desc: "Five descriptive energy ratios from 74.5% to 88.9%, depending on measurement boundary and window. Contractual round-trip efficiency remains not demonstrated.", status: "Reconstruction of public data", kind: "independent", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/bess-field-evidence" }] },
          { title: "VolMax Battery Verification Lab", desc: "Public v0.1 demonstrator: battery health, BESS field telemetry and second-life screening evidence. Not a certification, battery passport or FAT/SAT result.", status: "Public demonstrator", kind: "author", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/volmax-battery-verification-lab" }, { label: "Live demo", url: "https://volmax-battery-verification-lab.vercel.app" }] }
        ]
      },
      {
        question: "Does the evidence justify the conclusion?",
        service: "Technical Evidence & Documentation",
        intro: "When records prove compliance, prove a breach — or support neither.",
        items: [
          { title: "BESS priority evidence casebook", desc: "Can SCADA/EMS/BMS records prove whether a site-reserve priority contract was respected during market dispatch? Three cases: held, breached, and a telemetry gap that supports neither verdict.", status: "Synthetic, illustrative", kind: "synthetic", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/bess-priority-evidence-showcase" }] },
          { title: "P10 Verification Method", desc: "The documented method behind our verdicts: claim, frozen rules, evidence, execution, bounded verdict, receipt.", status: "Methodology", kind: "research", links: [{ label: "Repository", url: "https://github.com/VolMax-Studio/P10-Verification-Method" }] }
        ]
      }
    ],
    btnGithub: "All public work on GitHub →"
  },
  method: {
    eyebrow: "Method & research",
    title: "The P10 verification method",
    desc: "Our services rest on a documented verification method we apply to our own work first. It has developed over time, so its full form does not apply identically to every historical project; each repository states what was done.",
    chain: ["Claim", "Frozen rules", "Evidence", "Execution", "Bounded verdict", "Receipt"],
    principles: [
      { title: "Rules fixed before evaluation", desc: "Evaluation rules and verdict criteria are fixed before the evidence is examined. Where an audit was publicly preregistered, its repository links the record." },
      { title: "Independent evidence", desc: "Primary sources wherever available, with artifact hashes recorded where the audit documents them." },
      { title: "Reproducibility", desc: "Open code for public work. Selected audits are also DOI-archived on Zenodo." },
      { title: "Public failure registry", desc: "Errors in our own published work are dated and listed, not deleted." }
    ],
    btnLink: "Read the method →",
    btnFailures: "Public failure registry →",
    researchTitle: "Verification research",
    researchDesc: "Research that develops the tools behind the services.",
    research: [
      { name: "P10 Underdetermination Profile", desc: "Binding NotDemonstrated(reason=underdetermined) to two concrete witness worlds compatible with the same evidence.", status: "Release candidate (v0.1.1)", url: "https://github.com/VolMax-Studio/p10-underdetermination-profile" },
      { name: "P10 Core", desc: "Lean-oriented core of the verification protocol.", status: "Research", url: "https://github.com/VolMax-Studio/p10-core" },
      { name: "Representation Lifting S1", desc: "Preregistered Lean 4 study on blind theorem families.", status: "Blind evaluation pending", url: "https://github.com/VolMax-Studio/representation-lifting-s1" },
      { name: "Formal mathematics (Lean 4)", desc: "Machine-checked artifacts that separate derivability from interpretation.", status: "Machine-checked", url: "https://github.com/VolMax-Studio/primitive-composition-square-content-s1" }
    ]
  },
  trust: {
    eyebrow: "Trust boundaries",
    title: "What our evidence does not claim.",
    subtitle: "We state these boundaries explicitly.",
    items: [
      { term: "Formal proof ≠ semantic truth", desc: "A Lean proof shows a theorem follows from stated axioms. It does not show the formal statement faithfully captures the original claim." },
      { term: "Hash ≠ correctness", desc: "A SHA-256 hash fixes which bytes were analyzed. It says nothing about whether the analysis is right." },
      { term: "Public telemetry ≠ ground truth", desc: "Public market data lets us reconstruct dispatch behavior. It does not replace an asset's own instrumentation." },
      { term: "Reproduction ≠ validation of the theory", desc: "Reproducing a published number confirms the computation, not the theory that motivated it." }
    ]
  },
  about: {
    eyebrow: "Founder",
    title: "Ivan Nestorov",
    desc1: "Decades of hands-on industrial electrical experience, now applied to independent verification of AI models, software, technical data and energy systems.",
    desc2: "My work combines practical industrial electrical experience with software analysis, machine learning evaluation and reproducible technical verification. This allows me to examine not only whether a computation is correct, but also whether its inputs, assumptions and conclusions are consistent with the physical system it represents.",
    hardware: "VolMax also runs hardware and edge R&D — embedded signal processing on STM32/ESP32 and work on a hardware safety-interlock concept. It informs the measurement side of our reviews.",
    quote: "A measurement is not a conclusion. The chain between them has to be inspectable."
  },
  engage: {
    eyebrow: "Engage VolMax",
    title: "Start with a fixed-scope review.",
    model: "Independent technical audits · Fixed-scope reviews · B2B contract engagements",
    upworkTitle: "Hire via Upwork",
    upworkDesc: "Contract a fixed-scope review through Upwork.",
    upworkBtn: "View Upwork profile →",
    b2bTitle: "Direct B2B inquiry",
    b2bDesc: "For larger or industrial engagements, contract directly with VolMax Studio Lab d.o.o., based in Serbia. Engagements are conducted remotely worldwide, subject to contractual and legal feasibility.",
    b2bBtn: "Email us →",
    inquiry: "Useful to include: the claim or system to review, the evidence you can share (data, code, documents) and your timeline.",
    prepare: "How to prepare a review request →",
    company: "VolMax Studio Lab d.o.o.",
    email: "volmax.core@gmail.com",
    github: "github.com/VolMax-Studio",
    linkedin: "linkedin.com/in/ivan-nestorov-274157371"
  },
  footer: { registry: "Public failure registry" }
};

export default en;
