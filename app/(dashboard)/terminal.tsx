'use client';

import { useState, useEffect } from 'react';
import { Copy, Check } from 'lucide-react';

export function Terminal() {
  const [terminalStep, setTerminalStep] = useState(0);
  const [copied, setCopied] = useState(false);
  const terminalSteps = [
    'git clone https://github.com/irfantanvir91-oss/orbit',
    'pnpm install',
    'pnpm db:setup',
    'pnpm db:migrate',
    'pnpm db:seed',
    'pnpm dev'
  ];

  useEffect(() => {
    const timer = setTimeout(() => {
      setTerminalStep((prev) =>
        prev < terminalSteps.length - 1 ? prev + 1 : prev
      );
    }, 550);

    return () => clearTimeout(timer);
  }, [terminalStep]);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(terminalSteps.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#071c25] font-mono text-sm text-white shadow-2xl shadow-black/30">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex space-x-2">
          <div className="h-3 w-3 rounded-full bg-red-400/80"></div>
          <div className="h-3 w-3 rounded-full bg-amber-400/80"></div>
          <div className="h-3 w-3 rounded-full bg-emerald-400/80"></div>
        </div>
        <span className="text-[11px] tracking-widest text-teal-200/50">ORBIT · TERMINAL</span>
        <button
          onClick={copyToClipboard}
          className="text-teal-200/60 transition-colors hover:text-white"
          aria-label="Copy to clipboard"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
      <div className="p-5 space-y-2.5">
        {terminalSteps.map((step, index) => (
          <div
            key={index}
            className={`${index > terminalStep ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
          >
            <span className="text-amber-400">$</span> {step}
          </div>
        ))}
      </div>
    </div>
  );
}
