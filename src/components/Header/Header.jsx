import { Search, Bell, MessageSquare, ChevronDown } from 'lucide-react';
import './Header.css';

const accountNames = {
  '1': 'Raj Mehta',
  '2': 'Sunita Kapoor',
  '3': 'Patel Trading Co.',
  '4': 'Dr. Anika Sharma',
  '5': 'Verma & Sons LLP',
  '6': 'Priya Nair',
};

function Header({ onToggleAssistant, accountId }) {
  const clientName = accountId ? accountNames[accountId] : null;

  return (
    <header className="header">
      <div className="header__left">
        <h1 className="header__title">
          {clientName ? `${clientName}` : 'Tax Filing Dashboard'}
        </h1>
        <span className="header__subtitle">
          {clientName ? 'FY 2024-25 · ITR Filing' : 'Tax Year 2024'}
        </span>
      </div>

      <div className="header__center">
        <div className="header__search">
          <Search size={18} className="header__search-icon" />
          <input
            type="text"
            className="header__search-input"
            placeholder="Search forms, documents, deductions..."
          />
        </div>
      </div>

      <div className="header__right">
        <button className="header__action-btn" onClick={onToggleAssistant} title="AI Assistant">
          <MessageSquare size={20} />
        </button>
        <button className="header__action-btn header__action-btn--notification" title="Notifications">
          <Bell size={20} />
          <span className="header__notification-badge">3</span>
        </button>
        <div className="header__user">
          <div className="header__user-avatar">CA</div>
          <span className="header__user-name">Anand</span>
          <ChevronDown size={16} className="header__user-chevron" />
        </div>
      </div>
    </header>
  );
}

export default Header;
