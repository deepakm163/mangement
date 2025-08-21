import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Plus, FolderOpen } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockClients, mockProjects } from '../../data/mockData';
import { Client, Project } from '../../types';
import { AddClientModal } from './AddClientModal';

export const ClientList: React.FC = () => {
  const [clients, setClients] = useLocalStorage<Client[]>('clients', mockClients);
  const [projects] = useLocalStorage<Project[]>('projects', mockProjects);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddClient = (newClient: Client) => {
    setClients(prev => [newClient, ...prev]);
  };

  const getProjectCountForClient = (clientId: string) => {
    return projects.filter(p => p.clientId === clientId).length;
  };

  const filteredClients = clients.filter(client =>
    client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    client.contactPerson.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <AddClientModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAddClient={handleAddClient} />
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-header font-semibold text-charcoal-900 dark:text-white mb-2">Clients</h1>
            <p className="text-charcoal-600 dark:text-gray-400">Manage your client relationships and projects</p>
          </div>
          <motion.button onClick={() => setIsModalOpen(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-3 rounded-xl font-medium flex items-center space-x-2">
            <Plus size={20} />
            <span>New Client</span>
          </motion.button>
        </div>

        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
          <div className="flex items-center justify-between">
            <div className="relative">
              <Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search clients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-80 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal"
              />
            </div>
            <div className="text-sm text-charcoal-600 dark:text-gray-400">
              Total: {filteredClients.length} clients
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredClients.map((client, index) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -4 }}
            >
              <Link to={`/clients/${client.id}`} className="block bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft hover:shadow-hover dark:hover:shadow-dark-hover transition-all duration-300 p-6 text-center border border-transparent dark:border-dark-600 h-full">
                <img
                  src={client.companyLogo}
                  alt={`${client.name} logo`}
                  className="w-20 h-20 rounded-2xl object-contain mx-auto mb-4 bg-white p-2"
                  onError={(e) => { e.currentTarget.src = 'https://via.placeholder.com/150'; }}
                />
                <h3 className="font-semibold text-charcoal-900 dark:text-white mb-1">{client.name}</h3>
                <p className="text-charcoal-600 dark:text-gray-400 text-sm mb-4">{client.contactPerson}</p>
                <div className="flex items-center justify-center space-x-2 text-accent-teal dark:text-accent-teal-dark">
                  <FolderOpen size={16} />
                  <span className="font-medium">{getProjectCountForClient(client.id)} Projects</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};
