import { useState } from 'react';
import { Upload, FileText, Image, File, Search, Plus } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';
import DocCard from '../common/DocCard';
import './Documents.css';

const documents = [
  { id: 1, name: 'W-2_TechCorp_2024.pdf', type: 'pdf', category: 'Income', size: '245 KB', date: 'Mar 10, 2025', verified: true },
  { id: 2, name: '1099-NEC_Freelance.pdf', type: 'pdf', category: 'Income', size: '128 KB', date: 'Mar 1, 2025', verified: true },
  { id: 3, name: 'Mortgage_Interest_Statement.pdf', type: 'pdf', category: 'Deductions', size: '189 KB', date: 'Feb 15, 2025', verified: true },
  { id: 4, name: 'Charitable_Donations_Receipt.pdf', type: 'pdf', category: 'Deductions', size: '95 KB', date: 'Feb 20, 2025', verified: false },
  { id: 5, name: 'Home_Office_Photos.jpg', type: 'image', category: 'Deductions', size: '1.2 MB', date: 'Mar 5, 2025', verified: false },
  { id: 6, name: 'Health_Insurance_1095A.pdf', type: 'pdf', category: 'Healthcare', size: '156 KB', date: 'Feb 10, 2025', verified: true },
  { id: 7, name: 'Investment_Summary_2024.pdf', type: 'pdf', category: 'Investments', size: '312 KB', date: 'Jan 30, 2025', verified: true },
  { id: 8, name: 'Business_Expense_Log.xlsx', type: 'file', category: 'Business', size: '78 KB', date: 'Mar 8, 2025', verified: false },
];

const categories = ['All', 'Income', 'Deductions', 'Healthcare', 'Investments', 'Business'];

const fileIcons = {
  pdf: FileText,
  image: Image,
  file: File,
};

function Documents() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = documents.filter((doc) => {
    const matchesCategory = activeCategory === 'All' || doc.category === activeCategory;
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="documents">
      <SectionHeader
        title="Documents"
        subtitle="Upload and manage your tax-related documents"
        actions={(
          <button className="documents__upload-btn">
            <Upload size={18} />
            <span>Upload Document</span>
          </button>
        )}
      />

      {/* Upload Drop Zone */}
      <div className="documents__dropzone">
        <div className="documents__dropzone-content">
          <div className="documents__dropzone-icon">
            <Plus size={24} />
          </div>
          <p className="documents__dropzone-text">
            Drag & drop files here, or <span className="documents__dropzone-link">browse</span>
          </p>
          <p className="documents__dropzone-hint">Supports PDF, JPG, PNG, XLSX (max 10MB)</p>
        </div>
      </div>

      {/* Filters */}
      <div className="documents__filters">
        <div className="documents__search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="documents__categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`documents__category-btn ${activeCategory === cat ? 'documents__category-btn--active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Document Grid */}
      <div className="documents__grid">
        {filtered.map((doc) => {
          const IconComp = fileIcons[doc.type];
          return (
            <DocCard key={doc.id} document={doc} IconComp={IconComp} />
          );
        })}
      </div>
    </div>
  );
}

export default Documents;
