import React, { useState, useRef, useEffect } from 'react';
import { products } from '../data/products';
import { QUICK_PROMPTS, findChatbotReply } from '../data/chatbotKnowledge';
import {
  Bot,
  X,
  Send,
  Plus,
  Check,
  MessageCircle,
  FileText,
  Sparkles
} from 'lucide-react';

export default function ExportChatbot({ rfqItems = [], onToggleRfqItem, onOpenRfqModal }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      title: 'Hi! I’m Aria 👋',
      text: 'I’m Aria from PharmaBridge Global 😊 How can I help you today? Ask me about any medicine, API, MOQ, payment terms, or shipping!',
      products: [],
      showActions: false
    }
  ]);

  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const sendMessage = (textToSend) => {
    const trimmed = String(textToSend || '').trim();
    if (!trimmed) return;

    const userMsg = {
      id: 'u-' + Date.now(),
      sender: 'user',
      text: trimmed
    };

    const replyData = findChatbotReply(trimmed, products);
    const botMsg = {
      id: 'b-' + (Date.now() + 1),
      sender: 'bot',
      title: replyData.title,
      text: replyData.reply,
      products: replyData.products || [],
      showActions: Boolean(replyData.showActions)
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Floating Chatbot Launcher Button (Bottom-Right on Desktop, Above Quote Basket on Mobile) */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="fixed bottom-16 right-3 sm:bottom-4 sm:right-4 z-40 flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-3 rounded-full shadow-2xl border border-[#00a8cc]/40 font-bold text-xs transition-all hover:scale-105 active:scale-95"
          aria-label="Open Export Assistant Chatbot"
        >
          <span className="w-2 h-2 rounded-full bg-[#00c2e8] animate-pulse"></span>
          <Bot className="w-4 h-4 text-[#00c2e8]" />
          <span>Chat with Aria</span>
        </button>
      )}

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-50 w-[calc(100vw-24px)] sm:w-[385px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-[#00a8cc] text-white flex items-center justify-center shadow-sm">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold leading-tight flex items-center gap-1.5">
                  <span>Aria • PharmaBridge Specialist</span>
                  <Sparkles className="w-3 h-3 text-[#00c2e8]" />
                </div>
                <div className="text-[10px] text-emerald-400 font-semibold flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Online • Ready to help</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Close Chatbot"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Quick-Tap Prompt Chips */}
          <div className="bg-[#F4F7FA] px-3 py-2 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto scrollbar-none">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp.label}
                type="button"
                onClick={() => sendMessage(qp.query)}
                className="px-2.5 py-1 rounded-full bg-white hover:bg-[#00a8cc] text-slate-700 hover:text-white border border-slate-200 text-[11px] font-bold whitespace-nowrap flex-shrink-0 transition-colors"
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Messages Area */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/70 min-h-[260px] max-h-[420px]">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-[#00a8cc] text-white rounded-br-sm font-medium'
                      : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm'
                  }`}
                >
                  {msg.title && msg.sender === 'bot' && (
                    <div className="font-extrabold text-slate-900 mb-1 text-[11.5px]">
                      {msg.title}
                    </div>
                  )}

                  <div className="whitespace-pre-line">{msg.text}</div>

                  {/* Matched Product Cards inside Chat */}
                  {msg.products && msg.products.length > 0 && (
                    <div className="mt-2.5 space-y-2">
                      {msg.products.map((p) => {
                        const isAdded = rfqItems.some((i) => i.id === p.id);
                        return (
                          <div
                            key={p.id}
                            className="p-2.5 rounded-xl bg-[#F4F7FA] border border-slate-200 flex items-center justify-between gap-2"
                          >
                            <div className="min-w-0">
                              <div className="font-bold text-slate-900 text-[11px] truncate">
                                {p.name}
                              </div>
                              <div className="text-[10px] text-slate-500 truncate">
                                {p.grade || p.compliance || p.regulatoryStatus} • MOQ: {p.moq || p.minimumBatch || 'On request'}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => onToggleRfqItem && onToggleRfqItem(p)}
                              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1 flex-shrink-0 transition-colors ${
                                isAdded
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-[#00a8cc] text-white hover:bg-[#0092b3]'
                              }`}
                            >
                              {isAdded ? <Check className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                              <span>{isAdded ? 'Added' : 'RFQ'}</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Quick Handoff Action Buttons */}
                  {msg.showActions && (
                    <div className="mt-2.5 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          onOpenRfqModal && onOpenRfqModal();
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-900 text-white text-[10.5px] font-bold hover:bg-slate-800"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Request Quotation</span>
                      </button>
                      <a
                        href="https://wa.me/919213620741?text=Hello%20PharmaBridge%20Global%2C%20I%20have%20an%20export%20inquiry."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10.5px] font-bold hover:bg-emerald-700"
                      >
                        <MessageCircle className="w-3 h-3" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <form onSubmit={handleSubmit} className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about products, payment, samples..."
              className="flex-1 px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs text-slate-800 focus:outline-none focus:border-[#00a8cc]"
            />
            <button
              type="submit"
              className="w-9 h-9 rounded-full bg-[#00a8cc] hover:bg-[#0092b3] text-white flex items-center justify-center shadow-sm flex-shrink-0 transition-colors"
              aria-label="Send message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
