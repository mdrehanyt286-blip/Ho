import React, { useState, useEffect } from 'react';
import { 
  Skull, 
  Terminal, 
  Cpu, 
  ShieldAlert, 
  Globe, 
  Settings, 
  Key, 
  Check, 
  Code,
  Lock,
  Binary,
  ShieldCheck,
  Zap
} from 'lucide-react';
import AiAssistant from './components/AiAssistant';
import HackerSandbox from './components/HackerSandbox';
import EncoderSuite from './components/EncoderSuite';
import RegexSandbox from './components/RegexSandbox';
import JsonJwt from './components/JsonJwt';
import CreatorHub from './components/CreatorHub';
import { ActiveTab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('ai-assistant');
  const [localTime, setLocalTime] = useState<string>('');
  const [systemAlert, setSystemAlert] = useState<string>('SYS_INTEGRITY_VERIFIED_SECURE');

  useEffect(() => {
    // Live update dynamic dashboard clock ticker in UTC / ISO
    const timer = setInterval(() => {
      const now = new Date();
      setLocalTime(now.toUTCString().replace('GMT', 'UTC'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'ai-assistant':
        return <AiAssistant />;
      case 'sandbox':
        return <HackerSandbox />;
      case 'encoder':
        return <EncoderSuite />;
      case 'regex':
        return <RegexSandbox />;
      case 'json-jwt':
        return <JsonJwt />;
      case 'creator-hub':
        return <CreatorHub />;
      default:
        return <AiAssistant />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col relative font-sans overflow-x-hidden antialiased">
      {/* Absolute Neon Grid Backdrops to elevate look */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-25"></div>
      
      {/* Top Header Controls bar */}
      <header className="border-b border-emerald-500/10 bg-slate-900/40 backdrop-blur-md sticky top-0 z-40 select-none">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Identity */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg shadow-sm shadow-emerald-500/5 cursor-pointer hover:border-emerald-500/40 transition duration-300">
              <Skull className="w-6 h-6 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-black tracking-[0.1em] text-white font-mono uppercase">REHAN_BHAI DEVSTATION</h1>
                <span className="text-[10px] bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 font-mono px-1.5 py-0.2 rounded font-black tracking-wide">V2.4</span>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">SECURE MULTI-UTILITY CODER TELEMETRY ENGINE</p>
            </div>
          </div>

          {/* Time & Telemetry status block */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xxs font-mono text-slate-400">
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span>TIME: <span className="text-emerald-400">{localTime || 'SYNCHRONIZING...'}</span></span>
            </div>
            <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg">
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>SSL_GATEWAY: <span className="text-cyan-400">CONNECT_OK</span></span>
            </div>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 flex flex-col gap-6">
        
        {/* Navigation Selector Bar */}
        <div className="bg-slate-900/20 border border-slate-850 p-2 rounded-xl flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 backdrop-blur-md">
          {/* Left Navigation Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'ai-assistant', label: 'AI CODER CORE', icon: <Cpu className="w-3.5 h-3.5" /> },
              { id: 'sandbox', label: 'LIVE SANDBOX', icon: <Terminal className="w-3.5 h-3.5" /> },
              { id: 'encoder', label: 'CRYPT CODER', icon: <Binary className="w-3.5 h-3.5" /> },
              { id: 'regex', label: 'REGEX SHIELD', icon: <Code className="w-3.5 h-3.5" /> },
              { id: 'json-jwt', label: 'JWT INSPECT', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
              { id: 'creator-hub', label: 'CREATOR HUB', icon: <Skull className="w-3.5 h-3.5" /> },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as ActiveTab)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-lg font-mono text-xxs tracking-wider font-extrabold transition-all duration-300 border uppercase select-none ${
                  activeTab === tab.id
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-black shadow-lg shadow-emerald-500/10'
                    : 'bg-slate-900/50 border-slate-850 text-slate-400 hover:text-slate-100 hover:bg-slate-900 hover:border-slate-800'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
          </div>

          {/* Right Status Info */}
          <div className="font-mono text-xxs px-3 py-2 bg-slate-900/50 rounded-lg flex items-center justify-between gap-4 border border-slate-850 md:max-w-xs shrink-0 select-none">
            <span className="text-slate-500 font-bold uppercase">SEC_SIGNAL:</span>
            <div className="flex items-center gap-1.5 text-emerald-400 font-extrabold uppercase">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>{systemAlert}</span>
            </div>
          </div>
        </div>

        {/* Dynamic Component Area */}
        <section className="flex-1 min-h-[500px]">
          {renderActiveComponent()}
        </section>

      </main>

      {/* Clean Footer with precise telemetry signals */}
      <footer className="border-t border-slate-900 bg-slate-950/80 py-4 mt-auto select-none">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] font-mono text-slate-550 text-slate-500">
          <div className="flex items-center gap-1.5">
            <span>© 2026 REHAN_BHAI CODER HUB. ALL SECURITY PAYLOADS MONITORED SECURELY.</span>
          </div>
          <div className="flex items-center gap-3">
            <span>PLATFORM: Google Cloud Run Container</span>
            <span>•</span>
            <span className="hover:text-emerald-400 cursor-pointer"><a href="https://t.me/CHAT_VIP123" target="_blank" rel="noreferrer">TELEGRAM: @CHAT_VIP123</a></span>
          </div>
        </div>
      </footer>
    </div>
  );
}
