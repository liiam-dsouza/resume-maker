import React from 'react';

export function ExperienceEntry({ data }) {
  const { jobTitle, company, location, startDate, endDate, isPresent, description } = data;
  
  const formatMonthYear = (dateString) => {
    if (!dateString) return '';
    const [year, month] = dateString.split('-');
    if (year && month) {
      const date = new Date(year, parseInt(month) - 1);
      return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    }
    return dateString;
  };

  const dateRange = [
    formatMonthYear(startDate),
    isPresent ? 'Present' : formatMonthYear(endDate)
  ].filter(Boolean).join(' - ');

  return (
    <div className="mb-4 last:mb-0">
      <div className="flex justify-between items-baseline mb-1">
        <h4 className="font-bold text-gray-900">{jobTitle}</h4>
        <span className="text-sm text-gray-600 font-medium whitespace-nowrap ml-4">{dateRange}</span>
      </div>
      <div className="flex justify-between items-baseline mb-2">
        <span className="font-medium text-gray-700">{company}</span>
        <span className="text-sm text-gray-600 italic">{location}</span>
      </div>
      {description && (
        <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
          {description.split('\n').map((line, i) => (
            <p key={i} className={line.trim().startsWith('•') || line.trim().startsWith('-') ? 'pl-4 -indent-4' : ''}>
              {line}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
