import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Receipt,
  BarChart3,
  Settings,
  LogOut,
  Calculator,
  ChevronLeft,
} from 'lucide-react';
import './Sidebar.css';

const accounts = {
  '1': { name: 'Raj Mehta', pan: 'ABCPM1234D' },
  '2': { name: 'Sunita Kapoor', pan: 'FGHSK5678E' },
  '3': { name: 'Patel Trading Co.', pan: 'AACCP9012F' },
  '4': { name: 'Dr. Anika Sharma', pan: 'BIJPS2345G' },
  '5': { name: 'Verma & Sons LLP', pan: 'AABFV3456H' },
  '6': { name: 'Priya Nair', pan: 'CMNPN6789J' },
};

const navItems = [
  { path: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: 'tax-forms', label: 'Tax Forms', icon: FileText },
  { path: 'documents', label: 'Documents', icon: FolderOpen },
  { path: 'deductions', label: 'Deductions', icon: Receipt },
  { path: 'reports', label: 'Reports', icon: BarChart3 },
  { path: 'settings', label: 'Settings', icon: Settings },
];

function Sidebar({ accountId }) {
  const navigate = useNavigate();
  const account = accounts[accountId] || { name: 'Client', pan: '' };
  const basePath = `/accounts/${accountId}`;

  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <div className="sidebar__logo-icon">
            <Calculator size={22} />
          </div>
          <div className="sidebar__logo-text">
            <span className="sidebar__logo-title">TaxAssist</span>
            <span className="sidebar__logo-subtitle">CA Portal</span>
          </div>
        </div>
      </div>

      {/* Back to Accounts */}
      <button
        className="sidebar__back-btn"
        onClick={() => navigate('/')}
      >
        <ChevronLeft size={16} />
        All Clients
      </button>

      {/* Client Chip */}
      <div className="sidebar__client-chip">
        <div className="sidebar__client-avatar">
          {account.name.split(' ').map(w => w[0]).slice(0, 2).join('')}
        </div>
        <div className="sidebar__client-info">
          <span className="sidebar__client-name">{account.name}</span>
          <span className="sidebar__client-pan">{account.pan}</span>
        </div>
      </div>

      <nav className="sidebar__nav">
        <ul className="sidebar__nav-list">
          {navItems.map((item) => (
            <li key={item.path} className="sidebar__nav-item">
              <NavLink
                to={`${basePath}/${item.path}`}
                className={({ isActive }) =>
                  `sidebar__nav-link ${isActive ? 'sidebar__nav-link--active' : ''}`
                }
              >
                <item.icon size={20} className="sidebar__nav-icon" />
                <span>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar__footer">
        <div className="sidebar__user">
          <div className="sidebar__user-avatar">CA</div>
          <div className="sidebar__user-info">
            <span className="sidebar__user-name">CA Anand Verma</span>
            <span className="sidebar__user-role">Chartered Accountant</span>
          </div>
        </div>
        <button className="sidebar__logout" title="Sign out">
          <LogOut size={18} />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
