import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Mail, Phone, MapPin, Calendar, FolderOpen, Plus, Grid, List, Users } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockClients, mockProjects } from '../../data/mockData';
import { Client, Project } from '../../types';
import { AddProjectModal } from '../Projects/AddProjectModal';

export const ClientDetail: React.FC = () => {
  const { clientId } = useParams<{ clientId: string }>();
  const [clients] = useLocalStorage<Client[]>('clients', mockClients);
  const [projects, setProjects] = useLocalStorage<Project[]>('projects', mockProjects);
  const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const client = clients.find(c => c.id === clientId);
  const clientProjects = projects.filter(p => p.clientId === clientId);

  const handleAddProject = (newProject: Project) => {
    setProjects(prev => [newProject, ...prev]);
  };

  if (!client) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold text-charcoal-900 dark:text-white">Client not found</h2>
        <Link to="/clients" className="text-accent-teal dark:text-accent-teal-dark mt-4 inline-block">
          Back to Clients
        </Link>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-400';
      case 'completed': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-400';
      case 'on-hold': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400';
      default: return 'bg-gray-100';
    }
  };

  const ProjectCard: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="bg-sand-50 dark:bg-dark-700 rounded-2xl shadow-soft dark:shadow-dark-soft hover:shadow-hover dark:hover:shadow-dark-hover transition-all duration-300 overflow-hidden border border-sand-200 dark:border-dark-600 h-full flex flex-col"
    >
      <Link to={`/projects/${project.id}`} className="p-6 flex-grow flex flex-col">
        <div className="flex items-start justify-between mb-4">
          <h3 className="font-semibold text-charcoal-900 dark:text-white mb-2 flex-grow">{project.name}</h3>
          <span className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap ${getStatusColor(project.status)}`}>
            {project.status}
          </span>
        </div>
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-sm text-charcoal-600 dark:text-gray-400"><Calendar size={14} className="mr-2" /><span>Due {new Date(project.deadline).toLocaleDateString()}</span></div>
        </div>
        <div className="mb-4 mt-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-charcoal-600 dark:text-gray-400">Progress</span>
            <span className="text-sm font-medium text-charcoal-900 dark:text-white">{project.progress}%</span>
          </div>
          <div className="w-full h-2 bg-sand-200 dark:bg-dark-600 rounded-full"><motion.div initial={{ width: 0 }} animate={{ width: `${project.progress}%` }} className="h-full bg-gradient-to-r from-accent-teal to-accent-teal-dark rounded-full" /></div>
        </div>
        <div className="flex items-center justify-between pt-4 border-t border-sand-100 dark:border-dark-600">
          <div className="flex -space-x-2">{project.team.map(m => <img key={m.id} src={m.avatar} alt={m.name} className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-800" title={m.name} />)}</div>
        </div>
      </Link>
    </motion.div>
  );

  const ProjectListItem: React.FC<{ project: Project; index: number }> = ({ project, index }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }}>
      <Link to={`/projects/${project.id}`} className="grid grid-cols-12 items-center p-4 rounded-xl hover:bg-sand-50 dark:hover:bg-dark-700 transition-colors duration-200">
        <div className="col-span-5 flex items-center space-x-4">
          <h3 className="font-semibold text-charcoal-900 dark:text-white">{project.name}</h3>
        </div>
        <div className="col-span-2"><span className={`px-3 py-1 rounded-lg text-xs font-medium ${getStatusColor(project.status)}`}>{project.status}</span></div>
        <div className="col-span-3">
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
      <AddProjectModal isOpen={isProjectModalOpen} onClose={() => setIsProjectModalOpen(false)} onAddProject={handleAddProject} initialClientId={client.id} />
      <div className="p-6 space-y-6">
        <Link to="/clients" className="flex items-center space-x-2 text-charcoal-600 dark:text-gray-400 hover:text-accent-teal dark:hover:text-accent-teal-dark mb-2">
          <ChevronLeft size={20} />
          <span>Back to Clients</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1 bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600"
          >
            <div className="text-center">
              <img src={client.companyLogo} alt={client.name} className="w-24 h-24 rounded-2xl object-contain mx-auto mb-4 bg-white p-2" onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150'; }} />
              <h1 className="text-2xl font-bold text-charcoal-900 dark:text-white">{client.name}</h1>
              <p className="text-charcoal-600 dark:text-gray-400">Client since {new Date(client.since).toLocaleDateString()}</p>
            </div>
            <div className="border-t border-sand-200 dark:border-dark-600 my-6" />
            <h2 className="text-lg font-semibold text-charcoal-900 dark:text-white mb-4">Contact Details</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <Mail size={18} className="text-accent-teal mt-1" />
                <div>
                  <p className="text-sm text-charcoal-600 dark:text-gray-400">Email</p>
                  <a href={`mailto:${client.email}`} className="font-medium text-charcoal-900 dark:text-white hover:text-accent-teal">{client.email}</a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Phone size={18} className="text-accent-teal mt-1" />
                <div>
                  <p className="text-sm text-charcoal-600 dark:text-gray-400">Phone</p>
                  <a href={`tel:${client.phone}`} className="font-medium text-charcoal-900 dark:text-white hover:text-accent-teal">{client.phone}</a>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin size={18} className="text-accent-teal mt-1" />
                <div>
                  <p className="text-sm text-charcoal-600 dark:text-gray-400">Address</p>
                  <p className="font-medium text-charcoal-900 dark:text-white">{client.address}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <FolderOpen size={24} className="text-accent-teal" />
                <h2 className="text-section font-semibold text-charcoal-900 dark:text-white">Projects ({clientProjects.length})</h2>
              </div>
              <div className="flex items-center space-x-2">
                <div className="flex items-center space-x-1 bg-sand-100 dark:bg-dark-700 p-1 rounded-lg">
                  <button onClick={() => setViewMode('grid')} className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-white dark:bg-dark-600 text-accent-teal' : 'text-charcoal-600 dark:text-gray-400'}`}><Grid size={16} /></button>
                  <button onClick={() => setViewMode('list')} className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-white dark:bg-dark-600 text-accent-teal' : 'text-charcoal-600 dark:text-gray-400'}`}><List size={16} /></button>
                </div>
                <motion.button onClick={() => setIsProjectModalOpen(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2">
                  <Plus size={16} />
                  <span>Add Project</span>
                </motion.button>
              </div>
            </div>
            
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {clientProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
              </div>
            ) : (
              <div className="space-y-2">
                <div className="grid grid-cols-12 p-4 text-sm font-semibold text-charcoal-600 dark:text-gray-400">
                  <div className="col-span-5">PROJECT</div><div className="col-span-2">STATUS</div><div className="col-span-3">PROGRESS</div><div className="col-span-2 text-right">TEAM</div>
                </div>
                {clientProjects.map((project, index) => <ProjectListItem key={project.id} project={project} index={index} />)}
              </div>
            )}

            {clientProjects.length === 0 && (
              <p className="text-center text-charcoal-500 dark:text-gray-500 py-8">No projects found for this client.</p>
            )}
          </motion.div>
        </div>
      </div>
    </>
  );
};
