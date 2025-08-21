import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockFiles } from '../../data/mockData';
import { FileResource } from '../../types';
import { VideoPlayer } from './VideoPlayer';
import { ImageViewer } from './ImageViewer';
import { DocumentViewer } from './DocumentViewer';

export const FileViewer: React.FC = () => {
  const { fileId } = useParams<{ fileId: string }>();
  const [files] = useLocalStorage<FileResource[]>('files', mockFiles);

  const file = files.find(f => f.id === fileId);

  if (!file) {
    return (
      <div className="w-full h-screen bg-dark-950 flex flex-col items-center justify-center text-white p-6">
        <h2 className="text-2xl font-semibold">File not found</h2>
        <p className="text-gray-400 mt-2">The file you are looking for does not exist.</p>
        <Link to="/files" className="mt-6 px-4 py-2 bg-accent-teal rounded-lg hover:bg-opacity-80 transition-colors">
          Back to Files
        </Link>
      </div>
    );
  }

  const renderFile = () => {
    switch (file.type) {
      case 'video':
        return <VideoPlayer file={file} />;
      case 'image':
        return <ImageViewer file={file} />;
      case 'document':
        return <DocumentViewer file={file} />;
      default:
        return (
          <div className="w-full h-screen bg-dark-950 flex flex-col items-center justify-center text-white p-6">
            <h2 className="text-2xl font-semibold">Unsupported File Type</h2>
            <p className="text-gray-400 mt-2">Preview is not available for "{file.name}".</p>
            <Link to="/files" className="mt-6 px-4 py-2 bg-accent-teal rounded-lg hover:bg-opacity-80 transition-colors">
              Back to Files
            </Link>
          </div>
        );
    }
  };

  return renderFile();
};
