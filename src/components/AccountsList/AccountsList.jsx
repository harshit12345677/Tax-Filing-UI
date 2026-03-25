import { useNavigate } from 'react-router-dom';
import {
  User,
  AlertCircle,
  CheckCircle2,
  Clock,
  ChevronRight,
  Search,
  Filter,
  Plus,
  Building2,
  FileText,
} from 'lucide-react';
import './AccountsList.css';

const accounts = [
  {
    id: '1',
    name: 'Raj Mehta',
    pan: 'ABCPM1234D',
    type: 'Individual',
    filingStatus: 'In Progress',
    statusType: 'warning',
    taxYear: 'FY 2024-25',
    income: '₹18,50,000',
    dueDate: 'Jul 31, 2025',
    avatar: 'RM',
  },
  {
    id: '2',
    name: 'Sunita Kapoor',
    pan: 'FGHSK5678E',
    type: 'Individual',
    filingStatus: 'Completed',
    statusType: 'success',
    taxYear: 'FY 2024-25',
    income: '₹9,20,000',
    dueDate: 'Jul 31, 2025',
    avatar: 'SK',
  },
  {
    id: '3',
    name: 'Patel Trading Co.',
    pan: 'AACCP9012F',
    type: 'Business',
    filingStatus: 'Pending Review',
    statusType: 'danger',
    taxYear: 'FY 2024-25',
    income: '₹1,24,00,000',
    dueDate: 'Oct 31, 2025',
    avatar: 'PT',
  },
  {
    id: '4',
    name: 'Dr. Anika Sharma',
    pan: 'BIJPS2345G',
    type: 'Individual',
    filingStatus: 'Not Started',
    statusType: 'muted',
    taxYear: 'FY 2024-25',
    income: '₹32,00,000',
    dueDate: 'Jul 31, 2025',
    avatar: 'AS',
  },
  {
    id: '5',
    name: 'Verma & Sons LLP',
    pan: 'AABFV3456H',
    type: 'LLP',
    filingStatus: 'In Progress',
    statusType: 'warning',
    taxYear: 'FY 2024-25',
    income: '₹78,50,000',
    dueDate: 'Nov 30, 2025',
    avatar: 'VS',
  },
  {
    id: '6',
    name: 'Priya Nair',
    pan: 'CMNPN6789J',
    type: 'Individual',
    filingStatus: 'Completed',
    statusType: 'success',
    taxYear: 'FY 2024-25',
    income: '₹6,40,000',
    dueDate: 'Jul 31, 2025',
    avatar: 'PN',
  },
];

const statusIcon = {
  success: CheckCircle2,
  warning: Clock,
  danger: AlertCircle,
  muted: FileText,
};

function AccountsList() {
  const navigate = useNavigate();

  const handleAccountClick = (id) => {
    navigate(`/accounts/${id}/dashboard`);
  };

  return (
    <div className="accounts-list">
      {/* Page Header */}
      <div className="accounts-list__header">
        <div className="accounts-list__header-left">
          <h2 className="accounts-list__title">Client Accounts</h2>
          <span className="accounts-list__subtitle">
            {accounts.length} clients · FY 2024-25
          </span>
        </div>
        <div className="accounts-list__header-actions">
          <button className="accounts-list__btn accounts-list__btn--secondary">
            <Filter size={16} />
            Filter
          </button>
          <button className="accounts-list__btn accounts-list__btn--primary">
            <Plus size={16} />
            Add Client
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="accounts-list__search-wrap">
        <Search size={18} className="accounts-list__search-icon" />
        <input
          className="accounts-list__search"
          type="text"
          placeholder="Search by name, PAN or filing status…"
        />
      </div>

      {/* Summary Strip */}
      <div className="accounts-list__summary">
        <div className="accounts-list__summary-item">
          <span className="accounts-list__summary-count accounts-list__summary-count--success">2</span>
          <span className="accounts-list__summary-label">Completed</span>
        </div>
        <div className="accounts-list__summary-divider" />
        <div className="accounts-list__summary-item">
          <span className="accounts-list__summary-count accounts-list__summary-count--warning">2</span>
          <span className="accounts-list__summary-label">In Progress</span>
        </div>
        <div className="accounts-list__summary-divider" />
        <div className="accounts-list__summary-item">
          <span className="accounts-list__summary-count accounts-list__summary-count--danger">1</span>
          <span className="accounts-list__summary-label">Pending Review</span>
        </div>
        <div className="accounts-list__summary-divider" />
        <div className="accounts-list__summary-item">
          <span className="accounts-list__summary-count accounts-list__summary-count--muted">1</span>
          <span className="accounts-list__summary-label">Not Started</span>
        </div>
      </div>

      {/* Accounts Table */}
      <div className="accounts-list__table-wrap">
        <table className="accounts-list__table">
          <thead className="accounts-list__thead">
            <tr>
              <th>Client</th>
              <th>PAN</th>
              <th>Type</th>
              <th>Income</th>
              <th>Due Date</th>
              <th>Status</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => {
              const Icon = statusIcon[account.statusType];
              const TypeIcon = account.type === 'Individual' ? User : Building2;
              return (
                <tr
                  key={account.id}
                  className="accounts-list__row"
                  onClick={() => handleAccountClick(account.id)}
                >
                  <td>
                    <div className="accounts-list__client">
                      <div className={`accounts-list__avatar accounts-list__avatar--${account.statusType}`}>
                        {account.avatar}
                      </div>
                      <div className="accounts-list__client-info">
                        <span className="accounts-list__client-name">{account.name}</span>
                        <span className="accounts-list__client-year">{account.taxYear}</span>
                      </div>
                    </div>
                  </td>
                  <td className="accounts-list__pan">{account.pan}</td>
                  <td>
                    <div className="accounts-list__type">
                      <TypeIcon size={14} />
                      {account.type}
                    </div>
                  </td>
                  <td className="accounts-list__income">{account.income}</td>
                  <td className="accounts-list__due">{account.dueDate}</td>
                  <td>
                    <div className={`accounts-list__status accounts-list__status--${account.statusType}`}>
                      <Icon size={14} />
                      {account.filingStatus}
                    </div>
                  </td>
                  <td>
                    <ChevronRight size={18} className="accounts-list__chevron" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AccountsList;
