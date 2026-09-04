import React, { useState, useRef, useEffect } from 'react';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Compass, 
  Camera, 
  ShieldAlert, 
  Clock 
} from 'lucide-react';
import axios from 'axios';

export default function SafariAIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Ayubowan! I am your Yala Safari Wildlife Assistant. Looking for leopard sighting times, gate recommendations, or lens advice?',
    },
  ]);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const quickPrompts = [
    { label: 'Best Leopard Time', query: 'When is the best time to see leopards in Yala?' },
    { label: 'Palatupana vs Katagamuwa', query: 'Which gate is better: Palatupana or Katagamuwa?' },
    { label: 'Camera & Lens Advice', query: 'What camera lenses and gear do you recommend for the safari?' },
  ];

  const sendMessage = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMessage = { role: 'user', content: query };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post('http://127.0.0.1:8001/api/chat', {
        messages: updatedMessages,
      });

      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: res.data.reply },
      ]);
    } catch {
      // Fallback client response if Python service is offline
      setTimeout(() => {
        let reply = "Our native trackers note early morning (06:00 AM - 08:30 AM) and late afternoon are prime leopard sighting windows around Palatupana Block 1. Bring a 100-400mm lens for best results!";
        if (query.toLowerCase().includes("gate")) {
          reply = "Palatupana Gate is best for leopard tracking in Block 1. Katagamuwa Gate has fewer crowds and great elephant sightings.";
        }
        setMessages((prev) => [...prev, { role: 'assistant', content: reply }]);
      }, 500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-poppins">
      {/* Floating Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2 bg-primary hover:bg-[#1b3b26] text-white px-4 py-3 rounded-full shadow-2xl transition-all duration-300 hover:scale-105 border border-[#2d5e3f]"
          aria-label="Open Safari AI Assistant"
        >
          <div className="relative">
            <Bot className="w-5 h-5 text-secondary" />
            <span className="absolute -top-1 -right-1 flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
          </div>
          <span className="text-xs font-bold tracking-wide hidden sm:inline">Safari AI Guide</span>
        </button>
      )}

     
      {/* Floating Chat Modal */}
      {isOpen && (
        <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 w-[90vw] sm:w-[380px] h-[520px] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          
          {/* Header */}
          <div className="bg-primary text-white p-4 flex items-center justify-between border-b border-[#2d5e3f]">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center border border-white/10">
                <Compass className="w-4 h-4 text-secondary" />
              </div>
              <div>
                <h3 className="text-xs font-bold leading-tight">Yala Safari Naturalist AI</h3>
                <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block"></span>
                  Wildlife Knowledge Base Active
                </span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fcfcfd] text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
               <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-line ${
                    m.role === 'user'
                    ? 'bg-primary text-white rounded-br-none shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none shadow-sm'
                }`}
                >
                {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white text-slate-500 border border-slate-200 rounded-2xl rounded-bl-none px-3.5 py-2.5 text-xs flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-secondary animate-spin" />
                  <span>Consulting Yala field notes...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Questions Pills */}
          <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar">
            {quickPrompts.map((q, i) => (
              <button
                key={i}
                onClick={() => sendMessage(q.query)}
                className="whitespace-nowrap px-2.5 py-1 bg-white border border-slate-200 hover:border-secondary hover:text-secondary rounded-lg text-[10px] font-semibold text-slate-600 transition-all flex-shrink-0"
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Input Footer */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage();
            }}
            className="p-3 bg-white border-t border-slate-100 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask about leopards, gates, cameras..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:border-secondary transition-colors"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              className="p-2 bg-secondary hover:bg-[#d97706] disabled:opacity-50 text-white rounded-xl transition-all shadow-sm flex-shrink-0"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      )}
    </div>
  );
}