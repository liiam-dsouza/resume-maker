import React from 'react';

export function ResumeSection({ title, children, theme }) {
  const headerFontClass = theme?.font === 'modern' ? 'font-modern' : theme?.font === 'minimal' ? 'font-mono' : 'font-serif';

  return (
    <div className="mb-5">
      <h3 className={`text-lg font-bold ${headerFontClass} text-primary uppercase tracking-wider border-b border-primary/30 pb-1 mb-3`}>
        {title}
      </h3>
      <div>
        {children}
      </div>
    </div>
  );
}
