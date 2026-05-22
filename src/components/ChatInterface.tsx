import React, { useState, useRef, useEffect } from 'react';
import { Send, Terminal, Sparkles, Ghost, Zap } from 'lucide-react';
import MessageBubble from './MessageBubble';

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'bot';
    timestamp: string;
}

const ChatInterface: React.FC = () => {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            text: "呀呼！這裡有超多可愛豐富的懷舊小物，要不要一起來噴墨狂歡？",
            sender: 'bot',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = {
            id: Date.now(),
            text: input,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages(prev => [...prev, userMessage]);
        setInput('');
        setIsTyping(true);

        setTimeout(() => {
            const responses = [
                "這款設計真的超級豐富又可愛！",
                "太棒了！這簡直是目前最潮的風格！",
                "感覺整個人都被霓虹色彩充滿了呢～",
                "呀呼！這就是我們要的活力！",
                "生活就是要這樣繽紛才有趣呀！"
            ];
            const botMessage: Message = {
                id: Date.now() + 1,
                text: responses[Math.floor(Math.random() * responses.length)],
                sender: 'bot',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, botMessage]);
            setIsTyping(false);
        }, 1500);
    };

    return (
        <div className="chat-window">
            <div className="chat-header">
                <div className="header-title">
                    <Terminal size={36} color="white" />
                    <span>INK BOX</span>
                </div>
                <div style={{ display: 'flex', gap: '15px' }}>
                    <Sparkles color="white" size={28} />
                    <Ghost color="white" size={28} />
                    <Zap color="white" size={28} />
                </div>
            </div>

            <div className="chat-history">
                {messages.map(msg => (
                    <MessageBubble key={msg.id} {...msg} />
                ))}
                {isTyping && (
                    <div className="message-wrapper bot">
                        <div className="message-content">
                            <div className="avatar avatar-bot"><Zap size={28} color="white" /></div>
                            <div className="bubble bubble-bot" style={{ display: 'flex', gap: '8px', padding: '15px 30px' }}>
                                <div className="typing-dot" style={{ background: 'var(--ink-black)', animationDelay: '0s' }} />
                                <div className="typing-dot" style={{ background: 'var(--ink-black)', animationDelay: '0.2s' }} />
                                <div className="typing-dot" style={{ background: 'var(--ink-black)', animationDelay: '0.4s' }} />
                            </div>
                        </div>
                    </div>
                )}
                <div ref={scrollRef} />
            </div>

            <div className="input-area">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="SEND SOME INK..."
                    className="retro-input"
                />
                <button onClick={handleSend} className="send-btn">
                    <Send size={36} />
                </button>
            </div>
        </div>
    );
};

export default ChatInterface;
