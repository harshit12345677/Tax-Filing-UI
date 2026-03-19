import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar/Sidebar';
import Header from './components/Header/Header';
import AIAssistant from './components/AIAssistant/AIAssistant';
import Dashboard from './components/Dashboard/Dashboard';
import TaxForms from './components/TaxForms/TaxForms';
import Documents from './components/Documents/Documents';
import Deductions from './components/Deductions/Deductions';
import Reports from './components/Reports/Reports';
import Settings from './components/Settings/Settings';
import './App.css';

function App() {
  const [assistantOpen, setAssistantOpen] = useState(true);

  return (
    <div className="app">
      <Sidebar />
      <div className="app__main">
        <Header onToggleAssistant={() => setAssistantOpen(!assistantOpen)} />
        <div className="app__content-wrapper">
          <main className={`app__content ${assistantOpen ? 'app__content--with-assistant' : ''}`}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/tax-forms" element={<TaxForms />} />
              <Route path="/documents" element={<Documents />} />
              <Route path="/deductions" element={<Deductions />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="*" element={<Dashboard />} />
            </Routes>
          </main>
          {assistantOpen && <AIAssistant onClose={() => setAssistantOpen(false)} />}
        </div>
      </div>
    </div>
  );
}

export default App;
