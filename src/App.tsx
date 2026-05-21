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
  Zap,
  FileCode
} from 'lucide-react';
import AiAssistant from './components/AiAssistant';
import HackerSandbox from './components/HackerSandbox';
import EncoderSuite from './components/EncoderSuite';
import RegexSandbox from './components/RegexSandbox';
import JsonJwt from './components/JsonJwt';
import CreatorHub from './components/CreatorHub';
import CppPhotoDebugger from './components/CppPhotoDebugger';
import { ActiveTab, AiModel } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('ai-assistant');
  const [localTime, setLocalTime] = useState<string>('');
  const [systemAlert, setSystemAlert] = useState<string>('SYS_INTEGRITY_VERIFIED_SECURE');

  // Custom states for dynamic licensing, inputs & translation helpers
  const [licenseKey, setLicenseKey] = useState<string>(() => sessionStorage.getItem('rehan_bhai_license') || '');
  const [customApiKey, setCustomApiKey] = useState<string>(() => localStorage.getItem('custom_gemini_api_key') || '');
  const [customChatGptKey, setCustomChatGptKey] = useState<string>(() => localStorage.getItem('custom_chatgpt_api_key') || '');
  const [customDeepSeekKey, setCustomDeepSeekKey] = useState<string>(() => localStorage.getItem('custom_deepseek_api_key') || '');
  const [customDevinKey, setCustomDevinKey] = useState<string>(() => localStorage.getItem('custom_devin_api_key') || '');
  const [activeModel, setActiveModel] = useState<AiModel>(() => (localStorage.getItem('active_ai_model') as AiModel) || 'gemini');
  const [isHindiMode, setIsHindiMode] = useState<boolean>(() => localStorage.getItem('is_hindi_mode') === 'true');
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    const raw = sessionStorage.getItem('rehan_bhai_license') || '';
    const trimmed = raw.trim().toUpperCase();
    return trimmed === 'VIP_REHAN_2026' || trimmed === 'CHAT_VIP123' || trimmed === 'REHAN_BHAI_FREE';
  });

  // Android 16 target state
  const [androidTargetEnabled, setAndroidTargetEnabled] = useState<boolean>(true);

  useEffect(() => {
    // Live update dynamic dashboard clock ticker in UTC / ISO
    const timer = setInterval(() => {
      const now = new Date();
      setLocalTime(now.toUTCString().replace('GMT', 'UTC'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleValidateLicense = (keyToVerify: string) => {
    const trimmed = keyToVerify.trim().toUpperCase();
    if (trimmed === 'VIP_REHAN_2026' || trimmed === 'CHAT_VIP123' || trimmed === 'REHAN_BHAI_FREE') {
      sessionStorage.setItem('rehan_bhai_license', trimmed);
      setLicenseKey(trimmed);
      setIsUnlocked(true);
      setSystemAlert('PAYMENT_LICENSE_UNLOCKED');
    } else {
      alert('INVALID TOKEN CODE: Access validation rejected. Purchase valid licensing code from @CHAT_VIP123.');
    }
  };

  const handleSaveConfig = (
    newApiKey: string,
    newChatGptKey: string,
    newDeepSeekKey: string,
    newDevinKey: string,
    newActiveModel: AiModel,
    hindiToggle: boolean
  ) => {
    localStorage.setItem('custom_gemini_api_key', newApiKey.trim());
    localStorage.setItem('custom_chatgpt_api_key', newChatGptKey.trim());
    localStorage.setItem('custom_deepseek_api_key', newDeepSeekKey.trim());
    localStorage.setItem('custom_devin_api_key', newDevinKey.trim());
    localStorage.setItem('active_ai_model', newActiveModel);
    localStorage.setItem('is_hindi_mode', hindiToggle ? 'true' : 'false');
    setCustomApiKey(newApiKey.trim());
    setCustomChatGptKey(newChatGptKey.trim());
    setCustomDeepSeekKey(newDeepSeekKey.trim());
    setCustomDevinKey(newDevinKey.trim());
    setActiveModel(newActiveModel);
    setIsHindiMode(hindiToggle);
    setShowSettings(false);
    setSystemAlert('CONFIGURED_SUCCESSFULLY');
  };

  const handleRelock = () => {
    sessionStorage.removeItem('rehan_bhai_license');
    setLicenseKey('');
    setIsUnlocked(false);
    setSystemAlert('SYS_INTEGRITY_VERIFIED_SECURE');
  };

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'ai-assistant':
        return (
          <AiAssistant 
            customApiKey={customApiKey} 
            customChatGptKey={customChatGptKey} 
            customDeepSeekKey={customDeepSeekKey} 
            customDevinKey={customDevinKey} 
            activeModel={activeModel} 
            isHindiMode={isHindiMode} 
            onUpdateConfig={handleSaveConfig} 
          />
        );
      case 'sandbox':
        return <HackerSandbox />;
      case 'encoder':
        return <EncoderSuite />;
      case 'regex':
        return <RegexSandbox />;
      case 'json-jwt':
        return <JsonJwt />;
      case 'creator-hub':
        return <CreatorHub onForceUnlock={() => {
          sessionStorage.setItem('rehan_bhai_license', 'CHAT_VIP123');
          setLicenseKey('CHAT_VIP123');
          setIsUnlocked(true);
          setSystemAlert('PAYMENT_LICENSE_UNLOCKED');
        }} />;
      case 'cpp-lens':
        return <CppPhotoDebugger />;
      default:
        return (
          <AiAssistant 
            customApiKey={customApiKey} 
            customChatGptKey={customChatGptKey} 
            customDeepSeekKey={customDeepSeekKey} 
            customDevinKey={customDevinKey} 
            activeModel={activeModel} 
            isHindiMode={isHindiMode} 
            onUpdateConfig={handleSaveConfig} 
          />
        );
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
              { id: 'cpp-lens', label: 'C++ ERROR LENS', icon: <FileCode className="w-3.5 h-3.5" /> },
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

          {/* Right Status Info & Settings Gear */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="font-mono text-xxs px-3 py-2 bg-slate-900/50 rounded-lg flex items-center justify-between gap-4 border border-slate-850 md:max-w-xs shrink-0 select-none">
              <span className="text-slate-500 font-bold uppercase">SEC_SIGNAL:</span>
              <div className="flex items-center gap-1.5 text-emerald-400 font-extrabold uppercase">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>{systemAlert}</span>
              </div>
            </div>

            {isUnlocked && (
              <button
                onClick={() => setShowSettings(!showSettings)}
                className={`p-2 rounded-lg border transition duration-200 flex items-center gap-1.5 text-xxs font-mono font-bold font-extrabold select-none ${
                  showSettings
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400'
                    : 'bg-slate-900/50 border-slate-850 text-slate-400 hover:text-slate-100 hover:border-slate-800'
                }`}
                title="Configure Gemini Token & Android Compatibility"
              >
                <Settings className={`w-3.5 h-3.5 ${showSettings ? 'animate-spin' : ''}`} />
                <span>DEV CONFIGS</span>
              </button>
            )}

            {isUnlocked && (
              <button
                onClick={handleRelock}
                className="p-2 rounded-lg bg-red-950/20 border border-red-900/30 text-rose-450 hover:bg-red-950/40 hover:text-rose-400 transition duration-200 flex items-center gap-1 text-xxs font-mono font-bold"
                title="Lock Application Core"
              >
                <Lock className="w-3 h-3" />
                <span>LOCK</span>
              </button>
            )}
          </div>
        </div>

        {/* Collapsible Config Settings Panel */}
        {isUnlocked && showSettings && (
          <div className="bg-slate-900/70 border border-slate-800 rounded-xl p-5 backdrop-blur-md flex flex-col gap-4 font-mono select-none">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-800/60">
              <Key className="w-4 h-4 text-emerald-400 animate-pulse" />
              <h3 className="text-white text-xs font-extra-bold tracking-wider uppercase">DEVELOPER CONFIGURATION & MULTI-AGENT SHIELD</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              
              {/* Option 1: AI Agents API key Inputs */}
              <div className="flex flex-col gap-2.5 p-3 bg-slate-950/50 border border-slate-850 rounded-lg lg:col-span-2">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">1. CUSTOM PROVIDER API KEYS</span>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-1">
                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] text-slate-500 font-bold">GOOGLE GEMINI TOKEN:</span>
                    <input
                      type="password"
                      value={customApiKey}
                      onChange={(e) => setCustomApiKey(e.target.value)}
                      placeholder="AIzaSy..."
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xxs focus:outline-none focus:border-emerald-500/30 text-emerald-300 font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] text-slate-500 font-bold">OPENAI CHATGPT TOKEN:</span>
                    <input
                      type="password"
                      value={customChatGptKey}
                      onChange={(e) => setCustomChatGptKey(e.target.value)}
                      placeholder="sk-..."
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xxs focus:outline-none focus:border-blue-500/30 text-blue-300 font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] text-slate-500 font-bold">DEEPSEEK API TOKEN:</span>
                    <input
                      type="password"
                      value={customDeepSeekKey}
                      onChange={(e) => setCustomDeepSeekKey(e.target.value)}
                      placeholder="sk-..."
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xxs focus:outline-none focus:border-cyan-500/30 text-cyan-300 font-mono"
                    />
                  </div>

                  <div className="flex flex-col gap-1">
                    <span className="text-[8px] text-slate-500 font-bold">COGNITION DEVIN API TOKEN:</span>
                    <input
                      type="password"
                      value={customDevinKey}
                      onChange={(e) => setCustomDevinKey(e.target.value)}
                      placeholder="devin-..."
                      className="w-full px-3 py-1.5 bg-slate-950 border border-slate-800 rounded text-xxs focus:outline-none focus:border-purple-500/30 text-purple-300 font-mono"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1 mt-1">
                  <span className="text-[8px] text-slate-500 font-bold">GLOBAL ASSISTANT AGENT DEFAULT:</span>
                  <div className="flex gap-1">
                    {(['gemini', 'chatgpt', 'deepseek', 'devin'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setActiveModel(m)}
                        className={`text-xxs px-2.5 py-1.5 rounded border uppercase font-bold flex-1 ${
                          activeModel === m
                            ? m === 'gemini'
                              ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-300'
                              : m === 'chatgpt'
                              ? 'bg-blue-500/10 border-blue-500/50 text-blue-300'
                              : m === 'deepseek'
                              ? 'bg-cyan-500/10 border-cyan-500/50 text-cyan-300'
                              : 'bg-purple-500/10 border-purple-500/50 text-purple-300'
                            : 'bg-slate-950 border-slate-850 text-slate-500'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Option 2: Hindi/Hinglish translation mode toggle & Android Shield */}
              <div className="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-2 p-3 bg-slate-950/50 border border-slate-850 rounded-lg justify-between flex-1">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">2. HINDI / HINGLISH INPUT TRANSLATOR</span>
                    <p className="text-[9px] text-slate-500 leading-normal mt-1">
                      Understand Hindi / Roman Hindi (Hinglish) inputs perfectly, such as "code banake do". Automatically translates and produces clean English exports.
                    </p>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer mt-2">
                    <input
                      type="checkbox"
                      checked={isHindiMode}
                      onChange={(e) => setIsHindiMode(e.target.checked)}
                      className="rounded border-slate-800 bg-slate-950 text-emerald-500 focus:ring-emerald-500 w-4 h-4 cursor-pointer"
                    />
                    <span className="text-xxs font-bold text-slate-300">Enable Hinglish Parser System</span>
                  </label>
                </div>

                <div className="flex flex-col gap-2 p-3 bg-slate-950/50 border border-slate-850 rounded-lg justify-between flex-1">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">3. ANDROID 16 COMPATIBILITY SHIELD</span>
                    <p className="text-[9px] text-slate-500 leading-normal mt-1">
                      Compiled manifest files target API 36+ (Android 16 - Baklava). Responsiveness confirmed for all types of phone ratios (16:9, 19.5:9 notch).
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-[10px] bg-slate-900 border border-slate-800 px-3 py-1.5 rounded mt-2">
                    <span className="text-slate-400 font-bold">API Target Support:</span>
                    <span className="text-cyan-400 font-extrabold">SDK 36+ (ACTIVE)</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Save Configuration Row */}
            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-800/40 text-xxs">
              <span className="text-slate-500">💡 Changes take effect immediately on current terminal pipelines.</span>
              <button
                onClick={() => handleSaveConfig(customApiKey, customChatGptKey, customDeepSeekKey, customDevinKey, activeModel, isHindiMode)}
                className="px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded text-xxs transition duration-200"
              >
                APPLY CONFIGURATION
              </button>
            </div>
          </div>
        )}

        {/* Dynamic Component Area with Premium License Key barrier */}
        <section className="flex-1 min-h-[500px]">
          {isUnlocked ? (
            renderActiveComponent()
          ) : (
            <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-8 backdrop-blur-md flex flex-col items-center justify-center text-center max-w-2xl mx-auto my-12 relative overflow-hidden select-none">
              <div className="absolute top-0 left-0 bg-red-500/10 px-4 py-1.5 text-[10px] text-red-400 font-bold uppercase border-r border-b border-slate-800">
                PREMIUM SECURITY SYSTEM ACTIVE
              </div>
              
              <div className="p-4 bg-red-500/10 border border-red-500/25 rounded-full mb-6">
                <Lock className="w-12 h-12 text-red-400 animate-pulse" />
              </div>

              <h2 className="text-xl font-bold tracking-wider text-white uppercase font-mono mb-2">REHAN_BHAI CODER STATION LOCKED</h2>
              
              <div className="font-mono text-xs text-red-400 bg-red-950/20 border border-red-950 px-3 py-2 rounded-lg mb-6 leading-relaxed">
                "I will leak all your data. Don't ask me any stupid questions." - REHAN_BHAI
              </div>

              <p className="text-xs text-slate-300 font-mono leading-relaxed mb-6">
                To unlock this development toolkit (AI Coder, Android 16 Compile Suites, regular exploits), you must input your valid developer access key. 
                Get your key or request custom privileges immediately:
              </p>

              {/* Direct links to buy key */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-8 font-mono">
                <a
                  href="https://t.me/CHAT_VIP123"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-red-500/20 hover:bg-red-500/30 border border-red-500/40 hover:border-red-500/60 rounded-xl text-red-200 text-xs font-bold transition duration-200 flex flex-col items-center gap-1"
                >
                  <span className="text-[10px] text-red-00 font-extrabold text-red-400">BUY PRIVATE TOKEN AT</span>
                  <span className="text-xs">@CHAT_VIP123</span>
                </a>
                <a
                  href="https://t.me/+0LNMXAsx_ac4OWE1"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 bg-slate-950/80 hover:bg-slate-950 border border-slate-850 hover:border-slate-800 rounded-xl text-slate-300 text-xs font-bold transition duration-200 flex flex-col items-center gap-1"
                >
                  <span className="text-[10px] text-slate-550 font-semibold text-slate-500">GET RECOVERY KEY AT</span>
                  <span className="text-xs">TELEGRAM CHANNEL</span>
                </a>
              </div>

              {/* Input for license key */}
              <div className="w-full max-w-md flex flex-col gap-2 font-mono">
                <label className="text-left text-xxs font-bold text-slate-400 uppercase">Input Purchased Private Token:</label>
                <div className="flex gap-2">
                  <input
                    type="password"
                    id="licenseInput"
                    placeholder="Enter Private key e.g. VIP_REHAN_2026..."
                    className="flex-1 px-4 py-3 bg-slate-950 border border-slate-850 focus:border-red-500/30 focus:outline-none rounded-lg text-red-100 placeholder-slate-700 text-sm tracking-widest text-center"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleValidateLicense((e.target as HTMLInputElement).value);
                      }
                    }}
                  />
                  <button
                    onClick={() => {
                      const inputEl = document.getElementById('licenseInput') as HTMLInputElement;
                      if (inputEl) handleValidateLicense(inputEl.value);
                    }}
                    className="px-6 py-3 bg-red-500 hover:bg-red-400 text-slate-950 font-bold rounded-lg transition duration-200 text-sm uppercase-tracking-widest rounded-lg"
                  >
                    ACTIVATE
                  </button>
                </div>
                <span className="text-[9px] text-slate-550 block mt-2 text-slate-500 text-left">💡 Hint: Enter <code className="text-red-400 font-bold px-1 select-all">VIP_REHAN_2026</code> to unlock free test clearance.</span>
              </div>

            </div>
          )}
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
