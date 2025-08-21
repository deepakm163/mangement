import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mail, Phone, MoreHorizontal, Plus, User, MessageSquare } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockTeamMembers } from '../../data/mockData';
import { TeamMember } from '../../types';
import { AddTeamMemberModal } from './AddTeamMemberModal';

export const TeamDirectory: React.FC = () => {
  const [teamMembers, setTeamMembers] = useLocalStorage<TeamMember[]>('teamMembers', mockTeamMembers);
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const handleAddMember = (newMember: TeamMember) => {
    setTeamMembers(prev => [newMember, ...prev]);
  };

  const filteredMembers = teamMembers.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = departmentFilter === 'all' || member.department === departmentFilter;
    return matchesSearch && matchesDepartment;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const departments = ['all', ...Array.from(new Set(teamMembers.map(m => m.department)))];

  const handleIconClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  return (
    <>
      <AddTeamMemberModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAddMember={handleAddMember} />
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-header font-semibold text-charcoal-900 dark:text-white mb-2">Team Directory</h1>
            <p className="text-charcoal-600 dark:text-gray-400">Connect with your team members and view their availability</p>
          </div>
          <motion.button onClick={() => setIsModalOpen(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-3 rounded-xl font-medium flex items-center space-x-2"><Plus size={20} /><span>New Member</span></motion.button>
        </div>

        {/* Search and Filters */}
        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div className="flex items-center space-x-4">
              <div className="relative"><Search size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 dark:text-gray-500" /><input type="text" placeholder="Search team members..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="pl-10 pr-4 py-2 w-80 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal" /></div>
              <select value={departmentFilter} onChange={(e) => setDepartmentFilter(e.target.value)} className="px-4 py-2 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal"><option value="all">All Departments</option>{departments.filter(d => d !== 'all').map(dept => <option key={dept} value={dept}>{dept}</option>)}</select>
            </div>
            <div className="flex items-center space-x-2 text-sm text-charcoal-600 dark:text-gray-400"><span>Total: {filteredMembers.length} members</span></div>
          </div>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-soft dark:shadow-dark-soft p-4 text-center border border-transparent dark:border-dark-600"><div className="text-2xl font-bold text-charcoal-900 dark:text-white mb-1">{teamMembers.filter(m => m.status === 'online').length}</div><div className="text-sm text-charcoal-600 dark:text-gray-400">Online</div></div>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-soft dark:shadow-dark-soft p-4 text-center border border-transparent dark:border-dark-600"><div className="text-2xl font-bold text-charcoal-900 dark:text-white mb-1">{teamMembers.filter(m => m.status === 'away').length}</div><div className="text-sm text-charcoal-600 dark:text-gray-400">Away</div></div>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-soft dark:shadow-dark-soft p-4 text-center border border-transparent dark:border-dark-600"><div className="text-2xl font-bold text-charcoal-900 dark:text-white mb-1">{teamMembers.filter(m => m.department === 'Design').length}</div><div className="text-sm text-charcoal-600 dark:text-gray-400">Designers</div></div>
          <div className="bg-white dark:bg-dark-800 rounded-xl shadow-soft dark:shadow-dark-soft p-4 text-center border border-transparent dark:border-dark-600"><div className="text-2xl font-bold text-charcoal-900 dark:text-white mb-1">{teamMembers.filter(m => m.department === 'Development').length}</div><div className="text-sm text-charcoal-600 dark:text-gray-400">Developers</div></div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMembers.map((member, index) => (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.05 }} className="relative">
              <Link to={`/team/${member.id}`} className="block bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft hover:shadow-hover dark:hover:shadow-dark-hover transition-all duration-300 p-6 text-center border border-transparent dark:border-dark-600 hover:-translate-y-1">
                <div className="relative inline-block mb-4">
                  <img src={member.avatar} alt={member.name} className="w-20 h-20 rounded-2xl object-cover mx-auto" />
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-2 border-white dark:border-dark-800 ${getStatusColor(member.status)}`} />
                </div>
                <h3 className="font-semibold text-charcoal-900 dark:text-white mb-1">{member.name}</h3>
                <p className="text-charcoal-600 dark:text-gray-400 text-sm mb-2">{member.role}</p>
                <p className="text-charcoal-500 dark:text-gray-500 text-xs mb-4">{member.department}</p>
                <div className="flex items-center justify-center space-x-2">
                  <a href={`mailto:${member.email}`} onClick={handleIconClick} className="p-2 bg-sand-100 dark:bg-dark-700 text-charcoal-600 dark:text-gray-400 rounded-lg hover:bg-accent-teal hover:text-white transition-colors"><Mail size={16} /></a>
                  <a href={`tel:${member.phone}`} onClick={handleIconClick} className="p-2 bg-sand-100 dark:bg-dark-700 text-charcoal-600 dark:text-gray-400 rounded-lg hover:bg-accent-teal hover:text-white transition-colors"><Phone size={16} /></a>
                </div>
              </Link>
              <div className="absolute top-4 right-4">
                <motion.button onClick={(e) => { handleIconClick(e); setOpenMenuId(openMenuId === member.id ? null : member.id); }} whileTap={{ scale: 0.9 }} className="p-2 bg-sand-100 dark:bg-dark-700 text-charcoal-600 dark:text-gray-400 rounded-lg hover:bg-sand-200 dark:hover:bg-dark-600"><MoreHorizontal size={16} /></motion.button>
                <AnimatePresence>
                  {openMenuId === member.id && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="absolute right-0 mt-2 w-48 bg-white dark:bg-dark-600 rounded-xl shadow-lg z-10 p-2">
                      <Link to={`/team/${member.id}`} onClick={() => setOpenMenuId(null)} className="flex items-center w-full text-left px-3 py-2 text-sm text-charcoal-700 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"><User size={14} className="mr-2" />View Profile</Link>
                      <Link to={`/chat/${member.id}`} onClick={() => setOpenMenuId(null)} className="flex items-center w-full text-left px-3 py-2 text-sm text-charcoal-700 dark:text-gray-300 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"><MessageSquare size={14} className="mr-2" />Send Message</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};
