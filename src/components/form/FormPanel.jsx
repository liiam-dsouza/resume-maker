import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { 
  User, FileText, Briefcase, GraduationCap, 
  Wrench, Award, FolderGit2, Globe, Heart, Users, Settings, Check, Plus
} from 'lucide-react';
import { ProgressBar } from '../ui/ProgressBar';
import { SectionCard } from './SectionCard';
import { ContactSection } from './ContactSection';
import { SummarySection } from './SummarySection';
import { ExperienceSection } from './ExperienceSection';
import { EducationSection } from './EducationSection';
import { SkillsSection } from './SkillsSection';
import { CertificationsSection } from './CertificationsSection';
import { ProjectsSection } from './ProjectsSection';
import { LanguagesSection } from './LanguagesSection';
import { HobbiesSection } from './HobbiesSection';
import { ReferencesSection } from './ReferencesSection';

const SECTION_CONFIG = {
  summary: { title: 'Professional Summary', icon: FileText, component: SummarySection },
  experience: { title: 'Work Experience', icon: Briefcase, component: ExperienceSection },
  education: { title: 'Education', icon: GraduationCap, component: EducationSection },
  skills: { title: 'Skills', icon: Wrench, component: SkillsSection },
  projects: { title: 'Projects', icon: FolderGit2, component: ProjectsSection },
  certifications: { title: 'Certifications', icon: Award, component: CertificationsSection },
  languages: { title: 'Languages', icon: Globe, component: LanguagesSection },
  hobbies: { title: 'Hobbies & Interests', icon: Heart, component: HobbiesSection },
  references: { title: 'References', icon: Users, component: ReferencesSection },
};

export function FormPanel({ state, dispatch }) {
  const [showSectionManager, setShowSectionManager] = useState(false);

  const handleDragEnd = (result) => {
    if (!result.destination) return;
    
    const items = Array.from(state.sectionOrder);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    
    dispatch({ type: 'REORDER_SECTIONS', payload: items });
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      dispatch({ type: 'CLEAR_ALL' });
    }
  };

  const hiddenSections = state.hiddenSections || [];

  return (
    <div className="h-full overflow-y-auto p-6 bg-[#FAF9F6] hide-scrollbar">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 font-serif">Resume Builder</h1>
          <button 
            onClick={handleClearAll}
            className="text-sm text-red-600 hover:text-red-800 font-medium"
          >
            Clear All
          </button>
        </div>

        <ProgressBar state={state} />

        <div className="mb-6 bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <button
            onClick={() => setShowSectionManager(!showSectionManager)}
            className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-2 text-gray-700 font-medium">
              <Settings size={18} />
              Manage Sections
            </div>
            <span className="text-sm text-gray-500">
              {showSectionManager ? 'Hide' : 'Show'}
            </span>
          </button>
          
          {showSectionManager && (
            <div className="p-4 border-t border-gray-200">
              <p className="text-sm text-gray-500 mb-3">Toggle sections on or off. Hidden sections will not appear on your resume.</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(SECTION_CONFIG).map(([id, config]) => {
                  const isHidden = hiddenSections.includes(id);
                  return (
                    <button
                      key={id}
                      onClick={() => dispatch({ type: 'TOGGLE_SECTION', payload: id })}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors flex items-center gap-1 ${
                        !isHidden
                          ? 'bg-primary text-white'
                          : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                      }`}
                    >
                      {!isHidden ? <Check size={14} /> : <Plus size={14} />}
                      {config.title}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="mb-6">
          <SectionCard 
            id="contact" 
            title="Contact Information" 
            icon={User} 
            defaultExpanded={true}
          >
            <ContactSection 
              data={state.contact} 
              onChange={(payload) => dispatch({ type: 'UPDATE_CONTACT', payload })} 
            />
          </SectionCard>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="sections">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef}>
                {state.sectionOrder.map((sectionId, index) => {
                  if (hiddenSections.includes(sectionId)) return null;
                  
                  const config = SECTION_CONFIG[sectionId];
                  if (!config) return null;
                  
                  const Component = config.component;
                  const data = state[sectionId];
                  
                  return (
                    <Draggable key={sectionId} draggableId={sectionId} index={index}>
                      {(provided, snapshot) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          style={{
                            ...provided.draggableProps.style,
                            opacity: snapshot.isDragging ? 0.8 : 1,
                          }}
                        >
                          <SectionCard
                            id={sectionId}
                            title={config.title}
                            icon={config.icon}
                            dragHandleProps={provided.dragHandleProps}
                          >
                            <Component 
                              data={data} 
                              onChange={(payload) => {
                                const actionType = sectionId === 'summary' || sectionId === 'references' 
                                  ? `UPDATE_${sectionId.toUpperCase()}` 
                                  : `SET_${sectionId.toUpperCase()}`;
                                dispatch({ type: actionType, payload });
                              }} 
                            />
                          </SectionCard>
                        </div>
                      )}
                    </Draggable>
                  );
                })}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>
    </div>
  );
}
