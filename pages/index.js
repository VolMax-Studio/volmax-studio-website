import React, { useState } from 'react';
import Head from 'next/head';
import en from '../content/en';
import sr from '../content/sr';
import { UPWORK_URL, hasValidUpworkUrl } from '../content/site';

const translations = { en, sr };

const kindStyles = {
  merged: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  review: 'bg-amber-50 text-amber-800 border-amber-200',
  independent: 'bg-teal-50 text-teal-800 border-teal-200',
  author: 'bg-slate-100 text-slate-600 border-slate-200',
  synthetic: 'bg-purple-50 text-purple-800 border-purple-200',
  research: 'bg-blue-50 text-blue-800 border-blue-200'
};

const toneStyles = {
  green: 'border-emerald-300 bg-emerald-50 text-emerald-800',
  red: 'border-rose-300 bg-rose-50 text-rose-800',
  amber: 'border-amber-300 bg-amber-50 text-amber-800'
};

function SectionHeader({ eyebrow, title, subtitle, center = true }) {
  return (
    <div className={center ? 'text-center mb-14' : 'mb-14'}>
      <div className="text-teal-700 font-mono text-xs uppercase tracking-widest mb-3">{eyebrow}</div>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-slate-900">{title}</h2>
      {subtitle && (
        <p className={`text-slate-500 text-lg leading-relaxed max-w-3xl ${center ? 'mx-auto' : ''}`}>{subtitle}</p>
      )}
    </div>
  );
}

