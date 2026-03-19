import { User, Lock, Bell, CreditCard, Shield, LogOut } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import './Settings.css';

const settingsSections = [
  { title: 'Profile', desc: 'Personal and tax profile details', icon: User },
  { title: 'Security', desc: 'Password and two-factor authentication', icon: Lock },
  { title: 'Notifications', desc: 'Email and app alerts', icon: Bell },
  { title: 'Billing', desc: 'Subscription and payment method', icon: CreditCard },
  { title: 'Privacy', desc: 'Data sharing and visibility', icon: Shield },
];

function Settings() {
  return (
    <div className="settings">
      <SectionHeader
        title="Settings"
        subtitle="Manage your account and preferences"
        actions={(
          <button className="settings__logout">
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        )}
      />

      <div className="settings__grid">
        {settingsSections.map((section) => (
          <div key={section.title} className="settings__card">
            <div className="settings__card-icon">
              <section.icon size={18} />
            </div>
            <div>
              <h4 className="settings__card-title">{section.title}</h4>
              <p className="settings__card-desc">{section.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Settings;
