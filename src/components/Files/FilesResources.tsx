import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Search, Download, MoreHorizontal, Trash2, Eye, ExternalLink } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockFiles } from '../../data/mockData';
import { FileResource } from '../../types';
import { AddFileModal } from './AddFileModal';
import { FileThumbnail } from './FileThumbnail';

export const FilesResources: React.FC = () => {
  const [files, setFiles] = useLocalStorage<FileResource[]>('files', mockFiles);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const handleAddFile = (newFile: FileResource) => {
    setFiles(prev => [newFile, ...prev]);
  };

  const handleDeleteFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
    setOpenMenuId(null);
  };

  const handleDownload = (file: FileResource) => {
    const blob = new Blob([`This is a dummy file for ${file.name}`], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const filteredFiles = files.filter(file => {
    const matchesSearch = file.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || file.type === typeFilter;
    return matchesSearch && matchesType;
  });

  const handleIconClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <>
      <AddFileModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAddFile={handleAddFile} />
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-header font-semibold text-charcoal-900 dark:text-white mb-2">Files & Resources</h1>
            <p className="text-charcoal-600 dark:text-gray-400">Manage and share project files with your team</p>
          </div>
          <motion.button onClick={() => setIsModalOpen(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-3 rounded-xl font-medium flex items-center space-x-2"><Upload size={20} /><span>Upload File</span></motion.button>
        </div>

        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative"><Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 dark:text-gray-500" /><input type="text" placeholder="Search files..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 w-80 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal" /></div>
              <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal"><option value="all">All Types</option><option value="document">Documents</option><option value="image">Images</option><option value="video">Videos</option><option value="archive">Archives</option></select>
            </div>
            <div className="text-sm text-charcoal-600 dark:text-gray-400">Total: {filteredFiles.length} files</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredFiles.map((file, index) => (
              <motion.div key={file.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="relative">
                <Link to={`/files/${file.id}`} className="group block bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft hover:shadow-hover dark:hover:shadow-dark-hover transition-all duration-300 p-6 border border-transparent dark:border-dark-600 h-full flex flex-col hover:-translate-y-1">
                  <FileThumbnail file={file} />
                  <h3 className="font-medium text-charcoal-900 dark:text-white mb-2 truncate flex-grow">{file.name}</h3>
                  <div className="space-y-2 mb-4 text-sm text-charcoal-600 dark:text-gray-400">
                    <div className="flex justify-between"><span>Size</span><span>{formatFileSize(file.size)}</span></div>
                    <div className="flex justify-between"><span>Uploaded</span><span>{new Date(file.uploadedAt).toLocaleDateString()}</span></div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-sand-100 dark:border-dark-700 mt-auto">
                    <div className="flex items-center space-x-2"><img src={file.uploadedBy.avatar} alt={file.uploadedBy.name} className="w-6 h-6 rounded-full" /><span className="text-sm text-charcoal-600 dark:text-gray-400">{file.uploadedBy.name.split(' ')[0]}</span></div>
                    <motion.button onClick={(e) => { handleIconClick(e); handleDownload(file); }} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="p-1 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"><Download size={16} className="text-charcoal-500 dark:text-gray-500" /></motion.button>
                  </div>
                </Link>
                <div className="absolute top-4 right-4">
                  <motion.button onClick={(e) => { handleIconClick(e); setOpenMenuId(openMenuId === file.id ? null : file.id); }} whileTap={{ scale: 0.9 }} className="p-2 bg-sand-100 dark:bg-dark-700 text-charcoal-600 dark:text-gray-400 rounded-lg hover:bg-sand-200 dark:hover:bg-dark-600"><MoreHorizontal size={16} /></motion.button>
                  <AnimatePresence>
                    {openMenuId === file.id && (
                      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-600 rounded-xl shadow-lg z-10 p-2">
                        <Link to={`/view/file/${file.id}`} onClick={() => setOpenMenuId(null)} className="flex items-center w-full text-left px-3 py-2 text-sm text-charcoal-700 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"><ExternalLink size={14} className="mr-2" />Open File</Link>
                        <Link to={`/files/${file.id}`} onClick={() => setOpenMenuId(null)} className="flex items-center w-full text-left px-3 py-2 text-sm text-charcoal-700 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"><Eye size={14} className="mr-2" />View Details</Link>
                        <button onClick={() => { handleDownload(file); setOpenMenuId(null); }} className="flex items-center w-full text-left px-3 py-2 text-sm text-charcoal-700 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"><Download size={14} className="mr-2" />Download</button>
                        <button onClick={() => handleDeleteFile(file.id)} className="flex items-center w-full text-left px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"><Trash2 size={14} className="mr-2" />Delete</button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
          ))}
        </div>
        <div onClick={() => setIsModalOpen(true)} className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-12 text-center border-2 border-dashed border-sand-200 dark:border-dark-600 hover:border-accent-teal dark:hover:border-accent-teal-dark transition-colors cursor-pointer">
          <div className="max-w-sm mx-auto">
            <div className="w-16 h-16 bg-gradient-to-br from-accent-teal to-accent-teal-dark rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-soft"><Upload size={32} className="text-white" /></div>
            <h3 className="text-lg font-semibold text-charcoal-900 dark:text-white mb-2">Drop files here to upload</h3>
            <p className="text-charcoal-600 dark:text-gray-400 mb-4">or click to browse from your computer</p>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-3 rounded-xl font-medium">Choose File</motion.button>
          </div>
        </div>
      </div>
    </>
  );
};
