import { FileText, CheckCircle2, Clock, AlertTriangle, Download, Eye, ChevronRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import './TaxForms.css';

const forms = [
  {
    id: 1,
    name: 'Form 1040',
    description: 'U.S. Individual Income Tax Return',
    status: 'completed',
    statusLabel: 'Completed',
    lastUpdated: 'Mar 10, 2025',
    progress: 100,
  },
  {
    id: 2,
    name: 'Schedule C',
    description: 'Profit or Loss from Business',
    status: 'completed',
    statusLabel: 'Completed',
    lastUpdated: 'Mar 8, 2025',
    progress: 100,
  },
  {
    id: 3,
    name: 'Schedule SE',
    description: 'Self-Employment Tax',
    status: 'in-progress',
    statusLabel: 'In Progress',
    lastUpdated: 'Mar 12, 2025',
    progress: 65,
  },
  {
    id: 4,
    name: 'Form W-2',
    description: 'Wage and Tax Statement',
    status: 'completed',
    statusLabel: 'Completed',
    lastUpdated: 'Feb 28, 2025',
    progress: 100,
  },
  {
    id: 5,
    name: 'Form 1099-NEC',
    description: 'Nonemployee Compensation',
    status: 'completed',
    statusLabel: 'Completed',
    lastUpdated: 'Mar 1, 2025',
    progress: 100,
  },
  {
    id: 6,
    name: 'Form 1099-INT',
    description: 'Interest Income',
    status: 'pending',
    statusLabel: 'Pending',
    lastUpdated: '--',
    progress: 0,
  },
  {
    id: 7,
    name: 'Schedule A',
    description: 'Itemized Deductions',
    status: 'in-progress',
    statusLabel: 'In Progress',
    lastUpdated: 'Mar 11, 2025',
    progress: 40,
  },
  {
    id: 8,
    name: 'Form 8829',
    description: 'Expenses for Business Use of Home',
    status: 'pending',
    statusLabel: 'Not Started',
    lastUpdated: '--',
    progress: 0,
  },
];

const statusIcons = {
  completed: CheckCircle2,
  'in-progress': Clock,
  pending: AlertTriangle,
};

function TaxForms() {
  return (
    <div className="tax-forms">
      <SectionHeader
        title="Tax Forms"
        subtitle="Manage and complete your tax forms for the 2024 tax year"
        actions={(
          <div className="tax-forms__stats">
            <div className="tax-forms__stat">
              <span className="tax-forms__stat-value tax-forms__stat-value--completed">4</span>
              <span className="tax-forms__stat-label">Completed</span>
            </div>
            <div className="tax-forms__stat">
              <span className="tax-forms__stat-value tax-forms__stat-value--progress">2</span>
              <span className="tax-forms__stat-label">In Progress</span>
            </div>
            <div className="tax-forms__stat">
              <span className="tax-forms__stat-value tax-forms__stat-value--pending">2</span>
              <span className="tax-forms__stat-label">Pending</span>
            </div>
          </div>
        )}
      />

      <div className="tax-forms__list">
        {forms.map((form) => {
          const StatusIcon = statusIcons[form.status];
          return (
            <div key={form.id} className="form-row">
              <div className="form-row__icon-col">
                <div className="form-row__doc-icon">
                  <FileText size={20} />
                </div>
              </div>
              <div className="form-row__info">
                <h4 className="form-row__name">{form.name}</h4>
                <p className="form-row__desc">{form.description}</p>
              </div>
              <div className="form-row__progress-col">
                <div className="form-row__progress-bar">
                  <div
                    className={`form-row__progress-fill form-row__progress-fill--${form.status}`}
                    style={{ width: `${form.progress}%` }}
                  />
                </div>
                <span className="form-row__progress-text">{form.progress}%</span>
              </div>
              <div className={`form-row__status form-row__status--${form.status}`}>
                <StatusIcon size={14} />
                <span>{form.statusLabel}</span>
              </div>
              <div className="form-row__meta">
                <span className="form-row__date">{form.lastUpdated}</span>
              </div>
              <div className="form-row__actions">
                <button className="form-row__action-btn" title="View">
                  <Eye size={16} />
                </button>
                <button className="form-row__action-btn" title="Download">
                  <Download size={16} />
                </button>
                <button className="form-row__action-btn" title="Open">
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default TaxForms;
