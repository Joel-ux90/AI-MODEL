import { useState, useEffect } from 'react';
import CustomCursor from './components/CustomCursor';
import SplashScreen from './components/SplashScreen';
import ChatInterface from './components/ChatInterface';
import Sidebar from './components/Sidebar';
import { generateAIResponse } from './services/geminiService';

const INITIAL_AI_MESSAGE = {
  role: 'ai',
  content: 'Greetings. I am Nexus, your advanced AI assistant. How may I help you today?'
};

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [chats, setChats] = useState([
    { id: '1', title: 'New Conversation', messages: [INITIAL_AI_MESSAGE] }
  ]);
  const [activeChatId, setActiveChatId] = useState('1');
  const [isLoading, setIsLoading] = useState(false);

  const activeChat = chats.find(chat => chat.id === activeChatId) || chats[0];

  const handleSendMessage = async (content) => {
    if (!content.trim() || isLoading) return;

    const userMsg = { role: 'user', content };
    
    // Update local state for immediate feedback
    setChats(prevChats => prevChats.map(chat => 
      chat.id === activeChatId 
        ? { ...chat, messages: [...chat.messages, userMsg] } 
        : chat
    ));
    
    setIsLoading(true);

    try {
      const responseText = await generateAIResponse(content, activeChat.messages);
      const aiMsg = { role: 'ai', content: responseText };

      setChats(prevChats => prevChats.map(chat => {
        if (chat.id === activeChatId) {
          // Update title if it's the first exchange
          let newTitle = chat.title;
          if (chat.messages.length <= 2 && chat.title === 'New Conversation') {
            newTitle = content.slice(0, 30) + (content.length > 30 ? '...' : '');
          }
          return { ...chat, title: newTitle, messages: [...chat.messages, aiMsg] };
        }
        return chat;
      }));
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const createNewChat = (isProject = false) => {
    const newId = Date.now().toString();
    const newChat = {
      id: newId,
      title: isProject ? 'New Project' : 'New Conversation',
      messages: [INITIAL_AI_MESSAGE],
      isProject
    };
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newId);
  };

  const deleteChat = (id) => {
    if (chats.length <= 1) {
      // Don't delete the last chat, just reset it
      setChats([{ id: Date.now().toString(), title: 'New Conversation', messages: [INITIAL_AI_MESSAGE] }]);
      setActiveChatId(chats[0].id);
      return;
    }
    const newChats = chats.filter(c => c.id !== id);
    setChats(newChats);
    if (activeChatId === id) {
      setActiveChatId(newChats[0].id);
    }
  };

  return (
    <>
      <CustomCursor />
      {showSplash ? (
        <SplashScreen onComplete={() => setShowSplash(false)} />
      ) : (
        <div className="app-layout">
          <Sidebar 
            chats={chats} 
            activeChatId={activeChatId} 
            onSelectChat={setActiveChatId}
            onNewChat={() => createNewChat(false)}
            onNewProject={() => createNewChat(true)}
            onDeleteChat={deleteChat}
          />
          <ChatInterface 
            messages={activeChat.messages} 
            onSendMessage={handleSendMessage}
            isLoading={isLoading}
            chatTitle={activeChat.title}
          />
        </div>
      )}
    </>
  );
}

export default App;
