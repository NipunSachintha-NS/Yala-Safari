import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bot, 
  X, 
  Send, 
  Sparkles, 
  Compass, 
  Calendar,
  Users,
  ArrowRight
} from 'lucide-react';
import axios from 'axios';

// Base URL of the FastAPI agent; set VITE_AGENT_URL in frontend/.env for other environments.
const AGENT_URL = import.meta.env.VITE_AGENT_URL || 'http://127.0.0.1:8001';

export default function SafariAIAssistant() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Ayubowan! I am your Yala Safari Wildlife Assistant. Looking for leopard sighting times, gate recommendations, or ready to book your game drive?',
      action: null,
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async (textToSend) => {
    const query = textToSend || input;
    if (!query.trim() || loading) return;

    const userMessage = { role: 'user', content: query, action: null };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await axios.post(`${AGENT_URL}/api/chat`, {
        messages: updatedMessages.map(m => ({ role: m.role, content: m.content })),
      });

      setMessages((prev) => [
        ...prev,
        { 
          role: 'assistant', 
          content: res.data.reply,
          action: res.data.action 
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { 
          role: 'assistant', 
          content: 'Sorry, the safari assistant is offline right now. Please try again shortly, use the Book Now page, or message us on WhatsApp.',
          action: null 
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleProceedToBooking = (action) => {
    setIsOpen(false);
    // Redirect to booking page with pre-filled query parameters
    const params = new URLSearchParams({
      package_id: action.package_id || 1,
      guests: action.guests || 2,
      date: action.date || '',
    });
    navigate(`/booking?${params.toString()}`);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 font-poppins">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-secondary border border-[#2d5e3f] shadow-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#1b3b26] hover:shadow-2xl focus:outline-none focus:ring-2 focus:ring-secondary focus:ring-offset-2"
          aria-label="Open Safari AI Assistant"
          title="Chat with our Safari AI Guide"
        >
          <Bot className="h-7 w-7" />
        </button>
      )}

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
                  Instant Booking & Wildlife Guide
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

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#fcfcfd] text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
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

                {/* Interactive Booking Hand-Off Card */}
                {m.action && m.action.booking_intent && (
                  <div className="mt-2 w-[85%] bg-amber-50/80 border border-amber-200 rounded-2xl p-3 shadow-sm text-slate-800 space-y-2">
                    <div className="font-bold text-[11px] text-amber-900 flex items-center justify-between">
                      <span>Ready to Reserve</span>
                      <span className="bg-amber-200 text-amber-900 px-2 py-0.5 rounded-full text-[9px] font-mono">Pre-filled</span>
                    </div>
                    
                    <div className="text-[11px] space-y-1 text-slate-700 font-medium">
                      <div className="font-bold text-slate-900">{m.action.package_name}</div>
                      <div className="flex items-center gap-3 text-slate-500 text-[10px]">
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3 text-amber-600" />
                          {m.action.guests} Guests
                        </span>
                        {m.action.date && (
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 text-amber-600" />
                            {m.action.date}
                          </span>
                        )}
                      </div>
                    </div>

                    <button
                      onClick={() => handleProceedToBooking(m.action)}
                      className="w-full mt-1 flex items-center justify-center gap-1.5 py-2 bg-secondary hover:bg-[#d97706] text-white rounded-xl text-xs font-bold shadow transition-all"
                    >
                      <span>Proceed to Checkout</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white text-slate-500 border border-slate-200 rounded-2xl rounded-bl-none px-3.5 py-2.5 text-xs flex items-center gap-1.5 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-secondary animate-spin" />
                  <span>Processing booking request...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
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
              placeholder="e.g. Book Morning Safari for 4 guests on Oct 12"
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
