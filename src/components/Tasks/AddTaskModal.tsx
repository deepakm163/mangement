import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { Task, Project, Activity } from '../../types';
import { mockTeamMembers, mockActivities } from '../../data/mockData';
import { useLocalStorage } from '../../hooks/useLocalStorage';

interface AddTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTask: (task: Task) => void;
  projects: Project[];
  initialStatus?: Task['status'];
}

export const AddTaskModal: React.FC<AddTaskModalProps> = ({ isOpen, onClose, onAddTask, projects, initialStatus = 'todo' }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectId, setProjectId] = useState('');
  const [assigneeId, setAssigneeId] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('medium');
  const [dueDate, setDueDate] = useState('');
  const [, setActivities] = useLocalStorage<Activity[]>('activities', mockActivities);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !projectId || !assigneeId || !dueDate) return;

    const assignee = mockTeamMembers.find(m => m.id === assigneeId);
    const project = projects.find(p => p.id === projectId);
    if (!assignee || !project) return;

    const newTask: Task = {
      id: uuidv4(),
      title,
      description,
      status: initialStatus,
      assignee,
      priority,
      dueDate,
      projectId,
      comments: [],
      attachments: [],
    };

    onAddTask(newTask);

    const newActivity: Activity = {
      id: uuidv4(),
      type: 'task',
      text: `created a new task "${title}"`,
      user: {
        name: mockTeamMembers[0].name, // Assuming current user is Sarah
        avatar: mockTeamMembers[0].avatar,
      },
      timestamp: new Date().toISOString(),
      projectId: project.id,
      projectName: project.name,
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
            className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft w-full max-w-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-sand-200 dark:border-dark-600 flex items-center justify-between">
              <h2 className="text-section font-semibold text-charcoal-900 dark:text-white">Create New Task</h2>
              <button onClick={onClose} className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"><X size={20} className="text-charcoal-600 dark:text-gray-400" /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Task Title</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Design homepage mockups" className="w-full input-style" required />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Project</label>
                <select value={projectId} onChange={(e) => setProjectId(e.target.value)} className="w-full input-style" required>
                  <option value="" disabled>Select a project</option>
                  {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Description</label>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Add more details about the task" className="w-full input-style" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Assignee</label>
                  <select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} className="w-full input-style" required>
                    <option value="" disabled>Assign to...</option>
                    {mockTeamMembers.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Priority</label>
                  <select value={priority} onChange={(e) => setPriority(e.target.value as Task['priority'])} className="w-full input-style">
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Due Date</label>
                  <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full input-style" required />
                </div>
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <motion.button type="button" onClick={onClose} whileHover={{ scale: 1.05 }} className="px-6 py-2 rounded-xl font-medium bg-sand-100 dark:bg-dark-700 text-charcoal-900 dark:text-white">Cancel</motion.button>
                <motion.button type="submit" whileHover={{ scale: 1.05 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-2 rounded-xl font-medium">Add Task</motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
