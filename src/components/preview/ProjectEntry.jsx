import React from 'react';

export function ProjectEntry({ data }) {
  const { name, description, techStack, url, github } = data;

  return (
    <div className="mb-3 last:mb-0">
      <div className="flex items-baseline gap-2 mb-1">
        <h4 className="font-bold text-gray-900">{name}</h4>
        <div className="flex gap-2 text-xs">
          {url && <a href={url} target="_blank" rel="noreferrer" className="text-primary hover:underline">Link</a>}
          {url && github && <span className="text-gray-400">|</span>}
          {github && <a href={github} target="_blank" rel="noreferrer" className="text-primary hover:underline">GitHub</a>}
        </div>
      </div>
      {description && (
        <p className="text-sm text-gray-700 mb-1 leading-relaxed">{description}</p>
      )}
      {techStack && techStack.length > 0 && (
        <p className="text-sm text-gray-600">
          <span className="font-medium">Tech Stack:</span> {techStack.join(', ')}
        </p>
      )}
    </div>
  );
}
