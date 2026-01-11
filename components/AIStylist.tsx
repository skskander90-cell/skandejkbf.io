
import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Send, X, ShieldCheck } from 'lucide-react';
import { getStylingAdvice } from '../services/geminiService';
import { ChatMessage } from '../types';

const AIStylist: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const advice = await getStylingAdvice(messages, input);
    const modelMessage: ChatMessage = { role: 'model', text: advice };
    
    setMessages(prev => [...prev, modelMessage]);
    setIsLoading(false);
  };

  return (
    <>
      {/* High-End Floating Trigger */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-12 right-12 z-[60] bg-white text-black w-20 h-20 rounded-full shadow-[0_20px_60px_rgba(255,255,255,0.3)] transition-all duration-1000 hover:scale-110 flex items-center justify-center group overflow-hidden"
      >
        <Sparkles className="w-7 h-7 group-hover:rotate-12 transition-transform" />
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </button>

      {/* Titanium Tablet Chat Interface */}
      {isOpen && (
        <div className="fixed bottom-36 right-12 z-[60] w-[420px] h-[650px] metal-panel flex flex-col shadow-[0_40px_100px_rgba(0,0,0,0.8)] overflow-hidden animate-fadeIn border-white/20">
          
          {/* Header - Polished Steel look */}
          <div className="p-8 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
            <div className="flex items-center gap-4">
              <ShieldCheck className="w-5 h-5 text-zinc-500" />
              <div className="flex flex-col">
                <h4 className="text-[10px] font-heading tracking-[0.6em] font-black text-white">ORACLE_SYSTEM</h4>
                <span className="text-[7px] tracking-[0.2em] text-zinc-500 uppercase">Status: Frequency Synced</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:rotate-90 transition-transform">
              <X className="w-6 h-6 text-zinc-500 hover:text-white" />
            </button>
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-10 space-y-10">
            {messages.length === 0 && (
              <div className="text-center mt-20 space-y-10 opacity-30">
                <Sparkles className="w-12 h-12 mx-auto text-white" />
                <p className="text-[11px] text-white leading-loose font-light tracking-[0.5em] uppercase px-10">
                  Transmitting frequency... <br/> Awaiting tribal query.
                </p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[90%] p-6 text-[12px] leading-relaxed tracking-[0.1em] ${
                  m.role === 'user' 
                  ? 'bg-zinc-900/50 text-zinc-400 border border-white/5' 
                  : 'bg-white text-black font-semibold shadow-[0_10px_30px_rgba(255,255,255,0.1)]'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-zinc-900/50 p-6 border border-white/10 flex gap-3">
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
                  <div className="w-1.5 h-1.5 bg-white/50 rounded-full animate-ping delay-200" />
                  <div className="w-1.5 h-1.5 bg-white/20 rounded-full animate-ping delay-500" />
                </div>
              </div>
            )}
          </div>

          {/* Input Area - Precision Machined */}
          <div className="p-8 border-t border-white/10 bg-black/40">
            <div className="relative group">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="EXECUTE_COMMAND"
                className="w-full bg-transparent border border-white/10 py-5 px-8 text-[11px] tracking-[0.4em] focus:outline-none focus:border-white/40 transition-all text-white placeholder:text-zinc-800"
              />
              <button 
                onClick={handleSend}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-3 text-white/30 hover:text-white transition-all hover:scale-110"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIStylist;
