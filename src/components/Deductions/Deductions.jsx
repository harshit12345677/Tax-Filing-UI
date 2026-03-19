import { CheckCircle2, AlertTriangle, Receipt, Home, Car, Stethoscope, GraduationCap, Briefcase } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import StatCard from '../common/StatCard';
import './Deductions.css';

const deductionSummary = [
  { title: 'Total Deductions', value: '$24,830', detail: 'YTD total', icon: Receipt, tone: 'primary' },
  { title: 'Verified Items', value: '8', detail: 'Out of 12', icon: CheckCircle2, tone: 'success' },
  { title: 'Pending Review', value: '4', detail: 'Needs documents', icon: AlertTriangle, tone: 'warning' },
];

const deductions = [
  { name: 'Home Office', amount: '$1,450', status: 'verified', icon: Home, note: 'Simplified method' },
  { name: 'Vehicle Mileage', amount: '$2,180', status: 'verified', icon: Car, note: '4,120 business miles' },
  { name: 'Health Insurance', amount: '$3,600', status: 'verified', icon: Stethoscope, note: 'Self-employed plan' },
  { name: 'Professional Courses', amount: '$980', status: 'pending', icon: GraduationCap, note: 'Upload receipts' },
  { name: 'Software & Tools', amount: '$1,120', status: 'verified', icon: Briefcase, note: 'SaaS subscriptions' },
  { name: 'Office Supplies', amount: '$320', status: 'pending', icon: Receipt, note: 'Missing invoice' },
];

function Deductions() {
  return (
    <div className="deductions">
      <SectionHeader
        title="Deductions"
        subtitle="Track deductible expenses and maximize your tax savings"
        actions={<button className="deductions__cta">Add Deduction</button>}
      />

      <div className="deductions__summary">
        {deductionSummary.map((item) => (
          <StatCard
            key={item.title}
            title={item.title}
            value={item.value}
            detail={item.detail}
            icon={item.icon}
            tone={item.tone}
          />
        ))}
      </div>

      <div className="deductions__list">
        <div className="deductions__list-header">
          <h3>Deduction Categories</h3>
          <span>Updated today</span>
        </div>
        <div className="deductions__items">
          {deductions.map((d) => (
            <div key={d.name} className="deductions__item">
              <div className={`deductions__item-icon deductions__item-icon--${d.status}`}>
                <d.icon size={18} />
              </div>
              <div className="deductions__item-info">
                <span className="deductions__item-name">{d.name}</span>
                <span className="deductions__item-note">{d.note}</span>
              </div>
              <div className="deductions__item-amount">{d.amount}</div>
              <div className={`deductions__item-status deductions__item-status--${d.status}`}>
                {d.status === 'verified' ? 'Verified' : 'Pending'}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Deductions;
