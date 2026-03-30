import React from 'react';
import { Plus } from 'lucide-react';
import { RepeatableEntry } from '../ui/RepeatableEntry';

export function CertificationsSection({ data, onChange }) {
  const handleAdd = () => {
    const newEntry = {
      id: crypto.randomUUID(),
      name: '',
      issuer: '',
      date: '',
      url: '',
    };
    onChange([...data, newEntry]);
  };

  const handleRemove = (id) => {
    onChange(data.filter(item => item.id !== id));
  };

  const handleChange = (id, field, value) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  return (
    <div>
      {data.map((item, index) => (
        <RepeatableEntry
          key={item.id}
          title={item.name || 'New Certification'}
          subtitle={item.issuer}
          onRemove={() => handleRemove(item.id)}
          defaultExpanded={index === data.length - 1}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Certification Name</label>
              <input
                type="text"
                value={item.name}
                onChange={(e) => handleChange(item.id, 'name', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="AWS Certified Solutions Architect"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Issuing Organization</label>
              <input
                type="text"
                value={item.issuer}
                onChange={(e) => handleChange(item.id, 'issuer', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="Amazon Web Services"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date Obtained</label>
              <input
                type="month"
                value={item.date}
                onChange={(e) => handleChange(item.id, 'date', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
              />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Credential URL (Optional)</label>
              <input
                type="url"
                value={item.url}
                onChange={(e) => handleChange(item.id, 'url', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="https://..."
              />
            </div>
          </div>
        </RepeatableEntry>
      ))}
      <button
        type="button"
        onClick={handleAdd}
        className="flex items-center justify-center gap-2 w-full p-3 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-primary hover:text-primary transition-colors font-medium"
      >
        <Plus size={18} /> Add Certification
      </button>
    </div>
  );
}
