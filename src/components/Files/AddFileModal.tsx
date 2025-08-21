import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, UploadCloud } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { FileResource, Project } from '../../types';
import { mockTeamMembers, mockProjects } from '../../data/mockData';
import { useLocalStorage } from '../../hooks/useLocalStorage';

interface AddFileModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddFile: (file: FileResource) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

const readFileAsDataURL = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
    reader.readAsDataURL(file);
  });
};

export const AddFileModal: React.FC<AddFileModalProps> = ({ isOpen, onClose, onAddFile }) => {
  const [file, setFile] = useState<File | null>(null);
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState('');
  const [projects] = useLocalStorage<Project[]>('projects', mockProjects);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      if (selectedFile.size > MAX_FILE_SIZE) {
        setError('File is too large. Please upload files under 5MB.');
        setFile(null);
        return;
      }
      setError(null);
      setFile(selectedFile);
    }
  };

  const getFileType = (fileName: string): FileResource['type'] => {
    const extension = fileName.split('.').pop()?.toLowerCase() || '';
    
    const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'svg', 'webp', 'bmp'];
    const videoExtensions = ['mp4', 'mov', 'avi', 'mkv', 'webm', 'flv', 'wmv'];
    const archiveExtensions = ['zip', 'rar', '7z', 'tar', 'gz'];
    const documentExtensions = [
      'pdf', 'doc', 'docx', 'xls', 'xlsx', 'ppt', 'pptx', 
      'txt', 'md', 'rtf', 'csv', 'json', 'xml', 'html', 'css', 'js', 'ts', 'jsx', 'tsx', 'figma'
    ];

    if (imageExtensions.includes(extension)) return 'image';
    if (videoExtensions.includes(extension)) return 'video';
    if (archiveExtensions.includes(extension)) return 'archive';
    if (documentExtensions.includes(extension)) return 'document';
    
    return 'other';
  };

  const resetForm = () => {
    setFile(null);
    setDescription('');
    setProjectId('');
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || isUploading) return;

    setIsUploading(true);
    setError(null);

    try {
      const fileDataUrl = await readFileAsDataURL(file);

      const newFile: FileResource = {
        id: uuidv4(),
        name: file.name,
        description,
        type: getFileType(file.name),
        size: file.size,
        url: fileDataUrl,
        uploadedBy: mockTeamMembers[0], // Assuming Sarah Chen is the uploader
        uploadedAt: new Date().toISOString(),
        version: 1,
        projectId: projectId || undefined,
      };

      onAddFile(newFile);
      resetForm();
      onClose();
    } catch (err) {
      console.error("Error reading file:", err);
      setError("Could not read the file. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-sand-200 dark:border-dark-600 flex items-center justify-between">
              <h2 className="text-section font-semibold text-charcoal-900 dark:text-white">Upload New File</h2>
              <button onClick={onClose} className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg transition-colors">
                <X size={20} className="text-charcoal-600 dark:text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">File</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-sand-300 dark:border-dark-600 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <UploadCloud className="mx-auto h-12 w-12 text-charcoal-400 dark:text-gray-500" />
                    <div className="flex text-sm text-charcoal-600 dark:text-gray-400">
                      <label htmlFor="file-upload" className="relative cursor-pointer bg-white dark:bg-dark-800 rounded-md font-medium text-accent-teal hover:text-accent-teal-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-accent-teal">
                        <span>Upload a file</span>
                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    {file && !error && <p className="text-sm text-charcoal-500 dark:text-gray-500">{file.name}</p>}
                    {!file && !error && <p className="text-xs text-charcoal-500 dark:text-gray-500">Max 5MB</p>}
                    {error && <p className="text-sm text-red-500">{error}</p>}
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Description (Optional)</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Add a brief description of the file" rows={3} className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark" />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Link to Project (Optional)</label>
                <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark">
                  <option value="">No project</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <motion.button type="button" onClick={onClose} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-2 rounded-xl font-medium bg-sand-100 dark:bg-dark-700 text-charcoal-900 dark:text-white">Cancel</motion.button>
                <motion.button type="submit" disabled={isUploading || !file} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-2 rounded-xl font-medium disabled:opacity-50">
                  {isUploading ? 'Uploading...' : 'Upload File'}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
