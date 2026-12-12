import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, CornerDownLeft, Shield } from 'lucide-react';
import { terminalCommands } from '../data/portfolioData';

export default function DeveloperTerminal({ isOpen, onClose, onTriggerIntro }) {
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'PRATHA MORE DEVELOPER CLI v5.0 [Environment: Dark Crimson & Beige Engine]\nType "help" to list available system commands or click the shortcut chips below.\nType "genesis" to replay the Cinematic 3D Awakening Intro.\n'
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);

  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const executeCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [...prev, rawCmd]);
    setHistoryIndex(-1);

    if (cmd === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    let output = '';
    if (cmd === 'genesis' || cmd === 'intro' || cmd === 'awakening') {
      output = terminalCommands.genesis;
      setTimeout(() => {
        onClose();
        onTriggerIntro?.();
      }, 500);
    } else if (cmd === 'resume') {
      try {
        const link = document.createElement('a');
        link.href = '/Pratha_Vaibhav_More_Resume.pdf';
        link.download = 'Pratha_Vaibhav_More_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.warn('Direct download trigger:', err);
      }
      output = terminalCommands.resume;
    } else if (terminalCommands[cmd]) {
      output = terminalCommands[cmd];
    } else {
      output = `Command not recognized: "${cmd}". Type "help" to view available system routines.`;
    }

    setHistory((prev) => [
      ...prev,
      { type: 'input', text: `visitor@pratha-more:~$ ${rawCmd}` },
      { type: 'output', text: output }
    ]);
    setInputVal('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      executeCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = historyIndex + 1;
      if (nextIndex < cmdHistory.length) {
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = historyIndex - 1;
      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[cmdHistory.length - 1 - nextIndex]);
      } else {
        setHistoryIndex(-1);
        setInputVal('');
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0B0B0E]/85 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`w-full flex flex-col rounded-3xl bg-[#16161B] border border-[#2A2A34] shadow-2xl overflow-hidden transition-all duration-300 ${
              isExpanded ? 'max-w-5xl h-[85vh]' : 'max-w-3xl h-[520px]'
            }`}
          >
            {/* Terminal Window Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0B0B0E] border-b border-[#2A2A34] select-none">
              <div className="flex items-center gap-2.5">
                <button
                  onClick={onClose}
                  className="w-3.5 h-3.5 rounded-full bg-[#D72638] hover:opacity-80 transition-opacity"
                  title="Close (ESC)"
                />
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="w-3.5 h-3.5 rounded-full bg-[#E8DCC6] hover:opacity-80 transition-opacity"
                  title="Resize"
                />
                <button
                  onClick={() => setHistory([])}
                  className="w-3.5 h-3.5 rounded-full bg-[#8B1E2D] hover:opacity-80 transition-opacity"
                  title="Clear buffer"
                />
                <span className="ml-2 font-mono text-xs font-semibold text-[#F8F8F8] flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-[#E8DCC6]" />
                  terminal // zsh
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsExpanded(!isExpanded)}
                  className="p-1 rounded text-[#F8F8F8]/70 hover:text-white"
                >
                  {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button
                  onClick={onClose}
                  className="p-1 rounded text-[#F8F8F8]/70 hover:text-[#E8DCC6]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Command Pills Bar */}
            <div className="flex items-center gap-2 px-5 py-2.5 bg-[#0B0B0E]/90 border-b border-[#2A2A34]/50 overflow-x-auto text-xs font-mono">
              <span className="text-[#E8DCC6] font-bold text-[11px] shrink-0">Run:</span>
              {['genesis', 'help', 'about', 'skills', 'projects', 'education', 'experience', 'certificates', 'contact', 'clear'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => executeCommand(cmd)}
                  className="px-3 py-1 rounded-md bg-[#1E1E24] hover:bg-[#D72638] text-[#F8F8F8] border border-[#2A2A34] transition-colors shrink-0 font-medium"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Terminal Body */}
            <div
              className="flex-1 p-5 sm:p-6 overflow-y-auto font-mono text-xs sm:text-sm text-[#F8F8F8] space-y-3"
              onClick={() => inputRef.current?.focus()}
            >
              {history.map((item, idx) => (
                <div key={idx} className="leading-relaxed">
                  {item.type === 'input' && (
                    <div className="text-[#E8DCC6] font-bold flex items-center gap-2">
                      <span className="text-[#D72638]">➜</span>
                      <span>{item.text}</span>
                    </div>
                  )}
                  {item.type === 'output' && (
                    <pre className="text-[#F8F8F8]/90 whitespace-pre-wrap pl-4 font-mono text-xs sm:text-sm leading-relaxed border-l-2 border-[#D72638] mt-1">
                      {item.text}
                    </pre>
                  )}
                  {item.type === 'system' && (
                    <pre className="text-[#D72638] font-semibold whitespace-pre-wrap font-mono text-xs sm:text-sm">
                      {item.text}
                    </pre>
                  )}
                </div>
              ))}

              {/* Current Input Line */}
              <div className="flex items-center gap-2 text-[#D72638] pt-2">
                <span className="text-[#E8DCC6] font-bold">➜</span>
                <span className="text-[#D72638] font-bold text-xs sm:text-sm shrink-0">
                  visitor@pratha-more:~$
                </span>
                <input
                  ref={inputRef}
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent border-none outline-none focus-visible:ring-1 focus-visible:ring-[#D72638] rounded px-1 text-[#F8F8F8] font-mono text-xs sm:text-sm"
                  placeholder="Type 'help' and press Enter..."
                  autoFocus
                />
                <button
                  onClick={() => executeCommand(inputVal)}
                  className="p-1 text-[#E8DCC6] hover:text-white"
                >
                  <CornerDownLeft className="w-3.5 h-3.5" />
                </button>
              </div>

              <div ref={bottomRef} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
