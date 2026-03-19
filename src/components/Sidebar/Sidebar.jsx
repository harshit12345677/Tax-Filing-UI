import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FileText,
  FolderOpen,
  Receipt,
  BarChart3,
  Settings,
  LogOut,
  Calculator
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/tax-forms', label: 'Tax Forms', icon: FileText },
  { path: '/documents', label: 'Documents', icon: FolderOpen },
  { path: '/deductions', label: 'Deductions', icon: Receipt },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
  { path: '/settings', label: 'Settings', icon: Settings },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar__header">
        <div className="sidebar__logo">
          <div className="sidebar__logo-icon">
            <Calculator size={22} />
          </div>
          <div className="sidebar__logo-text">
            <span className="sidebar__logo-title">TaxAssist</span>
            <span className="sidebar__logo-subtitle">Filing Assistant</span>
          </div>
        </div>
      </div>

      <nav className="sidebar__nav">
        <ul className="sidebar__nav-list">
          {navItems.map((item) => (
            <li key={item.path} className="sidebar__nav-item">
              <NavLink
                to={item.path}
                end={item.path === '/'}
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
          <div className="sidebar__user-avatar">JD</div>
          <div className="sidebar__user-info">
            <span className="sidebar__user-name">John Doe</span>
            <span className="sidebar__user-role">Individual Filer</span>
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
