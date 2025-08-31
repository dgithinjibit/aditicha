import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types.ts';
import { LoadingSpinner, BotIcon, UserIcon, SendIcon } from './icons.tsx';

interface ChatInterfaceProps {
  messages: ChatMessage[];
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  error: string | null;
}

const renderWithBold = (text: string) => {
    // This regex will match **text** or *text*, but not mix them like **text*
    const parts = text.split(/(\*\*.*?\*\*|\*.*?\*)/g);
    return parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return <strong key={index}>{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith('*') && part.endsWith('*')) {
            return <strong key={index}>{part.slice(1, -1)}</strong>;
        }
        return <span key={index}>{part}</span>;
    });
};

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isModel = message.role === 'model';
    return (
        <div className={`flex items-start gap-3 ${isModel ? '' : 'flex-row-reverse'}`}>
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-md ${isModel ? 'bg-purple-500' : 'bg-pink-500'}`}>
                {isModel ? <BotIcon className="w-6 h-6 text-white"/> : <UserIcon className="w-6 h-6 text-white" />}
            </div>
            <div className={`px-5 py-3 rounded-3xl max-w-md md:max-w-lg lg:max-w-2xl shadow-md transition-all transform hover:scale-[1.02] ${isModel ? 'bg-purple-100 text-purple-900 rounded-bl-lg' : 'bg-pink-500 text-white rounded-br-lg'}`}>
                 <p className="whitespace-pre-wrap">{isModel ? renderWithBold(message.content) : message.content}</p>
            </div>
        </div>
    )
}

export const AnalysisOutput: React.FC<ChatInterfaceProps> = ({ messages, onSendMessage, isLoading, error }) => {
    const [input, setInput] = useState('');
    const messagesEndRef = useRef<null | HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }

    useEffect(scrollToBottom, [messages]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (input.trim() && !isLoading) {
            onSendMessage(input);
            setInput('');
        }
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex-grow p-4 sm:p-6 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
                <div className="space-y-6">
                    {messages.map((msg, index) => <ChatBubble key={index} message={msg} />)}
                    {isLoading && messages[messages.length - 1]?.role === 'user' && (
                        <div className="flex items-start gap-3">
                             <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-md bg-purple-500">
                                <BotIcon className="w-6 h-6 text-white" />
                            </div>
                            <div className="px-5 py-3 rounded-3xl bg-white text-gray-800 rounded-bl-lg">
                               <LoadingSpinner className="w-5 h-5 text-purple-500" />
                            </div>
                        </div>
                    )}
                </div>
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-white/20 mt-4">
                {error && <p className="text-yellow-300 bg-red-500/50 rounded-lg p-2 text-sm mb-2 text-center">{error}</p>}
                <form onSubmit={handleSend} className="flex items-center gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Let's figure this out... ✍️"
                        className="flex-grow p-3 bg-white/20 border border-transparent rounded-xl text-white placeholder-white/70 focus:ring-2 focus:ring-yellow-300 focus:border-yellow-300 transition-all duration-200"
                        aria-label="Chat input"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="flex-shrink-0 w-12 h-12 bg-pink-500 text-white rounded-xl flex items-center justify-center hover:bg-pink-400 transition-all duration-200 disabled:bg-white/30 disabled:cursor-not-allowed transform hover:scale-105"
                        aria-label="Send message"
                    >
                       <SendIcon className="w-6 h-6"/>
                    </button>
                </form>
            </div>
        </div>
    );
};