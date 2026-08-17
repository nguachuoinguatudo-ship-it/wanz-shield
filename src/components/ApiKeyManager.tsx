"use client";

import React, { useState } from 'react';
import { Key, Copy, Check, Eye, EyeOff, Plus, Trash2, ShieldCheck, Zap } from 'lucide-react';

interface ApiKeyItem {
  id: string;
  name: string;
  key: string;
  secret: string;
  created: string;
  status: 'active' | 'revoked';
  rateLimit: string;
}

export default function ApiKeyManager() {
  const [keys, setKeys] = useState<ApiKeyItem[]>([
    {
      id: "key-1",
      name: "Production Server API",
      key: "wanz_sec_live_9f8d7c6b5a4e3d2c1b0a",
      secret: "whsec_live_99887766554433221100aabbccddeeff",
      created: "2026-08-17",
      status: "active",
      rateLimit: "1,000 req/min",
    },
    {
      id: "key-2",
      name: "Staging Test Key",
      key: "wanz_sec_test_1a2b3c4d5e6f7g8h9i0j",
      secret: "whsec_test_11223344556677889900aabbccddeeff",
      created: "2026-08-15",
      status: "active",
      rateLimit: "100 req/min",
    }
  ]);

  const [showSecret, setShowSecret] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [newKeyName, setNewKeyName] = useState('');

  const toggleShowSecret = (id: string) => {
    setShowSecret((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleGenerateKey = () => {
    if (!newKeyName.trim()) return;
    const rand1 = Math.random().toString(36).substring(2, 12);
    const rand2 = Math.random().toString(36).substring(2, 18);
    const newKeyItem: ApiKeyItem = {
      id: `key-${Date.now()}`,
      name: newKeyName.trim(),
      key: `wanz_sec_live_${rand1}`,
      secret: `whsec_live_${rand2}`,
      created: new Date().toISOString().split('T')[0],
      status: 'active',
      rateLimit: '1,000 req/min',
    };

    setKeys([newKeyItem, ...keys]);
    setNewKeyName('');
  };

  const handleRevoke = (id: string) => {
    setKeys(keys.map((k) => (k.id === id ? { ...k, status: k.status === 'active' ? 'revoked' : 'active' } : k)));
  };

  return (
    <div className="space-y-8">
      {/* Top Banner */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-extrabold text-white">API Keys & Authentication Tokens</h2>
            <span className="px-2 py-0.5 text-xs font-mono rounded bg-amber-950 text-amber-400 border border-amber-800">
              SECRET KEYS
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Authenticate your application servers with Wanz Shield Edge API using high-speed HMAC signatures.
          </p>
        </div>

        {/* Generate New Key Form */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Key Name (e.g. Mobile App)"
            value={newKeyName}
            onChange={(e) => setNewKeyName(e.target.value)}
            className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500 font-mono"
          />
          <button
            onClick={handleGenerateKey}
            className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-black font-extrabold text-xs rounded-xl transition-all shadow-[0_0_15px_rgba(245,158,11,0.3)] shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Generate Key</span>
          </button>
        </div>
      </div>

      {/* Keys List */}
      <div className="space-y-4">
        {keys.map((k) => (
          <div key={k.id} className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-4 transition-all hover:border-slate-700">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-amber-950/60 border border-amber-500/30 flex items-center justify-center">
                  <Key className="w-4 h-4 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">{k.name}</h3>
                  <span className="text-[11px] text-slate-500 font-mono">Created on {k.created}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-cyan-950 text-cyan-400 border border-cyan-800">
                  {k.rateLimit}
                </span>
                <button
                  onClick={() => handleRevoke(k.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono border transition-all ${
                    k.status === 'active'
                      ? 'bg-rose-950/60 text-rose-300 border-rose-800 hover:bg-rose-900'
                      : 'bg-emerald-950/60 text-emerald-300 border-emerald-800 hover:bg-emerald-900'
                  }`}
                >
                  {k.status === 'active' ? 'Revoke Key' : 'Activate Key'}
                </button>
              </div>
            </div>

            {/* Key strings */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              
              {/* Public API Key */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>PUBLIC API KEY (X-Wanz-Key)</span>
                  <button onClick={() => copyToClipboard(k.key, `${k.id}-key`)} className="text-slate-400 hover:text-cyan-400 flex items-center gap-1">
                    {copiedId === `${k.id}-key` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === `${k.id}-key` ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="font-mono text-xs text-cyan-300 truncate">{k.key}</div>
              </div>

              {/* Secret Key */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span>SECRET KEY (Keep Private)</span>
                  <div className="flex items-center gap-2">
                    <button onClick={() => toggleShowSecret(k.id)} className="text-slate-400 hover:text-white">
                      {showSecret[k.id] ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                    </button>
                    <button onClick={() => copyToClipboard(k.secret, `${k.id}-secret`)} className="text-slate-400 hover:text-amber-400 flex items-center gap-1">
                      {copiedId === `${k.id}-secret` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === `${k.id}-secret` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
                <div className="font-mono text-xs text-amber-300 truncate">
                  {showSecret[k.id] ? k.secret : '••••••••••••••••••••••••••••••••••••••••'}
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
