import React from 'react';
import {
  Calendar,
  Utensils,
  Dumbbell,
  Music,
  Database,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { companyData } from '../data/companyData';

const ICON_MAP = {
  CalendarCheck: Calendar,
  UtensilsCrossed: Utensils,
  Dumbbell,
  Music,
  Database,
};

const COLOR_STYLES = {
  emerald: {
    hoverBorder: 'hover:border-emerald-500/40 hover:shadow-emerald-500/10',
    iconBox: 'bg-emerald-950/60 border-emerald-700/60 text-emerald-400',
    badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    titleHover: 'group-hover:text-emerald-300',
    accent: 'text-emerald-400',
    cta: 'text-emerald-400 hover:text-emerald-300',
  },
  sky: {
    hoverBorder: 'hover:border-sky-500/40 hover:shadow-sky-500/10',
    iconBox: 'bg-sky-950/60 border-sky-700/60 text-sky-400',
    badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    titleHover: 'group-hover:text-sky-300',
    accent: 'text-sky-400',
    cta: 'text-sky-400 hover:text-sky-300',
  },
  amber: {
    hoverBorder: 'hover:border-amber-500/40 hover:shadow-amber-500/10',
    iconBox: 'bg-amber-950/60 border-amber-700/60 text-amber-400',
    badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    titleHover: 'group-hover:text-amber-300',
    accent: 'text-amber-400',
    cta: 'text-amber-400 hover:text-amber-300',
  },
  violet: {
    hoverBorder: 'hover:border-violet-500/40 hover:shadow-violet-500/10',
    iconBox: 'bg-violet-950/60 border-violet-700/60 text-violet-400',
    badge: 'bg-violet-500/15 text-violet-300 border-violet-500/30',
    titleHover: 'group-hover:text-violet-300',
    accent: 'text-violet-400',
    cta: 'text-violet-400 hover:text-violet-300',
  },
  cyan: {
    hoverBorder: 'hover:border-cyan-500/40 hover:shadow-cyan-500/10',
    iconBox: 'bg-cyan-950/60 border-cyan-700/60 text-cyan-400',
    badge: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    titleHover: 'group-hover:text-cyan-300',
    accent: 'text-cyan-400',
    cta: 'text-cyan-400 hover:text-cyan-300',
  },
};

export default function PlatformsSection({ onOpenContact }) {
  return (
    <section id="plataformas" className="py-20 relative z-10 border-t border-slate-800/80 bg-[#090e18]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-semibold text-sky-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>SOFTWARE EN ACCIÓN</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Nuestras plataformas desarrolladas
          </h2>

          <p className="text-base text-slate-300">
            Sistemas reales construidos para negocios que necesitan agilizar su atención, automatizar datos y aumentar sus ventas sin fricción.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {companyData.platforms.map((platform) => {
            const Icon = ICON_MAP[platform.icon] || Sparkles;
            const style = COLOR_STYLES[platform.color] || COLOR_STYLES.emerald;
            return (
              <div
                key={platform.id}
                className={`rounded-2xl bg-[#0f172a]/90 border border-slate-700/80 p-7 flex flex-col justify-between transition-all duration-300 hover:shadow-2xl group ${style.hoverBorder}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${style.iconBox}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={`text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full border ${style.badge}`}>
                      {platform.badge}
                    </span>
                  </div>

                  <div>
                    <h3 className={`text-xl font-bold text-white transition-colors ${style.titleHover}`}>
                      {platform.name}
                    </h3>
                    <p className={`text-xs font-medium mt-1 ${style.accent}`}>
                      {platform.tagline}
                    </p>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {platform.description}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-slate-800">
                    {platform.features.slice(0, 3).map((feat) => (
                      <div key={feat.title} className="flex items-start gap-2 text-xs text-slate-200">
                        <CheckCircle2 className={`w-4 h-4 shrink-0 mt-0.5 ${style.accent}`} />
                        <span>{feat.title}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-5 mt-5 border-t border-slate-800 flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono text-slate-400">
                    {platform.idealFor || platform.category}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenContact}
                    className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${style.cta}`}
                  >
                    <span>Solicitar demo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
