import React from 'react';
import { Download, FileText, Palette, Type } from 'lucide-react';
import { exportPDF } from '../../utils/exportPDF';
import { ResumeHeader } from './ResumeHeader';
import { ResumeSection } from './ResumeSection';
import { ExperienceEntry } from './ExperienceEntry';
import { EducationEntry } from './EducationEntry';
import { ProjectEntry } from './ProjectEntry';

const THEME_COLORS = ['#0A192F', '#2563EB', '#059669', '#DC2626', '#7C3AED'];

export function ResumePreview({ state, dispatch }) {
  const handleDownload = () => {
    const filename = state.contact.fullName 
      ? `${state.contact.fullName.replace(/\s+/g, '-')}-Resume.pdf` 
      : 'Resume.pdf';
    exportPDF('resume-preview-content', filename);
  };

  const hiddenSections = state.hiddenSections || [];
  const theme = state.theme || { font: 'classic', color: '#0A192F' };

  const renderSection = (sectionId) => {
    if (hiddenSections.includes(sectionId)) return null;

    switch (sectionId) {
      case 'summary':
        if (!state.summary) return null;
        return (
          <ResumeSection key="summary" title="Professional Summary" theme={theme}>
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{state.summary}</p>
          </ResumeSection>
        );
      case 'experience':
        if (state.experience.length === 0) return null;
        return (
          <ResumeSection key="experience" title="Experience" theme={theme}>
            {state.experience.map(exp => <ExperienceEntry key={exp.id} data={exp} />)}
          </ResumeSection>
        );
      case 'education':
        if (state.education.length === 0) return null;
        return (
          <ResumeSection key="education" title="Education" theme={theme}>
            {state.education.map(edu => <EducationEntry key={edu.id} data={edu} />)}
          </ResumeSection>
        );
      case 'projects':
        if (state.projects.length === 0) return null;
        return (
          <ResumeSection key="projects" title="Projects" theme={theme}>
            {state.projects.map(proj => <ProjectEntry key={proj.id} data={proj} />)}
          </ResumeSection>
        );
      case 'skills':
        if (state.skills.length === 0) return null;
        return (
          <ResumeSection key="skills" title="Skills" theme={theme}>
            <div className="flex flex-wrap gap-2">
              {state.skills.map((skill, i) => (
                <span key={i} className="text-sm text-gray-700 bg-gray-100 px-2 py-1 rounded">{skill}</span>
              ))}
            </div>
          </ResumeSection>
        );
      case 'certifications':
        if (state.certifications.length === 0) return null;
        return (
          <ResumeSection key="certifications" title="Certifications" theme={theme}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {state.certifications.map(cert => (
                <div key={cert.id} className="text-sm">
                  <div className="font-bold text-gray-900">{cert.name}</div>
                  <div className="text-gray-700">{cert.issuer}</div>
                  <div className="text-gray-600 text-xs">{cert.date}</div>
                </div>
              ))}
            </div>
          </ResumeSection>
        );
      case 'languages':
        if (state.languages.length === 0) return null;
        return (
          <ResumeSection key="languages" title="Languages" theme={theme}>
            <div className="grid grid-cols-2 gap-2">
              {state.languages.map(lang => (
                <div key={lang.id} className="text-sm">
                  <span className="font-medium text-gray-900">{lang.name}</span>
                  <span className="text-gray-600 ml-2">({lang.proficiency})</span>
                </div>
              ))}
            </div>
          </ResumeSection>
        );
      case 'hobbies':
        if (state.hobbies.length === 0) return null;
        return (
          <ResumeSection key="hobbies" title="Hobbies & Interests" theme={theme}>
            <p className="text-sm text-gray-700">{state.hobbies.join(', ')}</p>
          </ResumeSection>
        );
      case 'references':
        if (!state.references.availableUponRequest && state.references.list.length === 0) return null;
        return (
          <ResumeSection key="references" title="References" theme={theme}>
            {state.references.availableUponRequest ? (
              <p className="text-sm text-gray-700 italic">Available upon request</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.references.list.map(ref => (
                  <div key={ref.id} className="text-sm">
                    <div className="font-bold text-gray-900">{ref.name}</div>
                    <div className="text-gray-700">{ref.title}{ref.company ? ` at ${ref.company}` : ''}</div>
                    <div className="text-gray-600">{ref.email}</div>
                    <div className="text-gray-600">{ref.phone}</div>
                  </div>
                ))}
              </div>
            )}
          </ResumeSection>
        );
      default:
        return null;
    }
  };

  const hasAnyData = 
    state.contact.fullName || state.contact.email || 
    state.summary || state.experience.length > 0 || 
    state.education.length > 0 || state.skills.length > 0;

  const fontClass = theme.font === 'modern' ? 'font-modern' : theme.font === 'minimal' ? 'font-mono' : 'font-sans';

  return (
    <div className="h-full flex flex-col bg-[#EFEFEF]">
      <div className="p-4 bg-white border-b border-gray-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm z-10">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <Type size={16} className="text-gray-500" />
            <select
              value={theme.font}
              onChange={(e) => dispatch({ type: 'UPDATE_THEME', payload: { font: e.target.value } })}
              className="text-sm border-gray-300 rounded-md p-1 outline-none focus:ring-2 focus:ring-primary bg-gray-50"
            >
              <option value="classic">Classic (Serif)</option>
              <option value="modern">Modern (Sans)</option>
              <option value="minimal">Minimal (Mono)</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <Palette size={16} className="text-gray-500" />
            <div className="flex gap-1.5">
              {THEME_COLORS.map(color => (
                <button
                  key={color}
                  onClick={() => dispatch({ type: 'UPDATE_THEME', payload: { color } })}
                  className={`w-6 h-6 rounded-full border-2 ${theme.color === color ? 'border-gray-900 scale-110' : 'border-transparent hover:scale-110'} transition-transform`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
        </div>
        <button
          onClick={handleDownload}
          disabled={!hasAnyData}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium whitespace-nowrap"
        >
          <Download size={18} />
          Download PDF
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 md:p-8 hide-scrollbar flex justify-center">
        {!hasAnyData ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 max-w-md text-center">
            <div className="w-24 h-24 mb-4 rounded-full bg-gray-200 flex items-center justify-center">
              <FileText size={40} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-medium text-gray-600 mb-2">No data yet</h3>
            <p>Start filling out the form on the left to see your resume preview here.</p>
          </div>
        ) : (
          <div 
            id="resume-preview-content" 
            className={`bg-white w-full max-w-[210mm] min-h-[297mm] shadow-lg p-10 md:p-12 ${fontClass}`}
            style={{ aspectRatio: '1 / 1.414', '--color-primary': theme.color }}
          >
            <ResumeHeader data={state.contact} theme={theme} />
            <div className="flex flex-col gap-1">
              {state.sectionOrder.map(sectionId => renderSection(sectionId))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
