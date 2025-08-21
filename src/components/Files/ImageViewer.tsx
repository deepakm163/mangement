import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';
import { FileResource } from '../../types';

interface ImageViewerProps {
  file: FileResource;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ file }) => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-screen bg-dark-950 flex items-center justify-center p-6 relative">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-5 right-5 text-white p-2 bg-black/50 rounded-full hover:bg-black/80 transition-colors z-20"
      >
        <X size={24} />
      </button>

      <div className="max-w-full max-h-full">
        <img src={file.url} alt={file.name} className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" />
        <p className="text-center text-white mt-4 text-lg">{file.name}</p>
      </div>
    </div>
  );
};
