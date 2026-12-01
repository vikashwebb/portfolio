import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';
import { Link } from 'react-router-dom';
import { chatSuggestions } from '../data/site';
import { chatWelcome, getChatReply } from '../lib/chatKnowledge';

function renderText(text) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    return part.split('\n').map((line, j, arr) => (
      <span key={`${i}-${j}`}>
        {line}
        {j < arr.length - 1 && <br />}
      </span>
    ));
  });
}

let msgId = 0;
function nextId() {
  msgId += 1;
  return msgId;
}

export default function PortfolioChatbot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { id: nextId(), role: 'bot', text: chatWelcome },
  ]);
  const listRef = useRef(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const send = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setMessages((prev) => [
      ...prev,
      { id: nextId(), role: 'user', text: trimmed },
    ]);
    setInput('');

    const reply = getChatReply(trimmed);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: nextId(), role: 'bot', text: reply },
      ]);
    }, 350);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      <button
        type="button"
        className="chat-fab"
        aria-expanded={open}
        aria-controls="portfolio-chat"
        aria-label={open ? 'Close assistant' : 'Open portfolio assistant'}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="portfolio-chat"
            className="chat-panel card"
            role="dialog"
            aria-label="Portfolio assistant"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.2 }}
          >
            <header className="chat-panel__head">
              <Bot size={20} aria-hidden="true" />
              <div>
                <strong>Portfolio assistant</strong>
                <span>Answers from this site&apos;s data</span>
              </div>
              <button
                type="button"
                className="chat-panel__close"
                aria-label="Close"
                onClick={() => setOpen(false)}
              >
                <X size={18} />
              </button>
            </header>

            <div className="chat-panel__messages" ref={listRef}>
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`chat-bubble chat-bubble--${m.role}`}
                >
                  {renderText(m.text)}
                </div>
              ))}
            </div>

            <div className="chat-panel__suggestions">
              {chatSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="chat-chip"
                  onClick={() => send(s)}
                >
                  {s}
                </button>
              ))}
            </div>

            <form className="chat-panel__form" onSubmit={handleSubmit}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about services, skills, contact…"
                aria-label="Message"
                autoComplete="off"
              />
              <button type="submit" className="chat-send" aria-label="Send">
                <Send size={18} />
              </button>
            </form>

            <p className="chat-panel__footer">
              Need more? <Link to="/contact" onClick={() => setOpen(false)}>Contact Vikash</Link>
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .chat-fab {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          z-index: 90;
          width: 56px;
          height: 56px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--accent);
          color: #14140f;
          box-shadow: 0 8px 32px rgba(232, 184, 75, 0.35);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .chat-fab:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(232, 184, 75, 0.45);
        }
        .chat-panel {
          position: fixed;
          bottom: 5.5rem;
          right: 1.5rem;
          z-index: 89;
          width: min(400px, calc(100vw - 2rem));
          max-height: min(520px, calc(100dvh - 7rem));
          display: flex;
          flex-direction: column;
          padding: 0;
          overflow: hidden;
          border-radius: var(--radius-lg);
        }
        .chat-panel__head {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem 1.1rem;
          border-bottom: 1px solid var(--border);
          color: var(--accent);
        }
        .chat-panel__head strong {
          display: block;
          font-size: 0.95rem;
          color: var(--text);
        }
        .chat-panel__head span {
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .chat-panel__close {
          margin-left: auto;
          color: var(--text-muted);
          padding: 0.35rem;
        }
        .chat-panel__messages {
          flex: 1;
          overflow-y: auto;
          padding: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          min-height: 180px;
          max-height: 260px;
        }
        .chat-bubble {
          max-width: 92%;
          padding: 0.65rem 0.9rem;
          border-radius: 14px;
          font-size: 0.875rem;
          line-height: 1.5;
        }
        .chat-bubble--bot {
          align-self: flex-start;
          background: var(--accent-dim);
          border: 1px solid var(--accent-line);
          font-family: var(--font-mono);
          font-size: 0.8rem;
        }
        .chat-bubble--user {
          align-self: flex-end;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
        }
        .chat-panel__suggestions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          padding: 0 1rem 0.75rem;
        }
        .chat-chip {
          font-size: 0.7rem;
          padding: 0.35rem 0.65rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          color: var(--text-muted);
          transition: border-color 0.2s, color 0.2s;
        }
        .chat-chip:hover {
          border-color: var(--accent);
          color: var(--text);
        }
        .chat-panel__form {
          display: flex;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          border-top: 1px solid var(--border);
        }
        .chat-panel__form input {
          flex: 1;
          padding: 0.65rem 0.85rem;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: var(--bg);
          color: var(--text);
          font-size: 0.875rem;
        }
        .chat-panel__form input:focus {
          outline: none;
          border-color: var(--accent);
        }
        .chat-send {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--accent);
          color: #fff;
        }
        .chat-panel__footer {
          font-size: 0.75rem;
          text-align: center;
          padding: 0.5rem 1rem 0.85rem;
          color: var(--text-muted);
        }
        .chat-panel__footer a {
          color: var(--accent);
          font-weight: 600;
        }
      `}</style>
    </>
  );
}
