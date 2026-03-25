import {
  DollarSign,
  TrendingDown,
  Receipt,
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  Clock,
  FileCheck,
  Building2,
  BarChart2,
  ShieldCheck,
  LineChart,
  Bell,
} from 'lucide-react';
import {
  PieChart, Pie, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import StatCard from '../common/StatCard';
import './Dashboard.css';

const summaryCards = [
  {
    title: 'Total Income',
    value: '₹18,50,000',
    change: '+12.5%',
    changeType: 'positive',
    icon: DollarSign,
    color: 'primary',
  },
  {
    title: 'Tax Liability',
    value: '₹3,24,500',
    change: '+8.2%',
    changeType: 'negative',
    icon: TrendingDown,
    color: 'danger',
  },
  {
    title: 'Deductions',
    value: '₹2,10,000',
    change: '+15.3%',
    changeType: 'positive',
    icon: Receipt,
    color: 'success',
  },
  {
    title: 'Refund Estimate',
    value: '₹28,400',
    change: '+5.1%',
    changeType: 'positive',
    icon: DollarSign,
    color: 'info',
  },
];

const incomeData = [
  { name: 'Salary', value: 1200000, fill: '#0f766e' },
  { name: 'Freelance', value: 350000, fill: '#22c55e' },
  { name: 'Investments', value: 180000, fill: '#f59e0b' },
  { name: 'Other', value: 120000, fill: '#3b82f6' },
];

const monthlyTaxData = [
  { month: 'Apr', income: 155000, tax: 28000 },
  { month: 'May', income: 148000, tax: 26500 },
  { month: 'Jun', income: 162000, tax: 30000 },
  { month: 'Jul', income: 155000, tax: 28500 },
  { month: 'Aug', income: 160000, tax: 29000 },
  { month: 'Sep', income: 170000, tax: 32000 },
  { month: 'Oct', income: 158000, tax: 28800 },
  { month: 'Nov', income: 152000, tax: 27000 },
  { month: 'Dec', income: 165000, tax: 31000 },
  { month: 'Jan', income: 145000, tax: 25500 },
  { month: 'Feb', income: 158000, tax: 28000 },
  { month: 'Mar', income: 172000, tax: 32200 },
];

const quickActions = [
  {
    icon: FileCheck,
    label: 'File Income Tax Return (ITR)',
    description: 'Start the process of filing your ITR for salaried individuals',
    color: 'success',
  },
  {
    icon: FileText,
    label: 'File GST Return',
    description: 'File GSTR-1, GSTR-3B, or other GST returns for your business',
    color: 'info',
  },
  {
    icon: BarChart2,
    label: 'Tax Calculation & Planning',
    description: 'Calculate tax liability and explore tax-saving options',
    color: 'warning',
  },
  {
    icon: Building2,
    label: 'Business Tax Filing',
    description: 'File ITR for business/professional income',
    color: 'success',
  },
  {
    icon: Upload,
    label: 'Upload Form 16/26AS',
    description: 'Upload tax documents for automated data extraction',
    color: 'neutral',
  },
  {
    icon: ShieldCheck,
    label: 'GST Compliance Check',
    description: 'Review GST compliance and pending returns',
    color: 'purple',
  },
  {
    icon: LineChart,
    label: 'Tax Audit Preparation',
    description: 'Prepare for tax audit under Section 44AB',
    color: 'purple-light',
  },
  {
    icon: Bell,
    label: 'Notice Response',
    description: 'Respond to income tax or GST notices',
    color: 'pink',
  },
];

const recentActivity = [
  {
    icon: Upload,
    iconColor: 'primary',
    title: 'Form 16 Uploaded',
    description: 'Employer: Infosys Ltd.',
    time: '2 hours ago',
  },
  {
    icon: CheckCircle2,
    iconColor: 'success',
    title: 'ITR-1 Draft Saved',
    description: 'All required fields filled',
    time: '1 day ago',
  },
  {
    icon: AlertCircle,
    iconColor: 'warning',
    title: 'Missing Document',
    description: 'Bank Statement – HDFC (Q4)',
    time: '2 days ago',
  },
  {
    icon: FileText,
    iconColor: 'info',
    title: 'Computation Generated',
    description: 'Tax liability: ₹3,24,500',
    time: '3 days ago',
  },
  {
    icon: Clock,
    iconColor: 'danger',
    title: 'Filing Deadline Reminder',
    description: 'ITR due: July 31, 2025',
    time: '5 days ago',
  },
];

const accountNames = {
  '1': 'Raj Mehta',
  '2': 'Sunita Kapoor',
  '3': 'Patel Trading Co.',
  '4': 'Dr. Anika Sharma',
  '5': 'Verma & Sons LLP',
  '6': 'Priya Nair',
};

function Dashboard({ accountId }) {
  const clientName = accountNames[accountId] || 'Client';
  return (
    <div className="dashboard">
      {/* Summary Cards */}
      <div className="dashboard__cards">
        {summaryCards.map((card) => (
          <StatCard
            key={card.title}
            title={card.title}
            value={card.value}
            icon={card.icon}
            tone={card.color}
            change={`${card.change} from last year`}
            changeType={card.changeType}
          />
        ))}
      </div>

      {/* Charts Row */}
      <div className="dashboard__charts">
        {/* Income Breakdown */}
        <div className="chart-card">
          <div className="chart-card__header">
            <h3 className="chart-card__title">Income Breakdown</h3>
            <span className="chart-card__subtitle">By source</span>
          </div>
          <div className="chart-card__content chart-card__content--pie">
            <div className="chart-card__pie-wrapper">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={incomeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  />
                  <Tooltip
                    formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                    contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '13px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="chart-card__legend">
              {incomeData.map((item) => (
                <div key={item.name} className="chart-card__legend-item">
                  <span className="chart-card__legend-dot" style={{ background: item.fill }} />
                  <span className="chart-card__legend-label">{item.name}</span>
                  <span className="chart-card__legend-value">₹{item.value.toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Tax Overview */}
        <div className="chart-card">
          <div className="chart-card__header">
            <h3 className="chart-card__title">Monthly Overview</h3>
            <span className="chart-card__subtitle">Income vs Tax (FY 2024-25)</span>
          </div>
          <div className="chart-card__content">
              <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyTaxData} barGap={2} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  formatter={(value) => `₹${value.toLocaleString('en-IN')}`}
                  contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '13px' }}
                />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '13px', paddingTop: '8px' }} />
                <Bar dataKey="income" name="Income" fill="#0f766e" radius={[4, 4, 0, 0]} />
                <Bar dataKey="tax" name="Tax" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>

          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="dashboard__quick-actions">
        <div className="quick-actions-card">
          <div className="quick-actions-card__header">
            <h3 className="quick-actions-card__title">Quick Actions</h3>
            <p className="quick-actions-card__subtitle">
              Select an action below to create an intelligent execution plan for {clientName}
            </p>
          </div>
          <div className="quick-actions-card__grid">
            {quickActions.map((action) => (
              <button key={action.label} className={`quick-action quick-action--${action.color}`}>
                <div className={`quick-action__icon-wrap quick-action__icon-wrap--${action.color}`}>
                  <action.icon size={20} />
                </div>
                <div className="quick-action__text">
                  <span className="quick-action__label">{action.label}</span>
                  <span className="quick-action__desc">{action.description}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="dashboard__activity">
        <div className="activity-card">
          <div className="activity-card__header">
            <h3 className="activity-card__title">Recent Activity</h3>
            <button className="activity-card__view-all">View All</button>
          </div>
          <div className="activity-card__list">
            {recentActivity.map((item, index) => (
              <div key={index} className="activity-item">
                <div className={`activity-item__icon activity-item__icon--${item.iconColor}`}>
                  <item.icon size={18} />
                </div>
                <div className="activity-item__content">
                  <span className="activity-item__title">{item.title}</span>
                  <span className="activity-item__desc">{item.description}</span>
                </div>
                <span className="activity-item__time">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
