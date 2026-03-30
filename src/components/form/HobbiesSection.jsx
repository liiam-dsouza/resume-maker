import React from 'react';
import { TagInput } from '../ui/TagInput';

export function HobbiesSection({ data, onChange }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Hobbies & Interests</label>
      <TagInput 
        tags={data} 
        onChange={onChange} 
        placeholder="e.g. Photography, Hiking, Reading" 
      />
    </div>
  );
}
