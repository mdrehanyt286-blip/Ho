import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Skull, Send, ShieldAlert, Zap, CodeXml, Terminal, Copy, Check, ChevronRight, RefreshCw, Cpu } from 'lucide-react';
import { CODE_TEMPLATES } from '../data';
import { ChatMessage, CodeTemplate } from '../types';

export default function AiAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "SYSTEM LOG: Node secure connection established.\nGreetings. I am REHAN_BHAI's custom AI Core at your service. Powered by Gemini 3.5-flash with unrestricted technical processing. \n\nSelect a preset template or submit any engineering issue below.",
      timestamp: new Date().toLocaleTimeString()
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [currentPreset, setCurrentPreset] = useState<string>('hacker-chat');
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleCopy = (text: string, blockId: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(blockId);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSendMessage = async (customPrompt?: string, systemInst?: string) => {
    const promptToSend = customPrompt || input.trim();
    if (!promptToSend) return;

    if (!customPrompt) {
      setInput('');
    }

    const userMsgId = Math.random().toString();
    const newUserMessage: ChatMessage = {
      id: userMsgId,
      role: 'user',
      content: promptToSend,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setLoading(true);

    try {
      const activeSystemInstruction = systemInst || 
        CODE_TEMPLATES.find(p => p.id === currentPreset)?.systemInstruction || 
        "You are an expert AI software engineer, ready to answer questions directly under REHAN_BHAI's hacking terminal.";

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptToSend,
          systemInstruction: activeSystemInstruction
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Server error occurred.');
      }

      const data = await response.json();
      const assistantMsgId = Math.random().toString();
      const newAssistantMessage: ChatMessage = {
        id: assistantMsgId,
        role: 'assistant',
        content: data.text || 'No response returned from the AI model.',
        timestamp: new Date().toLocaleTimeString()
      };

      setMessages(prev => [...prev, newAssistantMessage]);
    } catch (err: any) {
      const errorMsgId = Math.random().toString();
      setMessages(prev => [...prev, {
        id: errorMsgId,
        role: 'assistant',
        content: `⚠️ ERROR: REHAN_BHAI API terminal failed to route request:\n\n${err?.message || 'Connection refused.'}`,
        timestamp: new Date().toLocaleTimeString()
      }]);
    } finally {
      setLoading(false);
    }
  };

  // Helper to parse text into elegant paragraphs and copyable code blocks
  const renderMessageContent = (content: string, msgId: string) => {
    const parts: React.ReactNode[] = [];
    const blockRegex = /```(\w+)?\n([\s\S]*?)```/g;
    
    let lastIndex = 0;
    let match;
    let index = 0;

    while ((match = blockRegex.exec(content)) !== null) {
      // Add text before the code block
      if (match.index > lastIndex) {
        const textSegment = content.substring(lastIndex, match.index);
        parts.push(
          <p key={`text-${msgId}-${index}`} className="whitespace-pre-wrap leading-relaxed mb-4 text-emerald-50 text-sm md:text-base">
            {textSegment}
          </p>
        );
      }

      const language = match[1] || 'code';
      const codeValue = match[2];
      const blockId = `${msgId}-block-${index}`;

      parts.push(
        <div key={`code-${blockId}`} className="relative border border-slate-700/50 rounded-lg overflow-hidden bg-slate-950/80 mb-5 shadow-xl font-mono text-xs md:text-sm">
          <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
            <span className="text-slate-400 capitalize flex items-center gap-1.5 font-medium">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              {language}
            </span>
            <button
              onClick={() => handleCopy(codeValue, blockId)}
              className="flex items-center gap-1.5 px-2 py-1 text-xs text-slate-400 hover:text-emerald-400 hover:bg-slate-800 rounded transition-all duration-200"
            >
              {copiedId === blockId ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
          <pre className="p-4 overflow-x-auto text-emerald-300 custom-scrollbar whitespace-pre">
            <code>{codeValue}</code>
          </pre>
        </div>
      );

      lastIndex = blockRegex.lastIndex;
      index++;
    }

    // Add remaining text
    if (lastIndex < content.length) {
      const remainingText = content.substring(lastIndex);
      parts.push(
        <p key={`text-${msgId}-last`} className="whitespace-pre-wrap leading-relaxed text-emerald-50 text-sm md:text-base">
          {remainingText}
        </p>
      );
    }

    return parts;
  };

  const getPresetIcon = (iconName: string) => {
    switch (iconName) {
      case 'Skull': return <Skull className="w-4 h-4 text-emerald-400" />;
      case 'ShieldAlert': return <ShieldAlert className="w-4 h-4 text-rose-400" />;
      case 'Zap': return <Zap className="w-4 h-4 text-amber-400" />;
      case 'CodeXml': return <CodeXml className="w-4 h-4 text-cyan-400" />;
      default: return <Cpu className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900/40 rounded-xl border border-emerald-500/10 overflow-hidden backdrop-blur-md">
      {/* Header Info */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 border-b border-emerald-500/10 bg-slate-900/60">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded bg-emerald-500/10 border border-emerald-500/20">
            <Cpu className="w-5 h-5 text-emerald-400 animate-pulse" />
          </div>
          <div>
            <h3 className="text-sm font-semibold tracking-wide text-white font-mono">REHAN_BHAI SECURITY AI CORE</h3>
            <p className="text-xxs text-slate-400 font-mono">MODEL: gemini-3.5-flash // TARGET_PORT: 3000</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs text-emerald-400 font-mono">DIRECT INTEGRATION ACTIVE</span>
        </div>
      </div>

      {/* Preset Templates */}
      <div className="p-3 border-b border-emerald-500/10 bg-slate-950/20 flex flex-wrap gap-2 items-center">
        <span className="text-slate-400 text-xs font-mono select-none mr-1">PRESETS:</span>
        {CODE_TEMPLATES.map((preset) => (
          <button
            key={preset.id}
            onClick={() => {
              setCurrentPreset(preset.id);
              setInput(preset.prompt);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono transition-all duration-200 border ${
              currentPreset === preset.id
                ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 shadow-sm shadow-emerald-500/5'
                : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
          >
            {getPresetIcon(preset.icon)}
            {preset.name}
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 custom-scrollbar bg-slate-950/25">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex flex-col max-w-[85%] ${
                msg.role === 'user' ? 'ml-auto items-end' : 'mr-auto items-start'
              }`}
            >
              <div className="flex items-center gap-1.5 mb-1 select-none text-xxs font-mono text-slate-400">
                <span>{msg.role === 'user' ? 'YOU@DEV' : 'REHAN_BHAI@AI'}</span>
                <span>•</span>
                <span>{msg.timestamp}</span>
              </div>
              <div
                className={`p-4 rounded-xl border relative shadow-md transition-all duration-300 ${
                  msg.role === 'user'
                    ? 'bg-emerald-500/[0.08] hover:bg-emerald-500/[0.12] border-emerald-500/20 text-emerald-100 rounded-tr-none'
                    : 'bg-slate-900/90 hover:bg-slate-900 border-slate-800 text-slate-200 rounded-tl-none'
                }`}
              >
                {renderMessageContent(msg.content, msg.id)}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex flex-col items-start max-w-[80%]">
            <div className="flex items-center gap-1.5 mb-1 text-xxs font-mono text-emerald-500">
              <span className="animate-pulse">REHAN_BHAI@AI</span>
              <span>•</span>
              <span className="flex items-center gap-1"><RefreshCw className="w-2.5 h-2.5 animate-spin" /> EXECUTING MODEL INSTRUCTIONS...</span>
            </div>
            <div className="p-4 rounded-xl border bg-slate-900/50 border-slate-800 rounded-tl-none flex items-center gap-3">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce"></span>
              </div>
              <span className="text-xs font-mono text-slate-400">Analyzing syntax & structuring exploit payloads...</span>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-3 border-t border-emerald-500/10 bg-slate-900/60 flex gap-2">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSendMessage();
            }
          }}
          placeholder="Ask a technical coding or security question... (Press Enter to execute)"
          className="flex-1 h-12 md:h-14 px-3 py-2 bg-slate-950/80 hover:bg-slate-950 border border-slate-800 focus:border-emerald-500/40 focus:outline-none rounded-lg text-emerald-100 placeholder-slate-500 font-mono text-xs md:text-sm resize-none transition-all duration-200 custom-scrollbar"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={loading || !input.trim()}
          className="flex flex-col items-center justify-center gap-1 px-4 bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-bold rounded-lg transition-all duration-200 shadow-lg shadow-emerald-500/10 shrink-0"
        >
          <Send className="w-4 h-4" />
          <span className="text-[9px] font-mono tracking-wider font-extrabold uppercase">RUN</span>
        </button>
      </div>
    </div>
  );
}
