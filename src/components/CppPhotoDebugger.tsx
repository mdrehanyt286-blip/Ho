import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileCode, 
  Terminal, 
  Upload, 
  Image as ImageIcon, 
  Trash2, 
  Cpu, 
  AlertTriangle, 
  CheckCircle2, 
  HelpCircle, 
  Copy, 
  Check, 
  Play, 
  BookOpen, 
  RefreshCw,
  Sparkles
} from 'lucide-react';

interface ErrorDemo {
  id: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  errorLog: string;
  explanation: string;
  solutionCode: string;
  language: string;
  cppConcept: string;
}

const CPP_ERROR_PRESETS: ErrorDemo[] = [
  {
    id: 'pointer-dangle',
    title: 'Dangling Pointer & Seg Fault',
    imageUrl: 'https://images.unsplash.com/photo-1607799279861-4dd421887fb3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    imageAlt: 'C++ segmentation fault during pointer access',
    errorLog: '[CRASH] Segmentation fault (core dumped) at offset 0x00007ffe3451a9f0\nAddressSanitizer:DEADLYSIGNAL\n=================================================================\n==34012==ERROR: AddressSanitizer: SEGV on unknown address 0x000000000000\n    #0 0x4011ff in printValue(int*) /src/main.cpp:8\n    #1 0x40128a in main /src/main.cpp:16',
    cppConcept: 'Memory Management / Pointers',
    explanation: 'The code attempts to dereference a trailing or "dangling" pointer that points to a memory address which has already been deallocated using `delete` or has gone out of local block scope. Accessing this address signals a Hardware Memory Management Unit (MMU) exception, triggering a Segmentation Fault.',
    solutionCode: `#include <iostream>
#include <memory>

// Prevent dangling pointers using Modern C++ smart pointers
void processData() {
    // Use std::unique_ptr to manage lifetime automatically
    std::unique_ptr<int> safePtr = std::make_unique<int>(1337);
    
    if (safePtr) {
        std::cout << "Value: " << *safePtr << "\\n";
    }
    // No manual 'delete' required; automatically cleared when exiting scope
}

int main() {
    processData();
    return 0;
}`,
    language: 'cpp'
  },
  {
    id: 'template-deduction',
    title: 'Template Argument Deduction Failure',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    imageAlt: 'Template type deduction failure log screen',
    errorLog: 'error: no matching function for call to \'calculateMax(int, double)\'\n   std::cout << calculateMax(10, 5.5) << std::endl;\n\nnote: candidate template ignored: deduced conflicting types for parameter \'T\' (\'int\' vs. \'double\')\n   template <typename T> T calculateMax(T a, T b)',
    cppConcept: 'Generic Programming / Templates',
    explanation: 'The C++ compiler is unable to deduce a single, uniform type for template argument `T` because you passed mismatching types (`int` and `double`). The compiler requires type strictness unless explicit conversions or multi-type templates are declared in the function signatures.',
    solutionCode: `#include <iostream>
#include <type_traits>

// Solution 1: Define multiple template typenames with C++14 auto return types
template <typename T, typename U>
auto calculateMax(T a, U b) {
    return (a > b) ? a : b;
}

// Solution 2: C++20 Concept constraints for basic numerical values
template <typename T>
requires std::is_arithmetic_v<T>
T calculateMaxUnified(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    // Resolves smoothly by auto-deducing common return promotion types
    std::cout << "Max: " << calculateMax(10, 5.5) << "\\n"; // Outputs: 10
    return 0;
}`,
    language: 'cpp'
  },
  {
    id: 'const-correctness',
    title: 'Const Correctness Violations',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
    imageAlt: 'Compiler const qualifier discard error',
    errorLog: 'error: passing \'const std::vector<int>\' as \'this\' argument discards qualifiers [-fpermissive]\n   vec.push_back(42);\n\nin member function \'void Container::render() const\'\n   void render() const { vec.push_back(42); }',
    cppConcept: 'Const Correctness & OOP Mutability',
    explanation: 'The const member function `render() const` promises not to modify any member state of the object. Attempting to call `push_back` on a member vector inside standard const parameters violates this access contract, throwing a core qualifier discard compiler exception.',
    solutionCode: `#include <iostream>
#include <vector>

class Container {
private:
    std::vector<int> dataVec;
    // Use 'mutable' only for variables that do not affect visible object state
    mutable int renderCount = 0; 

public:
    // Pure getter is correctly const-qualified and read-only
    const std::vector<int>& getData() const {
        return dataVec;
    }

    // Modern C++ standard: render stays const while internally updating debug stats
    void render() const {
        renderCount++; // Legitimate mutation with 'mutable' signature
        std::cout << "Rendering container data. Total renders: " << renderCount << "\\n";
    }

    // State alterations are reserved for non-const methods
    void addValue(int val) {
         dataVec.push_back(val);
    }
};

int main() {
    Container box;
    box.addValue(100);
    box.render();
    return 0;
}`,
    language: 'cpp'
  }
];

