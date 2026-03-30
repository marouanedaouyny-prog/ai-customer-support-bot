"use client";

import { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, X, Bot, User, Loader2 } from "lucide-react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hello! I'm your AI assistant. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = { role: "user", text: input };
    const currentMessages = [...messages, userMsg];
    setMessages(currentMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:3001/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: input, 
          history: messages 
        }),
      });
      const data = await response.json();
      if (data.reply) {
        setMessages((prev) => [...prev, { role: "bot", text: data.reply }]);
      } else {
        throw new Error("No reply from bot");
      }
    } catch (err) {
      setMessages((prev) => [...prev, { role: "bot", text: "Sorry, I'm having trouble connecting. Please try again later." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 font-sans selection:bg-blue-500/30">
      {!isOpen ? (
        <button 
          onClick={() => setIsOpen(true)}
          className="group relative bg-slate-900 text-white p-5 rounded-[2rem] shadow-2xl transition-all duration-500 hover:rounded-2xl active:scale-95"
        >
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[inherit] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <MessageCircle size={28} className="relative z-10 transition-transform group-hover:rotate-12" />
        </button>
      ) : (
        <div className="w-[400px] h-[600px] bg-slate-900/80 backdrop-blur-2xl rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-500">
          <header className="p-6 text-white flex justify-between items-center bg-white/5 border-b border-white/5">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-2xl shadow-lg">
                  <Bot size={22}/>
                </div>
                <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-900 rounded-full animate-pulse"></div>
              </div>
              <div>
                <h3 className="font-bold text-base tracking-tight leading-tight">SkySaaS Agent</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Active & Ready</span>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="hover:bg-white/10 p-2 rounded-xl transition-all active:scale-90 text-slate-400 hover:text-white"
            >
              <X size={20}/>
            </button>
          </header>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
            {messages.map((m, i) => (
              <div key={i} className={`flex items-end gap-3 ${m.role === 'user' ? 'flex-row-reverse' : ''} animate-in slide-in-from-bottom-2 duration-300`}>
                <div className={`p-2 rounded-xl ${m.role === 'user' ? 'bg-blue-600 shadow-lg shadow-blue-600/20' : 'bg-white/5 border border-white/5 text-slate-400'}`}>
                  {m.role === 'user' ? <User size={14} className="text-white"/> : <Bot size={14}/>}
                </div>
                <div className={`max-w-[80%] p-4 rounded-[1.5rem] text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-br-none font-medium' 
                    : 'bg-white/5 border border-white/10 text-slate-200 rounded-bl-none'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-end gap-3 animate-pulse">
                <div className="p-2 bg-white/5 border border-white/5 rounded-xl text-slate-400"><Bot size={14}/></div>
                <div className="bg-white/5 border border-white/10 p-4 rounded-[1.5rem] rounded-bl-none">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <footer className="p-6 bg-white/5 border-t border-white/5">
            <div className="relative flex items-center">
              <input 
                className="flex-1 bg-white/5 border border-white/10 p-4 pr-14 rounded-2xl outline-none text-sm text-white placeholder:text-slate-500 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all duration-300"
                placeholder="Type your inquiry..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || loading}
                className="absolute right-2 p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-all active:scale-90 disabled:opacity-50 disabled:grayscale disabled:scale-100 shadow-lg shadow-blue-600/20"
              >
                <Send size={18} />
              </button>
            </div>
            <p className="text-[9px] text-center text-slate-600 mt-4 font-bold uppercase tracking-widest">Powered by Gemini 2.0 Flash</p>
          </footer>
        </div>
      )}
    </div>
  );
}
