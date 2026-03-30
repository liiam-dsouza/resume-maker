import React, { useState } from 'react';
import { ChevronDown, ChevronUp, GripVertical } from 'lucide-react';
import { cn } from '../../utils/cn';

export function SectionCard({ 
  id,
  title, 
  icon: Icon, 
  children, 
  defaultExpanded = false,
  dragHandleProps = null
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-4 overflow-hidden">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center gap-3">
          {dragHandleProps && (
            <div {...dragHandleProps} className="text-gray-400 hover:text-gray-600 cursor-grab active:cursor-grabbing" onClick={(e) => e.stopPropagation()}>
              <GripVertical size={20} />
            </div>
          )}
          {Icon && <Icon size={20} className="text-primary" />}
          <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        </div>
        <div className="text-gray-500">
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </div>
      
      <div className={cn(
        "transition-all duration-300 ease-in-out",
        isExpanded ? "max-h-[5000px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
      )}>
        <div className="p-4 pt-0 border-t border-gray-100 mt-2">
          {children}
        </div>
      </div>
    </div>
  );
}
