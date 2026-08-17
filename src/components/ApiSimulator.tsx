"use client";

import React, { useState } from 'react';
import { PlayCircle, Send, Zap, Shield, AlertTriangle, CheckCircle, Code, Server, Flame } from 'lucide-react';

export default function ApiSimulator() {
  const [testIp, setTestIp] = useState('182.253.12.84');
  const [testUa, setTestUa] = useState('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0');
  const [apiKey, setApiKey] = useState('wanz_sec_live_9f8d7c6b5a4e3d2c1b0a');
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<any>(null);
  const [burstCount, setBurstCount] = useState(0);

  const presetAgents = [
    { name: "Clean Browser (Chrome)", value: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36" },
    { name: "Python Scraper (Bot)", value: "python-requests/2.31.0" },
    { name: "Headless Chrome (Automated)", value: "Mozilla/5.0 HeadlessChrome/120.0.0.0 Safari/537.36" },
    { name: "SQL Injection Probe (Malicious)", value: "sqlmap/1.7.2#stable (https://sqlmap.org)" },
  ];

  const handleSendRequest = async (ipToUse?: string, count: number = 1) => {
    setIsLoading(true);
    setBurstCount(count);
    const targetIp = ipToUse || testIp;

    try {
      let lastRes = null;
      for (let i = 0; i < count; i++) {
        const res = await fetch('/api/v1/verify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'X-Wanz-Key': apiKey,
          },
          body: JSON.stringify({
            ip: targetIp,
            userAgent: testUa,
            path: '/api/v1/user-data',
          })
        });

        const json = await res.json();
        lastRes = {
          status: res.status,
          statusText: res.statusText,
          headers: {
            'x-wanz-defense-mode': res.headers.get('x-wanz-defense-mode'),
            'x-wanz-risk-score': res.headers.get('x-wanz-risk-score'),
            'x-wanz-action': res.headers.get('x-wanz-action'),
            'x-ratelimit-remaining': res.headers.get('x-ratelimit-remaining'),
          },
          data: json,
        };
      }
      setResponse(lastRes);
    } catch (err: any) {
      setResponse({ error: err.message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-white">Interactive Security API Simulator</h2>
            <span className="px-2 py-0.5 text-xs font-mono rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
              LIVE EDGE TESTER
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Test Wanz Shield evaluation pipeline against clean traffic, automated bots, and burst DDoS simulations in real-time.
          </p>
        </div>

        <button
          onClick={() => handleSendRequest(testIp, 120)}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:from-rose-500 hover:to-amber-500 text-white font-semibold text-xs transition-all shadow-[0_0_20px_rgba(255,42,109,0.3)] active:scale-95 disabled:opacity-50"
        >
          <Flame className="w-4 h-4" />
          <span>Simulate DDoS Traffic Surge (120 Requests)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Form Panel */}
        <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-5">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-400" />
            Request Parameters
          </h3>

          {/* Preset User Agent Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-mono text-slate-400">PRESET TRAFFIC TYPE</label>
            <div className="grid grid-cols-1 gap-2">
              {presetAgents.map((preset) => (
                <button
                  key={preset.name}
                  onClick={() => setTestUa(preset.value)}
                  className={`p-2 rounded-lg border text-left text-xs font-mono transition-all ${
                    testUa === preset.value
                      ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Client IP input */}
          <div className="space-y-1">
            <label className="text-xs font-mono text-slate-400">SIMULATED CLIENT IP</label>
            <input
              type="text"
              value={testIp}
              onChange={(e) => setTestIp(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono focus:outline-none focus:border-cyan-500"
            />
          </div>

          {/* User-Agent string */}
          <div className="space-y-1">
            <label className="text-xs font-mono text-slate-400">USER-AGENT HEADER</label>
            <textarea
              rows={3}
              value={testUa}
              onChange={(e) => setTestUa(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 font-mono focus:outline-none focus:border-cyan-500 resize-none"
            />
          </div>

          {/* API Key */}
          <div className="space-y-1">
            <label className="text-xs font-mono text-slate-400">API KEY HEADER (X-Wanz-Key)</label>
            <input
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-cyan-300 font-mono focus:outline-none focus:border-cyan-500"
            />
          </div>

          <button
            onClick={() => handleSendRequest(testIp, 1)}
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-xs transition-all shadow-[0_0_20px_rgba(0,240,255,0.4)] disabled:opacity-50"
          >
            {isLoading ? <PlayCircle className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            <span>SEND REQUEST TO WANZ SHIELD</span>
          </button>
        </div>

        {/* Right Response & Diagnostics Panel */}
        <div className="lg:col-span-7 bg-slate-950/90 border border-slate-800 rounded-2xl p-6 flex flex-col">
          <div className="flex items-center justify-between pb-4 border-b border-slate-800 mb-4">
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-cyan-400" />
              <h3 className="font-bold text-white text-sm">Edge Response & Telemetry</h3>
            </div>
            {response && (
              <span className={`px-2.5 py-1 rounded-md text-xs font-mono font-bold ${
                response.status === 200 
                  ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' 
                  : response.status === 429 
                  ? 'bg-amber-950 text-amber-400 border border-amber-800'
                  : 'bg-rose-950 text-rose-400 border border-rose-800'
              }`}>
                HTTP {response.status} {response.statusText}
              </span>
            )}
          </div>

          {response ? (
            <div className="space-y-4 flex-1">
              
              {/* Response Headers */}
              <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3 font-mono text-[11px] space-y-1">
                <div className="text-slate-400 font-semibold mb-1">SECURITY EDGE HEADERS:</div>
                <div className="text-cyan-300">X-Wanz-Defense-Mode: {response.headers['x-wanz-defense-mode']}</div>
                <div className="text-amber-300">X-Wanz-Risk-Score: {response.headers['x-wanz-risk-score']}</div>
                <div className="text-emerald-300">X-Wanz-Action: {response.headers['x-wanz-action']}</div>
                <div className="text-slate-400">X-RateLimit-Remaining: {response.headers['x-ratelimit-remaining']}</div>
              </div>

              {/* JSON Code Viewer */}
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 overflow-x-auto">
                <pre className="text-xs font-mono text-cyan-300">
                  {JSON.stringify(response.data, null, 2)}
                </pre>
              </div>

            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-16 text-center text-slate-500 font-mono text-xs">
              <Shield className="w-12 h-12 text-slate-800 mb-3" />
              <p>Click "Send Request to Wanz Shield" to test live security evaluation.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
