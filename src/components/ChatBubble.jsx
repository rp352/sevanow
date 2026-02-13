import React from 'react';
import { Bot, User } from 'lucide-react';

const ChatBubble = ({ message, isAi, isTyping = false }) => {
    if (isTyping) {
        return (
            <div className="flex gap-4 max-w-[80%] animate-fade-in">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center flex-shrink-0 border border-cyan-500/30">
                    <Bot className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="glass-panel px-6 py-4 rounded-2xl rounded-tl-none bg-white/5 flex items-center gap-2">
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                </div>
            </div>
        );
    }

    return (
        <div className={`flex gap-4 max-w-[80%] animate-fade-in ${!isAi ? 'ml-auto flex-row-reverse' : ''}`}>
            {/* Avatar */}
            <div className={`
        w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 border 
        ${isAi ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400' : 'bg-purple-500/20 border-purple-500/30 text-purple-400'}
      `}>
                {isAi ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
            </div>

            {/* Message Content */}
            <div className={`
        px-6 py-4 rounded-2xl backdrop-blur-md shadow-lg border
        ${isAi
                    ? 'bg-white/5 border-white/10 rounded-tl-none text-slate-200'
                    : 'bg-gradient-to-br from-blue-600 to-blue-700 border-blue-500 rounded-tr-none text-white'
                }
      `}>
                <p className="leading-relaxed whitespace-pre-wrap">{message}</p>
            </div>
        </div>
    );
};

export default ChatBubble;
