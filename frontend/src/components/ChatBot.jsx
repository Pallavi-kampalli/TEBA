import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, X, Send, Mic, MicOff, Volume2, Pause, Play, 
  Sparkles, Bot, User, ArrowRight, CornerDownLeft
} from 'lucide-react';

export function ChatBot({ lang = 'te', t, currentBillData, consumptionHistory = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [speakingIndex, setSpeakingIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const recognitionRef = useRef(null);
  const synthRef = useRef(null);

  // Initialize initial greeting message when language changes
  useEffect(() => {
    const welcomeMsg = lang === 'te' 
      ? 'నమస్కారం! నేను మీ తెలంగాణ విద్యుత్ సహాయకుడిని. మీ కరెంట్ బిల్లు, గృహజ్యోతి పథకం లేదా విద్యుత్ పొదుపు గురించి ఏదైనా అడగండి.'
      : 'Hello! I am your Telangana Electricity Assistant. Ask me anything about your electricity bill, Gruha Jyothi scheme, or energy saving tips.';

    setMessages([
      {
        sender: 'bot',
        text: welcomeMsg,
        chips: lang === 'te' 
          ? ['ఈ బిల్లు ఎందుకు వచ్చింది?', 'గృహజ్యోతి పథకం', 'ఎప్పుడు చెల్లించాలి?', 'ఆదా చిట్కాలు']
          : ['Why this bill amount?', 'Gruha Jyothi Scheme', 'When is due date?', 'Energy saving tips']
      }
    ]);
  }, [lang]);

  // Scroll to bottom on new message
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Web Speech API Voice Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = lang === 'te' ? 'te-IN' : 'en-IN';

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInput(transcript);
          handleSendMessage(transcript);
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
    }
  }, [lang]);

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert(lang === 'te' 
        ? 'మీ బ్రౌజర్ వాయిస్ రికగ్నిషన్ సపోర్ట్ చేయడం లేదు.' 
        : 'Voice speech recognition is not supported in this browser.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current.lang = lang === 'te' ? 'te-IN' : 'en-IN';
        recognitionRef.current.start();
      } catch (err) {
        console.error('Speech recognition start failed:', err);
      }
    }
  };

  // Text-to-Speech (Voice Output)
  const handleSpeak = (text, index) => {
    const synth = window.speechSynthesis;
    if (!synth) return;

    if (speakingIndex === index) {
      synth.cancel();
      setSpeakingIndex(null);
      return;
    }

    synth.cancel();
    const utt = new SpeechSynthesisUtterance(text);
    utt.rate = 0.95;

    const voices = synth.getVoices();
    const teluguVoice = voices.find(v => v.lang.includes('te') || v.name.includes('Telugu'));
    const indianVoice = voices.find(v => v.lang.includes('en-IN') || v.name.includes('India'));

    if (lang === 'te' && teluguVoice) {
      utt.voice = teluguVoice;
    } else if (indianVoice) {
      utt.voice = indianVoice;
    }

    utt.onstart = () => setSpeakingIndex(index);
    utt.onend = () => setSpeakingIndex(null);
    utt.onerror = () => setSpeakingIndex(null);

    synth.speak(utt);
  };

  const handleSendMessage = async (textToSend) => {
    const queryText = (textToSend || input).trim();
    if (!queryText) return;

    // Add user message
    const userMsg = { sender: 'user', text: queryText };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          lang: lang,
          current_bill: currentBillData,
          history: consumptionHistory,
        }),
      });
      const data = await res.json();

      const botReply = lang === 'te' ? data.reply_te : data.reply_en;
      const botMsg = {
        sender: 'bot',
        text: botReply,
        chips: data.chips || []
      };

      setMessages(prev => [...prev, botMsg]);

      // If user was using voice, speak the reply aloud automatically
      if (isListening) {
        handleSpeak(botReply, messages.length + 1);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: lang === 'te' ? 'క్షమించండి, సర్వర్‌ను సంప్రదించలేకపోయాను.' : 'Sorry, could not connect to server.'
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="teba-chatbot-wrapper">
      {/* Floating Pill Button to Toggle Chatbot */}
      {!isOpen && (
        <button
          className="chatbot-floating-trigger"
          onClick={() => setIsOpen(true)}
          aria-label="Open Voice Assistant & Chatbot"
        >
          <div className="trigger-icon-pulse">
            <Bot size={22} color="#FFFFFF" />
          </div>
          <span className="trigger-label">
            {lang === 'te' ? 'వాయిస్ సహాయకుడు' : 'Voice Assistant'}
          </span>
          <span className="trigger-badge">⚡</span>
        </button>
      )}

      {/* Chat Window Panel */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <div className="chatbot-avatar-circle">
                <Bot size={20} color="#FFFFFF" />
              </div>
              <div>
                <h3 className="chatbot-header-title">
                  {lang === 'te' ? 'విద్యుత్ సహాయకుడు (TEBA)' : 'Electricity Assistant (TEBA)'}
                </h3>
                <span className="chatbot-status-indicator">
                  <span className="status-dot-green" />
                  {lang === 'te' ? 'తెలుగు & English సపోర్ట్' : 'Bilingual Telugu & English'}
                </span>
              </div>
            </div>

            <button
              className="chatbot-close-btn"
              onClick={() => {
                if (window.speechSynthesis) window.speechSynthesis.cancel();
                setIsOpen(false);
              }}
              aria-label="Close Chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Scroll Area */}
          <div className="chatbot-messages-area">
            {messages.map((m, idx) => (
              <div key={idx} className={`chat-message-row ${m.sender}`}>
                {m.sender === 'bot' && (
                  <div className="bot-msg-avatar">
                    <Bot size={15} color="#FFFFFF" />
                  </div>
                )}
                <div className={`chat-bubble ${m.sender}`}>
                  <p className="chat-text" style={{ color: m.sender === 'user' ? '#FFFFFF' : '#181816', margin: 0, fontWeight: 500, fontSize: '0.9rem' }}>
                    {m.text}
                  </p>

                  {/* Audio Speaker Button for Bot Messages */}
                  {m.sender === 'bot' && (
                    <button
                      className={`chat-speak-btn ${speakingIndex === idx ? 'speaking' : ''}`}
                      style={{ color: '#181816' }}
                      onClick={() => handleSpeak(m.text, idx)}
                      title={lang === 'te' ? 'సమాధానం వినండి' : 'Listen to response'}
                    >
                      {speakingIndex === idx ? <Pause size={13} /> : <Volume2 size={13} />}
                      <span style={{ color: '#181816' }}>{speakingIndex === idx ? (lang === 'te' ? 'ఆపండి' : 'Stop') : (lang === 'te' ? 'వినండి' : 'Listen')}</span>
                    </button>
                  )}

                  {/* Quick Chips if attached to bot message */}
                  {m.chips && m.chips.length > 0 && idx === messages.length - 1 && (
                    <div className="chat-chips-container">
                      {m.chips.map((chip, cIdx) => (
                        <button
                          key={cIdx}
                          className="chat-chip-pill"
                          style={{ color: '#181816', fontWeight: 600 }}
                          onClick={() => handleSendMessage(chip)}
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="chat-message-row bot">
                <div className="bot-msg-avatar">
                  <Bot size={15} color="#FFFFFF" />
                </div>
                <div className="chat-bubble bot typing-indicator">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input & Voice Controls */}
          <div className="chatbot-input-area">
            <button
              className={`chat-mic-btn ${isListening ? 'listening' : ''}`}
              onClick={toggleListening}
              title={isListening ? (lang === 'te' ? 'వినడం ఆపండి' : 'Stop listening') : (lang === 'te' ? 'మాట్లాడండి' : 'Speak')}
            >
              {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>

            <input
              type="text"
              className="chat-text-input"
              style={{ color: '#181816', fontWeight: 600 }}
              placeholder={isListening 
                ? (lang === 'te' ? 'వింటున్నాను... మాట్లాడండి' : 'Listening... Speak now') 
                : (lang === 'te' ? 'ప్రశ్న అడగండి (తెలుగు లేదా English)...' : 'Ask a question in Telugu or English...')}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSendMessage();
              }}
            />

            <button
              className="chat-send-btn"
              onClick={() => handleSendMessage()}
              disabled={!input.trim()}
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
