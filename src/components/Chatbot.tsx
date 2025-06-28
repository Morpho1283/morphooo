import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Send, MessageCircle, X, Bot, User } from 'lucide-react';

export const Chatbot: React.FC = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      text: "Salut ! Je suis Hajar 🎀, ton assistante financière personnelle. Comment puis-je t'aider aujourd'hui ?",
      fromUser: false,
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getHajarResponse = (userMessage: string) => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('budget') || lowerMessage.includes('dépense')) {
      return "💰 Excellente question sur le budget ! Je recommande la règle 50/30/20 : 50% pour les besoins, 30% pour les envies, et 20% pour l'épargne. Veux-tu que je t'aide à planifier ton budget ?";
    }
    
    if (lowerMessage.includes('épargne') || lowerMessage.includes('économiser')) {
      return "🏦 Super ! L'épargne est la clé de la liberté financière. Commence petit : même 100 MAD par mois peuvent faire une différence. As-tu un objectif d'épargne en tête ?";
    }
    
    if (lowerMessage.includes('objectif') || lowerMessage.includes('goal')) {
      return "🎯 Les objectifs financiers sont essentiels ! Fixe-toi des objectifs SMART : Spécifiques, Mesurables, Atteignables, Réalistes et Temporels. Quel est ton prochain objectif ?";
    }
    
    if (lowerMessage.includes('investir') || lowerMessage.includes('investissement')) {
      return "📈 L'investissement est un excellent moyen de faire fructifier ton argent ! Commence par te former, puis diversifie tes placements. Veux-tu des conseils sur les premiers pas ?";
    }
    
    if (lowerMessage.includes('merci') || lowerMessage.includes('thank')) {
      return "🌟 De rien ! Je suis là pour t'accompagner dans ton parcours financier. N'hésite pas à me poser d'autres questions !";
    }
    
    return "💌 Merci pour ton message ! Je vais analyser ta situation et te donner des conseils personnalisés. En attendant, explore les différentes sections de Flouss pour optimiser tes finances ! 🎀";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { 
      text: input, 
      fromUser: true, 
      timestamp: new Date() 
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const response = getHajarResponse(input);
      const botMessage = { 
        text: response, 
        fromUser: false, 
        timestamp: new Date() 
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);

    // Send email (in production, use a proper backend API)
    try {
      await fetch('https://formsubmit.co/ajax/bensahrihajar@gmail.com', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({ 
          message: input, 
          from: 'Chatbot Flouss - Utilisateur',
          timestamp: new Date().toISOString(),
          _captcha: false,
          _template: 'table'
        })
      });
    } catch (error) {
      console.error('Erreur d\'envoi email :', error);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 w-16 h-16 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center justify-center ${
          isOpen 
            ? 'bg-gray-600 hover:bg-gray-700' 
            : 'bg-gradient-to-r from-[#fd6c9e] to-pink-500 hover:from-pink-500 hover:to-[#fd6c9e]'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <div className="relative">
            <Bot className="w-6 h-6 text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        )}
      </button>

      {/* Chatbot Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border border-gray-200 z-40 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#fd6c9e] to-pink-500 p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-6 h-6" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white"></div>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Hajar 🎀</h3>
                <p className="text-sm text-white/80">Assistante Financière</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.fromUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start gap-2 max-w-[80%] ${msg.fromUser ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    msg.fromUser 
                      ? 'bg-[#fd6c9e] text-white' 
                      : 'bg-white border-2 border-pink-200'
                  }`}>
                    {msg.fromUser ? (
                      <User className="w-4 h-4" />
                    ) : (
                      <Bot className="w-4 h-4 text-[#fd6c9e]" />
                    )}
                  </div>
                  <div className={`rounded-2xl px-4 py-3 ${
                    msg.fromUser
                      ? 'bg-[#fd6c9e] text-white rounded-br-md'
                      : 'bg-white text-gray-800 rounded-bl-md shadow-sm border border-gray-100'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <p className={`text-xs mt-1 ${
                      msg.fromUser ? 'text-white/70' : 'text-gray-500'
                    }`}>
                      {msg.timestamp.toLocaleTimeString('fr-FR', { 
                        hour: '2-digit', 
                        minute: '2-digit' 
                      })}
                    </p>
                  </div>
                </div>
              </div>
            ))}
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex items-start gap-2 max-w-[80%]">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-white border-2 border-pink-200">
                    <Bot className="w-4 h-4 text-[#fd6c9e]" />
                  </div>
                  <div className="bg-white text-gray-800 rounded-2xl rounded-bl-md shadow-sm border border-gray-100 px-4 py-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-[#fd6c9e] rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-[#fd6c9e] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-[#fd6c9e] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Écris à Hajar..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#fd6c9e] focus:border-transparent transition-all"
                disabled={isTyping}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="px-4 py-3 bg-[#fd6c9e] text-white rounded-xl hover:bg-pink-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Tes messages sont envoyés à Hajar pour un suivi personnalisé 💌
            </p>
          </div>
        </div>
      )}
    </>
  );
};