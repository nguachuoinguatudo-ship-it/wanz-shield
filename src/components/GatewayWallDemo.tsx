"use client";

import React, { useState, useEffect } from 'react';
import { Shield, ShieldCheck, Lock, Cpu, Fingerprint, RefreshCw, CheckCircle2, AlertTriangle, ArrowRight, Sparkles, Terminal, Activity } from 'lucide-react';

interface GatewayWallDemoProps {
  onPass?: () => void;
}

export default function GatewayWallDemo({ onPass }: GatewayWallDemoProps) {
  const [stage, setStage] = useState<'scanning' | 'challenge' | 'verified'>('scanning');
  const [progress, setProgress] = useState(0);
  const [powNonce, setPowNonce] = useState('');
  const [matrixNode, setMatrixNode] = useState(3); // Node 3 is target
  const [selectedNode, setSelectedNode] = useState<number | null>(null);
  const [sliderVal, setSliderVal] = useState(0);
  const [isSliderPassed, setIsSliderPassed] = useState(false);
  const [clientIp, setClientIp] = useState('182.253.12.84');
  const [verifiedToken, setVerifiedToken] = useState('');
  const [challengeMsg, setChallengeMsg] = useState('Verification required before proceeding.');

  // Initialize PoW Nonce & IP on load
  useEffect(() => {
    const randomNonce = 'wanz_pow_' + Math.random().toString(36).substring(2, 10) + '_sha256';
    setPowNonce(randomNonce);

    // Simulate edge scan progress
    if (stage === 'scanning') {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setStage('challenge');
            return 100;
          }
          return prev + 25;
        });
      }, 350);
      return () => clearInterval(interval);
    }
  }, [stage]);

  // Handle matrix captcha node click
  const handleNodeClick = (id: number) => {
    setSelectedNode(id);
    if (id === matrixNode) {
      if (isSliderPassed) {
        completeVerification();
      } else {
        setChallengeMsg('Matrix node authenticated! Now slide the security lock.');
      }
    } else {
      setChallengeMsg('Incorrect key node. Retrying cryptographic challenge...');
      setMatrixNode(Math.floor(Math.random() * 6) + 1);
    }
  };

  // Handle slider verify
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value);
    setSliderVal(val);
    if (val >= 95) {
      setIsSliderPassed(true);
      if (selectedNode === matrixNode) {
        completeVerification();
      } else {
        setChallengeMsg('Slider locked! Now click the highlighted cryptographic matrix node.');
      }
    }
  };

  const completeVerification = () => {
    const token = 'wanz_gate_auth_' + btoa(Date.now().toString()).substring(0, 16) + '_sec_verified';
    setVerifiedToken(token);
    setStage('verified');
    if (onPass) onPass();
  };

  const resetDemo = () => {
    setStage('scanning');
    setProgress(0);
    setSelectedNode(null);
    setSliderVal(0);
    setIsSliderPassed(false);
    setVerifiedToken('');
    setMatrixNode(Math.floor(Math.random() * 6) + 1);
  };

  return (
    <div className="w-full max-w-3xl mx-auto my-8">
      {/* Outer Cyber Card Frame */}
      <div className="relative rounded-2xl bg-[#090d16]/90 border border-slate-800 p-6 md:p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)] scan-container overflow-hidden">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-5 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-cyan-950/70 border border-cyan-500/40 flex items-center justify-center">
              <Shield className="w-5 h-5 text-cyan-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-white tracking-wide text-base">WANZ SHIELD GATEWAY</h3>
                <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                  PROTECTION WALL
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">Verifying connection to destination host...</p>
            </div>
          </div>

          <button
            onClick={resetDemo}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-xs font-mono text-slate-300 border border-slate-700/60 transition-all hover:text-white"
            title="Reset Security Challenge"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-400" />
            Reset Gate
          </button>
        </div>

        {/* STAGE 1: SCANNING */}
        {stage === 'scanning' && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <div className="relative mb-6">
              <div className="w-24 h-24 rounded-full border-2 border-slate-800 flex items-center justify-center relative">
                <div className="w-20 h-20 rounded-full border-2 border-dashed border-cyan-500/60 animate-spin" />
                <Lock className="w-8 h-8 text-cyan-400 absolute" />
              </div>
              <span className="absolute -bottom-2 -right-2 px-2 py-0.5 bg-cyan-950 text-cyan-400 text-[10px] font-mono border border-cyan-500/40 rounded-full">
                SHA-256
              </span>
            </div>

            <h4 className="text-lg font-bold text-white mb-2">Checking if your connection is secure</h4>
            <p className="text-xs text-slate-400 max-w-md mb-6 font-mono">
              Wanz Security Edge is inspecting your browser signature, IP reputation, and verifying network integrity...
            </p>

            {/* Progress Bar */}
            <div className="w-full max-w-md bg-slate-900 rounded-full h-2 overflow-hidden border border-slate-800 mb-4">
              <div 
                className="bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-400 h-full transition-all duration-300 shadow-[0_0_12px_rgba(0,240,255,0.8)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex items-center justify-between w-full max-w-md text-[11px] font-mono text-slate-500">
              <span>FINGERPRINT ANALYSIS</span>
              <span className="text-cyan-400">{progress}%</span>
            </div>
          </div>
        )}

        {/* STAGE 2: INTERACTIVE CAPTCHA & SECURITY CHALLENGE */}
        {stage === 'challenge' && (
          <div className="space-y-6">
            <div className="bg-slate-900/80 border border-amber-500/30 rounded-xl p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-sm font-semibold text-white">Security Verification Required</h5>
                <p className="text-xs text-slate-300 mt-0.5">
                  Wanz Shield anti-bot engine detected zero automated flags, but requires human verification to issue an Edge Pass.
                </p>
                <p className="text-[11px] text-amber-400 font-mono mt-1">{challengeMsg}</p>
              </div>
            </div>

            {/* Interactive Captcha Box */}
            <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-5 space-y-6">
              
              {/* Part A: Wanz Cryptographic Matrix */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                    Step 1: Select Key Node #{matrixNode}
                  </span>
                  <span className="text-[11px] font-mono text-cyan-400">
                    {selectedNode === matrixNode ? '✓ KEY MATCHED' : 'AWAITING SELECTION'}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3, 4, 5, 6].map((id) => (
                    <button
                      key={id}
                      onClick={() => handleNodeClick(id)}
                      className={`p-3 rounded-lg border font-mono text-xs flex flex-col items-center justify-center gap-1 transition-all ${
                        selectedNode === id
                          ? id === matrixNode
                            ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.3)]'
                            : 'bg-rose-950/80 border-rose-500 text-rose-300'
                          : id === matrixNode
                          ? 'bg-slate-900 border-cyan-500/40 text-cyan-300 hover:border-cyan-400 hover:shadow-[0_0_10px_rgba(0,240,255,0.2)]'
                          : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <Fingerprint className="w-4 h-4" />
                      <span>NODE-0{id}</span>
                      <span className="text-[9px] opacity-60">0x{id * 79}F</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Part B: Security Slider */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-emerald-400" />
                    Step 2: Drag Slider to Unlock (100%)
                  </span>
                  <span className={`text-[11px] font-mono ${isSliderPassed ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {isSliderPassed ? '✓ SLIDER LOCKED' : `${sliderVal}%`}
                  </span>
                </div>

                <div className="relative flex items-center">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderVal}
                    onChange={handleSliderChange}
                    className="w-full h-3 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyan-400 border border-slate-800"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-800/80 text-[11px] font-mono text-slate-500">
                <span>NONCE: {powNonce}</span>
                <span className="text-slate-400">WANZ CAPTCHA v2.4</span>
              </div>
            </div>
          </div>
        )}

        {/* STAGE 3: VERIFIED ACCESS GRANTED */}
        {stage === 'verified' && (
          <div className="py-8 flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.4)]">
              <ShieldCheck className="w-9 h-9 text-emerald-400" />
            </div>

            <div>
              <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold">
                ACCESS GRANTED • HUMAN VERIFIED
              </span>
              <h4 className="text-xl font-extrabold text-white mt-3">Connection Secure</h4>
              <p className="text-xs text-slate-300 font-mono mt-1">
                Wanz Shield verified client token. Redirecting to protected destination...
              </p>
            </div>

            {/* Token Badge */}
            <div className="w-full max-w-md bg-slate-950 border border-emerald-500/30 rounded-xl p-4 text-left space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                <span>VERIFIED SESSION TOKEN</span>
                <span className="text-emerald-400">VALID FOR 24H</span>
              </div>
              <div className="font-mono text-xs text-cyan-300 break-all bg-slate-900/90 p-2.5 rounded border border-slate-800">
                {verifiedToken}
              </div>
            </div>

            <button
              onClick={resetDemo}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-medium text-xs transition-all"
            >
              Test Protection Wall Again
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Telemetry Footer Info */}
        <div className="mt-6 pt-4 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-[11px] font-mono">
          <div>
            <span className="text-slate-500 block">CLIENT IP</span>
            <span className="text-slate-200 font-medium">{clientIp}</span>
          </div>
          <div>
            <span className="text-slate-500 block">RISK SCORE</span>
            <span className="text-emerald-400 font-medium">0.02 (Safe)</span>
          </div>
          <div>
            <span className="text-slate-500 block">EDGE LATENCY</span>
            <span className="text-cyan-400 font-medium">1.2 ms</span>
          </div>
          <div>
            <span className="text-slate-500 block">ENCRYPTION</span>
            <span className="text-slate-200 font-medium">TLS 1.3 / AES-256</span>
          </div>
        </div>

      </div>
    </div>
  );
}
