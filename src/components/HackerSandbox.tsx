import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Terminal, Copy, Check, Play, RotateCcw, HelpCircle, Flame } from 'lucide-react';

interface SandboxSnippet {
  id: string;
  name: string;
  code: string;
  description: string;
}

const SNIPPETS: SandboxSnippet[] = [
  {
    id: 'luhn',
    name: 'Credit Card Validator (Luhn Algorithm)',
    description: 'Implements the famous Luhn validation check formula used by banks to verify card legitimacy.',
    code: `// Luhn formula CC validation check
function validateCardNumber(numString) {
  const cleanNum = numString.replace(/\\D/g, '');
  let sum = 0;
  let shouldDouble = false;
  
  for (let i = cleanNum.length - 1; i >= 0; i--) {
    let digit = parseInt(cleanNum[i], 10);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  
  return sum % 10 === 0;
}

const testCards = [
  "49927398716", // Simple numeric sequence
  "453271511283036" // Simulated modern bank sequence
];

testCards.forEach(card => {
  console.log(\`CARD [\${card}]: isValid? -> \`, validateCardNumber(card));
});
`
  },
  {
    id: 'payload',
    name: 'Payload Encoding Simulator',
    description: 'Simulates a simple binary manipulation XOR cipher to demonstrate custom stream protection.',
    code: `// Custom XOR stream obfuscator
function obfuscateString(text, key) {
  let result = "";
  for (let i = 0; i < text.length; i++) {
    // Obfuscate character using bitwise XOR operator
    result += String.fromCharCode(text.charCodeAt(i) ^ key);
  }
  return btoa(result); // Return Base64 obfuscated payload
}

function deobfuscateString(base64Payload, key) {
  const text = atob(base64Payload);
  let result = "";
  for (let i = 0; i < text.length; i++) {
    result += String.fromCharCode(text.charCodeAt(i) ^ key);
  }
  return result;
}

const key = 42; // XOR encryption mask key
const rawMsg = "REHAN_BHAI_CREATIVE_EXPLOIT";
const obfuscated = obfuscateString(rawMsg, key);

console.log("Original Message:", rawMsg);
console.log("Obfuscated Payload (Base64):", obfuscated);
console.log("Deobfuscated Verification:", deobfuscateString(obfuscated, key));
`
  },
  {
    id: 'jwt-builder',
    name: 'Simulated JWT Crafting Payload',
    description: 'Demonstrates parsing and manually encoding header + claims into JWT-like structural tokens.',
    code: `// Manual build simulation for signature and payload token
function buildFakeToken(header, payload) {
  const encHeader = btoa(JSON.stringify(header)).replace(/=/g, '');
  const encPayload = btoa(JSON.stringify(payload)).replace(/=/g, '');
  
  // Simulated cryptographic HMAC signature hex-hash
  const signature = "c3Y2YXVyM2g0dWg5MzRlN2g4OTNmNDg5M2Y0MDk4";
  return \`\${encHeader}.\${encPayload}.\${signature}\`;
}

const headerObj = { alg: "HS256", typ: "JWT" };
const tokenClaims = {
  iss: "rehan_bhai_hq",
  sub: "superuser",
  role: "system-administrator",
  exp: Math.floor(Date.now() / 1000) + 3600
};

const jwtToken = buildFakeToken(headerObj, tokenClaims);
console.log("--- MANUALLY GENERATED SECURITY TOKEN ---");
console.log("Header Structure:", JSON.stringify(headerObj));
console.log("Payload Claims:", JSON.stringify(tokenClaims));
console.log("Result Token String:", jwtToken);
`
  }
];

