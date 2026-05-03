import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Send, X, Mic, MicOff, Volume2, VolumeX, Bot } from 'lucide-react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';

const AIChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([
    { role: 'model', text: 'Hello! I am your VotePath assistant. How can I help you with the election process today?' }
  ]);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { t, i18n } = useTranslation();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Speech Recognition Setup
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  const recognition = SpeechRecognition ? new SpeechRecognition() : null;

  if (recognition) {
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = i18n.language === 'hi' ? 'hi-IN' : 'en-US';

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
      setIsListening(false);
      handleSend(transcript);
    };

    recognition.onend = () => setIsListening(false);
  }

  const toggleListening = () => {
    if (isListening) {
      recognition?.stop();
    } else {
      recognition?.start();
      setIsListening(true);
    }
  };

  const speak = (text) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = i18n.language === 'hi' ? 'hi-IN' : 'en-US';
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async (overrideInput) => {
    const messageText = overrideInput || input;
    if (!messageText.trim()) return;

    const userMessage = { role: 'user', text: messageText };
    setMessages([...messages, userMessage]);
    setInput('');

    try {
      const history = messages
        .filter((m, i) => i > 0 || m.role === 'user') // Skip initial greeting
        .map(m => ({ role: m.role, parts: [{ text: m.text }] }));

      const response = await axios.post('http://localhost:5000/api/chat', {
        message: messageText,
        history: history
      });

      const aiMessage = { role: 'model', text: response.data.response };
      setMessages(prev => [...prev, aiMessage]);
      speak(aiMessage.text);
    } catch (error) {
      console.error('Chat Error:', error);
      const errorMsg = error.response?.status === 429 
        ? "The AI is currently busy (Rate Limit hit). Please wait a few seconds and try again."
        : "Sorry, I am having trouble connecting right now.";
      setMessages(prev => [...prev, { role: 'model', text: errorMsg }]);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', zIndex: 2000 }}>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="glass-card"
            style={{ width: '400px', height: '600px', marginBottom: '1rem', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}
          >
            {/* Header */}
            <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Bot size={24} color="var(--secondary)" />
                </div>
                <div>
                  <h4 style={{ margin: 0 }}>VotePath AI</h4>
                  <span style={{ fontSize: '0.75rem', color: '#10b981' }}>● Online</span>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={24} />
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {messages.map((msg, i) => (
                <div key={i} style={{ 
                  alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '80%',
                  padding: '1rem',
                  borderRadius: '18px',
                  background: msg.role === 'user' ? 'var(--primary)' : 'rgba(255,255,255,0.1)',
                  borderBottomRightRadius: msg.role === 'user' ? '4px' : '18px',
                  borderBottomLeftRadius: msg.role === 'model' ? '4px' : '18px',
                }}>
                  {msg.text}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.05)', borderTop: '1px solid var(--glass-border)' }}>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button 
                  onClick={toggleListening}
                  style={{ background: isListening ? 'var(--accent)' : 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '12px', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'white', transition: 'all 0.3s' }}
                >
                  {isListening ? <MicOff size={20} /> : <Mic size={20} />}
                </button>
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  className="premium-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                />
                <button 
                  onClick={() => handleSend()}
                  className="premium-btn" 
                  style={{ width: '45px', height: '45px', padding: 0, justifyContent: 'center', borderRadius: '12px' }}
                >
                  <Send size={20} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="premium-btn secondary"
        style={{ width: '64px', height: '64px', borderRadius: '50%', padding: 0, justifyContent: 'center', boxShadow: '0 8px 32px rgba(212, 175, 55, 0.4)' }}
      >
        <MessageSquare size={32} />
      </motion.button>
    </div>
  );
};

export default AIChat;
