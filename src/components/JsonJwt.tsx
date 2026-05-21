import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShieldAlert, Cpu, Terminal, Copy, Check, Eye, HelpCircle, HardDrive } from 'lucide-react';

export default function JsonJwt() {
  const [token, setToken] = useState<string>('');
  const [headerPayload, setHeaderPayload] = useState<any>(null);
  const [payloadClaims, setPayloadClaims] = useState<any>(null);
  const [signature, setSignature] = useState<string>('');
  const [errorFlag, setErrorFlag] = useState<string | null>(null);
  
  const [copiedHeader, setCopiedHeader] = useState(false);
  const [copiedPayload, setCopiedPayload] = useState(false);

  // Initialize with a cool simulated JWT for direct interaction
  useEffect(() => {
    const dummyHeader = { alg: "HS256", typ: "JWT", kid: "rehan_bhai_key_v1" };
    const dummyPayload = {
      iss: "https://telegram.me/REHAN_BHAI",
      sub: "797595749574",
      user: "REHAN_BHAI",
      role: "root-level-hacker",
      scope: ["write:exploits", "read:configurations", "bypass:firewalls"],
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 86400
    };
    
    const encHeader = btoa(JSON.stringify(dummyHeader)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    const encPayload = btoa(JSON.stringify(dummyPayload)).replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    const mockSig = "h6m8u_XOR_rehan_bhai_signature_93o4h8gf098eg";
    
    setToken(`${encHeader}.${encPayload}.${mockSig}`);
  }, []);

  useEffect(() => {
    parseJwt();
  }, [token]);

  const parseJwt = () => {
    setErrorFlag(null);
    setHeaderPayload(null);
    setPayloadClaims(null);
    setSignature('');

    if (!token) return;

    try {
      const parts = token.trim().split('.');
      if (parts.length !== 3) {
        throw new Error('JWT must consist of three Base64URL-encoded components separated by dots.');
      }

      const [encHeader, encPayload, sigPart] = parts;

      // Safe Base64URL Decodations
      const decodeBase64Url = (str: string) => {
        try {
          let base64 = str.replace(/-/g, '+').replace(/_/g, '/');
          while (base64.length % 4) {
            base64 += '=';
          }
          return JSON.parse(decodeURIComponent(escape(atob(base64))));
        } catch (e) {
          throw new Error('Malformed URL base-64 string components.');
        }
      };

      const headerObj = decodeBase64Url(encHeader);
      const payloadObj = decodeBase64Url(encPayload);

      setHeaderPayload(headerObj);
      setPayloadClaims(payloadObj);
      setSignature(sigPart);
    } catch (err: any) {
      setErrorFlag(err?.message || 'Invalid JWT structure format.');
    }
  };

  const handleCopy = (data: any, setCopiedState: (v: boolean) => void) => {
    if (!data) return;
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopiedState(true);
    setTimeout(() => setCopiedState(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 h-full">
      {/* Left Input panel */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl backdrop-blur-md flex flex-col flex-1 h-full">
          <div className="flex items-center gap-1.5 text-xs text-white font-mono font-bold uppercase select-none mb-2">
            <Cpu className="w-4 h-4 text-emerald-400 animate-pulse" />
            TOKEN INSPECT ENTRY POINT
          </div>
          <p className="text-xxs text-slate-400 font-mono mb-4 leading-relaxed">
            Paste an encoded JSON Web Token (JWT) string below. We will instantly decode and unpack its claims.
          </p>

          <textarea
            value={token}
            onChange={(e) => setToken(e.target.value)}
            placeholder="paste.jwt.token.here"
            className="flex-1 w-full p-4 bg-slate-950 font-mono text-xs text-emerald-300 border border-slate-800 focus:border-emerald-500/40 focus:outline-none rounded-lg resize-none custom-scrollbar transition-all duration-200 leading-relaxed max-h-[360px] lg:max-h-none"
          />

          {errorFlag && (
            <div className="mt-3 bg-rose-500/[0.04] border border-rose-500/20 p-3 rounded-lg text-rose-400 font-mono text-xxs">
              <span className="font-extrabold uppercase">⚠️ TOKEN_DECODE_FAULT: </span>
              {errorFlag}
            </div>
          )}
        </div>
      </div>

      {/* Right Output panels */}
      <div className="lg:col-span-7 flex flex-col gap-4">
        {/* Token Header Structure decodations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 flex-1">
          {/* Decoded Header */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col backdrop-blur-md">
            <div className="flex items-center justify-between mb-2 select-none">
              <span className="text-xxs font-mono text-emerald-400 uppercase tracking-wider font-extrabold flex items-center gap-1">
                <Terminal className="w-3 h-3 text-red-500" />
                HEADER (ALGORITHM & KEY ID)
              </span>
              {headerPayload && (
                <button
                  onClick={() => handleCopy(headerPayload, setCopiedHeader)}
                  className="p-1 rounded bg-slate-950 border border-slate-800 hover:text-emerald-400 text-slate-400 transition"
                  title="Copy Header JSON"
                >
                  {copiedHeader ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              )}
            </div>

            <div className="flex-1 min-h-[140px] p-3 bg-slate-950/80 border border-slate-800 rounded-lg overflow-y-auto max-h-[220px] custom-scrollbar">
              {headerPayload ? (
                <pre className="text-red-400 font-mono text-xs leading-relaxed">
                  <code>{JSON.stringify(headerPayload, null, 2)}</code>
                </pre>
              ) : (
                <div className="text-slate-600 text-xxs italic font-mono select-none">
                  Waiting for authentic header components...
                </div>
              )}
            </div>
          </div>

          {/* Decoded Claims Payload */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-4 flex flex-col backdrop-blur-md">
            <div className="flex items-center justify-between mb-2 select-none">
              <span className="text-xxs font-mono text-emerald-400 uppercase tracking-wider font-extrabold flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-cyan-400" />
                PAYLOAD (CLAIMS & METRICS)
              </span>
              {payloadClaims && (
                <button
                  onClick={() => handleCopy(payloadClaims, setCopiedPayload)}
                  className="p-1 rounded bg-slate-950 border border-slate-800 hover:text-emerald-400 text-slate-400 transition"
                  title="Copy Payload Claims JSON"
                >
                  {copiedPayload ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                </button>
              )}
            </div>

            <div className="flex-1 min-h-[140px] p-3 bg-slate-950/80 border border-slate-800 rounded-lg overflow-y-auto max-h-[220px] custom-scrollbar">
              {payloadClaims ? (
                <pre className="text-cyan-400 font-mono text-xs leading-relaxed">
                  <code>{JSON.stringify(payloadClaims, null, 2)}</code>
                </pre>
              ) : (
                <div className="text-slate-600 text-xxs italic font-mono select-none">
                  Waiting for validated token claims stream...
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Cryptographic Signature Check layout */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl backdrop-blur-md flex flex-col">
          <span className="text-xxs font-mono text-emerald-400 uppercase tracking-wider font-extrabold select-none mb-2">
            CRYPTOGRAPHIC TOKEN SIGNATURE
          </span>
          <div className="bg-slate-950 border border-slate-800/80 rounded-lg p-3 overflow-x-auto custom-scrollbar">
            {signature ? (
              <pre className="text-emerald-500 font-mono text-xs truncate">
                <code>{`HMACSHA256(\n  base64UrlEncode(header) + "." +\n  base64UrlEncode(payload),\n  "${signature}"\n)`}</code>
              </pre>
            ) : (
              <div className="text-slate-600 text-xxs italic font-mono select-none">
                Waiting for signature extraction verify...
              </div>
            )}
          </div>
        </div>

        {/* Informational Security Alert Banner */}
        <div className="bg-slate-950/20 border border-emerald-500/10 p-3 rounded-xl flex items-center gap-3">
          <div className="p-1.5 rounded bg-emerald-500/10 border border-emerald-500/20">
            <ShieldAlert className="w-4 h-4 text-emerald-400 animate-pulse" />
          </div>
          <div className="text-xxs font-mono leading-relaxed text-slate-400">
            <span className="text-emerald-400 font-bold block">SECURE JWT VERIFICATION KEYNOTE</span>
            Always verify signature structures on secure backends before mapping payloads. Claims can be read directly by anyone who captures the stream URL!
          </div>
        </div>
      </div>
    </div>
  );
}
