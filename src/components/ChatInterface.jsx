import React, { useState, useRef, useEffect } from 'react';
import { Send, Loader2, Menu } from 'lucide-react';
import ChatMessage from './ChatMessage';
import './ChatInterface.css';

const ChatInterface = ({ messages, onSendMessage, isLoading, chatTitle }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <div className="chat-container">
      <header className="chat-header glass-panel">
        <div className="header-left">
          <button className="mobile-menu-btn" data-cursor="hover">
            <Menu size={20} />
          </button>
          <div className="header-brand">
            <div className="brand-dot"></div>
            <h2>{chatTitle || 'Nexus AI'}</h2>
          </div>
        </div>
        
        <div className="header-actions">
          <div className="status-indicator">
            <span className="pulse"></span>
            <span>AI Online</span>
          </div>
        </div>
      </header>

      <main className="chat-messages">
        <div className="messages-viewport">
          {messages.map((msg, idx) => (
            <ChatMessage key={idx} message={msg} />
          ))}
          {isLoading && (
            <div className="message-wrapper ai-wrapper">
              <div className="message-avatar glass-panel ai-avatar">
                <Loader2 size={20} className="spin-animation" />
              </div>
              <div className="message-content glass-panel ai-message typing-indicator">
                <span></span><span></span><span></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      <footer className="chat-footer">
        <div className="footer-content">
          <form onSubmit={handleSubmit} className="input-form glass-panel">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Send a message to Nexus..."
              className="chat-input"
              disabled={isLoading}
              data-cursor="hover"
            />
            <button 
              type="submit" 
              className="send-button"
              disabled={!input.trim() || isLoading}
              data-cursor="hover"
            >
              <Send size={20} />
            </button>
          </form>
          <p className="disclaimer">Nexus may produce inaccurate information about people, places, or facts.</p>
        </div>
      </footer>
    </div>
  );
};

export default ChatInterface;
