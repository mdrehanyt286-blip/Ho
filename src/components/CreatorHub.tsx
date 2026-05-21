import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Skull, Send, Chrome, Terminal, Shield, Cpu, ExternalLink, HelpCircle, ArrowRight, Zap } from 'lucide-react';

interface CreatorHubProps {
  onForceUnlock?: () => void;
}

export default function CreatorHub({ onForceUnlock }: CreatorHubProps) {
  const [terminalCmd, setTerminalCmd] = useState('');
  const [terminalLog, setTerminalLog] = useState<string[]>([
    'SYSTEM SYSTEM INITIALIZED ON HOST FOR DEV ENGINE',
    'TYPE HELP FOR LIST OF PERMITTED CONSOLE SHIELDS',
    'GREETINGS FROM THE SYSTEM DEVELOPERS AT REHAN_BHAI_HQ'
  ]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = terminalCmd.trim().toLowerCase();
    if (!cmd) return;

    let response = '';
    switch (cmd) {
      case 'help':
        response = 'PERMITTED CONSOLE LIST:\n  - help: Shows list of active flags\n  - whoami: Active shell identity\n  - status: Core security check\n  - ping: Run diagnostic signal response\n  - telegram: Show the links directly\n  - unlock: Force premium bypass unseal';
        break;
      case 'whoami':
        response = 'Current User: REHAN_BHAI@DEVSTATION_ROOT\nAccess Tier: Level-13 CyberSec Specialist';
        break;
      case 'status':
        response = 'TELEMETRY SHIELDS ACTIVE\n  - CPU: NOMINAL (22.5%)\n  - PERSISTENCE: LOCALSTORAGE\n  - SSL GATEWAY: ACTIVE // PORT 3000';
        break;
      case 'ping':
        response = '64 bytes from rehan_bhai_hq (127.0.0.1): icmp_seq=1 ttl=64 time=0.04 ms';
        break;
      case 'telegram':
        response = 'CREATOR DEVELOPER REGISTRY:\n  - TELEGRAM: @CHAT_VIP123\n  - CHANNEL: https://t.me/+0LNMXAsx_ac4OWE1\nJoin us on deep science modules.';
        break;
      case 'unlock':
        if (onForceUnlock) {
          onForceUnlock();
          response = 'UNLOCKED_BYPASS_SUCCESSFULLY: Software has been fully unlocked. Welcome to elite clearance level.';
        } else {
          response = 'Bypass unseal function is already engaged.';
        }
        break;
      default:
        response = `bash: command not found: "${cmd}". Input 'help' to review guidelines.`;
    }

    setTerminalLog(prev => [...prev, `❯ ${terminalCmd}`, response]);
    setTerminalCmd('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
      {/* Bio Information card container */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="bg-slate-900/60 border border-slate-850 p-6 rounded-xl backdrop-blur-md flex flex-col justify-between relative overflow-hidden h-full">
          {/* Watermark scan block logo */}
          <div className="absolute top-0 right-0 p-8 opacity-5 text-white pointer-events-none select-none">
            <Skull className="w-48 h-48" />
          </div>

          <div className="flex flex-col gap-4 select-none">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/15 border border-emerald-500/20 rounded-lg">
                <Skull className="w-8 h-8 text-emerald-400 animate-pulse" />
              </div>
              <div>
                <h2 className="text-white font-extrabold tracking-wider font-mono text-base md:text-lg">REHAN_BHAI</h2>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                  <span className="text-xxs font-mono text-emerald-400 font-bold">SYSTEM OWNER & DEVELOPER</span>
                </div>
              </div>
            </div>

            <p className="text-xs font-mono text-slate-350 leading-relaxed mt-2 text-emerald-50/80">
              Unfiltered cyber architect specializing in web systems exploration, custom security decodators, JWT bypass analysis, and high-impact developer sandboxes. 
            </p>

            <div className="space-y-2 mt-4 font-mono text-xxs border-l-2 border-emerald-500/20 pl-4 py-2">
              <div className="flex justify-between items-center bg-slate-950/20 p-1.5 rounded border border-slate-850">
                <span className="text-slate-400 font-bold">CREATOR NAME:</span>
                <span className="text-emerald-400 font-extrabold">REHAN_BHAI</span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/20 p-1.5 rounded border border-slate-850">
                <span className="text-slate-400 font-bold">TELEGRAM USER:</span>
                <span className="text-emerald-400 font-extrabold hover:underline">
                  <a href="https://t.me/CHAT_VIP123" target="_blank" rel="noreferrer" className="flex items-center gap-1">@CHAT_VIP123 <ExternalLink className="w-2.5 h-2.5" /></a>
                </span>
              </div>
              <div className="flex justify-between items-center bg-slate-950/20 p-1.5 rounded border border-slate-850">
                <span className="text-slate-400 font-bold">XOR REGISTER:</span>
                <span className="text-rose-400 font-extrabold hover:underline">
                  <a href="https://t.me/+0LNMXAsx_ac4OWE1" target="_blank" rel="noreferrer" className="flex items-center gap-1">@CHAT_VIP123 <ExternalLink className="w-2.5 h-2.5" /></a>
                </span>
              </div>
            </div>
          </div>

          {/* Social connections buttons */}
          <div className="flex flex-col gap-2 mt-6">
            <a
              href="https://t.me/CHAT_VIP123"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between pointer-events-auto cursor-pointer p-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-mono font-bold tracking-wide rounded-lg transition duration-200"
            >
              <span className="flex items-center gap-1 px-1">CONTACT TELEGRAM AT @CHAT_VIP123</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            
            <a
              href="https://t.me/+0LNMXAsx_ac4OWE1"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between p-3 border border-emerald-500/20 hover:border-emerald-500/40 bg-slate-950 text-emerald-400 text-xs font-mono font-bold tracking-wide rounded-lg transition duration-200"
            >
              <span>JOIN OFFICIAL DEV TELEGRAM CHANNEL</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      {/* Cyber diagnostics terminal console simulation */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        <div className="bg-slate-950 border border-slate-850 rounded-xl overflow-hidden flex flex-col flex-1 shadow-2xl h-full min-h-[380px]">
          {/* Top terminal headers */}
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 border-b border-slate-850 select-none">
            <Terminal className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span className="text-xs font-mono text-slate-200 tracking-wider font-semibold">REHAN_BHAI@ROOT_SHELL: ~</span>
          </div>

          {/* Logs feed scrolling */}
          <div className="flex-1 p-4 overflow-y-auto space-y-1.5 font-mono text-xs text-emerald-400/90 custom-scrollbar bg-slate-950/75 max-h-[320px] lg:max-h-[380px]">
            {terminalLog.map((log, idx) => (
              <div key={idx} className="whitespace-pre-wrap leading-relaxed select-text">
                {log.startsWith('❯') ? (
                  <span className="text-emerald-400 font-extrabold">{log}</span>
                ) : (
                  <span className="text-emerald-300 opacity-90">{log}</span>
                )}
              </div>
            ))}
          </div>

          {/* Bottom command submission prompt */}
          <form onSubmit={handleCommand} className="p-3 bg-slate-900 border-t border-slate-850 flex gap-2">
            <span className="text-emerald-400 font-extrabold font-mono select-none flex items-center">❯</span>
            <input
              type="text"
              value={terminalCmd}
              onChange={(e) => setTerminalCmd(e.target.value)}
              placeholder="Inject custom terminal signal (help, status, whoami, telegram, ping)..."
              className="flex-1 px-2 py-1.5 bg-slate-950 hover:bg-slate-950 border border-slate-800 text-emerald-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/30 rounded font-mono text-xs transition duration-200"
            />
            <button
              type="submit"
              className="px-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-mono text-xs rounded transition duration-200"
            >
              EXECUTE
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
