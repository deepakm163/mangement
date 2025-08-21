import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { Project, Activity, Client } from '../../types';
import { mockTeamMembers, mockActivities, mockClients } from '../../data/mockData';
import { useLocalStorage } from '../../hooks/useLocalStorage';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: Project) => void;
  initialClientId?: string;
}

export const AddProjectModal: React.FC<AddProjectModalProps> = ({ isOpen, onClose, onAddProject, initialClientId }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [clientId, setClientId] = useState(initialClientId || '');
  const [deadline, setDeadline] = useState('');
  const [budget, setBudget] = useState('');
  const [, setActivities] = useLocalStorage<Activity[]>('activities', mockActivities);
  const [clients] = useLocalStorage<Client[]>('clients', mockClients);

  useEffect(() => {
    if (initialClientId) {
      setClientId(initialClientId);
    }
    if (!isOpen) {
        setName('');
        setDescription('');
        setClientId(initialClientId || '');
        setDeadline('');
        setBudget('');
    }
  }, [initialClientId, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const client = clients.find(c => c.id === clientId);
    if (!name || !client || !deadline) return;

    const currentUser = mockTeamMembers[0]; // Assuming Sarah Chen is the current user

    const newProject: Project = {
      id: uuidv4(),
      name,
      description,
      client: client.name,
      clientId: client.id,
      deadline,
      budget: Number(budget) || 0,
      status: 'draft',
      progress: 0,
      team: [currentUser],
      tags: ['New'],
      createdAt: new Date().toISOString(),
    };

    onAddProject(newProject);

    const newActivity: Activity = {
      id: uuidv4(),
      type: 'project',
      text: 'created a new project',
      user: {
        name: currentUser.name,
        avatar: currentUser.avatar,
      },
      timestamp: new Date().toISOString(),
      projectId: newProject.id,
      projectName: newProject.name,
    };
    setActivities(prev => [newActivity, ...prev]);

    onClose();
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
              <h2 className="text-section font-semibold text-charcoal-900 dark:text-white">Create New Project</h2>
              <button onClick={onClose} className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg transition-colors">
                <X size={20} className="text-charcoal-600 dark:text-gray-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Project Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Website Redesign" className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Briefly describe the project goals" rows={3} className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Client</label>
                  <select value={clientId} onChange={(e) => setClientId(e.target.value)} className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal" required disabled={!!initialClientId}>
                    <option value="" disabled>Select a client</option>
                    {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Deadline</label>
                  <input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Budget ($)</label>
                <input type="number" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="e.g., 50000" className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark" />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <motion.button type="button" onClick={onClose} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="px-6 py-2 rounded-xl font-medium bg-sand-100 dark:bg-dark-700 text-charcoal-900 dark:text-white">Cancel</motion.button>
                <motion.button type="submit" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-2 rounded-xl font-medium">Create Project</motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
