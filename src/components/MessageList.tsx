import React from 'react';
import { motion } from 'framer-motion';
import { User, Bot, Frown, Smile, Meh, Zap, AlertTriangle } from 'lucide-react';
import './MessageList.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  emotion?: string;
  confidence?: number;
}

interface MessageListProps {
  messages: Message[];
}

const getEmotionIcon = (emotion: string) => {
  switch (emotion) {
    case 'happy': return <Smile size={16} className="emotion-icon happy" />;
    case 'sad': return <Frown size={16} className="emotion-icon sad" />;
    case 'angry': return <AlertTriangle size={16} className="emotion-icon angry" />;
    case 'excited': return <Zap size={16} className="emotion-icon excited" />;
    case 'anxious': return <AlertTriangle size={16} className="emotion-icon anxious" />;
    default: return <Meh size={16} className="emotion-icon neutral" />;
  }
};

const getEmotionColor = (emotion: string) => {
  switch (emotion) {
    case 'happy': return '#10b981';
    case 'sad': return '#3b82f6';
    case 'angry': return '#ef4444';
    case 'excited': return '#f59e0b';
    case 'anxious': return '#8b5cf6';
    default: return '#6b7280';
  }
};

const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  return (
    <div className="message-list">
      {messages.map((message, index) => (
        <motion.div
          key={message.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`message ${message.sender}`}
        >
          <div className="message-avatar">
            {message.sender === 'user' ? (
              <User size={20} />
            ) : (
              <Bot size={20} />
            )}
          </div>
          
          <div className="message-content">
            <div className="message-header">
              <span className="sender-name">
                {message.sender === 'user' ? 'You' : 'Assistant'}
              </span>
              <span className="timestamp">
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </span>
            </div>
            
            <div className="message-text">{message.text}</div>
            
            {message.emotion && message.confidence && (
              <div className="emotion-indicator">
                {getEmotionIcon(message.emotion)}
                <span className="emotion-text">
                  {message.emotion} ({Math.round(message.confidence * 100)}%)
                </span>
                <div 
                  className="confidence-bar"
                  style={{
                    width: `${message.confidence * 100}%`,
                    backgroundColor: getEmotionColor(message.emotion)
                  }}
                />
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default MessageList;
