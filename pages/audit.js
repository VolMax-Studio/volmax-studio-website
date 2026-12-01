import React, { useState } from 'react';
import Head from 'next/head';
import auditEn from '../content/audit_en';
import auditSr from '../content/audit_sr';
import { UPWORK_URL, hasValidUpworkUrl } from '../content/site';

// /audit — request an independent technical review.
// Static page: no form, no backend, no tracking. Engagement happens by email or Upwork.
const translations = { en: auditEn, sr: auditSr };

export default function Audit() {
  const [lang, setLang] = useState('en');
  const t = translations[lang];
  const hasUpwork = hasValidUpworkUrl();
  const mailto = `mailto:${t.engage.email}?subject=${encodeURIComponent(t.engage.mailSubject)}&body=${encodeURIComponent(t.engage.mailBody)}`;

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-teal-200 selection:text-slate-900">
      <Head>
        <title>{t.meta.title}</title>
        <meta name="description" content={t.meta.description} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo-minimal.jpg" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.volmax-studio.rs/audit" />
        <meta property="og:title" content={auditEn.meta.title} />
        <meta property="og:description" content={auditEn.meta.description} />
        <meta property="og:site_name" content="VolMax Studio Lab" />
      </Head>

      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/90 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight text-slate-900">
            <img src="/logo-3d-light.png" alt="" className="w-8 h-8 rounded-md object-cover" />
            <span>VolMax</span>
            <span className="text-slate-400 font-medium hidden sm:inline">Studio Lab</span>
          </a>
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-500">
            <a href="/" className="hover:text-slate-900 transition-colors">{t.nav.home}</a>
            <a href="/#services" className="hover:text-slate-900 transition-colors">{t.nav.services}</a>
            <a href="/#evidence" className="hover:text-slate-900 transition-colors">{t.nav.evidence}</a>
            <a href="/#method" className="hover:text-slate-900 transition-colors">{t.nav.method}</a>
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
            <a href="#contact" className="inline-flex items-center justify-center px-3 sm:px-4 py-2 text-xs font-semibold tracking-wide uppercase bg-slate-900 text-white rounded-lg hover:bg-slate-700 transition-colors">
              {t.nav.cta}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-20 pb-14 md:pt-28 md:pb-20 max-w-4xl mx-auto px-6">
        <div className="text-teal-700 font-mono text-xs uppercase tracking-widest mb-4">{t.hero.eyebrow}</div>
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.1] mb-6 text-slate-900">{t.hero.title}</h1>
        <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-3xl">{t.hero.sub}</p>
      </section>

      {/* Areas */}
      <section id="areas" className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">{t.areas.title}</h2>
          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            {t.areas.items.map((a, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="font-mono text-teal-700 text-xs mb-1">0{idx + 1}</div>
                <h3 className="font-bold text-slate-900 mb-1">{a.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{a.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-sm">{t.areas.other}</p>
        </div>
      </section>

      {/* What to provide */}
      <section id="provide" className="py-16 max-w-5xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">{t.provide.title}</h2>
        <ol className="grid sm:grid-cols-2 gap-4 mb-6">
          {t.provide.items.map((p, idx) => (
            <li key={idx} className="bg-white border border-slate-200 rounded-xl p-5">
              <div className="font-mono text-teal-700 text-xs mb-1">{idx + 1}</div>
              <h3 className="font-bold text-slate-900 mb-1">{p.name}</h3>
              <p className="text-slate-500 text-sm leading-relaxed">{p.desc}</p>
            </li>
          ))}
        </ol>
        <p className="border border-amber-200 bg-amber-50 text-amber-900 rounded-xl p-4 text-sm leading-relaxed">{t.provide.notice}</p>
      </section>

      {/* What happens next */}
      <section id="next" className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8">{t.next.title}</h2>
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            {t.next.steps.map((s, idx) => (
              <div key={idx} className="bg-white border border-slate-200 rounded-xl p-5">
                <div className="font-mono text-teal-700 text-xs mb-1">{idx + 1}</div>
                <h3 className="font-bold text-slate-900 mb-1">{s.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
          <p className="text-slate-600 text-sm mb-2">{t.next.outcomes}</p>
          <a href="/#receive" className="text-teal-700 text-sm font-semibold hover:underline">{t.next.outcomesLink}</a>
        </div>
      </section>

      {/* Engagement routes — id="contact" kept for existing inbound links to /audit#contact */}
      <section id="contact" className="py-20 max-w-4xl mx-auto px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-8 text-center">{t.engage.title}</h2>
        <div className={`grid gap-6 ${hasUpwork ? 'md:grid-cols-2' : 'max-w-xl mx-auto'}`}>
          <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{t.engage.b2bTitle}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{t.engage.b2bDesc}</p>
            </div>
            <a href={mailto} className="inline-flex items-center justify-center px-5 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-slate-700 transition-all">{t.engage.b2bBtn}</a>
            <p className="text-slate-400 text-xs font-mono mt-3 text-center">{t.engage.email}</p>
          </div>
          {hasUpwork && (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{t.engage.upworkTitle}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{t.engage.upworkDesc}</p>
              </div>
              <a href={UPWORK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center px-5 py-3 bg-teal-700 text-white font-semibold rounded-xl hover:bg-teal-600 transition-all">{t.engage.upworkBtn}</a>
            </div>
          )}
        </div>
      </section>

      <footer className="py-8 border-t border-slate-200 text-center text-xs text-slate-400 font-mono flex flex-col sm:flex-row justify-center items-center gap-4">
        <span>&copy; {new Date().getFullYear()} VolMax Studio Lab. All rights reserved.</span>
        <span className="hidden sm:inline text-slate-300">|</span>
        <a href="/" className="hover:text-slate-600 transition-colors underline">{t.footer.home}</a>
        <span className="hidden sm:inline text-slate-300">|</span>
        <a href="/failures" className="hover:text-slate-600 transition-colors underline">{t.footer.registry}</a>
      </footer>
    </div>
  );
}
