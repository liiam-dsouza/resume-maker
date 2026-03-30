import React, { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { RepeatableEntry } from '../ui/RepeatableEntry';
import { enhanceText } from '../../services/ai';

export function ExperienceSection({ data, onChange }) {
  const [isEnhancing, setIsEnhancing] = useState(null);

  const handleAdd = () => {
    const newEntry = {
      id: crypto.randomUUID(),
      jobTitle: '',
      company: '',
      location: '',
      startDate: '',
      endDate: '',
      isPresent: false,
      description: '',
    };
    onChange([...data, newEntry]);
  };

  const handleRemove = (id) => {
    onChange(data.filter(item => item.id !== id));
  };

  const handleChange = (id, field, value) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const handleChanges = (id, updates) => {
    onChange(data.map(item => item.id === id ? { ...item, ...updates } : item));
  };

  const handleEnhance = async (id, currentText) => {
    if (!currentText) return;
    setIsEnhancing(id);
    try {
      const enhanced = await enhanceText(currentText);
      handleChange(id, 'description', enhanced);
    } catch (e) {
      alert("Failed to enhance text. Please try again.");
    } finally {
      setIsEnhancing(null);
    }
  };

  return (
    <div>
      {data.map((item, index) => (
        <RepeatableEntry
          key={item.id}
          title={item.jobTitle || 'New Experience'}
          subtitle={item.company}
          onRemove={() => handleRemove(item.id)}
          defaultExpanded={index === data.length - 1}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
              <input
                type="text"
                value={item.jobTitle}
                onChange={(e) => handleChange(item.id, 'jobTitle', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="Software Engineer"
              />
            </div>
            <div>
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={item.location}
                onChange={(e) => handleChange(item.id, 'location', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="New York, NY"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date</label>
              <input
                type="month"
                value={item.startDate}
                onChange={(e) => handleChange(item.id, 'startDate', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
              <div className="flex flex-col gap-2">
                <input
                  type="month"
                  value={item.endDate}
                  onChange={(e) => handleChange(item.id, 'endDate', e.target.value)}
                  disabled={item.isPresent}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none disabled:bg-gray-100 disabled:text-gray-400"
                />
                <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer select-none mt-1">
                  <input
                    type="checkbox"
                    checked={item.isPresent}
                    onChange={(e) => {
                      const isChecked = e.target.checked;
                      if (isChecked) {
                        handleChanges(item.id, { isPresent: true, endDate: '' });
                      } else {
                        handleChange(item.id, 'isPresent', false);
                      }
                    }}
                    className="w-4 h-4 rounded text-primary focus:ring-primary cursor-pointer"
                  />
                  I currently work here
                </label>
              </div>
            </div>
            <div className="col-span-1 md:col-span-2">
              <div className="flex justify-between items-end mb-1">
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <button
                  type="button"
                  onClick={() => handleEnhance(item.id, item.description)}
                  disabled={isEnhancing === item.id || !item.description}
                  className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 disabled:opacity-50 font-medium"
                >
                  <Sparkles size={12} /> {isEnhancing === item.id ? 'Polishing...' : 'Polish with AI'}
                </button>
              </div>
              <textarea
                value={item.description}
                onChange={(e) => handleChange(item.id, 'description', e.target.value)}
                rows={4}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-y"
                placeholder="• Developed new features...&#10;• Led a team of..."
              />
              <p className="text-xs text-gray-500 mt-1">Use bullet points (•) or dashes (-) for better formatting.</p>
            </div>
          </div>
        </RepeatableEntry>
      ))}
      <button
        type="button"
        onClick={handleAdd}
        className="flex items-center justify-center gap-2 w-full p-3 border-2 border-dashed border-gray-300 rounded-md text-gray-600 hover:border-primary hover:text-primary transition-colors font-medium"
      >
        <Plus size={18} /> Add Experience
      </button>
    </div>
  );
}
