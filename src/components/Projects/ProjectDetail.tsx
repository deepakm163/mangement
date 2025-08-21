import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, DollarSign, Users, CheckCircle, Clock, ChevronLeft, Flag } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockProjects, mockTasks } from '../../data/mockData';
import { Project, Task } from '../../types';

export const ProjectDetail: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [projects] = useLocalStorage<Project[]>('projects', mockProjects);
  const [tasks] = useLocalStorage<Task[]>('tasks', mockTasks);

  const project = projects.find(p => p.id === projectId);
  const projectTasks = tasks.filter(t => t.projectId === projectId);

  if (!project) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold text-charcoal-900 dark:text-white">Project not found</h2>
        <Link to="/projects" className="text-accent-teal dark:text-accent-teal-dark mt-4 inline-block">
          Back to Projects
        </Link>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400';
      case 'completed': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400';
      case 'on-hold': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400';
      case 'draft': return 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400';
      default: return 'bg-gray-100';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 dark:text-red-400';
      case 'medium': return 'text-yellow-600 dark:text-yellow-400';
      case 'low': return 'text-green-600 dark:text-green-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/projects" className="flex items-center space-x-2 text-charcoal-600 dark:text-gray-400 hover:text-accent-teal dark:hover:text-accent-teal-dark mb-2">
            <ChevronLeft size={20} />
            <span>Back to Projects</span>
          </Link>
          <h1 className="text-header font-semibold text-charcoal-900 dark:text-white">{project.name}</h1>
          <p className="text-charcoal-600 dark:text-gray-400 mt-1">{project.description}</p>
        </div>
        <span className={`px-4 py-2 rounded-lg text-sm font-medium ${getStatusColor(project.status)}`}>
          {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Project Details */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
            <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-4">Project Overview</h2>
            <div className="grid grid-cols-2 gap-4 text-charcoal-700 dark:text-gray-300">
              <div className="flex items-center space-x-3"><Users size={18} className="text-accent-teal" /> <span><strong>Client:</strong> {project.client}</span></div>
              <div className="flex items-center space-x-3"><Calendar size={18} className="text-accent-teal" /> <span><strong>Deadline:</strong> {new Date(project.deadline).toLocaleDateString()}</span></div>
              <div className="flex items-center space-x-3"><DollarSign size={18} className="text-accent-teal" /> <span><strong>Budget:</strong> ${project.budget.toLocaleString()}</span></div>
              <div className="flex items-center space-x-3"><Clock size={18} className="text-accent-teal" /> <span><strong>Created:</strong> {new Date(project.createdAt).toLocaleDateString()}</span></div>
            </div>
            <div className="mt-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-charcoal-600 dark:text-gray-400">Progress</span>
                <span className="text-sm font-medium text-charcoal-900 dark:text-white">{project.progress}%</span>
              </div>
              <div className="w-full h-2 bg-sand-200 dark:bg-dark-600 rounded-full">
                <motion.div initial={{ width: 0 }} animate={{ width: `${project.progress}%` }} transition={{ duration: 1 }} className="h-full bg-gradient-to-r from-accent-teal to-accent-teal-dark rounded-full" />
              </div>
            </div>
          </motion.div>

          {/* Task List */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
            <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-4">Tasks</h2>
            <div className="space-y-3">
              {projectTasks.length > 0 ? projectTasks.map(task => (
                <div key={task.id} className="p-4 border border-sand-200 dark:border-dark-600 rounded-xl flex items-center justify-between hover:bg-sand-50 dark:hover:bg-dark-700">
                  <div>
                    <p className="font-medium text-charcoal-900 dark:text-white">{task.title}</p>
                    <p className="text-sm text-charcoal-600 dark:text-gray-400">{task.description}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`text-sm font-medium ${getPriorityColor(task.priority)}`}><Flag size={14} className="inline mr-1" />{task.priority}</span>
                    <img src={task.assignee.avatar} alt={task.assignee.name} className="w-8 h-8 rounded-full" title={task.assignee.name} />
                    <span className={`text-sm font-medium ${task.status === 'completed' ? 'text-green-500' : 'text-charcoal-500 dark:text-gray-500'}`}>{task.status}</span>
                  </div>
                </div>
              )) : <p className="text-charcoal-500 dark:text-gray-500 text-center py-4">No tasks for this project yet.</p>}
            </div>
          </motion.div>
        </div>

        {/* Team Members */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
          <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-4">Team</h2>
          <div className="space-y-4">
            {project.team.map(member => (
              <div key={member.id} className="flex items-center space-x-4">
                <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-xl object-cover" />
                <div>
                  <p className="font-semibold text-charcoal-900 dark:text-white">{member.name}</p>
                  <p className="text-sm text-charcoal-600 dark:text-gray-400">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
