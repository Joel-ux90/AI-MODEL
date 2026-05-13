import React, { useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import gsap from 'gsap';
import { Sparkles, User } from 'lucide-react';
import './ChatMessage.css';

const ChatMessage = ({ message }) => {
  const messageRef = useRef(null);
  const isUser = message.role === 'user';

  useEffect(() => {
    if (messageRef.current) {
      gsap.fromTo(
        messageRef.current,
        { opacity: 0, y: 20, scale: 0.95 },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power2.out' }
      );
    }
  }, []);

  return (
    <div className={`message-wrapper ${isUser ? 'user-wrapper' : 'ai-wrapper'}`} ref={messageRef}>
      <div className={`message-avatar glass-panel ${isUser ? 'user-avatar' : 'ai-avatar'}`}>
        {isUser ? <User size={20} /> : <Sparkles size={20} />}
      </div>
      <div className={`message-content glass-panel ${isUser ? 'user-message' : 'ai-message'}`}>
        <ReactMarkdown>{message.content}</ReactMarkdown>
      </div>
    </div>
  );
};

export default ChatMessage;
