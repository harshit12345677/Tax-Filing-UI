import { CheckCircle2, Download, Eye, Trash2 } from 'lucide-react';
import './DocCard.css';

function DocCard({ document, IconComp }) {
  const Icon = IconComp;

  return (
    <div className="doc-card">
      <div className="doc-card__preview">
        <Icon size={32} />
        {document.verified && (
          <div className="doc-card__verified">
            <CheckCircle2 size={14} />
          </div>
        )}
      </div>
      <div className="doc-card__info">
        <h4 className="doc-card__name" title={document.name}>{document.name}</h4>
        <div className="doc-card__meta">
          <span className="doc-card__category">{document.category}</span>
          <span className="doc-card__size">{document.size}</span>
        </div>
        <span className="doc-card__date">{document.date}</span>
      </div>
      <div className="doc-card__actions">
        <button className="doc-card__action" title="View">
          <Eye size={15} />
        </button>
        <button className="doc-card__action" title="Download">
          <Download size={15} />
        </button>
        <button className="doc-card__action doc-card__action--danger" title="Delete">
          <Trash2 size={15} />
        </button>
      </div>
    </div>
  );
}

export default DocCard;
