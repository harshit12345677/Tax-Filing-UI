import './StatCard.css';

function StatCard({ title, value, detail, icon: Icon, tone = 'primary', change, changeType }) {
  return (
    <div className="stat-card">
      <div className="stat-card__header">
        <span className="stat-card__title">{title}</span>
        {Icon && (
          <div className={`stat-card__icon stat-card__icon--${tone}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
      <div className="stat-card__value">{value}</div>
      {detail && <div className="stat-card__detail">{detail}</div>}
      {change && (
        <div className={`stat-card__change stat-card__change--${changeType}`}>
          {changeType === 'positive' ? '▲' : '▼'} {change}
        </div>
      )}
    </div>
  );
}

export default StatCard;
