"use client";

import React from 'react';
import { Shield, ShieldAlert, Cpu, Activity, ArrowRight, Zap, Lock, Sparkles, Server } from 'lucide-react';

interface HeroBannerProps {
  onStartDemo: () => void;
  onOpenConsole: () => void;
  defenseMode: string;
}

export default function HeroBanner({ onStartDemo, onOpenConsole, defenseMode }: HeroBannerProps) {
  return (
    <div className="relative overflow-hidden pt-8 pb-12">
      
      {/* Glow Orbs background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[200px] bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        {/* Top Security Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-cyan-500/40 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-xs font-mono font-medium text-cyan-300">POWERED BY WANZ • VERCEL EDGE READY</span>
          <span className="text-slate-600">|</span>
          <span className="text-[11px] font-mono text-emerald-400">DEFENSE: {defenseMode.toUpperCase()}</span>
        </div>

        {/* Main Title */}
        <div className="max-w-4xl mx-auto space-y-4">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Super Security Edge API &{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Cloudflare-Grade Protection Gate
            </span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed font-sans">
            Ultra-modern anti-bot wall, sliding-window rate limiter, DDoS mitigation, and cryptographic Wanz Captcha. Easily protect any website or API in seconds.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <button
            onClick={onStartDemo}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-extrabold text-sm transition-all shadow-[0_0_25px_rgba(0,240,255,0.4)] hover:shadow-[0_0_35px_rgba(0,240,255,0.6)] active:scale-95"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>Test Protection Gate Wall</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenConsole}
            className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-semibold text-sm transition-all hover:border-cyan-500/50 shadow-lg"
          >
            <Zap className="w-4 h-4 text-cyan-400" />
            <span>Security Control Center</span>
          </button>
        </div>

        {/* Realtime Live Ticker Bar */}
        <div className="pt-8 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          <div className="cyber-card rounded-2xl p-4 text-center">
            <span className="text-[11px] text-slate-400 font-mono block mb-1">TOTAL EDGE REQUESTS</span>
            <span className="text-xl sm:text-2xl font-extrabold text-cyan-400 font-mono">3,482,910</span>
          </div>

          <div className="cyber-card rounded-2xl p-4 text-center">
            <span className="text-[11px] text-slate-400 font-mono block mb-1">BOTS INTERCEPTED</span>
            <span className="text-xl sm:text-2xl font-extrabold text-rose-400 font-mono">98,450</span>
          </div>

          <div className="cyber-card rounded-2xl p-4 text-center">
            <span className="text-[11px] text-slate-400 font-mono block mb-1">DDoS SURGES ABSORBED</span>
            <span className="text-xl sm:text-2xl font-extrabold text-amber-400 font-mono">18 ATTACKS</span>
          </div>

          <div className="cyber-card rounded-2xl p-4 text-center">
            <span className="text-[11px] text-slate-400 font-mono block mb-1">AVG EDGE LATENCY</span>
            <span className="text-xl sm:text-2xl font-extrabold text-emerald-400 font-mono">1.4 ms</span>
          </div>
        </div>

      </div>
    </div>
  );
}
