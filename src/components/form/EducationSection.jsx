import React from 'react';
import { Plus } from 'lucide-react';
import { RepeatableEntry } from '../ui/RepeatableEntry';

export function EducationSection({ data, onChange }) {
  const handleAdd = () => {
    const newEntry = {
      id: crypto.randomUUID(),
      degree: '',
      fieldOfStudy: '',
      institution: '',
      location: '',
      graduationYear: '',
      gpa: '',
      honors: '',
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
          title={item.degree ? `${item.degree} in ${item.fieldOfStudy}` : 'New Education'}
          subtitle={item.institution}
          onRemove={() => handleRemove(item.id)}
          defaultExpanded={index === data.length - 1}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Degree</label>
              <input
                type="text"
                value={item.degree}
                onChange={(e) => handleChange(item.id, 'degree', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="Bachelor of Science"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Field of Study</label>
              <input
                type="text"
                value={item.fieldOfStudy}
                onChange={(e) => handleChange(item.id, 'fieldOfStudy', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="Computer Science"
              />
            </div>
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Institution</label>
              <input
                type="text"
                value={item.institution}
                onChange={(e) => handleChange(item.id, 'institution', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="University of Technology"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input
                type="text"
                value={item.location}
                onChange={(e) => handleChange(item.id, 'location', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="Boston, MA"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Graduation Year</label>
              <input
                type="text"
                value={item.graduationYear}
                onChange={(e) => handleChange(item.id, 'graduationYear', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="2024"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">GPA (Optional)</label>
              <input
                type="text"
                value={item.gpa}
                onChange={(e) => handleChange(item.id, 'gpa', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="3.8/4.0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Honors/Awards (Optional)</label>
              <input
                type="text"
                value={item.honors}
                onChange={(e) => handleChange(item.id, 'honors', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none"
                placeholder="Cum Laude, Dean's List"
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
        <Plus size={18} /> Add Education
      </button>
    </div>
  );
}
