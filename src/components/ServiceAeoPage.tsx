import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  HelpCircle,
  MessageSquare,
  Sparkles,
  Users,
} from 'lucide-react';
import type { ServiceAeoData } from '@/src/data/service-pages';
import { JsonLd } from '@/src/components/seo/JsonLd';
import { generateFaqSchema } from '@/src/lib/seo-schemas';

const ACCENT_STYLES = {
  blue: {
    badge: 'bg-blue-500/10 text-blue-300 border-blue-500/25',
    border: 'border-blue-500/20',
    check: 'text-blue-400',
    link: 'text-blue-400 hover:text-blue-300',
    summaryBg: 'bg-blue-500/[0.06] border-blue-500/20',
  },
  purple: {
    badge: 'bg-purple-500/10 text-purple-300 border-purple-500/25',
    border: 'border-purple-500/20',
    check: 'text-purple-400',
    link: 'text-purple-400 hover:text-purple-300',
    summaryBg: 'bg-purple-500/[0.06] border-purple-500/20',
  },
  emerald: {
    badge: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
    border: 'border-emerald-500/20',
    check: 'text-emerald-400',
    link: 'text-emerald-400 hover:text-emerald-300',
    summaryBg: 'bg-emerald-500/[0.06] border-emerald-500/20',
  },
  cyan: {
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    border: 'border-cyan-500/20',
    check: 'text-cyan-400',
    link: 'text-cyan-400 hover:text-cyan-300',
    summaryBg: 'bg-cyan-500/[0.06] border-cyan-500/20',
  },
};

export function ServiceAeoPage({ data }: { data: ServiceAeoData }) {
  const style = ACCENT_STYLES[data.accent];
  const faqSchema = generateFaqSchema(data.faqs);
  const whatsappUrl = `https://wa.me/5521993963503?text=${encodeURIComponent(data.whatsappText)}`;

  return (
    <article className="px-4 md:px-8 py-8 md:py-10 relative z-20 space-y-12 max-w-5xl mx-auto w-full">
      <JsonLd data={faqSchema} />

      {/* Back Link & Hero */}
      <header className="space-y-6">
        <Link
          href="/servicos"
          className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft size={14} /> Voltar para Serviços
        </Link>

        <div className="space-y-4">
          <span
            className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border ${style.badge}`}
          >
            <Sparkles size={11} /> {data.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-medium text-white tracking-tight leading-tight">
            {data.title}
          </h1>

          {/* Direct Answer Block (snippet-friendly) */}
          <div className={`p-5 sm:p-6 rounded-2xl border ${style.summaryBg}`}>
            <p className="text-slate-200 text-sm sm:text-base leading-relaxed font-light">
              {data.directAnswer}
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-1">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-position={`servico_${data.slug}_hero`}
            className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white text-sm font-medium inline-flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20 transition-all"
          >
            <MessageSquare size={16} />
            <span>Agendar diagnóstico pelo WhatsApp</span>
            <ArrowRight size={15} />
          </a>

          <Link
            href={data.relatedProjectsHref}
            className="px-6 py-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 text-slate-200 hover:text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-all"
          >
            <span>{data.relatedProjectsLabel}</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </header>

      {/* Deliverables */}
      <section className="bg-[#111923]/75 border border-white/5 rounded-2xl p-6 md:p-8 space-y-5">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
            O que está incluído
          </span>
          <h2 className="text-xl sm:text-2xl font-medium text-white tracking-tight mt-1">
            Principais entregas desta frente
          </h2>
        </div>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {data.deliverables.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-white/[0.02] border border-white/5 text-xs sm:text-sm text-slate-200 font-light"
            >
              <CheckCircle2 size={16} className={`${style.check} shrink-0 mt-0.5`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Question-based H2 Sections */}
      <div className="space-y-6">
        {data.sections.map((section) => (
          <section
            key={section.question}
            className="bg-[#111923]/65 border border-white/5 rounded-2xl p-6 md:p-8 space-y-3.5"
          >
            <h2 className="text-xl sm:text-2xl font-medium text-white tracking-tight leading-snug">
              {section.question}
            </h2>
            {section.paragraphs.map((p, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-300 font-light leading-relaxed">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* Visible FAQ (100% in DOM for Google FAQPage compliance) */}
      <section className="space-y-5" aria-labelledby="service-faq-heading">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400 inline-flex items-center gap-1.5">
            <HelpCircle size={13} className={style.check} />
            Dúvidas Frequentes
          </span>
          <h2
            id="service-faq-heading"
            className="text-2xl sm:text-3xl font-medium text-white tracking-tight mt-1.5"
          >
            Perguntas comuns sobre este serviço
          </h2>
        </div>

        <div className="space-y-3">
          {data.faqs.map((faq, idx) => (
            <details
              key={faq.question}
              open={idx === 0}
              className="group bg-[#111923]/65 border border-white/5 hover:border-white/15 rounded-2xl overflow-hidden transition-colors"
            >
              <summary className="list-none cursor-pointer p-5 flex items-start justify-between gap-4 select-none">
                <h3 className="text-sm sm:text-base font-medium text-slate-100 group-hover:text-white flex items-start gap-3">
                  <span className={`font-mono text-xs mt-0.5 shrink-0 ${style.check}`}>
                    0{idx + 1}.
                  </span>
                  <span>{faq.question}</span>
                </h3>
                <ChevronDown
                  size={17}
                  className="text-slate-400 shrink-0 mt-0.5 transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <div className="px-5 pb-5 pt-0 text-sm text-slate-300 font-light leading-relaxed border-t border-white/[0.04]">
                <p className="pt-4 border-l-2 border-blue-500/30 pl-4">{faq.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* Natural Leadership Authority Card (no SEO jargon visible) */}
      <section className="bg-[#111923]/70 border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 inline-flex items-center gap-1.5">
            <Users size={13} className="text-blue-400" />
            Quem conduz seu projeto na MAGE
          </div>
          <h2 className="text-lg sm:text-xl font-medium text-white">
            Vitor Magioli &amp; Lana Magioli — Base no Rio de Janeiro, atendimento em todo o Brasil
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-light leading-relaxed">
            Unimos engenharia de software (sites, performance e SEO técnico) com branding, roteirização e gestão estratégica de redes sociais sob o Método M.A.G.E. — sem repassar sua empresa para atendimento robotizado.
          </p>
        </div>

        <Link
          href="/sobre"
          className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono text-slate-200 inline-flex items-center gap-1.5 shrink-0"
        >
          Sobre a MAGE <ArrowRight size={13} />
        </Link>
      </section>

      {/* Final CTA */}
      <section className="rounded-2xl border border-blue-500/20 bg-gradient-to-r from-blue-950/40 via-[#111923] to-emerald-950/30 p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400">
            Próximo passo
          </span>
          <h2 className="text-xl sm:text-2xl font-medium text-white">
            Vamos desenhar um plano sob medida para sua empresa?
          </h2>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-position={`servico_${data.slug}_cta_final`}
            className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white text-sm font-medium inline-flex items-center gap-2"
          >
            Falar no WhatsApp <ArrowRight size={15} />
          </a>
          <Link
            href={`/contato?tipo=${data.contactType}`}
            className="px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-sm font-medium"
          >
            Pedir orçamento
          </Link>
        </div>
      </section>
    </article>
  );
}
