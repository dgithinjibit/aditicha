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
            <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-md ${isModel ? 'bg-slate-200' : 'bg-emerald-500'}`}>
                {isModel ? <BotIcon className="w-6 h-6 text-slate-600"/> : <UserIcon className="w-6 h-6 text-white" />}
            </div>
            <div className={`px-5 py-3 rounded-2xl max-w-md md:max-w-lg lg:max-w-2xl shadow-sm ${isModel ? 'bg-slate-100 text-slate-800 rounded-bl-lg' : 'bg-emerald-500 text-white rounded-br-lg'}`}>
                 <div className="whitespace-pre-wrap prose prose-sm max-w-none">{isModel ? renderWithBold(message.content) : message.content}</div>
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
        <div className="flex flex-col h-full bg-white">
            <div className="flex-grow p-4 sm:p-6 overflow-y-auto" style={{ scrollbarWidth: 'none' }}>
                <div className="space-y-6">
                    {messages.map((msg, index) => <ChatBubble key={index} message={msg} />)}
                    {isLoading && messages[messages.length - 1]?.role === 'user' && (
                        <div className="flex items-start gap-3">
                             <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-md bg-slate-200">
                                <BotIcon className="w-6 h-6 text-slate-600" />
                            </div>
                            <div className="px-5 py-3 rounded-2xl bg-slate-100 rounded-bl-lg">
                               <LoadingSpinner className="w-5 h-5 text-emerald-500" />
                            </div>
                        </div>
                    )}
                </div>
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 bg-white border-t border-slate-200">
                {error && <p className="text-orange-700 bg-orange-100 rounded-lg p-2 text-sm mb-2 text-center">{error}</p>}
                <form onSubmit={handleSend} className="flex items-center gap-3">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Let's figure this out... ✍️"
                        className="flex-grow p-3 bg-slate-100 border border-slate-300 rounded-lg text-slate-900 placeholder-slate-500 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                        aria-label="Chat input"
                        disabled={isLoading}
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="flex-shrink-0 w-12 h-12 bg-emerald-500 text-white rounded-lg flex items-center justify-center hover:bg-emerald-600 transition-all duration-200 disabled:bg-slate-300 disabled:cursor-not-allowed transform hover:scale-105"
                        aria-label="Send message"
                    >
                       <SendIcon className="w-6 h-6"/>
                    </button>
                </form>
            </div>
        </div>
    );
};