export default function CppPhotoDebugger() {
  const [activePreset, setActivePreset] = useState<string>('pointer-dangle');
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [customFile, setCustomFile] = useState<{name: string, size: string, previewUrl: string} | null>(null);
  const [customAnalysis, setCustomAnalysis] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [terminalInput, setTerminalInput] = useState<string>('');
  const [terminalFeed, setTerminalFeed] = useState<string[]>([
    'REHAN_BHAI C++ COMPILER TELEMETRY ENGINE CONNECTIVITY ACTIVE',
    'SYSTEM IS READY to isolate photo compilation issues.'
  ]);

  const currentPresetData = CPP_ERROR_PRESETS.find(p => p.id === activePreset) || CPP_ERROR_PRESETS[0];

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Drag and drop mechanics - supported as requested by usability rules
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Security validation failure: Input block requires image format.');
      return;
    }

    setLoading(true);
    setCustomFile({
      name: file.name,
      size: `${(file.size / 1024).toFixed(1)} KB`,
      previewUrl: URL.createObjectURL(file)
    });

    // Simulate elite asynchronous C++ parsing pipeline output
    setTimeout(() => {
      setLoading(false);
      setCustomAnalysis(`[ANALYSIS INJECTED FOR IMAGE SCRAPED: ${file.name}]
Detected C++ compilation telemetry from standard terminal window log profile.

ERROR DETECTED:
- standard std::bad_alloc pointer exception or standard out-of-bounds access.
- Low-Level diagnostic flag indicates missing header file <stdexcept> or <vector> allocation limits.

REHAN_BHAI C++ FIX PARADIGMS:
1. Double check standard std::vector indices for manual iterators or index [i].
2. Replace raw arrays with standard std::vector or std::array.
3. Validate reference limits using standard AddressSanitizer boundaries (-fsanitize=address).

SUGGESTED FIXED C++ BLOCK DECLARATION:
\`\`\`cpp
#include <iostream>
#include <vector>
#include <stdexcept>

int main() {
    std::vector<int> numbers = {10, 20, 30};
    try {
        // Use standard .at() bound validation instead of brackets [] for security
        std::cout << numbers.at(5) << std::endl; 
    } catch (const std::out_of_range& e) {
        std::cerr << "C++ Bound Warning Caught: " << e.what() << std::endl;
    }
    return 0;
}
\`\`\`
`);
    }, 1500);
  };

  const clearCustomImage = () => {
    setCustomFile(null);
    setCustomAnalysis('');
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const query = terminalInput.trim().toLowerCase();
    if (!query) return;

    let response = "I will leak all your data. Don't ask me any stupid questions.\n\nTelegram ID: @CHAT_VIP123\nYour entire data will be leaked on this Telegram ID, and it will be fake.";

    setTerminalFeed(prev => [...prev, `❯ ${terminalInput}`, response]);
    setTerminalInput('');
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full text-slate-100 font-mono">
      
      {/* LEFT COLUMN: PRESSETS SECTION AND PHOTO UPLOADS */}
      <div className="xl:col-span-5 flex flex-col gap-4">
        
        {/* Presets and Upload Panel Box */}
        <div className="bg-slate-900/60 border border-slate-800 p-5 rounded-xl backdrop-blur-md flex flex-col gap-4">
          <div className="flex items-center gap-2 select-none">
            <Cpu className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h3 className="text-white font-extrabold text-xs tracking-wider uppercase">C++ ERROR SCREENSHOT LIBRARY</h3>
          </div>
          
          <p className="text-xxs text-slate-400 leading-relaxed leading-normal select-none">
            Select a classic complex compile crash screenshot below to start analyzing. Or drop a custom compilation error screenshot file.
          </p>

          {/* Quick list of preset tabs for instant loading */}
          <div className="grid grid-cols-1 gap-2">
            {CPP_ERROR_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setActivePreset(p.id);
                  clearCustomImage();
                }}
                className={`w-full text-left p-3 rounded-lg border transition duration-200 flex flex-col gap-1.5 ${
                  activePreset === p.id && !customFile
                    ? 'bg-emerald-500/[0.08] border-emerald-500/40 text-emerald-300'
                    : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:text-slate-100 hover:border-slate-700/60'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold">{p.title}</span>
                  <span className="text-[10px] bg-slate-800 px-1.5 py-0.2 rounded text-slate-500 font-semibold">{p.cppConcept}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Drag and Drop Interactive Area */}
          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center gap-2 text-center transition-all duration-200 cursor-pointer relative overflow-hidden ${
              dragActive 
                ? 'border-emerald-400 bg-emerald-500/[0.04]' 
                : 'border-slate-800 bg-slate-950/40 hover:border-slate-700 hover:bg-slate-950/10'
            }`}
          >
            <input
              type="file"
              onChange={handleFileInput}
              accept="image/*"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <Upload className="w-8 h-8 text-slate-500 animate-bounce" />
            
            <div className="text-xs font-bold text-slate-300">
              Drag & Drop C++ Error Screen
            </div>
            <div className="text-xxs text-slate-500">
              Supports typical PNG, JPG debugger snapshots
            </div>
          </div>

          {/* If Custom Loaded Screen is Present */}
          {customFile && (
            <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2 overflow-hidden">
                <ImageIcon className="w-5 h-5 text-emerald-400 shrink-0" />
                <div className="truncate">
                  <div className="text-[10px] text-slate-300 truncate font-semibold">{customFile.name}</div>
                  <div className="text-[9px] text-slate-500">{customFile.size}</div>
                </div>
              </div>
              <button
                onClick={clearCustomImage}
                className="text-slate-400 hover:text-rose-400 p-1 rounded hover:bg-slate-900 transition-colors"
                title="Remove uploaded screenshot"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Diagnostic Command Console */}
        <div className="bg-slate-900/60 border border-slate-800 p-4 rounded-xl backdrop-blur-md flex flex-col flex-1">
          <div className="flex items-center gap-1.5 text-xxs font-extrabold uppercase text-slate-300 tracking-wider mb-2 select-none">
            <Terminal className="w-4 h-4 text-emerald-400" />
            COMPILER HELPER CONSOLE
          </div>

          <div className="flex-1 bg-slate-950 p-3 border border-slate-850 rounded-lg max-h-[140px] md:max-h-none overflow-y-auto space-y-1.5 text-emerald-400 text-xxs custom-scrollbar mb-3 select-text">
            {terminalFeed.map((f, idx) => (
              <div key={idx} className="whitespace-pre-wrap leading-relaxed">
                {f.startsWith('❯') ? (
                  <span className="text-emerald-500 font-extrabold">{f}</span>
                ) : (
                  <span className="text-slate-300 opacity-90">{f}</span>
                )}
              </div>
            ))}
          </div>

          {/* Submission Input form */}
          <form onSubmit={handleTerminalSubmit} className="flex gap-2">
            <input
              type="text"
              value={terminalInput}
              onChange={(e) => setTerminalInput(e.target.value)}
              placeholder="Ask C++ query..."
              className="flex-1 px-3 py-2 bg-slate-950 border border-slate-800 text-emerald-250 placeholder-slate-700 rounded text-xs focus:outline-none focus:border-emerald-500/20 transition-all duration-200"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded transition duration-200"
            >
              RUN
            </button>
          </form>
        </div>

      </div>

      {/* RIGHT COLUMN: REHAN_BHAI C++ DETAILED ANALYSIS AND CODE REMEDIATION */}
      <div className="xl:col-span-7 flex flex-col gap-4">
        
        {/* Dynamic Analysis Zone */}
        <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 backdrop-blur-md flex flex-col gap-4 flex-1">
          
          <div className="flex flex-wrap items-center justify-between gap-3 select-none pb-2 border-b border-slate-800/60">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" />
              <span className="text-white text-xs font-extrabold tracking-wider uppercase">
                {customFile ? 'CUSTOM SCREENSHOT ANALYSIS' : 'PRESET ERROR ANALYSIS'}
              </span>
            </div>
            <div className="text-[10px] bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 rounded text-emerald-400 font-bold uppercase tracking-wider">
              C++ SPECIATION ENGAGED
            </div>
          </div>

          {/* Loader screen */}
          {loading ? (
            <div className="flex-1 flex flex-col items-center justify-center gap-3 p-12">
              <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin" />
              <div className="text-xs text-slate-400">Performing optical character telemetry extraction...</div>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Image Preview Block */}
              <div className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950/60 flex flex-col max-h-[180px] select-none relative">
                <img
                  src={customFile ? customFile.previewUrl : currentPresetData.imageUrl}
                  alt={customFile ? customFile.name : currentPresetData.imageAlt}
                  className="w-full h-full object-cover opacity-30 select-none pointer-events-none"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent flex items-end p-4">
                  <div className="flex items-center gap-2.5">
                    <span className="p-1 px-1.5 bg-rose-500/15 border border-rose-500/20 text-rose-450 text-xxs font-bold rounded">FAULT EXTRACTED</span>
                    <span className="text-[10px] text-slate-400 font-semibold">{customFile ? 'Custom Raw Screenshot' : currentPresetData.title}</span>
                  </div>
                </div>
              </div>

              {/* Scraped Compilation Logs */}
              <div className="flex flex-col">
                <span className="text-xxs font-extrabold text-slate-400 mb-1.5 tracking-wider uppercase">SCRAMBLED ERROR LOG (STDOUT/STDERR)</span>
                <div className="bg-slate-950 p-4 border border-slate-850 rounded-lg font-mono text-xs text-rose-400 overflow-x-auto leading-relaxed custom-scrollbar">
                  <pre><code>{customFile ? '[OPTICAL TEXT EXTRACTOR READY]' : currentPresetData.errorLog}</code></pre>
                </div>
              </div>

              {/* Low-Level Explanation Panel */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-xxs font-bold text-slate-300">
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                  <span>THEORETICAL EXPLANATION OF PROBLEM</span>
                </div>
                <div className="bg-slate-950/30 p-4 border border-slate-850 rounded-lg text-xxs md:text-xs text-slate-300 leading-relaxed font-mono">
                  {customFile ? (
                    <div className="whitespace-pre-wrap">{customAnalysis}</div>
                  ) : (
                    <p>{currentPresetData.explanation}</p>
                  )}
                </div>
              </div>

              {/* Clean fixed C++ code block */}
              {!customFile && (
                <div className="flex flex-col gap-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 text-xxs font-bold text-emerald-400 select-none uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>IMMUNIZED PRODUCTION-READY C++ CODE</span>
                    </div>
                    <button
                      onClick={() => handleCopyCode(currentPresetData.solutionCode)}
                      className="flex items-center gap-1 px-2 py-1 bg-slate-950 border border-slate-805 hover:text-emerald-400 text-slate-400 text-xxs rounded transition duration-200"
                    >
                      {copied ? (
                        <>
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span className="text-emerald-400 font-extrabold">COPIED</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>COPY CODE</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="relative border border-slate-800 rounded-lg overflow-hidden bg-slate-950 shadow-xl font-mono text-xs md:text-sm">
                    <div className="flex items-center justify-between px-4 py-2 bg-slate-900/60 border-b border-slate-850 select-none">
                      <span className="text-slate-400 capitalize flex items-center gap-1.5 text-xxs">
                        <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                        main.cpp
                      </span>
                    </div>
                    <pre className="p-4 overflow-x-auto text-emerald-300/90 custom-scrollbar whitespace-pre">
                      <code>{currentPresetData.solutionCode}</code>
                    </pre>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
