import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

export function LanguagesSection({ data, onChange }) {
  const handleAdd = () => {
    const newEntry = {
      id: crypto.randomUUID(),
      name: '',
      proficiency: 'Native',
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
      {data.map((item) => (
        <div key={item.id} className="flex items-center gap-3 mb-3">
          <div className="flex-1">
            <input
              type="text"
              value={item.name}
              onChange={(e) => handleChange(item.id, 'name', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
              placeholder="Language (e.g. Spanish)"
            />
          </div>
          <div className="w-1/3">
            <select
              value={item.proficiency}
              onChange={(e) => handleChange(item.id, 'proficiency', e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none bg-white"
            >
              <option value="Native">Native</option>
              <option value="Fluent">Fluent</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Basic">Basic</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() => handleRemove(item.id)}
            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={handleAdd}
        className="flex items-center justify-center gap-2 w-full p-3 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-primary hover:text-primary transition-colors font-medium mt-2"
      >
        <Plus size={18} /> Add Language
      </button>
    </div>
  );
}
