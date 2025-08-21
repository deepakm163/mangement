import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Plus, Calendar, DollarSign, Users, Grid, List } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockProjects } from '../../data/mockData';
import { Project } from '../../types';
import { AddProjectModal } from './AddProjectModal';

export const ProjectList: React.FC = () => {
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', mockProjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (location.state?.openNewProjectModal) {
      setIsModalOpen(true);
      // Optional: clear the state so it doesn't re-trigger on refresh
      window.history.replaceState({}, document.title)
    }
  }, [location.state]);

  const handleAddProject = (newProject: Project) => {
    setProjects(prev => [newProject, ...prev]);
  };

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400';
      case 'completed': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400';
      case 'on-hold': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400';
      case 'draft': return 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400';
      default: return 'bg-gray-100 dark:bg-gray-900/30 text-gray-800 dark:text-gray-400';
    }
  };

  const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft hover:shadow-hover dark:hover:shadow-dark-hover transition-all duration-300 overflow-hidden border border-transparent dark:border-dark-600 h-full flex flex-col"
    >
      <Link to={`/projects/${project.id}`} className="p-6 flex-grow flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <h3 className="font-semibold text-charcoal-900 dark:text-white mb-2 flex-grow">{project.name}</h3>
          <span className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${getStatusColor(project.status)}`}>
            {project.status}
          </span>
        </div>
        <p className="text-charcoal-600 dark:text-gray-400 text-sm mb-4 flex-grow">{project.description}</p>
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-sm text-charcoal-600 dark:text-gray-400"><Users size={14} className="mr-2" /><span>{project.client}</span></div>
          <div className="flex items-center text-sm text-charcoal-600 dark:text-gray-400"><Calendar size={14} className="mr-2" /><span>Due {new Date(project.deadline).toLocaleDateString()}</span></div>
        </div>
        <div className="mb-4 mt-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-charcoal-600 dark:text-gray-400">Progress</span>
            <span className="text-sm font-medium text-charcoal-900 dark:text-white">{project.progress}%</span>
          </div>
          <div className="w-full h-2 bg-sand-200 dark:bg-dark-600 rounded-full"><motion.div initial={{ width: 0 }} animate={{ width: `${project.progress}%` }} className="h-full bg-gradient-to-r from-accent-teal to-accent-teal-dark rounded-full" /></div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-sand-100 dark:border-dark-700">
          <div className="flex -space-x-2">{project.team.map(m => <img key={m.id} src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-800" title={m.name} />)}</div>
          <div className="flex flex-wrap gap-1">{project.tags.slice(0, 2).map(t => <span key={t} className="px-2 py-1 bg-sand-100 dark:bg-dark-700 text-charcoal-600 dark:text-gray-400 text-xs rounded-lg">{t}</span>)}</div>
        </div>
      </Link>
    </motion.div>
  );

  const ProjectListItem: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Link to={`/projects/${project.id}`} className="grid grid-cols-12 items-center p-4 rounded-xl hover:bg-sand-50 dark:hover:bg-dark-700 transition-colors duration-200">
        <div className="col-span-4 flex items-center space-x-4">
          <h3 className="font-semibold text-charcoal-900 dark:text-white">{project.name}</h3>
        </div>
        <div className="col-span-2 text-charcoal-600 dark:text-gray-400">{project.client}</div>
        <div className="col-span-2"><span className={`px-3 py-1 rounded-lg text-xs font-medium ${getStatusColor(project.status)}`}>{project.status}</span></div>
        <div className="col-span-2">
          <div className="w-full h-2 bg-sand-200 dark:bg-dark-600 rounded-full"><div className="h-full bg-gradient-to-r from-accent-teal to-accent-teal-dark rounded-full" style={{ width: `${project.progress}%` }} /></div>
        </div>
        <div className="col-span-2 flex items-center justify-end">
          <div className="flex -space-x-2">{project.team.map(m => <img key={m.id} src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-800" title={m.name} />)}</div>
        </div>
      </Link>
    </motion.div>
  );

  return (
    <>
      <AddProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAddProject={handleAddProject} />
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-header font-semibold text-charcoal-900 dark:text-white mb-2">Projects</h1>
            <p className="text-charcoal-600 dark:text-gray-400">Manage and track all your creative projects</p>
          </div>
          <motion.button onClick={() => setIsModalOpen(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-3 rounded-xl font-medium flex items-center space-x-2"><Plus size={20} /><span>New Project</span></motion.button>
        </div>

        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative"><Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 dark:text-gray-500" /><input type="text" placeholder="Search projects..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 w-80 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal" /></div>
              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal"><option value="all">All Status</option><option value="active">Active</option><option value="completed">Completed</option><option value="on-hold">On Hold</option><option value="draft">Draft</option></select>
            </div>
            <div className="flex items-center space-x-3">
              <button onClick={() => setViewMode('grid')} className={`p-2 rounded-lg ${viewMode === 'grid' ? 'bg-accent-teal text-white' : 'text-charcoal-600 dark:text-gray-400 hover:bg-sand-100'}`}><Grid size={20} /></button>
              <button onClick={() => setViewMode('list')} className={`p-2 rounded-lg ${viewMode === 'list' ? 'bg-accent-teal text-white' : 'text-charcoal-600 dark:text-gray-400 hover:bg-sand-100'}`}><List size={20} /></button>
            </div>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
          </div>
        ) : (
          <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-4 border border-transparent dark:border-dark-600 space-y-2">
            <div className="grid grid-cols-12 p-4 text-sm font-semibold text-charcoal-600 dark:text-gray-400">
              <div className="col-span-4">PROJECT</div><div className="col-span-2">CLIENT</div><div className="col-span-2">STATUS</div><div className="col-span-2">PROGRESS</div><div className="col-span-2 text-right">TEAM</div>
            </div>
            {filteredProjects.map((project, index) => <ProjectListItem key={project.id} project={project} index={index} />)}
          </div>
        )}
      </div>
    </>
  );
};
