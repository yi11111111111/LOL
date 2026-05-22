import React from 'react';
import { motion } from 'framer-motion';
import { User, Bot } from 'lucide-react';

interface MessageProps {
    text: string;
    sender: 'user' | 'bot';
    timestamp: string;
}

const MessageBubble: React.FC<MessageProps> = ({ text, sender, timestamp }) => {
    const isUser = sender === 'user';

    return (
        <motion.div
            initial={{ opacity: 0, x: isUser ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            className={`message-wrapper ${isUser ? 'user' : 'bot'}`}
        >
            <div className="message-content">
                <div className={`avatar ${isUser ? 'avatar-user' : 'avatar-bot'}`}>
                    {isUser ? <User size={24} /> : <Bot size={24} />}
                </div>

                <div className={`bubble ${isUser ? 'bubble-user' : 'bubble-bot'}`}>
                    <p>{text}</p>
                    <span className="timestamp">{timestamp}</span>
                </div>
            </div>
        </motion.div>
    );
};

export default MessageBubble;
