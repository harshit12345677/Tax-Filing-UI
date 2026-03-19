import { useState } from 'react';
import { X, Send, Bot, User, Sparkles } from 'lucide-react';
import './AIAssistant.css';

const initialMessages = [
  {
    id: 1,
    role: 'assistant',
    text: "Hello! I'm your AI Tax Assistant. I can help you with tax questions, deduction suggestions, and filing guidance. How can I help you today?",
    time: '10:00 AM',
  },
  {
    id: 2,
    role: 'user',
    text: 'What deductions can I claim as a freelancer?',
    time: '10:02 AM',
  },
  {
    id: 3,
    role: 'assistant',
    text: "As a freelancer, you may be eligible for several deductions:\n\n- Home office (exclusive business use)\n- Business equipment (computers, software, supplies)\n- Health insurance (self-employed premiums)\n- Vehicle expenses (business mileage)\n- Professional development (courses, certifications)\n\nWould you like me to estimate any of these for you?",
    time: '10:02 AM',
  },
  {
    id: 4,
    role: 'user',
    text: 'Yes, can you estimate my home office deduction?',
    time: '10:05 AM',
  },
  {
    id: 5,
    role: 'assistant',
    text: "To calculate your home office deduction, I'll need:\n\n- Total home area: square footage of your home\n- Office area: square footage dedicated to your office\n- Annual housing costs: rent/mortgage, utilities, insurance\n\nYou can use the Simplified Method ($5/sq ft, up to 300 sq ft = max $1,500) or the Regular Method based on actual expenses.\n\nShall I help you with either method?",
    time: '10:05 AM',
  },
];

function AIAssistant({ onClose }) {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = {
      id: Date.now(),
      role: 'user',
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // Simulate AI response
    setTimeout(() => {
      const aiMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        text: "I'm analyzing your question. Based on your tax profile, I'd recommend reviewing your Schedule C and ensuring all business expenses are properly categorized. Would you like me to walk you through that?",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, aiMsg]);
    }, 1200);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <aside className="assistant">
      <div className="assistant__header">
        <div className="assistant__header-left">
          <div className="assistant__header-icon">
            <Sparkles size={18} />
          </div>
          <div>
            <h3 className="assistant__header-title">AI Tax Assistant</h3>
            <span className="assistant__header-status">Online</span>
          </div>
        </div>
        <button className="assistant__close" onClick={onClose}>
          <X size={18} />
        </button>
      </div>

      <div className="assistant__messages">
        {messages.map((msg) => (
          <div key={msg.id} className={`assistant__msg assistant__msg--${msg.role}`}>
            <div className="assistant__msg-avatar">
              {msg.role === 'assistant' ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className="assistant__msg-bubble">
              {msg.text.split('\n\n').map((block, index) => (
                <div key={index} className="assistant__msg-text">
                  {block.split('\n').map((line, lineIndex) => (
                    <p key={lineIndex} className="assistant__msg-line">{line}</p>
                  ))}
                </div>
              ))}
              <span className="assistant__msg-time">{msg.time}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="assistant__input-area">
        <div className="assistant__suggestions">
          <button className="assistant__suggestion" onClick={() => setInput('What forms do I need?')}>
            What forms do I need?
          </button>
          <button className="assistant__suggestion" onClick={() => setInput('Help me with deductions')}>
            Help with deductions
          </button>
        </div>
        <div className="assistant__input-wrapper">
          <textarea
            className="assistant__input"
            placeholder="Ask about your taxes..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
          <button
            className={`assistant__send ${input.trim() ? 'assistant__send--active' : ''}`}
            onClick={handleSend}
            disabled={!input.trim()}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default AIAssistant;
