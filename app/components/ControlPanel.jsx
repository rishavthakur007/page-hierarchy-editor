// app/components/ControlPanel.jsx

'use client';

import { useState } from 'react';

// =============================================================================
// CONTROL PANEL COMPONENT
// =============================================================================
// Displays Save, Load, and Export buttons with visual feedback

export default function ControlPanel({ onSave, onLoad, onExport }) {
  // ---------------------------------------------------------------------------
  // STATE FOR USER FEEDBACK
  // ---------------------------------------------------------------------------
  const [message, setMessage] = useState('');  // Success/error message
  const [messageType, setMessageType] = useState('');  // 'success' or 'error'
  
  // ---------------------------------------------------------------------------
  // SHOW TEMPORARY MESSAGE
  // ---------------------------------------------------------------------------
  // Displays a message for 3 seconds then clears it
  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
    
    // Clear message after 3 seconds
    setTimeout(() => {
      setMessage('');
      setMessageType('');
    }, 3000);
  };

  // ---------------------------------------------------------------------------
  // BUTTON HANDLERS
  // ---------------------------------------------------------------------------
  
  const handleSave = () => {
    const success = onSave();
    if (success) {
      showMessage('✅ Saved successfully!', 'success');
    } else {
      showMessage('❌ Save failed', 'error');
    }
  };
  
  const handleLoad = () => {
    const success = onLoad();
    if (success) {
      showMessage('✅ Loaded successfully!', 'success');
    } else {
      showMessage('ℹ️ No saved data found', 'error');
    }
  };
  
  const handleExport = () => {
    const success = onExport();
    if (success) {
      showMessage('✅ Exported as JSON!', 'success');
    } else {
      showMessage('❌ Export failed', 'error');
    }
  };

  // ---------------------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------------------
  return (
    <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-10">
      {/* -----------------------------------------------------------------------
          CONTROL PANEL CONTAINER
      ----------------------------------------------------------------------- */}
      <div className="bg-white rounded-lg shadow-xl border border-gray-200 px-6 py-4">
        {/* -------------------------------------------------------------------
            TITLE
        ------------------------------------------------------------------- */}
        <h3 className="text-sm font-semibold text-gray-700 mb-3 text-center">
          Hierarchy Controls
        </h3>
        
        {/* -------------------------------------------------------------------
            BUTTONS ROW
        ------------------------------------------------------------------- */}
        <div className="flex gap-3">
          {/* Save Button */}
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md flex items-center gap-2"
          >
            {/* Save Icon */}
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" 
              />
            </svg>
            Save
          </button>
          
          {/* Load Button */}
          <button
            onClick={handleLoad}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md flex items-center gap-2"
          >
            {/* Load Icon */}
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" 
              />
            </svg>
            Load
          </button>
          
          {/* Export Button */}
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-lg transition-colors duration-200 shadow-sm hover:shadow-md flex items-center gap-2"
          >
            {/* Export Icon */}
            <svg 
              className="w-4 h-4" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
              />
            </svg>
            Export JSON
          </button>
        </div>
        
        {/* -------------------------------------------------------------------
            FEEDBACK MESSAGE
        ------------------------------------------------------------------- */}
        {message && (
          <div 
            className={`mt-3 px-3 py-2 rounded-md text-sm font-medium text-center ${
              messageType === 'success' 
                ? 'bg-green-50 text-green-700 border border-green-200' 
                : 'bg-yellow-50 text-yellow-700 border border-yellow-200'
            }`}
          >
            {message}
          </div>
        )}
      </div>
    </div>
  );
}