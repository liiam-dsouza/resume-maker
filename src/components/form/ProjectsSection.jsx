import React, { useState } from 'react';
import { Plus, Sparkles } from 'lucide-react';
import { RepeatableEntry } from '../ui/RepeatableEntry';
import { TagInput } from '../ui/TagInput';
import { enhanceText } from '../../services/ai';

export function ProjectsSection({ data, onChange }) {
  const [isEnhancing, setIsEnhancing] = useState(null);

  const handleAdd = () => {
    const newEntry = {
      id: crypto.randomUUID(),
      name: '',
      description: '',
      techStack: [],
      url: '',
      github: '',
    };
    onChange([...data, newEntry]);
  };

  const handleRemove = (id) => {
    onChange(data.filter(item => item.id !== id));
  };

  const handleChange = (id, field, value) => {
    onChange(data.map(item => item.id === id ? { ...item, [field]: value } : item));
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
          title={item.name || 'New Project'}
          onRemove={() => handleRemove(item.id)}
          defaultExpanded={index === data.length - 1}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
              <input
                type="text"
                value={item.name}
                onChange={(e) => handleChange(item.id, 'name', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="E-commerce Platform"
              />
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
                rows={3}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none resize-y"
                placeholder="Built a full-stack e-commerce platform..."
              />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Tech Stack</label>
              <TagInput 
                tags={item.techStack} 
                onChange={(tags) => handleChange(item.id, 'techStack', tags)} 
                placeholder="React, Node.js, MongoDB" 
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Project URL (Optional)</label>
              <input
                type="url"
                value={item.url}
                onChange={(e) => handleChange(item.id, 'url', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="https://..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">GitHub URL (Optional)</label>
              <input
                type="url"
                value={item.github}
                onChange={(e) => handleChange(item.id, 'github', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="https://github.com/..."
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
        <Plus size={18} /> Add Project
      </button>
    </div>
  );
}
