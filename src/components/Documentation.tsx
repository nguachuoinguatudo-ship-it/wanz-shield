"use client";

import React, { useState } from 'react';
import { BookOpen, Copy, Check, Terminal, Code, Cpu, ExternalLink, ShieldCheck, Server } from 'lucide-react';

export default function Documentation() {
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const copyCode = (code: string, sectionId: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSection(sectionId);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const nextjsMiddlewareCode = `// middleware.ts (Next.js App Router)
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(request: NextRequest) {
  // Call Wanz Shield Edge API
  const wanzRes = await fetch('https://your-wanz-shield.vercel.app/api/v1/verify', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Wanz-Key': process.env.WANZ_API_KEY || '',
    },
    body: JSON.stringify({
      ip: request.ip || request.headers.get('x-forwarded-for') || '127.0.0.1',
      userAgent: request.headers.get('user-agent') || '',
      path: request.nextUrl.pathname,
    }),
  });

  const security = await wanzRes.json();

  // Redirect to challenge wall if threat score is high or captcha required
  if (!security.success) {
    if (security.evaluation?.action === 'CHALLENGE') {
      return NextResponse.redirect(new URL('/gate', request.url));
    }
    return new NextResponse('Access Denied by Wanz Shield', { status: 403 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/api/:path*', '/dashboard/:path*'],
};`;

  const expressCode = `// wanz-shield.js (Express.js Node.js Middleware)
const axios = require('axios');

function wanzShieldMiddleware(options = {}) {
  return async (req, res, next) => {
    try {
      const clientIp = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
      const userAgent = req.headers['user-agent'] || '';

      const evalRes = await axios.post('https://your-wanz-shield.vercel.app/api/v1/verify', {
        ip: clientIp,
        userAgent,
        path: req.originalUrl,
      }, {
        headers: { 'X-Wanz-Key': options.apiKey || process.env.WANZ_API_KEY }
      });

      const { success, evaluation } = evalRes.data;

      // Set rate limit headers
      res.setHeader('X-RateLimit-Limit', evaluation.rateLimit.limit);
      res.setHeader('X-RateLimit-Remaining', evaluation.rateLimit.remaining);

      if (!success) {
        return res.status(403).json({
          error: 'Forbidden by Wanz Shield Security Edge',
          reason: evaluation.reason,
          riskScore: evaluation.riskScore,
        });
      }

      next();
    } catch (err) {
      console.error('Wanz Shield Error:', err.message);
      next(); // Fail-open or handle error
    }
  };
}

module.exports = wanzShieldMiddleware;`;

  const pythonCode = `# wanz_shield.py (Python FastAPI / Flask Middleware)
import requests
from fastapi import Request, HTTPException

WANZ_SHIELD_URL = "https://your-wanz-shield.vercel.app/api/v1/verify"
WANZ_API_KEY = "wanz_sec_live_your_key_here"

async function verify_wanz_security(request: Request):
    client_ip = request.client.host
    user_agent = request.headers.get("user-agent", "")
    
    payload = {
        "ip": client_ip,
        "userAgent": user_agent,
        "path": request.url.path
    }
    headers = {"X-Wanz-Key": WANZ_API_KEY}
    
    response = requests.post(WANZ_SHIELD_URL, json=payload, headers=headers)
    data = response.json()
    
    if not data.get("success"):
        raise HTTPException(status_code=403, detail=data.get("evaluation", {}).get("reason", "Access Blocked"))
    
    return data`;

  const htmlEmbedCode = `<!-- Paste before </body> tag on any website -->
<script>
  (function() {
    const WANZ_GATE_URL = "https://your-wanz-shield.vercel.app/api/v1/verify";
    fetch(WANZ_GATE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ip: "auto", userAgent: navigator.userAgent })
    })
    .then(r => r.json())
    .then(data => {
      if (data.evaluation && data.evaluation.action === 'CHALLENGE') {
        window.location.href = "https://your-wanz-shield.vercel.app/gate";
      }
    });
  })();
</script>`;

  const curlCode = `# Test verification via cURL command line
curl -X POST https://your-wanz-shield.vercel.app/api/v1/verify \\
  -H "Content-Type: application/json" \\
  -H "X-Wanz-Key: wanz_sec_live_9f8d7c6b5a4e3d2c1b0a" \\
  -d '{
    "ip": "182.253.12.84",
    "userAgent": "Mozilla/5.0 Chrome/120.0.0.0",
    "path": "/api/v1/protected-data"
  }'`;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-extrabold text-white">WANZ SHIELD Documentation & SDK Integration</h2>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Integrate Wanz Shield Edge protection in 2 lines of code into any Next.js app, Express backend, Python service, or static website.
        </p>
      </div>

      {/* 1. Next.js App Router Code */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Code className="w-4 h-4 text-cyan-400" />
            1. Next.js Edge Middleware Integration (middleware.ts)
          </h3>
          <button
            onClick={() => copyCode(nextjsMiddlewareCode, 'nextjs')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono text-cyan-300 border border-slate-800 transition-all"
          >
            {copiedSection === 'nextjs' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSection === 'nextjs' ? 'Copied' : 'Copy Snippet'}</span>
          </button>
        </div>
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 overflow-x-auto">
          <pre className="text-xs font-mono text-cyan-300 whitespace-pre-wrap">{nextjsMiddlewareCode}</pre>
        </div>
      </div>

      {/* 2. Express.js Node.js Code */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Server className="w-4 h-4 text-emerald-400" />
            2. Express.js / Node.js Backend Middleware
          </h3>
          <button
            onClick={() => copyCode(expressCode, 'express')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono text-emerald-300 border border-slate-800 transition-all"
          >
            {copiedSection === 'express' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSection === 'express' ? 'Copied' : 'Copy Snippet'}</span>
          </button>
        </div>
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 overflow-x-auto">
          <pre className="text-xs font-mono text-emerald-300 whitespace-pre-wrap">{expressCode}</pre>
        </div>
      </div>

      {/* 3. Python FastAPI / Flask Code */}
      <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-white text-sm flex items-center gap-2">
            <Cpu className="w-4 h-4 text-amber-400" />
            3. Python FastAPI / Flask Protection
          </h3>
          <button
            onClick={() => copyCode(pythonCode, 'python')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono text-amber-300 border border-slate-800 transition-all"
          >
            {copiedSection === 'python' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedSection === 'python' ? 'Copied' : 'Copy Snippet'}</span>
          </button>
        </div>
        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 overflow-x-auto">
          <pre className="text-xs font-mono text-amber-300 whitespace-pre-wrap">{pythonCode}</pre>
        </div>
      </div>

      {/* 4. HTML Script Embed & cURL */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* HTML Embed */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-xs flex items-center gap-2 font-mono">
              HTML CLIENT SCRIPT EMBED
            </h3>
            <button
              onClick={() => copyCode(htmlEmbedCode, 'html')}
              className="text-xs font-mono text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              {copiedSection === 'html' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 overflow-x-auto">
            <pre className="text-[11px] font-mono text-cyan-300 whitespace-pre-wrap">{htmlEmbedCode}</pre>
          </div>
        </div>

        {/* cURL Command */}
        <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-white text-xs flex items-center gap-2 font-mono">
              cURL CLI TEST COMMAND
            </h3>
            <button
              onClick={() => copyCode(curlCode, 'curl')}
              className="text-xs font-mono text-rose-400 hover:text-rose-300 flex items-center gap-1"
            >
              {copiedSection === 'curl' ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 overflow-x-auto">
            <pre className="text-[11px] font-mono text-rose-300 whitespace-pre-wrap">{curlCode}</pre>
          </div>
        </div>

      </div>

      {/* 5. Vercel Deployment Instructions */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950 border border-cyan-500/30 rounded-2xl p-6 space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-black border border-cyan-500/40 flex items-center justify-center">
            <ExternalLink className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <h3 className="font-extrabold text-white text-base">Deploying WANZ SHIELD to Vercel</h3>
            <p className="text-xs text-slate-300">Follow these 3 simple steps to deploy your own instance live on Vercel:</p>
          </div>
        </div>

        <ol className="list-decimal list-inside space-y-2 text-xs text-slate-300 font-mono">
          <li className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
            <strong className="text-cyan-400">Push to GitHub:</strong> Upload this repository to your GitHub account.
          </li>
          <li className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
            <strong className="text-cyan-400">Import to Vercel:</strong> Go to <a href="https://vercel.com/new" target="_blank" className="underline text-cyan-300">vercel.com/new</a> and select your repository. Next.js & Vercel Edge Runtime are auto-detected via <code className="text-cyan-400">vercel.json</code>.
          </li>
          <li className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800">
            <strong className="text-cyan-400">Set Environment Variables (Optional):</strong> Add <code className="text-amber-300">WANZ_SECRET_KEY</code> and <code className="text-amber-300">WANZ_DEFENSE_MODE=standard</code> in Vercel project settings.
          </li>
        </ol>
      </div>

    </div>
  );
}
