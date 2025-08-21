import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Download, FileWarning } from 'lucide-react';
import { FileResource } from '../../types';

interface DocumentViewerProps {
  file: FileResource;
}

export const DocumentViewer: React.FC<DocumentViewerProps> = ({ file }) => {
  const navigate = useNavigate();
  const [textContent, setTextContent] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (file.url && file.url.startsWith('data:')) {
      const isText = /\.(txt|md|json|xml|html|css|js|ts|jsx|tsx)$/i.test(file.name);
      
      if (isText) {
        try {
          const base64Content = file.url.split(',')[1];
          const decodedContent = atob(base64Content);
          setTextContent(decodedContent);
        } catch (e) {
          console.error("Failed to decode file content", e);
          setError("Error: Could not display file content.");
        }
      } else {
        setTextContent(null); // Not a displayable text file
      }
    } else {
        setTextContent(file.description || ''); // Fallback for non-data-url files
    }
  }, [file]);

  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = file.url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const renderContent = () => {
    if (error) {
      return <p className="text-red-500">{error}</p>;
    }
    if (textContent !== null) {
      return (
        <pre className="whitespace-pre-wrap text-charcoal-800 dark:text-gray-300 font-sans leading-relaxed">
          {textContent}
        </pre>
      );
    }
    return (
      <div className="text-center py-12">
        <FileWarning size={48} className="mx-auto text-yellow-500 mb-4" />
        <h3 className="text-xl font-semibold text-charcoal-900 dark:text-white">Preview not available</h3>
        <p className="text-charcoal-600 dark:text-gray-400 mt-2 mb-6">
          Live preview is not supported for this file type ({file.name.split('.').pop()}).
        </p>
        <button
          onClick={handleDownload}
          className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white rounded-xl font-medium"
        >
          <Download size={18} />
          <span>Download File</span>
        </button>
      </div>
    );
  };

  return (
    <div className="w-full min-h-screen bg-sand-50 dark:bg-dark-950 relative">
      <div className="sticky top-0 bg-white/80 dark:bg-dark-800/80 backdrop-blur-sm p-4 border-b border-sand-200 dark:border-dark-600 flex items-center justify-between z-10">
        <h1 className="text-lg font-semibold text-charcoal-900 dark:text-white truncate">{file.name}</h1>
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
        >
          <X size={20} className="text-charcoal-600 dark:text-gray-400" />
        </button>
      </div>
      <div className="max-w-4xl mx-auto p-8">
        <div className="bg-white dark:bg-dark-800 p-8 rounded-xl shadow-soft dark:shadow-dark-soft">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};
