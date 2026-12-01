// English copy for /audit — request an independent technical review
const auditEn = {
  meta: {
    title: "Request an independent technical review — VolMax Studio Lab",
    description: "How to request an independent technical review from VolMax Studio Lab: AI & ML, software & data integrity, battery & energy systems, technical evidence & documentation."
  },
  nav: { home: "Home", services: "Services", evidence: "Evidence", method: "Method", cta: "Engage" },
  hero: {
    eyebrow: "VolMax Studio Lab · Independent Technical Verification",
    title: "Request an independent technical review",
    sub: "Tell us what you need independently verified. A short first message is enough: we reply with questions, a proposed scope and the deliverables before any work starts."
  },
  areas: {
    title: "Verification areas",
    items: [
      { name: "AI & ML Verification", desc: "Model validation, data leakage, evaluation integrity and reproducibility." },
      { name: "Software & Data Integrity", desc: "Repository audits, numerical correctness and reproducible defects." },
      { name: "Battery & Energy Systems", desc: "SOH/RUL, telemetry, performance and acceptance evidence." },
      { name: "Technical Evidence & Documentation", desc: "Claim verification, traceability and evidence sufficiency." }
    ],
    other: "Something else that needs an independent technical check? Describe it anyway — we will tell you plainly whether it fits."
  },
  provide: {
    title: "What to include in your first message",
    items: [
      { name: "What should be verified", desc: "The claim, system, model or repository — and the specific statement you want checked." },
      { name: "Available evidence", desc: "What exists and in what form: data, source code, test results, technical documentation. A description is enough at this stage." },
      { name: "Expected deliverables or decision context", desc: "What the review should support: an internal decision, an investor or customer question, a release, an acceptance step." },
      { name: "Constraints and timeline", desc: "Deadlines, access limits, confidentiality requirements and anything that restricts the scope." }
    ],
    notice: "Please do not send confidential files, credentials or access keys in a first message. If the engagement proceeds, we agree a suitable way to share evidence."
  },
  next: {
    title: "What happens next",
    steps: [
      { name: "Reply", desc: "We answer with clarifying questions, or tell you if the request is outside what we can verify." },
      { name: "Proposal", desc: "A fixed scope, the deliverables and the terms — agreed before work starts." },
      { name: "Review", desc: "Rules fixed before evaluation, independent verification, and a written report with explicit limitations." }
    ],
    outcomes: "Possible outcomes are Supported, Contradicted or Not demonstrated. We do not promise a favorable result or a defect.",
    outcomesLink: "See what you receive →"
  },
  engage: {
    title: "Engagement routes",
    b2bTitle: "Direct B2B inquiry",
    b2bDesc: "For larger or industrial engagements, contract directly with VolMax Studio Lab d.o.o., based in Serbia. Engagements are conducted remotely worldwide, subject to contractual and legal feasibility.",
    b2bBtn: "Email a review request →",
    mailSubject: "Independent technical review request",
    mailBody: "Verification area:\n\nWhat should be verified:\n\nAvailable evidence (description only):\n\nExpected deliverables or decision context:\n\nConstraints and timeline:\n",
    upworkTitle: "Hire via Upwork",
    upworkDesc: "Contract a fixed-scope review through Upwork.",
    upworkBtn: "View Upwork profile →",
    email: "volmax.core@gmail.com"
  },
  footer: { home: "Back to the homepage", registry: "Public failure registry" }
};

export default auditEn;
