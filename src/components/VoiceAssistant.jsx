import { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { Mic, MicOff, X, MessageSquare, Send, Loader2, Check } from 'lucide-react';
import './VoiceAssistant.css';

const responses = {
  greeting: [
    "Hello! Welcome to Advenware Systems. I'm your virtual assistant. How can I help you today?",
    "Hi there! I'm here to help you explore our services and answer any questions about Advenware Systems."
  ],
  services: [
    "We offer Website Development, Mobile Applications, Business Management Systems, POS Systems, Custom Software, SaaS Solutions, and Digital Transformation. Which area interests you?",
    "Our services cover the full digital spectrum: web, mobile, enterprise systems, and cloud platforms. What are you looking to build?"
  ],
  pricing: [
    "Our pricing starts from KES 85,000 for websites, KES 285,000 for mobile apps, and KES 95,000 for POS systems. Visit our Pricing Calculator for a detailed quotation.",
    "We have transparent, package-based pricing. Use our interactive calculator to configure your requirements and get an instant quote in KES."
  ],
  contact: [
    "You can reach us on WhatsApp at +254 116 144 095 or email allaboutdennis945@gmail.com. We typically respond within 24 hours.",
    "The fastest way to connect is via WhatsApp: +254 116 144 095. You can also use the contact form on this page."
  ],
  portfolio: [
    "Our featured projects include Africapay (fintech), M-Farmer (agritech), RetailPro POS (retail), HealthLink (healthcare), EduVault (education), and Logistics360 (logistics).",
    "We've delivered 150+ projects across 12+ countries. Check out our Portfolio section for detailed case studies with outcomes and technologies."
  ],
  about: [
    "Advenware Systems was founded in 2018. We're a team of 25+ engineers building digital products for clients across Africa, Europe, and the Middle East.",
    "We're a technology company based in Nairobi with offices in Dubai and London. 98% client retention, 150+ projects delivered since 2018."
  ],
  fallback: [
    "I'm not sure I understand. You can ask me about our services, pricing, portfolio, or contact details. Or try saying 'services', 'pricing', or 'contact'.",
    "I can help with information about our services, pricing, projects, or how to get in touch. What would you like to know?"
  ]
};

const keywords = {
  services: ['service', 'offer', 'do', 'build', 'develop', 'create', 'make'],
  pricing: ['price', 'cost', 'quote', 'quotation', 'budget', 'how much', 'ksh', 'kes'],
  contact: ['contact', 'reach', 'email', 'phone', 'whatsapp', 'call', 'talk', 'speak'],
  portfolio: ['project', 'portfolio', 'work', 'case study', 'example', 'client', 'done'],
  about: ['who', 'about', 'company', 'team', 'founded', 'history', 'advenware']
};

export default function VoiceAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: responses.greeting[0] }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [recognition, setRecognition] = useState(null);
  const [support, setSupport] = useState({ speechRecognition: false, speechSynthesis: false });
  const messagesEndRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const speechSynthesis = window.speechSynthesis;

    setSupport({
      speechRecognition: !!SpeechRecognition,
      speechSynthesis: !!speechSynthesis
    });

    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'en-US';

      rec.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
        handleSend(transcript);
      };

      rec.onerror = () => {
        setIsListening(false);
        addBotMessage("Sorry, I couldn't hear that clearly. Please try typing your question.");
      };

      rec.onend = () => setIsListening(false);

      setRecognition(rec);
    }

    return () => {
      if (recognition) {
        recognition.abort();
      }
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      const navHeight = document.querySelector('.navbar')?.offsetHeight || 80;
      const targetPosition = element.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: targetPosition, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const categorizeInput = (text) => {
    const lower = text.toLowerCase();
    for (const [category, words] of Object.entries(keywords)) {
      if (words.some(word => lower.includes(word))) return category;
    }
    return 'fallback';
  };

  const getResponse = (category) => {
    const options = responses[category] || responses.fallback;
    return options[Math.floor(Math.random() * options.length)];
  };

  const speak = useCallback((text) => {
    if (!support.speechSynthesis) return;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, [support.speechSynthesis]);

  const addBotMessage = (text) => {
    const id = Date.now();
    setMessages(prev => [...prev, { id, type: 'bot', text }]);
    speak(text);
  };

  const handleSend = (text = inputValue.trim()) => {
    if (!text) return;

    const userText = text;
    setInputValue('');
    setMessages(prev => [...prev, { id: Date.now(), type: 'user', text: userText }]);

    setTimeout(() => {
      const category = categorizeInput(userText);
      const response = getResponse(category);
      addBotMessage(response);

      if (category === 'services') scrollToSection('#services');
      else if (category === 'pricing') scrollToSection('#pricing');
      else if (category === 'contact') scrollToSection('#contact');
      else if (category === 'portfolio') scrollToSection('#portfolio');
      else if (category === 'about') scrollToSection('#about');
    }, 500);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const toggleListening = () => {
    if (!recognition) return;
    if (isListening) {
      recognition.abort();
    } else {
      try {
        recognition.start();
        setIsListening(true);
      } catch {
        setIsListening(false);
      }
    }
  };

  const quickActions = [
    { label: 'Our Services', action: () => { handleSend('services'); scrollToSection('#services'); } },
    { label: 'Pricing Calculator', action: () => { handleSend('pricing'); scrollToSection('#pricing'); } },
    { label: 'View Portfolio', action: () => { handleSend('portfolio'); scrollToSection('#portfolio'); } },
    { label: 'Contact Us', action: () => { handleSend('contact'); scrollToSection('#contact'); } }
  ];

  return (
    <>
      <button
        className={`voice-trigger ${isOpen ? 'open' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close voice assistant' : 'Open voice assistant'}
        aria-controls="voice-panel"
      >
        <div className="trigger-ring" aria-hidden="true" />
        <div className="trigger-icon">
          <MessageSquare size={24} strokeWidth={2} />
        </div>
        <span className="trigger-text">Opening Advenware Systems</span>
      </button>

      {isOpen && (
        <div className="voice-overlay" onClick={() => setIsOpen(false)} aria-hidden="true" />
      )}

      {isOpen && (
        <div
          ref={panelRef}
          id="voice-panel"
          className="voice-panel"
          role="dialog"
          aria-modal="true"
          aria-labelledby="voice-title"
        >
          <header className="voice-header">
            <div className="voice-header-left">
              <div className="voice-avatar" aria-hidden="true">
                <MessageSquare size={20} strokeWidth={2} />
              </div>
              <div>
                <h3 id="voice-title">Advenware Assistant</h3>
                <span className="voice-status">
                  {support.speechRecognition ? 'Voice ready' : 'Text only'}
                </span>
              </div>
            </div>
            <button
              className="voice-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              <X size={20} strokeWidth={2} />
            </button>
          </header>

          <div className="voice-messages" role="log" aria-live="polite" aria-label="Conversation">
            {messages.map((msg) => (
              <div key={msg.id} className={`voice-message ${msg.type}`}>
                <div className="message-avatar" aria-hidden="true">
                  {msg.type === 'bot' ? (
                    <MessageSquare size={16} strokeWidth={2} />
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" width={16} height={16}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>
                  )}
                </div>
                <div className="message-content">
                  <p>{msg.text}</p>
                  <span className="message-time">{new Date(msg.id).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <div className="voice-quick-actions" role="group" aria-label="Quick actions">
            {quickActions.map((action, i) => (
              <button
                key={i}
                className="quick-action-btn"
                onClick={action.action}
                type="button"
              >
                {action.label}
              </button>
            ))}
          </div>

          <div className="voice-input-area">
            <div className="voice-input-wrapper">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type your question..."
                className="voice-input"
                aria-label="Your message"
                disabled={isSpeaking}
              />
              <button
                className={`voice-mic-btn ${isListening ? 'listening' : ''}`}
                onClick={toggleListening}
                disabled={!support.speechRecognition || isSpeaking}
                aria-label={isListening ? 'Stop listening' : 'Start voice input'}
                aria-pressed={isListening}
              >
                {isListening ? <MicOff size={18} strokeWidth={2} /> : <Mic size={18} strokeWidth={2} />}
              </button>
            </div>
            <button
              className="voice-send-btn"
              onClick={handleSend}
              disabled={!inputValue.trim() || isSpeaking}
              aria-label="Send message"
            >
              {isSpeaking ? <Loader2 size={18} strokeWidth={2} className="spinning" /> : <Send size={18} strokeWidth={2} />}
            </button>
          </div>

          {!support.speechRecognition && (
            <p className="voice-notice">
              Voice input not supported in this browser. Please type your questions.
            </p>
          )}
        </div>
      )}
    </>
  );
}