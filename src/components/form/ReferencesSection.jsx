import React from 'react';
import { Plus } from 'lucide-react';
import { RepeatableEntry } from '../ui/RepeatableEntry';

export function ReferencesSection({ data, onChange }) {
  const handleToggle = (e) => {
    onChange({ ...data, availableUponRequest: e.target.checked });
  };

  const handleAdd = () => {
    const newEntry = {
      id: crypto.randomUUID(),
      name: '',
      title: '',
      company: '',
      email: '',
      phone: '',
    };
    onChange({ ...data, list: [...data.list, newEntry] });
  };

  const handleRemove = (id) => {
    onChange({ ...data, list: data.list.filter(item => item.id !== id) });
  };

  const handleChange = (id, field, value) => {
    onChange({
      ...data,
      list: data.list.map(item => item.id === id ? { ...item, [field]: value } : item)
    });
  };

  return (
    <div>
      <div className="mb-4 flex items-center">
        <input
          type="checkbox"
          id="availableUponRequest"
          checked={data.availableUponRequest}
          onChange={handleToggle}
          className="w-4 h-4 text-primary rounded focus:ring-primary"
        />
        <label htmlFor="availableUponRequest" className="ml-2 text-sm text-gray-700">
          Just show "References available upon request"
        </label>
      </div>

      {!data.availableUponRequest && (
        <div>
          {data.list.map((item, index) => (
            <RepeatableEntry
              key={item.id}
              title={item.name || 'New Reference'}
              subtitle={item.company}
              onRemove={() => handleRemove(item.id)}
              defaultExpanded={index === data.list.length - 1}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => handleChange(item.id, 'name', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    placeholder="John Smith"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) => handleChange(item.id, 'title', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    placeholder="Manager"
                  />
                </div>
                <div className="col-span-1 md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                  <input
                    type="text"
                    value={item.company}
                    onChange={(e) => handleChange(item.id, 'company', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    placeholder="Tech Corp"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                  <input
                    type="email"
                    value={item.email}
                    onChange={(e) => handleChange(item.id, 'email', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                  <input
                    type="tel"
                    value={item.phone}
                    onChange={(e) => handleChange(item.id, 'phone', e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                    placeholder="+1 (555) 123-4567"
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
            <Plus size={18} /> Add Reference
          </button>
        </div>
      )}
    </div>
  );
}
