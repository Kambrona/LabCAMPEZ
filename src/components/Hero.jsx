import React from 'react';
import {
  MessageCircle,
  MapPin,
  ArrowRight,
  Phone
} from 'lucide-react';
import { companyData } from '../data/companyData';

export default function Hero({ onOpenContact }) {
  return (
    <section className="relative pt-32 pb-16 sm:pt-40 sm:pb-24 z-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        {/* Tagline Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-emerald-500/30 text-xs sm:text-sm font-semibold text-emerald-400">
          <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="text-slate-200">Lab-CAMPEZ</span>
          <span className="text-slate-600">·</span>
          <span className="tracking-wider uppercase text-[11px] font-bold text-emerald-300">
            {companyData.tagline}
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]">
          Software ágil y a la medida{' '}
          <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-sky-400 bg-clip-text text-transparent">
            para impulsar tu negocio
          </span>.
        </h1>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
          {companyData.subtitle}
        </p>

        {/* Location & Direct Phone Pills */}
        <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-slate-300 pt-1">
          <div className="flex items-center gap-1.5 text-emerald-400 font-medium">
            <MapPin className="w-4 h-4 shrink-0" />
            <span>{companyData.location}</span>
          </div>
          <span className="hidden sm:inline text-slate-700">•</span>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>WhatsApp: {companyData.phone}</span>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            href={`https://wa.me/${companyData.whatsappNumber}?text=${encodeURIComponent(companyData.defaultWhatsAppMessage)}`}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm tracking-wide transition-all duration-300 shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/35 hover:-translate-y-0.5 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Escribir por WhatsApp ({companyData.phone})</span>
          </a>

          <a
            href="#plataformas"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800/90 border border-slate-700 text-slate-200 font-semibold text-sm transition-all duration-200 hover:border-slate-500 cursor-pointer"
          >
            <span>Ver plataformas desarrolladas</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={onOpenContact}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-800 hover:border-slate-600 text-slate-300 hover:text-white font-semibold text-sm transition-all duration-200 cursor-pointer"
          >
            <span>Canales de contacto</span>
          </button>
        </div>
      </div>
    </section>
  );
}
