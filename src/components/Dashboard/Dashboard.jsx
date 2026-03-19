import {
  DollarSign,
  TrendingDown,
  Receipt,
  FileText,
  Upload,
  CheckCircle2,
  AlertCircle,
  Clock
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
    value: '$142,580',
    change: '+12.5%',
    changeType: 'positive',
    icon: DollarSign,
    color: 'primary',
  },
  {
    title: 'Tax Liability',
    value: '$31,245',
    change: '+8.2%',
    changeType: 'negative',
    icon: TrendingDown,
    color: 'danger',
  },
  {
    title: 'Deductions',
    value: '$24,830',
    change: '+15.3%',
    changeType: 'positive',
    icon: Receipt,
    color: 'success',
  },
  {
    title: 'Refund Estimate',
    value: '$3,420',
    change: '-2.1%',
    changeType: 'negative',
    icon: DollarSign,
    color: 'info',
  },
];

const incomeData = [
  { name: 'Salary', value: 95000, fill: '#0f766e' },
  { name: 'Freelance', value: 28580, fill: '#22c55e' },
  { name: 'Investments', value: 12000, fill: '#f59e0b' },
  { name: 'Other', value: 7000, fill: '#3b82f6' },
];

const monthlyTaxData = [
  { month: 'Jan', income: 11800, tax: 2600 },
  { month: 'Feb', income: 11200, tax: 2450 },
  { month: 'Mar', income: 12500, tax: 2800 },
  { month: 'Apr', income: 13100, tax: 2950 },
  { month: 'May', income: 11900, tax: 2600 },
  { month: 'Jun', income: 12800, tax: 2850 },
  { month: 'Jul', income: 11600, tax: 2500 },
  { month: 'Aug', income: 12200, tax: 2700 },
  { month: 'Sep', income: 13500, tax: 3050 },
  { month: 'Oct', income: 11400, tax: 2450 },
  { month: 'Nov', income: 12000, tax: 2650 },
  { month: 'Dec', income: 8580, tax: 1640 },
];

const recentActivity = [
  {
    icon: Upload,
    iconColor: 'primary',
    title: 'W-2 Form Uploaded',
    description: 'Employer: TechCorp Inc.',
    time: '2 hours ago',
  },
  {
    icon: CheckCircle2,
    iconColor: 'success',
    title: 'Form 1040 Completed',
    description: 'All required fields filled',
    time: '1 day ago',
  },
  {
    icon: AlertCircle,
    iconColor: 'warning',
    title: 'Missing Document',
    description: '1099-INT from First National Bank',
    time: '2 days ago',
  },
  {
    icon: FileText,
    iconColor: 'info',
    title: 'Schedule C Generated',
    description: 'Freelance income reported',
    time: '3 days ago',
  },
  {
    icon: Clock,
    iconColor: 'danger',
    title: 'Filing Deadline Reminder',
    description: 'Federal return due April 15, 2025',
    time: '5 days ago',
  },
];

function Dashboard() {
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
                    formatter={(value) => `$${value.toLocaleString()}`}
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
                  <span className="chart-card__legend-value">${item.value.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monthly Tax Overview */}
        <div className="chart-card">
          <div className="chart-card__header">
            <h3 className="chart-card__title">Monthly Tax Overview</h3>
            <span className="chart-card__subtitle">Income vs Tax</span>
          </div>
          <div className="chart-card__content">
              <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyTaxData} barGap={2} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip
                  formatter={(value) => `$${value.toLocaleString()}`}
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
