import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';
import { enhanceText } from '../../services/ai';

export function SummarySection({ data, onChange }) {
  const [isEnhancing, setIsEnhancing] = useState(false);
  const maxLength = 300;
  const currentLength = data.length;
  const isOverLimit = currentLength > maxLength;

  const handleEnhance = async () => {
    if (!data) return;
    setIsEnhancing(true);
    try {
      const enhanced = await enhanceText(data);
      onChange(enhanced);
    } catch (e) {
      alert("Failed to enhance text. Please try again.");
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-1">
        <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
        <button
          type="button"
          onClick={handleEnhance}
          disabled={isEnhancing || !data}
          className="text-xs flex items-center gap-1 text-purple-600 hover:text-purple-700 disabled:opacity-50 font-medium"
        >
          <Sparkles size={12} /> {isEnhancing ? 'Polishing...' : 'Polish with AI'}
        </button>
      </div>
      <textarea
        value={data}
        onChange={(e) => onChange(e.target.value)}
        rows={5}
        className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-shadow resize-y"
        placeholder="Briefly describe your professional background, key skills, and career goals..."
      />
      <div className="flex justify-end mt-1">
        <span className={cn(
          "text-xs",
          isOverLimit ? "text-red-500 font-medium" : "text-gray-500"
        )}>
          {currentLength} / {maxLength} characters {isOverLimit && '(soft limit exceeded)'}
        </span>
      </div>
    </div>
  );
}
