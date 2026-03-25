import { useState } from 'react';
import { Routes, Route, useParams } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import AIAssistant from './components/AIAssistant/AIAssistant';
import AccountsList from './components/AccountsList/AccountsList';
import Dashboard from './components/Dashboard/Dashboard';
import TaxForms from './components/TaxForms/TaxForms';
import Documents from './components/Documents/Documents';
import Deductions from './components/Deductions/Deductions';
import Reports from './components/Reports/Reports';
import Settings from './components/Settings/Settings';
import './App.css';

// Wrapper that provides an account-scoped layout with sidebar + header + content
function AccountLayout() {
  const { accountId } = useParams();
  const [assistantOpen, setAssistantOpen] = useState(false);

  return (
    <div className="app">
      <Sidebar accountId={accountId} />
      <div className="app__main">
        <Header
          accountId={accountId}
          onToggleAssistant={() => setAssistantOpen(!assistantOpen)}
        />
        <div className="app__content-wrapper">
          <main className={`app__content ${assistantOpen ? 'app__content--with-assistant' : ''}`}>
            <Routes>
              <Route path="dashboard" element={<Dashboard accountId={accountId} />} />
              <Route path="tax-forms" element={<TaxForms />} />
              <Route path="documents" element={<Documents />} />
              <Route path="deductions" element={<Deductions />} />
              <Route path="reports" element={<Reports />} />
              <Route path="settings" element={<Settings />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </main>
          {assistantOpen && <AIAssistant onClose={() => setAssistantOpen(false)} />}
        </div>
      </div>
    </div>
  );
}

// Root layout — only shows accounts list, no sidebar
function RootLayout() {
  return (
    <div className="app app--accounts">
      <div className="app__accounts-header">
        <div className="app__accounts-brand">
          <span className="app__accounts-brand-name">TaxAssist</span>
          <span className="app__accounts-brand-sub">CA Portal</span>
        </div>
        <div className="app__accounts-user">
          <div className="app__accounts-avatar">CA</div>
          <span className="app__accounts-username">CA Anand Verma</span>
        </div>
      </div>
      <AccountsList />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />} />
      <Route path="/accounts/:accountId/*" element={<AccountLayout />} />
      <Route path="*" element={<RootLayout />} />
    </Routes>
  );
}

export default App;
