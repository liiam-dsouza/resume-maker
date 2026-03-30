import { useReducer, useEffect } from 'react';

const STORAGE_KEY = 'resume_builder_data';

const defaultState = {
  contact: {
    fullName: '',
    jobTitle: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
  },
  summary: '',
  experience: [],
  education: [],
  skills: [],
  certifications: [],
  projects: [],
  languages: [],
  hobbies: [],
  references: {
    availableUponRequest: false,
    list: [],
  },
  sectionOrder: [
    'summary',
    'experience',
    'education',
    'skills',
    'projects',
    'certifications',
    'languages',
    'hobbies',
    'references',
  ],
  hiddenSections: [],
  theme: {
    font: 'classic',
    color: '#0A192F',
  },
};

function resumeReducer(state, action) {
  switch (action.type) {
    case 'UPDATE_CONTACT':
      return { ...state, contact: { ...state.contact, ...action.payload } };
    case 'UPDATE_SUMMARY':
      return { ...state, summary: action.payload };
    case 'SET_EXPERIENCE':
      return { ...state, experience: action.payload };
    case 'SET_EDUCATION':
      return { ...state, education: action.payload };
    case 'SET_SKILLS':
      return { ...state, skills: action.payload };
    case 'SET_CERTIFICATIONS':
      return { ...state, certifications: action.payload };
    case 'SET_PROJECTS':
      return { ...state, projects: action.payload };
    case 'SET_LANGUAGES':
      return { ...state, languages: action.payload };
    case 'SET_HOBBIES':
      return { ...state, hobbies: action.payload };
    case 'UPDATE_REFERENCES':
      return { ...state, references: { ...state.references, ...action.payload } };
    case 'REORDER_SECTIONS':
      return { ...state, sectionOrder: action.payload };
    case 'TOGGLE_SECTION':
      return {
        ...state,
        hiddenSections: state.hiddenSections?.includes(action.payload)
          ? state.hiddenSections.filter((id) => id !== action.payload)
          : [...(state.hiddenSections || []), action.payload],
      };
    case 'UPDATE_THEME':
      return { ...state, theme: { ...state.theme, ...action.payload } };
    case 'LOAD_STATE':
      return { ...defaultState, ...action.payload };
    case 'CLEAR_ALL':
      return defaultState;
    default:
      return state;
  }
}

export function useResumeState() {
  const [state, dispatch] = useReducer(resumeReducer, defaultState, (initial) => {
    try {
      const item = window.localStorage.getItem(STORAGE_KEY);
      return item ? { ...initial, ...JSON.parse(item) } : initial;
    } catch (error) {
      console.error(error);
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.error('Failed to save to localStorage. The data might be too large.', error);
      // If it's a quota exceeded error, we could optionally alert the user, 
      // but for now we just prevent the app from crashing.
      if (error.name === 'QuotaExceededError') {
        alert('Warning: Your resume data is too large to save locally. Please remove some data.');
      }
    }
  }, [state]);

  return [state, dispatch];
}
