"use client";

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroBanner from '@/components/HeroBanner';
import GatewayWallDemo from '@/components/GatewayWallDemo';
import SecurityConsole from '@/components/SecurityConsole';
import ApiSimulator from '@/components/ApiSimulator';
import ApiKeyManager from '@/components/ApiKeyManager';
import Documentation from '@/components/Documentation';
import { SecurityRules, getSecurityRules, setSecurityRules } from '@/lib/security-engine';
import { Shield, ShieldAlert, Cpu, Activity, Lock, Terminal, CheckCircle2, Zap, ArrowRight, ExternalLink, Globe } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [rules, setRules] = useState<SecurityRules>(getSecurityRules());
  const [liveThreats, setLiveThreats] = useState<any[]>([]);

  useEffect(() => {
    // Fetch live analytics & rule setup
    fetch('/api/v1/analytics')
      .then((res) => res.json())
      .then((data) => {
        if (data.liveThreatFeed) {
          setLiveThreats(data.liveThreatFeed);
        }
      })
      .catch(() => {});
  }, []);

  const handleUpdateRules = (newRules: Partial<SecurityRules>) => {
    const updated = setSecurityRules(newRules);
    setRules({ ...updated });
  };

  return (
    <div className="min-h-screen bg-[#040711] text-slate-100 flex flex-col font-sans selection:bg-cyan-400 selection:text-black">
      
      {/* Top Navigation */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} defenseMode={rules.defenseMode} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
        
        {/* Render Hero Banner on Overview or Gateway */}
        {(activeTab === 'overview' || activeTab === 'gateway') && (
          <HeroBanner
            onStartDemo={() => setActiveTab('gateway')}
            onOpenConsole={() => setActiveTab('console')}
            defenseMode={rules.defenseMode}
          />
        )}

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-10">
            
            {/* Interactive Protection Wall Section */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-rose-400" />
                    Cloudflare-Style Security Gate Wall
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    First line of defense before users or bots enter your web app or API endpoints.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('gateway')}
                  className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                >
                  Full Screen Gate Demo <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <GatewayWallDemo />
            </div>

            {/* Core Security Features Grid */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white">Why WANZ SHIELD?</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="cyber-card rounded-2xl p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-500/40 flex items-center justify-center">
                    <Shield className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h4 className="font-bold text-white text-base">Anti-Bot & Automation Trap</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Traps Selenium, Puppeteer, Headless Chrome, Python requests, and malicious web scanners before they reach your backend server.
                  </p>
                </div>

                <div className="cyber-card rounded-2xl p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-950/80 border border-rose-500/40 flex items-center justify-center">
                    <Zap className="w-5 h-5 text-rose-400" />
                  </div>
                  <h4 className="font-bold text-white text-base">Sliding-Window Anti-DDoS</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Protects your API against high-frequency HTTP flood attacks, burst traffic surges, and malicious IP clusters dynamically.
                  </p>
                </div>

                <div className="cyber-card rounded-2xl p-6 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-500/40 flex items-center justify-center">
                    <Globe className="w-5 h-5 text-emerald-400" />
                  </div>
                  <h4 className="font-bold text-white text-base">100% Ready for Vercel Edge</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Designed from the ground up to deploy seamlessly on Vercel Edge Runtime & Serverless Functions with zero latency overhead.
                  </p>
                </div>

              </div>
            </div>

            {/* Live Threat Feed Stream */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-rose-400" />
                  <h3 className="font-bold text-white text-base">Live Attack & Interception Feed</h3>
                </div>
                <span className="text-xs font-mono text-emerald-400">REALTIME TELEMETRY</span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left font-mono text-xs">
                  <thead>
                    <tr className="border-b border-slate-800 text-slate-500">
                      <th className="pb-3 font-semibold">ATTACK ID</th>
                      <th className="pb-3 font-semibold">CLIENT IP</th>
                      <th className="pb-3 font-semibold">THREAT TYPE</th>
                      <th className="pb-3 font-semibold">ORIGIN</th>
                      <th className="pb-3 font-semibold">ACTION</th>
                      <th className="pb-3 font-semibold">RISK SCORE</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {liveThreats.map((t) => (
                      <tr key={t.id} className="hover:bg-slate-900/50">
                        <td className="py-3 text-cyan-400">{t.id}</td>
                        <td className="py-3 text-white">{t.ip}</td>
                        <td className="py-3 text-slate-300">{t.type}</td>
                        <td className="py-3 text-slate-400">{t.origin}</td>
                        <td className="py-3">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            t.action === 'BLOCKED' ? 'bg-rose-950 text-rose-400 border border-rose-800' : 'bg-amber-950 text-amber-400 border border-amber-800'
                          }`}>
                            {t.action}
                          </span>
                        </td>
                        <td className="py-3 text-amber-400">{t.risk}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: GATEWAY DEMO */}
        {activeTab === 'gateway' && (
          <div className="space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <h2 className="text-2xl font-bold text-white">Wanz Shield Challenge Gate</h2>
              <p className="text-xs text-slate-400 font-mono">
                Experience the security wall visitors see when high risk traffic or bot activity is detected.
              </p>
            </div>
            <GatewayWallDemo />
          </div>
        )}

        {/* TAB 3: SECURITY CONSOLE */}
        {activeTab === 'console' && (
          <SecurityConsole rules={rules} onUpdateRules={handleUpdateRules} />
        )}

        {/* TAB 4: API SIMULATOR */}
        {activeTab === 'simulator' && (
          <ApiSimulator />
        )}

        {/* TAB 5: API KEYS */}
        {activeTab === 'keys' && (
          <ApiKeyManager />
        )}

        {/* TAB 6: DOCUMENTATION */}
        {activeTab === 'docs' && (
          <Documentation />
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-[#05070d] py-8 text-center text-xs font-mono text-slate-500 space-y-2">
        <div className="flex items-center justify-center gap-2">
          <Shield className="w-4 h-4 text-cyan-400" />
          <span className="font-bold text-slate-300">WANZ SHIELD SECURITY EDGE v1.0</span>
          <span>•</span>
          <span className="text-cyan-400">POWERED BY WANZ</span>
        </div>
        <p className="text-slate-600">Enterprise Anti-Bot, Rate Limiting & Anti-DDoS Protection Gate ready for Vercel Deployment.</p>
      </footer>

    </div>
  );
}
