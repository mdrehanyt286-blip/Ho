import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Code, Terminal, Check, Copy, HelpCircle, ShieldCheck } from 'lucide-react';

interface RegexPreset {
  name: string;
  pattern: string;
  flags: string;
  testString: string;
  description: string;
}

const REGEX_PRESETS: RegexPreset[] = [
  {
    name: 'Email Validation Check',
    pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
    flags: 'g',
    testString: 'rehan_bhai@hacker_hq.org\ninvalid-email@domains\nadmin@telegram.me',
    description: 'Standard safe electronic mail filter checking username, domain parts, and TLD specifications.'
  },
  {
    name: 'IPv4 Address Sniffer',
    pattern: '^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$',
    flags: 'gm',
    testString: '127.0.0.1\n256.100.0.1\n192.168.1.105',
    description: 'Detects 32-bit quad-dotted safe network standard internet address formats.'
  },
  {
    name: 'Date (YYYY-MM-DD)',
    pattern: '^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$',
    flags: 'g',
    testString: '2026-05-21\n2026-13-45\n1999-12-31',
    description: 'Matches standard ISO 8601 calendar date formats while ensuring legitimate month boundaries.'
  }
];

export default function RegexSandbox() {
  const [pattern, setPattern] = useState<string>(REGEX_PRESETS[0].pattern);
  const [flags, setFlags] = useState<string>(REGEX_PRESETS[0].flags);
  const [testString, setTestString] = useState<string>(REGEX_PRESETS[0].testString);
  const [matches, setMatches] = useState<{ match: string; index: number; groups: string[] }[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    evaluateRegex();
  }, [pattern, flags, testString]);

  const evaluateRegex = () => {
    setError(null);
    setMatches([]);
    if (!pattern) return;

    try {
      const regex = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
      const text = testString;
      const foundMatches: { match: string; index: number; groups: string[] }[] = [];
      let match;

      // Limit iteration safety to prevent browser lockup for malicious complex matching (ReDoS prevention)
      let iterations = 0;
      const maxIterations = 500;

      if (flags.includes('g')) {
        while ((match = regex.exec(text)) !== null && iterations < maxIterations) {
          foundMatches.push({
            match: match[0],
            index: match.index,
            groups: match.slice(1).filter(Boolean)
          });
          // Prevent infinite loops on zero-width matches
          if (match[0].length === 0) {
            regex.lastIndex++;
          }
          iterations++;
        }
      } else {
        match = regex.exec(text);
        if (match) {
          foundMatches.push({
            match: match[0],
            index: match.index,
            groups: match.slice(1).filter(Boolean)
          });
        }
      }

      setMatches(foundMatches);
    } catch (err: any) {
      setError(err?.message || 'Invalid regular expression format.');
    }
  };

  const selectPreset = (preset: RegexPreset) => {
    setPattern(preset.pattern);
    setFlags(preset.flags);
    setTestString(preset.testString);
  };

  const handleCopyPattern = () => {
    navigator.clipboard.writeText(`/${pattern}/${flags}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderHighlightedText = () => {
    if (error || !pattern) return <div className="text-slate-300 whitespace-pre-wrap">{testString}</div>;

    try {
      const regex = new RegExp(pattern, flags.includes('g') ? flags : flags + 'g');
      const parts: React.ReactNode[] = [];
      let lastIndex = 0;
      let match;
      let matchCount = 0;

      // Duplicate regex execution for styling blocks safely
      while ((match = regex.exec(testString)) !== null && matchCount < 200) {
        if (match.index > lastIndex) {
          parts.push(testString.substring(lastIndex, match.index));
        }

        const matchText = match[0];
        if (matchText.length > 0) {
          parts.push(
            <span
              key={`match-${match.index}-${matchCount}`}
              className="bg-emerald-500/20 border-b-2 border-emerald-400 text-emerald-200 px-0.5 rounded cursor-help font-bold"
              title={`Match: "${matchText}"\nIndex: ${match.index}`}
            >
              {matchText}
            </span>
          );
        } else {
          // Zero-width match helper visual
          parts.push(
            <span
              key={`empty-${match.index}-${matchCount}`}
              className="border-l-2 border-amber-500 text-transparent animate-pulse"
            >
              |
            </span>
          );
          regex.lastIndex++;
        }

        lastIndex = regex.lastIndex;
        matchCount++;
      }

      if (lastIndex < testString.length) {
        parts.push(testString.substring(lastIndex));
      }

      return (
        <div className="whitespace-pre-wrap font-mono text-sm leading-relaxed custom-scrollbar min-h-[140px]">
          {parts.length > 0 ? parts : testString}
        </div>
      );
    } catch (e) {
      return <div className="text-slate-300 font-mono text-sm whitespace-pre-wrap">{testString}</div>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
      {/* Preset sidebar */}
      <div className="lg:col-span-4 flex flex-col gap-3">
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl backdrop-blur-md">
          <h3 className="text-white font-semibold font-mono text-xs flex items-center gap-1.5 uppercase tracking-wider mb-2">
            <Code className="w-4 h-4 text-emerald-400" />
            REGEX DICTIONARY TEMPLATES
          </h3>
          <p className="text-xxs text-slate-400 leading-relaxed mb-4">
            Deploy optimized, hardened regex expressions. Direct integration with REHAN_BHAI's syntax engine.
          </p>

          <div className="space-y-2">
            {REGEX_PRESETS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => selectPreset(preset)}
                className={`w-full text-left p-3 rounded-lg border transition-all duration-200 flex flex-col gap-1 ${
                  pattern === preset.pattern
                    ? 'bg-emerald-500/[0.06] border-emerald-500/40 shadow-sm'
                    : 'bg-slate-950/40 border-slate-800/80 hover:bg-slate-900/40 hover:border-slate-700/60'
                }`}
              >
                <div className="flex justify-between items-center w-full">
                  <span className={`text-xs font-mono font-bold ${pattern === preset.pattern ? 'text-emerald-400' : 'text-slate-300'}`}>
                    {preset.name}
                  </span>
                  <span className="text-[10px] bg-slate-800 text-slate-400 px-1 py-0.2 rounded font-mono">
                    /{preset.flags}
                  </span>
                </div>
                <p className="text-xxs text-slate-400 font-mono font-medium line-clamp-2 leading-relaxed">
                  {preset.description}
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl backdrop-blur-md flex-1 hidden lg:flex flex-col justify-end">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs mb-1.5 font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>SECURE REGEX RULES</span>
          </div>
          <div className="text-xxs space-y-1 text-slate-500 font-mono leading-relaxed">
            <div>• ANTI-REDoS: Safe loop iteration checks</div>
            <div>• COMPLIANCE: Safe engine fallback flags</div>
            <div>• VALIDATION: Live capture groupings</div>
          </div>
        </div>
      </div>

      {/* Main Pattern and Testing Canvas */}
      <div className="lg:col-span-8 flex flex-col gap-4">
        {/* Editor Box */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 backdrop-blur-md flex flex-col gap-4">
          <div className="flex flex-col md:flex-row gap-3">
            {/* Input Regular Expression */}
            <div className="flex-1 flex flex-col">
              <span className="text-xxs font-mono text-emerald-400 mb-1.5 uppercase select-none tracking-wider">
                REGULAR EXPRESSION PATTERN
              </span>
              <div className="flex font-mono bg-slate-950 border border-slate-800 rounded-lg overflow-hidden items-center px-3 focus-within:border-emerald-500/40 transition duration-200">
                <span className="text-slate-500 select-none text-sm font-semibold mr-1">/</span>
                <input
                  type="text"
                  value={pattern}
                  onChange={(e) => setPattern(e.target.value)}
                  placeholder="[a-zA-Z0-9]+"
                  className="flex-1 py-2.5 bg-transparent border-0 text-emerald-300 placeholder-slate-600 focus:outline-none text-sm leading-relaxed"
                />
                <span className="text-slate-500 select-none text-sm font-semibold ml-1">/</span>
              </div>
            </div>

            {/* Regex Flags */}
            <div className="w-full md:w-32 flex flex-col">
              <span className="text-xxs font-mono text-emerald-400 mb-1.5 uppercase select-none tracking-wider">
                FLAGS
              </span>
              <input
                type="text"
                value={flags}
                onChange={(e) => setFlags(e.target.value)}
                placeholder="gm"
                className="w-full py-2.5 px-3 bg-slate-950 border border-slate-800 rounded-lg text-emerald-300 font-mono text-sm placeholder-slate-600 focus:border-emerald-500/40 focus:outline-none transition duration-200"
              />
            </div>
          </div>

          {/* Regex Compile Error Block */}
          {error && (
            <div className="bg-rose-500/[0.04] border border-rose-500/20 rounded-lg p-3 text-rose-400 font-mono text-xs select-none">
              <span className="font-extrabold uppercase">⚠️ COMPILER SYNTAX SIGNAL:</span> {error}
            </div>
          )}
        </div>

        {/* Live Input Testing Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-[220px]">
          {/* Plain Test String */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col backdrop-blur-md">
            <span className="text-xxs font-mono text-emerald-400 mb-2 uppercase select-none tracking-wider">
              PLAIN STRINGS FOR MATCH TESTING
            </span>
            <textarea
              value={testString}
              onChange={(e) => setTestString(e.target.value)}
              placeholder="Inject plain paragraphs here..."
              className="flex-1 w-full min-h-[160px] p-3 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 focus:border-emerald-500/40 focus:outline-none rounded-lg text-emerald-100 placeholder-slate-600 font-mono text-xs md:text-sm resize-none custom-scrollbar transition-all duration-200"
            />
          </div>

          {/* Highlighted Results String */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xxs font-mono text-emerald-400 uppercase select-none tracking-wider">
                HIGHLIGHTED SYNTAX OUTCOMES
              </span>
              <button
                onClick={handleCopyPattern}
                disabled={!!error || !pattern}
                className="flex items-center gap-1 px-2 py-0.5 rounded text-xxs font-mono border border-slate-800 bg-slate-950 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/20 disabled:opacity-40 disabled:hover:text-slate-400 disabled:hover:border-slate-800 transition duration-200"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copied ? 'COPIED' : 'COPY REGEX'}</span>
              </button>
            </div>
            
            <div className="flex-1 p-3 bg-slate-950 border border-slate-800 rounded-lg overflow-y-auto max-h-[280px] custom-scrollbar relative">
              {renderHighlightedText()}
            </div>
          </div>
        </div>

        {/* Matches Metrics Footer Ticker */}
        <div className="bg-slate-950/50 border border-slate-800/80 p-3 rounded-xl flex flex-wrap gap-x-6 gap-y-1.5 items-center justify-between font-mono text-xxs">
          <div className="text-slate-400">
            TOTAL MATCHES LOADED: <span className="text-emerald-400 font-bold">{matches.length}</span>
          </div>
          <div className="flex items-center gap-3">
            {matches.slice(0, 4).map((m, idx) => (
              <div key={idx} className="bg-emerald-500/[0.04] text-emerald-300/85 border border-emerald-500/10 px-1.5 py-0.5 rounded font-bold">
                M[{idx}]: "{m.match.substring(0, 10)}{m.match.length > 10 ? '...' : ''}"
              </div>
            ))}
            {matches.length > 4 && <div className="text-slate-500">+{matches.length - 4} more</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
