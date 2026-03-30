/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { FormPanel } from './components/form/FormPanel';
import { ResumePreview } from './components/preview/ResumePreview';
import { useResumeState } from './hooks/useResumeState';

export default function App() {
  const [state, dispatch] = useResumeState();
  const [activeTab, setActiveTab] = useState('edit'); // 'edit' or 'preview' for mobile

  return (
    <div className="h-screen w-full flex flex-col md:flex-row overflow-hidden bg-gray-100 font-sans">
      {/* Mobile Tabs */}
      <div className="md:hidden flex border-b border-gray-200 bg-white shadow-sm z-20">
        <button
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            activeTab === 'edit' 
              ? 'text-primary border-b-2 border-primary' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('edit')}
        >
          Edit Resume
        </button>
        <button
          className={`flex-1 py-3 text-sm font-medium transition-colors ${
            activeTab === 'preview' 
              ? 'text-primary border-b-2 border-primary' 
              : 'text-gray-500 hover:text-gray-700'
          }`}
          onClick={() => setActiveTab('preview')}
        >
          Preview & Export
        </button>
      </div>

      {/* Left Panel: Form */}
      <div 
        className={`w-full md:w-[45%] lg:w-[40%] h-full border-r border-gray-200 shadow-sm z-10 ${
          activeTab === 'edit' ? 'block' : 'hidden md:block'
        }`}
      >
        <FormPanel state={state} dispatch={dispatch} />
      </div>

      {/* Right Panel: Preview */}
      <div 
        className={`w-full md:w-[55%] lg:w-[60%] h-full bg-[#EFEFEF] ${
          activeTab === 'preview' ? 'block' : 'hidden md:block'
        }`}
      >
        <ResumePreview state={state} dispatch={dispatch} />
      </div>
    </div>
  );
}
