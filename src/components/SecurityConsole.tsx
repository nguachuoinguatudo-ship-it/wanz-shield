"use client";

import React, { useState } from 'react';
import { Sliders, ShieldAlert, Zap, Lock, ShieldCheck, Plus, Trash2, CheckCircle, AlertOctagon, Activity, RefreshCw } from 'lucide-react';
import { SecurityRules, DefenseMode } from '@/lib/security-engine';

interface SecurityConsoleProps {
  rules: SecurityRules;
  onUpdateRules: (newRules: Partial<SecurityRules>) => void;
}

export default function SecurityConsole({ rules, onUpdateRules }: SecurityConsoleProps) {
  const [newBlacklistIp, setNewBlacklistIp] = useState('');
  const [newWhitelistIp, setNewWhitelistIp] = useState('');
  const [saveMsg, setSaveMsg] = useState('');

  const handleModeChange = (mode: DefenseMode) => {
    onUpdateRules({ defenseMode: mode });
    triggerSaveNotify(`Defense mode updated to ${mode.toUpperCase()}`);
  };

  const handleAddBlacklist = () => {
    if (!newBlacklistIp.trim()) return;
    if (rules.blacklistedIPs.includes(newBlacklistIp.trim())) return;
    const updated = [...rules.blacklistedIPs, newBlacklistIp.trim()];
    onUpdateRules({ blacklistedIPs: updated });
    setNewBlacklistIp('');
    triggerSaveNotify(`IP ${newBlacklistIp} added to Blacklist`);
  };

  const handleRemoveBlacklist = (ip: string) => {
    const updated = rules.blacklistedIPs.filter((item) => item !== ip);
    onUpdateRules({ blacklistedIPs: updated });
    triggerSaveNotify(`IP ${ip} removed from Blacklist`);
  };

  const handleAddWhitelist = () => {
    if (!newWhitelistIp.trim()) return;
    if (rules.whitelistedIPs.includes(newWhitelistIp.trim())) return;
    const updated = [...rules.whitelistedIPs, newWhitelistIp.trim()];
    onUpdateRules({ whitelistedIPs: updated });
    setNewWhitelistIp('');
    triggerSaveNotify(`IP ${newWhitelistIp} added to Whitelist`);
  };

  const handleRemoveWhitelist = (ip: string) => {
    const updated = rules.whitelistedIPs.filter((item) => item !== ip);
    onUpdateRules({ whitelistedIPs: updated });
    triggerSaveNotify(`IP ${ip} removed from Whitelist`);
  };

  const triggerSaveNotify = (msg: string) => {
    setSaveMsg(msg);
    setTimeout(() => setSaveMsg(''), 3000);
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-white">Wanz Shield Control Center</h2>
            <span className="px-2 py-0.5 text-xs font-mono rounded bg-cyan-950 text-cyan-400 border border-cyan-800">
              FIREWALL RULES
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Configure real-time anti-DDoS, rate limiting, and bot interception rules deployed directly to Vercel Edge.
          </p>
        </div>

        {saveMsg && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-mono animate-bounce">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>{saveMsg}</span>
          </div>
        )}
      </div>

      {/* 1. DEFENSE MODE SELECTOR */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-cyan-400" />
            <h3 className="font-bold text-white text-base">Active Defense Mode</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">SELECT PROTECTION LEVEL</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Mode 1: Standard */}
          <button
            onClick={() => handleModeChange('standard')}
            className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
              rules.defenseMode === 'standard'
                ? 'bg-cyan-950/50 border-cyan-500 shadow-[0_0_20px_rgba(0,240,255,0.2)]'
                : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300">DEFAULT</span>
            </div>
            <h4 className="font-bold text-white text-sm">Standard</h4>
            <p className="text-[11px] text-slate-400 mt-1">Normal traffic filtering and standard rate limits.</p>
          </button>

          {/* Mode 2: Aggressive */}
          <button
            onClick={() => handleModeChange('aggressive')}
            className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
              rules.defenseMode === 'aggressive'
                ? 'bg-amber-950/50 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
                : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-950 text-amber-300 border border-amber-800">HIGH STRICT</span>
            </div>
            <h4 className="font-bold text-white text-sm">Aggressive</h4>
            <p className="text-[11px] text-slate-400 mt-1">Stricter bot fingerprinting & browser timing checks.</p>
          </button>

          {/* Mode 3: Under Attack */}
          <button
            onClick={() => handleModeChange('under_attack')}
            className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
              rules.defenseMode === 'under_attack'
                ? 'bg-rose-950/80 border-rose-500 shadow-[0_0_25px_rgba(255,42,109,0.3)] animate-pulse'
                : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <AlertOctagon className="w-5 h-5 text-rose-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">DDoS MITIGATION</span>
            </div>
            <h4 className="font-bold text-white text-sm">Under Attack!</h4>
            <p className="text-[11px] text-slate-400 mt-1">Forces Wanz Captcha Challenge wall for all visitors.</p>
          </button>

          {/* Mode 4: Lockdown */}
          <button
            onClick={() => handleModeChange('lockdown')}
            className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
              rules.defenseMode === 'lockdown'
                ? 'bg-purple-950/80 border-purple-500 shadow-[0_0_20px_rgba(124,58,237,0.3)]'
                : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex items-center justify-between mb-2">
              <Lock className="w-5 h-5 text-purple-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800">EMERGENCY</span>
            </div>
            <h4 className="font-bold text-white text-sm">Emergency Lockdown</h4>
            <p className="text-[11px] text-slate-400 mt-1">Blocks all incoming untrusted API traffic immediately.</p>
          </button>

        </div>
      </div>

      {/* 2. RATE LIMIT & BOT SETTINGS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Rate Limiter Controls */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-white text-sm flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              Sliding-Window Rate Limiter
            </h4>
            <span className="text-xs font-mono text-cyan-400">{rules.rateLimitMax} req / min</span>
          </div>

          <div className="space-y-2">
            <input
              type="range"
              min="10"
              max="500"
              step="10"
              value={rules.rateLimitMax}
              onChange={(e) => onUpdateRules({ rateLimitMax: parseInt(e.target.value) })}
              className="w-full h-2 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400 border border-slate-800"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-500">
              <span>10 req/min (Strict)</span>
              <span>100 req/min (Recommended)</span>
              <span>500 req/min (Relaxed)</span>
            </div>
          </div>

          {/* Toggle Switches */}
          <div className="pt-4 border-t border-slate-800/80 space-y-3">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs text-slate-300">Block Headless Browsers & Automation Bots</span>
              <input
                type="checkbox"
                checked={rules.blockHeadlessBots}
                onChange={(e) => onUpdateRules({ blockHeadlessBots: e.target.checked })}
                className="w-4 h-4 rounded accent-cyan-400 cursor-pointer"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-xs text-slate-300">Enable Proof-of-Work (PoW) Background Computation</span>
              <input
                type="checkbox"
                checked={rules.enablePoWChallenge}
                onChange={(e) => onUpdateRules({ enablePoWChallenge: e.target.checked })}
                className="w-4 h-4 rounded accent-cyan-400 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* IP Whitelist & Blacklist Manager */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4">
          <h4 className="font-bold text-white text-sm flex items-center gap-2">
            <Activity className="w-4 h-4 text-rose-400" />
            IP Access Control Lists (ACL)
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Blacklist Section */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-rose-400 block">BLACKLISTED IPs</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. 185.220.101.5"
                  value={newBlacklistIp}
                  onChange={(e) => setNewBlacklistIp(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-rose-500 font-mono"
                />
                <button
                  onClick={handleAddBlacklist}
                  className="px-2.5 py-1 bg-rose-950 hover:bg-rose-900 border border-rose-800 text-rose-300 rounded-lg text-xs font-mono"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                {rules.blacklistedIPs.map((ip) => (
                  <div key={ip} className="flex items-center justify-between p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-rose-300">
                    <span>{ip}</span>
                    <button onClick={() => handleRemoveBlacklist(ip)} className="text-slate-500 hover:text-rose-400">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Whitelist Section */}
            <div className="space-y-2">
              <span className="text-xs font-mono text-emerald-400 block">WHITELISTED IPs</span>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. 1.1.1.1"
                  value={newWhitelistIp}
                  onChange={(e) => setNewWhitelistIp(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-white focus:outline-none focus:border-emerald-500 font-mono"
                />
                <button
                  onClick={handleAddWhitelist}
                  className="px-2.5 py-1 bg-emerald-950 hover:bg-emerald-900 border border-emerald-800 text-emerald-300 rounded-lg text-xs font-mono"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="max-h-28 overflow-y-auto space-y-1 pr-1">
                {rules.whitelistedIPs.map((ip) => (
                  <div key={ip} className="flex items-center justify-between p-1.5 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-emerald-300">
                    <span>{ip}</span>
                    <button onClick={() => handleRemoveWhitelist(ip)} className="text-slate-500 hover:text-emerald-400">
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}