export default function Home() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];
  // Only a public Upwork freelancer profile URL is accepted; anything else hides the card.
  const hasUpwork = hasValidUpworkUrl();

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-teal-200 selection:text-slate-900">
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo-minimal.jpg" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.volmax-studio.rs/" />
        <meta property="og:title" content={en.meta.title} />
        <meta property="og:description" content={en.meta.ogDescription} />
        <meta property="og:site_name" content="VolMax Studio Lab" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={en.meta.title} />
        <meta name="twitter:description" content={en.meta.ogDescription} />
      </Head>

      {/* Navigation */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-slate-900">
            <img src="/logo-3d-light.png" alt="" className="w-8 h-8 rounded-md object-cover" />
            <span>VolMax</span>
            <span className="text-slate-400 font-medium hidden sm:inline">Studio Lab</span>
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-500">
            <a href="#services" className="hover:text-slate-900 transition-colors">{t.nav.services}</a>
            <a href="#receive" className="hover:text-slate-900 transition-colors">{t.nav.receive}</a>
            <a href="#process" className="hover:text-slate-900 transition-colors">{t.nav.process}</a>
            <a href="#evidence" className="hover:text-slate-900 transition-colors">{t.nav.evidence}</a>
            <a href="#method" className="hover:text-slate-900 transition-colors">{t.nav.method}</a>
            <a href="#about" className="hover:text-slate-900 transition-colors">{t.nav.about}</a>
          </nav>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="bg-slate-100 border border-slate-200 rounded-lg p-0.5 flex">
              {['en', 'sr'].map((code) => (
                <button
                  key={code}
                  onClick={() => setLang(code)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition-all ${
                    lang === code ? 'bg-teal-700 text-white shadow-sm' : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  {code.toUpperCase()}
                </button>
              ))}
            </div>
            <a href="#engage" className="inline-flex items-center justify-center px-3 sm:px-4 py-2 text-xs font-semibold tracking-wide uppercase bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition-colors">
              {t.nav.contact}
            </a>
          </div>
        </div>
      </header>

      {/* 1. Hero */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-28 max-w-5xl mx-auto px-6 overflow-hidden">
        <div className="absolute top-10 right-0 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="text-center md:text-left relative">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-semibold mb-6 uppercase tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-pulse" />
            {t.hero.badge}
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">{t.hero.title}</h1>
          <p className="text-xl md:text-2xl text-slate-700 font-medium mb-4 max-w-3xl leading-relaxed">{t.hero.sub}</p>
          <p className="text-sm md:text-base text-teal-800 font-mono mb-10">{t.hero.method}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#engage" className="inline-flex items-center justify-center px-6 py-3.5 bg-teal-700 text-white font-semibold rounded-xl hover:bg-teal-600 transition-all shadow-lg shadow-teal-700/15">{t.hero.cta1}</a>
            <a href="#evidence" className="inline-flex items-center justify-center px-6 py-3.5 bg-white border border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-all">{t.hero.cta2}</a>
          </div>
        </div>
      </section>

      {/* 2. Services */}
      <section id="services" className="py-24 bg-slate-50 border-y border-slate-200">
        {/* Legacy anchor kept for existing inbound links to /#work */}
        <span id="work" aria-hidden="true" />
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader eyebrow={t.services.eyebrow} title={t.services.title} subtitle={t.services.subtitle} />
          <div className="grid md:grid-cols-2 gap-6">
            {t.services.items.map((s, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-teal-300 transition-all">
                <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center text-teal-700 mb-5 font-mono font-bold">0{idx + 1}</div>
                <h3 className="text-xl font-bold mb-2 text-slate-900">{s.name}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.points.map((p, i) => (
                    <li key={i} className="text-slate-500 text-sm flex gap-2"><span className="text-teal-600">·</span><span>{p}</span></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. What you receive */}
      <section id="receive" className="py-24 max-w-6xl mx-auto px-6">
        <SectionHeader eyebrow={t.receive.eyebrow} title={t.receive.title} subtitle={t.receive.subtitle} />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {t.receive.items.map((item, idx) => (
            <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="font-mono text-teal-700 text-xs mb-2">{String(idx + 1).padStart(2, '0')}</div>
              <h4 className="font-bold text-sm text-slate-900 mb-1">{item.name}</h4>
              <p className="text-slate-500 text-xs leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <h3 className="font-mono text-xs uppercase tracking-widest text-slate-500 mb-4 text-center">{t.receive.outcomesTitle}</h3>
        <div className="grid md:grid-cols-3 gap-4 mb-3">
          {t.receive.outcomes.map((o, idx) => (
            <div key={idx} className={`border rounded-xl p-5 ${toneStyles[o.tone]}`}>
              <div className="font-mono font-bold text-sm uppercase tracking-wide mb-1">{o.label}</div>
              <p className="text-sm text-slate-700">{o.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-slate-400 text-xs font-mono text-center mb-12">{t.receive.outcomesNote}</p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
            <h4 className="text-slate-700 font-bold mb-3">{t.receive.noGuaranteeTitle}</h4>
            <p className="text-slate-500 text-sm leading-relaxed">{t.receive.noGuarantee}</p>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8">
            <h4 className="text-slate-700 font-bold mb-3">{t.receive.remediationTitle}</h4>
            <p className="text-slate-500 text-sm leading-relaxed">{t.receive.remediation}</p>
          </div>
        </div>
      </section>

      {/* 4. How it works */}
      <section id="process" className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader eyebrow={t.process.eyebrow} title={t.process.title} subtitle={t.process.subtitle} />
          <div className="grid md:grid-cols-4 gap-4">
            {t.process.steps.map((s, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-2xl p-6 relative">
                <div className="font-mono text-teal-700 text-xs mb-2">{lang === 'sr' ? 'KORAK' : 'STEP'} {idx + 1}</div>
                <h4 className="font-bold text-lg text-slate-900 mb-2">{s.name}</h4>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Evidence by customer problem */}
      <section id="evidence" className="py-24 max-w-6xl mx-auto px-6">
        <SectionHeader eyebrow={t.evidence.eyebrow} title={t.evidence.title} subtitle={t.evidence.subtitle} />
        <div className="space-y-16">
          {t.evidence.groups.map((g, gi) => (
            <div key={gi}>
              <div className="mb-6">
                <div className="font-mono text-[11px] uppercase tracking-widest text-teal-700 mb-1">{g.service}</div>
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{g.question}</h3>
                <p className="text-slate-500 text-sm">{g.intro}</p>
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {g.items.map((it, ii) => (
                  <div key={ii} className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between hover:border-slate-300 transition-all">
                    <div>
                      <span className={`inline-block font-mono text-[10px] uppercase tracking-wide px-2 py-0.5 rounded border mb-3 ${kindStyles[it.kind]}`}>{it.status}</span>
                      <h4 className="font-bold text-sm text-slate-900 mb-2">{it.title}</h4>
                      <p className="text-slate-500 text-xs leading-relaxed mb-4">{it.desc}</p>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs border-t border-slate-100 pt-3">
                      {it.links.map((l, li) => (
                        <a key={li} href={l.url} target="_blank" rel="noopener noreferrer" className="text-teal-700 hover:underline">{l.label}</a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-14">
          <a href="https://github.com/VolMax-Studio" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-300 text-slate-700 rounded-xl hover:bg-slate-50 transition-all font-semibold">{t.evidence.btnGithub}</a>
        </div>
      </section>

      {/* 6. Method & research */}
      <section id="method" className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-6">
          <SectionHeader eyebrow={t.method.eyebrow} title={t.method.title} subtitle={t.method.desc} />
          <div className="flex flex-wrap items-center justify-center gap-2 mb-12 font-mono text-xs">
            {t.method.chain.map((step, idx) => (
              <React.Fragment key={idx}>
                <span className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-slate-700 font-semibold">{step}</span>
                {idx < t.method.chain.length - 1 && <span className="text-slate-300">→</span>}
              </React.Fragment>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-4 mb-10">
            {t.method.principles.map((p, idx) => (
              <div key={idx} className="bg-white border border-slate-200 p-6 rounded-xl">
                <div className="font-mono text-teal-700 text-xs mb-2">0{idx + 1}</div>
                <h4 className="font-bold mb-2 text-sm text-slate-900">{p.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a href="https://github.com/VolMax-Studio/P10-Verification-Method" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 border border-teal-600 text-teal-700 hover:text-white hover:bg-teal-700 rounded-xl transition-all font-semibold">{t.method.btnLink}</a>
            <a href="/failures" className="inline-flex items-center justify-center px-6 py-3 bg-white border border-slate-300 text-slate-500 hover:text-slate-700 rounded-xl transition-all font-mono text-sm font-semibold">{t.method.btnFailures}</a>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">{t.method.researchTitle}</h3>
          <p className="text-slate-500 text-sm mb-6">{t.method.researchDesc}</p>
          <div className="grid md:grid-cols-2 gap-4">
            {t.method.research.map((r, idx) => (
              <a key={idx} href={r.url} target="_blank" rel="noopener noreferrer" className="bg-white border border-slate-200 rounded-xl p-5 hover:border-teal-300 transition-all">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-semibold text-slate-800 text-sm">{r.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wide px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">{r.status}</span>
                </div>
                <p className="text-slate-500 text-xs leading-relaxed">{r.desc}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Trust boundaries */}
      <section className="py-24 bg-slate-900 text-slate-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <div className="text-teal-400 font-mono text-xs uppercase tracking-widest mb-3">{t.trust.eyebrow}</div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">{t.trust.title}</h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">{t.trust.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {t.trust.items.map((item, idx) => (
              <div key={idx} className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6">
                <h3 className="font-mono font-bold text-teal-400 text-sm mb-3">{item.term}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Founder */}
      <section id="about" className="py-24 max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7">
          <div className="text-teal-700 font-mono text-xs uppercase tracking-widest mb-3">{t.about.eyebrow}</div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-slate-900">{t.about.title}</h2>
          <div className="flex items-start gap-6 mb-6">
            <div className="relative w-20 h-20 md:w-24 md:h-24 rounded-2xl overflow-hidden bg-gradient-to-br from-teal-600 to-slate-700 flex items-center justify-center shrink-0 shadow-md">
              <span className="absolute inset-0 flex items-center justify-center text-white text-2xl font-bold font-mono z-0">IN</span>
              <img src="/ivan-nestorov.png" alt="Ivan Nestorov" className="absolute inset-0 w-full h-full object-cover z-10" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
            </div>
            <p className="text-slate-700 text-base md:text-lg leading-relaxed">{t.about.desc1}</p>
          </div>
          <p className="text-slate-500 mb-4 leading-relaxed">{t.about.desc2}</p>
          <p className="text-slate-400 text-sm leading-relaxed">{t.about.hardware}</p>
        </div>
        <div className="md:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-8 relative">
          <span className="text-5xl text-teal-600/20 font-serif absolute top-4 left-4">&ldquo;</span>
          <p className="text-slate-800 italic font-serif text-lg leading-relaxed relative z-10 pl-6 pt-4 mb-4">{t.about.quote}</p>
          <div className="h-0.5 w-12 bg-teal-600 ml-6" />
        </div>
      </section>

      {/* 8. Engage */}
      <section id="engage" className="py-24 bg-slate-50 border-t border-slate-200">
        {/* Legacy anchor kept for existing inbound links to /#contact */}
        <span id="contact" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-6 text-center">
          <SectionHeader eyebrow={t.engage.eyebrow} title={t.engage.title} subtitle={t.engage.model} />
          <div className={`grid gap-6 mb-10 text-left ${hasUpwork ? 'md:grid-cols-2' : 'max-w-xl mx-auto'}`}>
            {hasUpwork && (
              <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{t.engage.upworkTitle}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">{t.engage.upworkDesc}</p>
                </div>
                <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-5 py-3 bg-teal-700 text-white font-semibold rounded-xl hover:bg-teal-600 transition-all">{t.engage.upworkBtn}</a>
              </div>
            )}
            <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{t.engage.b2bTitle}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{t.engage.b2bDesc}</p>
              </div>
              <a href={`mailto:${t.engage.email}`} className="inline-flex items-center justify-center px-5 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-700 transition-all">{t.engage.b2bBtn}</a>
            </div>
          </div>
          <div className="font-mono text-sm space-y-2 mb-6">
            <p className="text-slate-700 font-bold">{t.engage.company} · {t.engage.email}</p>
            <p className="text-slate-400">
              <a href="https://github.com/VolMax-Studio" target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 underline">{t.engage.github}</a>
              {' · '}
              <a href={`https://${t.engage.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:text-slate-700 underline">LinkedIn</a>
            </p>
          </div>
          <p className="text-slate-400 text-xs font-mono mb-4">{t.engage.inquiry}</p>
          <a href="/audit" className="text-teal-700 text-sm font-semibold hover:underline">{t.engage.prepare}</a>
        </div>
      </section>

      <footer className="py-8 border-t border-slate-200 text-center text-xs text-slate-400 font-mono flex flex-col sm:flex-row justify-center items-center gap-4">
        <span>&copy; {new Date().getFullYear()} VolMax Studio Lab. All rights reserved.</span>
        <span className="hidden sm:inline text-slate-300">|</span>
        <a href="/failures" className="hover:text-slate-600 transition-colors underline">{t.footer.registry}</a>
      </footer>
    </div>
  );
}
