import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Download, User, Calendar, Hash, FileText, Folder, ExternalLink } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockFiles, mockProjects } from '../../data/mockData';
import { FileResource, Project } from '../../types';
import { FileThumbnail } from './FileThumbnail';

export const FileDetail: React.FC = () => {
  const { fileId } = useParams<{ fileId: string }>();
  const [files] = useLocalStorage<FileResource[]>('files', mockFiles);
  const [projects] = useLocalStorage<Project[]>('projects', mockProjects);

  const file = files.find(f => f.id === fileId);
  const project = file?.projectId ? projects.find(p => p.id === file.projectId) : null;

  if (!file) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold text-charcoal-900 dark:text-white">File not found</h2>
        <Link to="/files" className="text-accent-teal dark:text-accent-teal-dark mt-4 inline-block">
          Back to Files
        </Link>
      </div>
    );
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/files" className="flex items-center space-x-2 text-charcoal-600 dark:text-gray-400 hover:text-accent-teal dark:hover:text-accent-teal-dark mb-2">
          <ChevronLeft size={20} />
          <span>Back to Files</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600"
        >
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-charcoal-900 dark:text-white break-all">{file.name}</h1>
            <p className="text-charcoal-600 dark:text-gray-400 mt-1">{file.description || 'No description provided.'}</p>
          </div>

          <FileThumbnail file={file} className="h-auto max-h-96" />

          <div className="space-y-4 mt-6">
            <h2 className="text-section font-semibold text-charcoal-900 dark:text-white border-b border-sand-200 dark:border-dark-600 pb-2">File Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-charcoal-700 dark:text-gray-300">
              <div className="flex items-center space-x-3"><User size={18} className="text-accent-teal" /> <span><strong>Uploaded by:</strong> {file.uploadedBy.name}</span></div>
              <div className="flex items-center space-x-3"><Calendar size={18} className="text-accent-teal" /> <span><strong>Uploaded on:</strong> {new Date(file.uploadedAt).toLocaleString()}</span></div>
              <div className="flex items-center space-x-3"><Hash size={18} className="text-accent-teal" /> <span><strong>Size:</strong> {formatFileSize(file.size)}</span></div>
              <div className="flex items-center space-x-3"><FileText size={18} className="text-accent-teal" /> <span><strong>Type:</strong> {file.type}</span></div>
              <div className="flex items-center space-x-3"><Hash size={18} className="text-accent-teal" /> <span><strong>Version:</strong> {file.version}</span></div>
              {project && (
                <div className="flex items-center space-x-3"><Folder size={18} className="text-accent-teal" />
                  <span><strong>Project:</strong> <Link to={`/projects/${project.id}`} className="text-accent-teal hover:underline">{project.name}</Link></span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-1 space-y-6"
        >
          <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
            <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-4">Actions</h2>
            <div className="space-y-3">
              <Link to={`/view/file/${file.id}`} className="w-full flex items-center justify-center space-x-2 p-3 bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white rounded-xl font-medium hover:shadow-lg transition-shadow">
                <ExternalLink size={18} />
                <span>Open File</span>
              </Link>
              <a href={file.url} download={file.name} className="w-full flex items-center justify-center space-x-2 p-3 bg-sand-100 dark:bg-dark-700 text-charcoal-900 dark:text-white rounded-xl font-medium hover:bg-sand-200 dark:hover:bg-dark-600 transition-colors">
                <Download size={18} />
                <span>Download File</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
