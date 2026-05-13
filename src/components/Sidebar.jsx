import React from 'react';
import { Plus, FolderPlus, MessageSquare, Trash2, Layout } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ chats, activeChatId, onSelectChat, onNewChat, onNewProject, onDeleteChat }) => {
  return (
    <aside className="sidebar glass-panel">
      <div className="sidebar-header">
        <div className="logo-section">
          <Layout className="logo-icon" size={24} />
          <h1>Nexus</h1>
        </div>
        
        <div className="action-buttons">
          <button className="new-btn new-chat-btn" onClick={onNewChat} data-cursor="hover">
            <Plus size={18} />
            <span>New Chat</span>
          </button>
          <button className="new-btn new-project-btn" onClick={onNewProject} data-cursor="hover">
            <FolderPlus size={18} />
            <span>New Project</span>
          </button>
        </div>
      </div>

      <div className="history-section">
        <h3 className="section-title">History</h3>
        <div className="chats-list">
          {chats.map(chat => (
            <div 
              key={chat.id} 
              className={`chat-item ${activeChatId === chat.id ? 'active' : ''} ${chat.isProject ? 'project-item' : ''}`}
              onClick={() => onSelectChat(chat.id)}
              data-cursor="hover"
            >
              <MessageSquare size={16} className="chat-icon" />
              <span className="chat-title">{chat.title}</span>
              <button 
                className="delete-btn" 
                onClick={(e) => {
                  e.stopPropagation();
                  onDeleteChat(chat.id);
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <div className="user-profile glass-panel">
          <div className="user-avatar">J</div>
          <div className="user-info">
            <span className="user-name">User</span>
            <span className="user-status">Pro Member</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
