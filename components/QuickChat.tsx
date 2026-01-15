
import React, { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, User, Bot, Sparkles } from 'lucide-react';
import { createChat } from '../services/geminiService';

const QuickChat: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatRef = useRef<any>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && !chatRef.current) {
      chatRef.current = createChat("You are a helpful AI assistant integrated into the LinguaBot dashboard. Keep responses helpful and concise.");
    }
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [isOpen, messages]);

  const handleSend = async () => {
    if (!input.trim() || !chatRef.current) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const result = await chatRef.current.sendMessage({ message: userMsg });
      setMessages(prev => [...prev, { role: 'bot', text: result.text || "Sorry, I couldn't process that." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'bot', text: "Error connecting to AI brain. Please check your key." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="glass w-80 md:w-96 h-[500px] rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-emerald-500/30 animate-in slide-in-from-bottom-10 duration-300">
          <div className="bg-brand-gradient p-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <Sparkles size={18} className="text-white animate-pulse" />
              <h3 className="text-white font-bold">Lingua Chat</h3>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-slate-950/40">
            {messages.length === 0 && (
              <div className="text-center py-10 opacity-50">
                <Bot className="mx-auto mb-2" size={32} />
                <p className="text-sm">How can I help you with your content today?</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${
                  m.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'glass bg-slate-800/80 text-slate-200 rounded-tl-none border border-slate-700'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="glass bg-slate-800/80 rounded-2xl px-4 py-3 flex space-x-1">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-900/80 border-t border-slate-800">
            <div className="flex items-center space-x-2 bg-slate-950 rounded-xl px-3 py-1 border border-slate-700 focus-within:border-emerald-500/50 transition-colors">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                className="flex-1 bg-transparent border-none py-2 text-sm outline-none text-slate-200"
              />
              <button onClick={handleSend} className="text-emerald-500 hover:text-emerald-400 transition-colors">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-brand-gradient hover:scale-110 active:scale-95 text-white p-4 rounded-full shadow-2xl shadow-emerald-500/20 transition-all animate-float group relative"
        >
          <MessageCircle size={28} />
          <span className="absolute -top-2 -right-2 bg-red-500 w-4 h-4 rounded-full border-2 border-slate-950 animate-ping"></span>
        </button>
      )}
    </div>
  );
};

export default QuickChat;
