import React from 'react';
import { TagInput } from '../ui/TagInput';

export function SkillsSection({ data, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Skills</label>
      <p className="text-xs text-gray-500 mb-2">Type a skill and press Enter or comma to add it.</p>
      <TagInput 
        tags={data} 
        onChange={onChange} 
        placeholder="e.g. JavaScript, React, Node.js" 
      />
    </div>
  );
}
