import { Download, Calendar, FileText, TrendingUp, ShieldCheck } from 'lucide-react';
import {
  LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';
import SectionHeader from '../common/SectionHeader';
import StatCard from '../common/StatCard';
import './Reports.css';

const reportStats = [
  { title: 'Estimated Tax Savings', value: '$4,860', sub: '+12% vs last year', icon: TrendingUp, tone: 'success' },
  { title: 'Filing Readiness', value: '82%', sub: 'Almost ready', icon: FileText, tone: 'primary' },
  { title: 'Audit Risk Score', value: 'Low', sub: 'Based on inputs', icon: ShieldCheck, tone: 'info' },
];

const liabilityTrend = [
  { month: 'Jan', tax: 2200 },
  { month: 'Feb', tax: 2100 },
  { month: 'Mar', tax: 2350 },
  { month: 'Apr', tax: 2500 },
  { month: 'May', tax: 2400 },
  { month: 'Jun', tax: 2550 },
  { month: 'Jul', tax: 2350 },
  { month: 'Aug', tax: 2450 },
  { month: 'Sep', tax: 2600 },
  { month: 'Oct', tax: 2300 },
  { month: 'Nov', tax: 2400 },
  { month: 'Dec', tax: 1800 },
];

const quarterlyPayments = [
  { quarter: 'Q1', dueDate: 'Apr 15, 2025', amount: '$3,200', status: 'Scheduled' },
  { quarter: 'Q2', dueDate: 'Jun 17, 2025', amount: '$3,050', status: 'Scheduled' },
  { quarter: 'Q3', dueDate: 'Sep 16, 2025', amount: '$3,180', status: 'Pending' },
  { quarter: 'Q4', dueDate: 'Jan 15, 2026', amount: '$3,090', status: 'Pending' },
];

function Reports() {
  return (
    <div className="reports">
      <SectionHeader
        title="Reports"
        subtitle="View insights and export tax summaries"
        actions={(
          <div className="reports__actions">
            <button className="reports__filter">
              <Calendar size={16} />
              <span>Tax Year 2024</span>
            </button>
            <button className="reports__export">
              <Download size={16} />
              <span>Export PDF</span>
            </button>
          </div>
        )}
      />

      <div className="reports__stats">
        {reportStats.map((stat) => (
          <StatCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            detail={stat.sub}
            icon={stat.icon}
            tone={stat.tone}
          />
        ))}
      </div>

      <div className="reports__grid">
        <div className="reports__chart">
          <div className="reports__chart-header">
            <h3>Tax Liability Trend</h3>
            <span>Monthly overview</span>
          </div>
          <div className="reports__chart-body">
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={liabilityTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <Tooltip formatter={(value) => `$${value.toLocaleString()}`} />
                <Line type="monotone" dataKey="tax" stroke="#6366f1" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="reports__table">
          <div className="reports__chart-header">
            <h3>Quarterly Payments</h3>
            <span>Estimated schedule</span>
          </div>
          <div className="reports__table-body">
            {quarterlyPayments.map((p) => (
              <div key={p.quarter} className="reports__table-row">
                <div className="reports__table-col reports__table-col--quarter">{p.quarter}</div>
                <div className="reports__table-col">{p.dueDate}</div>
                <div className="reports__table-col reports__table-col--amount">{p.amount}</div>
                <div className={`reports__table-col reports__table-col--status reports__table-col--${p.status.toLowerCase()}`}>{p.status}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;
