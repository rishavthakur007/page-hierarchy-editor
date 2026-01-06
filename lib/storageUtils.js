// lib/storageUtils.js

// =============================================================================
// LOCAL STORAGE UTILITIES
// =============================================================================
// Helper functions to save, load, and export page hierarchy data

// Storage key for localStorage
const STORAGE_KEY = 'page-hierarchy-sections';

// =============================================================================
// SAVE TO LOCAL STORAGE
// =============================================================================
// Saves the home sections order to browser's localStorage
export const saveToLocalStorage = (sections) => {
  try {
    // Convert sections array to JSON string
    const jsonData = JSON.stringify(sections);
    
    // Save to localStorage with our key
    localStorage.setItem(STORAGE_KEY, jsonData);
    
    console.log('✅ Saved to localStorage:', sections);
    return true;
  } catch (error) {
    console.error('❌ Error saving to localStorage:', error);
    return false;
  }
};

// =============================================================================
// LOAD FROM LOCAL STORAGE
// =============================================================================
// Retrieves the saved sections order from localStorage
export const loadFromLocalStorage = () => {
  try {
    // Get the saved JSON string from localStorage
    const savedData = localStorage.getItem(STORAGE_KEY);
    
    // If no data exists, return null
    if (!savedData) {
      console.log('ℹ️ No saved data found in localStorage');
      return null;
    }
    
    // Parse JSON string back to array
    const sections = JSON.parse(savedData);
    
    console.log('✅ Loaded from localStorage:', sections);
    return sections;
  } catch (error) {
    console.error('❌ Error loading from localStorage:', error);
    return null;
  }
};

// =============================================================================
// EXPORT AS JSON FILE
// =============================================================================
// Downloads the complete hierarchy structure as a JSON file
export const exportAsJSON = (sections, nodes, edges) => {
  try {
    // Create the complete data structure
    const exportData = {
      timestamp: new Date().toISOString(),  // When it was exported
      homeSections: sections,                // The draggable sections order
      pageHierarchy: {
        nodes: nodes,                        // All page nodes
        edges: edges,                        // All connections
      },
    };
    
    // Convert to formatted JSON string (with 2-space indentation)
    const jsonString = JSON.stringify(exportData, null, 2);
    
    // Create a Blob (file-like object) from the JSON string
    const blob = new Blob([jsonString], { type: 'application/json' });
    
    // Create a temporary URL for the blob
    const url = URL.createObjectURL(blob);
    
    // Create a temporary anchor element to trigger download
    const link = document.createElement('a');
    link.href = url;
    link.download = `page-hierarchy-${Date.now()}.json`;  // Filename with timestamp
    
    // Trigger the download
    document.body.appendChild(link);
    link.click();
    
    // Cleanup: remove the temporary link and revoke the URL
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    console.log('✅ Exported as JSON file');
    return true;
  } catch (error) {
    console.error('❌ Error exporting JSON:', error);
    return false;
  }
};

// =============================================================================
// CLEAR LOCAL STORAGE (Optional utility)
// =============================================================================
// Removes saved data from localStorage
export const clearLocalStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('✅ Cleared localStorage');
    return true;
  } catch (error) {
    console.error('❌ Error clearing localStorage:', error);
    return false;
  }
};