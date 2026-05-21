import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Shield, ArrowRightLeft, Copy, Check, Hash, RefreshCcw, Binary } from 'lucide-react';

type Mode = 'base64' | 'hex' | 'url' | 'binary';

export default function EncoderSuite() {
  const [mode, setMode] = useState<Mode>('base64');
  const [input, setInput] = useState<string>('REHAN_BHAI_HQ_VARS');
  const [output, setOutput] = useState<string>('');
  const [isEncoding, setIsEncoding] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);
  const [errorFlag, setErrorFlag] = useState<string | null>(null);

  useEffect(() => {
    handleConversion();
  }, [input, mode, isEncoding]);

  const handleConversion = () => {
    setErrorFlag(null);
    if (!input) {
      setOutput('');
      return;
    }

    try {
      if (isEncoding) {
        // ENCODINGS
        switch (mode) {
          case 'base64':
            setOutput(btoa(input));
            break;
          case 'hex':
            setOutput(
              Array.from(input)
                .map((c: string) => c.charCodeAt(0).toString(16).padStart(2, '0'))
                .join(' ')
            );
            break;
          case 'url':
            setOutput(encodeURIComponent(input));
            break;
          case 'binary':
            setOutput(
              Array.from(input)
                .map((c: string) => c.charCodeAt(0).toString(2).padStart(8, '0'))
                .join(' ')
            );
            break;
        }
      } else {
        // DECODINGS
        switch (mode) {
          case 'base64':
            try {
              setOutput(atob(input.trim()));
            } catch (e) {
              throw new Error('Invalid Base64 sequence configuration.');
            }
            break;
          case 'hex':
            const hexArray = input.trim().split(/\s+/);
            const decodedFromHex = hexArray
              .map((hexUnit) => {
                if (!/^[0-9a-fA-F]{1,2}$/.test(hexUnit)) {
                  throw new Error('Detected character outside valid Hex ranges.');
                }
                return String.fromCharCode(parseInt(hexUnit, 16));
              })
              .join('');
            setOutput(decodedFromHex);
            break;
          case 'url':
            setOutput(decodeURIComponent(input));
            break;
          case 'binary':
            const binArray = input.trim().split(/\s+/);
            const decodedFromBin = binArray
              .map((binUnit) => {
                if (!/^[01]{1,8}$/.test(binUnit)) {
                  throw new Error('Detected bits outside valid Binary strings.');
                }
                return String.fromCharCode(parseInt(binUnit, 2));
              })
              .join('');
            setOutput(decodedFromBin);
            break;
        }
      }
    } catch (err: any) {
      setErrorFlag(err.message || 'Malformed raw characters for parsing.');
      setOutput('');
    }
  };

  const handleCopy = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const swapDirection = () => {
    setIsEncoding(!isEncoding);
    setInput(output || '');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
      {/* Mode selectors */}
      <div className="lg:col-span-3 flex flex-col gap-2">
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl flex flex-col gap-2 backdrop-blur-md">
          <span className="text-xxs font-mono text-slate-400 select-none uppercase tracking-wider mb-2 font-semibold">ALGORITHM SUITE</span>
          
          <button
            onClick={() => setMode('base64')}
            className={`w-full text-left px-3 py-2.5 rounded-lg border font-mono text-xs flex items-center justify-between transition-all duration-200 ${
              mode === 'base64'
                ? 'bg-emerald-500/[0.08] border-emerald-500/40 text-emerald-300'
                : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700/60'
            }`}
          >
            <span>Base64 Cipher</span>
            <span className="text-xxs text-slate-500">RFC 4648</span>
          </button>

          <button
            onClick={() => setMode('hex')}
            className={`w-full text-left px-3 py-2.5 rounded-lg border font-mono text-xs flex items-center justify-between transition-all duration-200 ${
              mode === 'hex'
                ? 'bg-emerald-500/[0.08] border-emerald-500/40 text-emerald-300'
                : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700/60'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Hash className="w-3 h-3 text-slate-400" />
              Hexadecimal
            </span>
            <span className="text-xxs text-slate-500">Base16</span>
          </button>

          <button
            onClick={() => setMode('binary')}
            className={`w-full text-left px-3 py-2.5 rounded-lg border font-mono text-xs flex items-center justify-between transition-all duration-200 ${
              mode === 'binary'
                ? 'bg-emerald-500/[0.08] border-emerald-500/40 text-emerald-300'
                : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700/60'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Binary className="w-3.5 h-3.5 text-slate-400" />
              Raw Binary
            </span>
            <span className="text-xxs text-slate-500">Bits</span>
          </button>

          <button
            onClick={() => setMode('url')}
            className={`w-full text-left px-3 py-2.5 rounded-lg border font-mono text-xs flex items-center justify-between transition-all duration-200 ${
              mode === 'url'
                ? 'bg-emerald-500/[0.08] border-emerald-500/40 text-emerald-300'
                : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700/60'
            }`}
          >
            <span>URL Percent Escaper</span>
            <span className="text-xxs text-slate-500">UTF-8</span>
          </button>
        </div>

        {/* Directions Panel */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl backdrop-blur-md">
          <span className="text-xxs font-mono text-slate-400 select-none uppercase tracking-wider mb-2 font-semibold flex items-center gap-1.5">
            <Shield className="w-3.5 h-3.5 text-emerald-400" />
            VARS DECRYPTER
          </span>
          <div className="flex flex-col gap-1.5 mt-2">
            <div className="flex items-center justify-between bg-slate-950/70 p-2 rounded border border-slate-800">
              <span className="text-xs font-mono text-slate-300">
                DIRECTION: {isEncoding ? <span className="text-emerald-400 font-bold">ENCODE ❯</span> : <span className="text-amber-400 font-bold">DECODE ❯</span>}
              </span>
              <button
                onClick={swapDirection}
                className="p-1 rounded bg-slate-800 hover:bg-slate-700 hover:text-emerald-400 text-slate-400 transition"
                title="Swap encryption direction"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Editor Space inputs and outputs */}
      <div className="lg:col-span-9 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
          {/* Source Box */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col overflow-hidden backdrop-blur-md">
            <span className="text-xxs font-mono text-emerald-400 mb-2 uppercase select-none tracking-wider">
              {isEncoding ? 'SOURCE PLAINTEXT STRING' : `ENCODED ${mode.toUpperCase()} CHARACTERS`}
            </span>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Enter value here..."
              className="flex-1 w-full min-h-[300px] h-full p-3 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 focus:border-emerald-500/40 focus:outline-none rounded-lg text-emerald-100 placeholder-slate-600 font-mono text-sm resize-none custom-scrollbar transition-all duration-200"
            />
          </div>

          {/* Result Box */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col overflow-hidden backdrop-blur-md">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xxs font-mono text-emerald-400 uppercase select-none tracking-wider">
                {!isEncoding ? 'DECODED OUTCOME STRING' : `ENCODED ${mode.toUpperCase()} CIPHERTEXT`}
              </span>
              <button
                onClick={handleCopy}
                disabled={!!errorFlag || !output}
                className="flex items-center gap-1 px-2 py-0.5 rounded text-xxs font-mono border border-slate-800 bg-slate-950 text-slate-400 hover:text-emerald-400 hover:border-emerald-500/20 disabled:opacity-40 disabled:hover:text-slate-400 disabled:hover:border-slate-800 transition duration-200"
              >
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">COPIED</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>COPY</span>
                  </>
                )}
              </button>
            </div>

            {errorFlag ? (
              <div className="flex-1 rounded-lg bg-rose-500/[0.04] border border-rose-500/20 p-4 text-rose-400 font-mono text-xs flex flex-col gap-2 select-none">
                <div className="font-bold flex items-center gap-1.5">
                  <span>⚠️ PARSING_FAILURE</span>
                </div>
                <div className="text-xxs opacity-80 leading-relaxed">
                  The input text could not be successfully validated back with our {mode.toUpperCase()} algorithm dictionary constraint. Please edit the characters or swap directions.
                  <br />
                  <br />
                  Details: {errorFlag}
                </div>
              </div>
            ) : (
              <textarea
                readOnly
                value={output}
                placeholder="Output stream is displayed here..."
                className="flex-1 w-full min-h-[300px] h-full p-3 bg-slate-950/40 border border-slate-800/60 rounded-lg text-emerald-400/90 font-mono text-sm resize-none custom-scrollbar select-all pointer-events-auto"
              />
            )}
          </div>
        </div>

        {/* Live byte counts and analysis ticker */}
        <div className="bg-slate-950/50 border border-slate-800/80 p-3 rounded-xl flex flex-wrap gap-x-6 gap-y-2 items-center font-mono text-xxs text-slate-400">
          <div>INPUT STREAM BYTES: <span className="text-rose-400 font-bold">{new Blob([input]).size} B</span></div>
          <div className="hidden sm:block text-slate-700">|</div>
          <div>OUTPUT STREAM BYTES: <span className="text-emerald-400 font-bold">{new Blob([output]).size} B</span></div>
          <div className="hidden sm:block text-slate-700">|</div>
          <div className="flex items-center gap-1">
            <RefreshCcw className="w-3 h-3 text-emerald-500 animate-spin" />
            <span>REAL-TIME PIPELINE LIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
