import React from 'react';

export function EducationEntry({ data }) {
  const { degree, fieldOfStudy, institution, location, graduationYear, gpa, honors } = data;

  const degreeText = [degree, fieldOfStudy].filter(Boolean).join(' in ');

  return (
    <div className="mb-3 last:mb-0">
      <div className="flex justify-between items-baseline mb-1">
        <h4 className="font-bold text-gray-900">{institution}</h4>
        <span className="text-sm text-gray-600 font-medium whitespace-nowrap ml-4">{graduationYear}</span>
      </div>
      <div className="flex justify-between items-baseline">
        <span className="font-medium text-gray-700">{degreeText}</span>
        <span className="text-sm text-gray-600 italic">{location}</span>
      </div>
      {(gpa || honors) && (
        <div className="text-sm text-gray-600 mt-1">
          {gpa && <span>GPA: {gpa}</span>}
          {gpa && honors && <span className="mx-2">|</span>}
          {honors && <span>{honors}</span>}
        </div>
      )}
    </div>
  );
}
