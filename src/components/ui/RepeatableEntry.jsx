import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { cn } from '../../utils/cn';

export function RepeatableEntry({ 
  title, 
  subtitle, 
  onRemove, 
  children, 
  defaultExpanded = false 
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="border border-gray-200 rounded-md mb-4 bg-white overflow-hidden shadow-sm">
      <div 
        className="flex items-center justify-between p-3 bg-gray-50 cursor-pointer hover:bg-gray-100 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3 overflow-hidden">
          <div className="flex flex-col truncate">
            <span className="font-medium text-gray-800 truncate">{title || '(Not specified)'}</span>
            {subtitle && <span className="text-xs text-gray-500 truncate">{subtitle}</span>}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onRemove();
            }}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-md transition-colors"
            title="Remove entry"
          >
            <Trash2 size={16} />
          </button>
          <div className="p-1.5 text-gray-500">
            {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </div>
        </div>
      </div>
      
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
      )}>
        <div className="p-4 border-t border-gray-200">
          {children}
        </div>
      </div>
    </div>
  );
}