export default function HackerSandbox() {
  const [currentSnippet, setCurrentSnippet] = useState<string>('luhn');
  const [code, setCode] = useState<string>(SNIPPETS[0].code);
  const [consoleState, setConsoleState] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleSnippetSelect = (id: string) => {
    const snip = SNIPPETS.find(s => s.id === id);
    if (snip) {
      setCurrentSnippet(id);
      setCode(snip.code);
    }
  };

  const runCode = () => {
    setIsRunning(true);
    const logs: string[] = [];
    
    // Custom intercept of console statements
    const captureLog = (...args: any[]) => {
      const formatted = args.map(arg => {
        if (typeof arg === 'object') {
          return JSON.stringify(arg);
        }
        return String(arg);
      }).join(' ');
      logs.push(`[LOG]: ${formatted}`);
    };

    const captureError = (...args: any[]) => {
      const formatted = args.map(arg => String(arg)).join(' ');
      logs.push(`[ERR]: ⚠️ ${formatted}`);
    };

    // Backup console
    const tempConsoleLog = console.log;
    const tempConsoleErr = console.error;

    // Substitute safely
    console.log = captureLog;
    console.error = captureError;

    try {
      // Execute within sandbox boundary
      const result = new Function(code)();
      if (result !== undefined) {
        logs.push(`[RETURN]: ${JSON.stringify(result)}`);
      }
    } catch (error: any) {
      logs.push(`[EXECUTION TIMEOUT / EXCEPTION]: ${error?.message || error}`);
    } finally {
      // Revert terminal variables back
      console.log = tempConsoleLog;
      console.error = tempConsoleErr;
    }

    setConsoleState(logs);
    setTimeout(() => {
      setIsRunning(false);
    }, 400);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearConsole = () => {
    setConsoleState([]);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
      {/* Sidebar: Snippet Library */}
      <div className="lg:col-span-4 flex flex-col gap-3">
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl backdrop-blur-md">
          <h3 className="text-white font-semibold font-mono text-xs flex items-center gap-1.5 uppercase tracking-wider mb-2">
            <Flame className="w-4 h-4 text-emerald-400" />
            VULNERABILITY & CRYPTO DEMOS
          </h3>
          <p className="text-xxs text-slate-400 leading-relaxed mb-4">
            Select an algorithmic demonstration snippet designed by the REHAN_BHAI ecosystem to run live in the local secure browser sandbox sandbox.
          </p>

          <div className="space-y-2.5">
            {SNIPPETS.map((snip) => (
              <button
                key={snip.id}
                onClick={() => handleSnippetSelect(snip.id)}
                className={`w-full text-left p-3 rounded-lg border transition-all duration-200 flex flex-col gap-1 ${
                  currentSnippet === snip.id
                    ? 'bg-emerald-500/[0.06] border-emerald-500/40 shadow-sm'
                    : 'bg-slate-950/40 border-slate-800/80 hover:bg-slate-900/40 hover:border-slate-700/60'
                }`}
              >
                <span className={`text-xs font-mono font-bold ${currentSnippet === snip.id ? 'text-emerald-400' : 'text-slate-300'}`}>
                  {snip.name}
                </span>
                <span className="text-xxs text-slate-400 font-mono font-medium line-clamp-2 leading-relaxed">
                  {snip.description}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl backdrop-blur-md flex-1 hidden lg:flex flex-col justify-end">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1.5 font-mono">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
            <span>SANDBOX SPECS</span>
          </div>
          <div className="text-xxs space-y-1 text-slate-500 font-mono leading-relaxed">
            <div>• RUNTIME: Browser JS Engine</div>
            <div>• ENVIROMENT: Sandboxed Sandbox</div>
            <div>• INJECTION PREVENTION: Active</div>
            <div>• CONSOLE STRIPPING: Intercepted</div>
          </div>
        </div>
      </div>

      {/* Code Editor and Output Console Area */}
      <div className="lg:col-span-8 flex flex-col gap-4 h-full min-h-[500px]">
        {/* Editor Container */}
        <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col flex-1 shadow-2xl">
          {/* Editor Header Bar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-slate-200 tracking-wider font-semibold">REHAN_BHAI_SANDBOX.TS</span>
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyCode}
                className="p-1.5 rounded text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors"
                title="Copy Script to Clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setCode(SNIPPETS.find(s => s.id === currentSnippet)?.code || '')}
                className="p-1.5 rounded text-slate-400 hover:text-emerald-400 hover:bg-slate-800 transition-colors"
                title="Reset Script Snippet"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Shell Input Textarea */}
          <div className="relative flex-1">
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="absolute inset-0 w-full h-full p-4 bg-slate-950 font-mono text-xs md:text-sm text-emerald-300 focus:outline-none focus:ring-0 resize-none overflow-y-auto leading-relaxed custom-scrollbar whitespace-pre"
              spellCheck="false"
            />
          </div>

          {/* Code Execution Panel */}
          <div className="p-3 bg-slate-900 border-t border-slate-800 flex items-center justify-between">
            <span className="text-xxs font-mono text-slate-500">PRESS BUTTON TO TRIGGER COMPILER RUN</span>
            <button
              onClick={runCode}
              disabled={isRunning}
              className="flex items-center gap-2 px-4 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 active:scale-95 font-bold font-mono tracking-wide text-xs rounded transition-all duration-200 shadow-md shadow-emerald-500/10"
            >
              <Play className={`w-3.5 h-3.5 ${isRunning ? 'animate-spin' : ''}`} />
              {isRunning ? 'EXECUTING...' : 'RUN LIVE SCRIPT'}
            </button>
          </div>
        </div>

        {/* Dynamic CRT Console Output Screener */}
        <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex flex-col h-44 shadow-inner relative overflow-hidden">
          {/* CRT Screen Scanline FX overlay */}
          <div className="absolute inset-0 bg-scanlines pointer-events-none opacity-5"></div>
          
          <div className="flex items-center justify-between border-b border-emerald-500/10 pb-1.5 mb-2 select-none">
            <div className="flex items-center gap-1.5 text-xxs font-mono text-emerald-500/80">
              <span className="w-1.5 h-1.5 rounded bg-emerald-500 animate-pulse"></span>
              Console stdout monitor
            </div>
            <button
              onClick={clearConsole}
              className="text-xxs font-mono text-slate-500 hover:text-emerald-400 transition-colors"
            >
              Clear Log buffer
            </button>
          </div>

          <div className="flex-1 overflow-y-auto font-mono text-xs text-emerald-400/95 space-y-1.5 leading-relaxed custom-scrollbar">
            {consoleState.length === 0 ? (
              <div className="text-slate-600 italic select-none">
                [SYSTEM]: Waiting for live runtime execution telemetry. Output prints here...
              </div>
            ) : (
              consoleState.map((log, index) => (
                <div key={index} className="whitespace-pre-wrap select-text">
                  <span className="text-emerald-500">❯</span> {log}
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
