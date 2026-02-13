import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Mic, Edit2 } from 'lucide-react';
import Button from '../components/Button';
import ChatBubble from '../components/ChatBubble';
import PreviewCard from '../components/PreviewCard';
import GlassCard from '../components/GlassCard';

const BookingInterface = () => {
    const navigate = useNavigate();
    const [messages, setMessages] = useState([
        { id: 1, text: "Hello! I'm Seva, your AI booking assistant. What service do you need today? You can say things like 'I need an electrician tomorrow evening'.", isAi: true }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [bookingData, setBookingData] = useState({});
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        // Add User Message
        const newUserMsg = { id: Date.now(), text: inputValue, isAi: false };
        setMessages(prev => [...prev, newUserMsg]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI Processing
        setTimeout(() => {
            // Mock Natural Language Processing Logic
            let aiResponse = "Got it. I'll search for available professionals.";
            let newBookingData = { ...bookingData };

            const lowerInput = newUserMsg.text.toLowerCase();

            if (lowerInput.includes('electrician')) {
                newBookingData.service = 'Electrician';
                newBookingData.issue = 'Electrical maintenance required';
                aiResponse = "I've noted that you need an Electrician. Could you specify the issue?";
            }

            if (lowerInput.includes('flickering') || lowerInput.includes('light')) {
                newBookingData.issue = 'Light flickering / wiring issue';
                aiResponse = "Understood, flickering lights can be risky. When would you like the electrician to visit?";
            }

            if (lowerInput.includes('tomorrow') || lowerInput.includes('evening')) {
                newBookingData.date = 'Tomorrow (Feb 15)';
                newBookingData.time = '5:00 PM';
                aiResponse = "Scheduled for tomorrow evening at 5 PM. What is your address?";
            }

            if (lowerInput.includes('urgent') || lowerInput.includes('emergency')) {
                newBookingData.urgency = 'High';
                aiResponse = "I've marked this as high urgency. We'll prioritize this.";
            }

            if (lowerInput.includes('delhi') || lowerInput.includes('road') || lowerInput.includes('sector')) {
                newBookingData.address = newUserMsg.text; // Simplistic extraction
                aiResponse = "Perfect. I have all the details. Please review the booking preview on the right and confirm.";
            }

            setBookingData(newBookingData);
            setMessages(prev => [...prev, { id: Date.now() + 1, text: aiResponse, isAi: true }]);
            setIsTyping(false);
        }, 1500);
    };

    const toggleListening = () => {
        setIsListening(!isListening);
        if (!isListening) {
            // Simulate listening animation then auto-stop
            setTimeout(() => {
                setIsListening(false);
                setInputValue("I need an electrician urgently for flickering lights.");
            }, 3000);
        }
    };

    const handleConfirm = () => {
        navigate('/confirmation');
    };

    return (
        <div className="pt-24 pb-6 min-h-screen px-4 md:px-8 max-w-7xl mx-auto flex gap-6 h-[calc(100vh-2rem)]">
            {/* Left: Chat Area */}
            <div className="flex-1 flex flex-col h-full relative">
                <GlassCard className="flex-1 flex flex-col overflow-hidden relative">

                    {/* Messages List */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-6 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                        {messages.map(msg => (
                            <ChatBubble key={msg.id} message={msg.text} isAi={msg.isAi} />
                        ))}
                        {isTyping && <ChatBubble isTyping isAi />}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-black/20 border-t border-white/10 mt-auto">
                        <form onSubmit={handleSendMessage} className="relative flex gap-2 items-center">
                            {isListening && (
                                <div className="absolute inset-x-0 -top-16 flex justify-center items-center gap-1 h-12 bg-black/60 backdrop-blur-md rounded-lg animate-fade-in border border-cyan-500/30">
                                    <div className="w-1 h-3 bg-cyan-400 rounded-full animate-[wave_0.5s_ease-in-out_infinite]"></div>
                                    <div className="w-1 h-5 bg-cyan-400 rounded-full animate-[wave_0.5s_ease-in-out_0.1s_infinite]"></div>
                                    <div className="w-1 h-8 bg-cyan-400 rounded-full animate-[wave_0.5s_ease-in-out_0.2s_infinite]"></div>
                                    <div className="w-1 h-5 bg-cyan-400 rounded-full animate-[wave_0.5s_ease-in-out_0.3s_infinite]"></div>
                                    <div className="w-1 h-3 bg-cyan-400 rounded-full animate-[wave_0.5s_ease-in-out_0.4s_infinite]"></div>
                                    <span className="ml-2 text-sm text-cyan-300 font-mono">Listening...</span>
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={toggleListening}
                                className={`p-3 rounded-full transition-all duration-300 ${isListening ? 'bg-red-500/20 text-red-500 animate-pulse' : 'bg-white/5 text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10'}`}
                            >
                                <Mic className="w-5 h-5" />
                            </button>

                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Type your request or use voice..."
                                className="flex-1 bg-transparent border-none focus:ring-0 text-white placeholder-slate-500"
                            />

                            <Button type="submit" variant="primary" className="p-3 rounded-xl px-4" disabled={!inputValue.trim()}>
                                <Send className="w-5 h-5" />
                            </Button>
                        </form>
                    </div>
                </GlassCard>
            </div>

            {/* Right: Booking Preview (Desktop Only) */}
            <div className="hidden lg:flex w-[400px] flex-col gap-4">
                <PreviewCard data={bookingData} onEdit={() => alert("Edit modal would open here")} />

                {/* Suggestion Chips */}
                {!bookingData.service && (
                    <div className="grid grid-cols-2 gap-3 animate-fade-in">
                        {['AC Repair', 'Plumbing', 'Cleaning', 'Pest Control'].map(service => (
                            <button
                                key={service}
                                onClick={() => setInputValue(`I need ${service}`)}
                                className="p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-sm text-slate-300 hover:text-cyan-400 hover:border-cyan-500/30 transition-all text-left"
                            >
                                {service}
                            </button>
                        ))}
                    </div>
                )}

                {/* Confirmation Action */}
                {bookingData.service && bookingData.date && (
                    <Button variant="primary" className="w-full mt-auto py-4 text-lg shadow-2xl shadow-cyan-500/20" onClick={handleConfirm}>
                        Confirm Booking
                    </Button>
                )}
            </div>
        </div>
    );
};

export default BookingInterface;
