import React from 'react';

export function ProgressBar({ state }) {
  const hiddenSections = state.hiddenSections || [];

  const allSections = [
    { id: 'contact', isComplete: state.contact.fullName || state.contact.email },
    { id: 'summary', isComplete: state.summary.trim().length > 0 },
    { id: 'experience', isComplete: state.experience.length > 0 },
    { id: 'education', isComplete: state.education.length > 0 },
    { id: 'skills', isComplete: state.skills.length > 0 },
    { id: 'projects', isComplete: state.projects.length > 0 },
    { id: 'certifications', isComplete: state.certifications.length > 0 },
    { id: 'languages', isComplete: state.languages.length > 0 },
    { id: 'hobbies', isComplete: state.hobbies.length > 0 },
    { id: 'references', isComplete: state.references.availableUponRequest || state.references.list.length > 0 },
  ];

  const activeSections = allSections.filter(s => s.id === 'contact' || !hiddenSections.includes(s.id));

  const completedCount = activeSections.filter(s => s.isComplete).length;
  const totalCount = activeSections.length;
  const percentage = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">Resume Completeness</span>
        <span className="text-sm font-medium text-gray-700">{percentage}% ({completedCount} / {totalCount} sections)</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5">
        <div 
          className="bg-primary h-2.5 rounded-full transition-all duration-500 ease-out" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
