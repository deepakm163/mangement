import React from 'react';
import { FileResource } from '../../types';
import { FileText, Image, Video, Archive } from 'lucide-react';

interface FileThumbnailProps {
  file: FileResource;
  className?: string;
}

const getFileVisuals = (type: FileResource['type']) => {
  switch (type) {
    case 'document':
      return { Icon: FileText, bgColor: 'bg-blue-100 dark:bg-blue-900/30', textColor: 'text-blue-600 dark:text-blue-400' };
    case 'video':
      return { Icon: Video, bgColor: 'bg-purple-100 dark:bg-purple-900/30', textColor: 'text-purple-600 dark:text-purple-400' };
    case 'archive':
      return { Icon: Archive, bgColor: 'bg-orange-100 dark:bg-orange-900/30', textColor: 'text-orange-600 dark:text-orange-400' };
    case 'image':
      return { Icon: Image, bgColor: 'bg-green-100 dark:bg-green-900/30', textColor: 'text-green-600 dark:text-green-400' };
    default:
      return { Icon: FileText, bgColor: 'bg-gray-100 dark:bg-gray-900/30', textColor: 'text-gray-600 dark:text-gray-400' };
  }
};

export const FileThumbnail: React.FC<FileThumbnailProps> = ({ file, className = '' }) => {
  const { Icon, bgColor, textColor } = getFileVisuals(file.type);
  const fileExtension = file.name.split('.').pop()?.toUpperCase();

  if (file.type === 'image' && file.url) {
    return (
      <div className={`mb-4 h-32 bg-sand-100 dark:bg-dark-700 rounded-xl overflow-hidden group-hover:opacity-90 transition-opacity ${className}`}>
        <img src={file.url} alt={file.name} className="w-full h-full object-cover" />
      </div>
    );
  }

  return (
    <div className={`mb-4 h-32 ${bgColor} rounded-xl flex flex-col items-center justify-center p-4 group-hover:opacity-90 transition-opacity ${className}`}>
      <Icon size={40} className={textColor} />
      {fileExtension && (
        <span className={`mt-2 text-lg font-bold ${textColor}`}>
          .{fileExtension}
        </span>
      )}
    </div>
  );
};
