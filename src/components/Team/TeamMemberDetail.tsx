import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Mail, Phone, MapPin, Briefcase, Users, Circle } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockTeamMembers } from '../../data/mockData';
import { TeamMember } from '../../types';

export const TeamMemberDetail: React.FC = () => {
  const { memberId } = useParams<{ memberId: string }>();
  const [teamMembers] = useLocalStorage<TeamMember[]>('teamMembers', mockTeamMembers);

  const member = teamMembers.find(m => m.id === memberId);

  if (!member) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold text-charcoal-900 dark:text-white">Team member not found</h2>
        <Link to="/team" className="text-accent-teal dark:text-accent-teal-dark mt-4 inline-block">
          Back to Team Directory
        </Link>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'text-green-500';
      case 'away': return 'text-yellow-500';
      case 'offline': return 'text-gray-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/team" className="flex items-center space-x-2 text-charcoal-600 dark:text-gray-400 hover:text-accent-teal dark:hover:text-accent-teal-dark mb-2">
          <ChevronLeft size={20} />
          <span>Back to Team Directory</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-1 bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600 text-center"
        >
          <div className="relative inline-block mb-4">
            <img src={member.avatar} alt={member.name} className="w-32 h-32 rounded-2xl object-cover mx-auto" />
            <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full border-4 border-white dark:border-dark-800 flex items-center justify-center ${getStatusColor(member.status)}`}>
              <Circle size={12} fill="currentColor" />
            </div>
          </div>
          <h1 className="text-2xl font-bold text-charcoal-900 dark:text-white">{member.name}</h1>
          <p className="text-charcoal-600 dark:text-gray-400">{member.role}</p>
          <div className="flex justify-center space-x-4 mt-6">
            <a href={`mailto:${member.email}`} className="p-3 bg-sand-100 dark:bg-dark-700 rounded-xl hover:bg-accent-teal hover:text-white transition-colors">
              <Mail size={20} />
            </a>
            <a href={`tel:${member.phone}`} className="p-3 bg-sand-100 dark:bg-dark-700 rounded-xl hover:bg-accent-teal hover:text-white transition-colors">
              <Phone size={20} />
            </a>
          </div>
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600"
        >
          <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-6">Contact Information</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <Mail size={18} className="text-accent-teal" />
              <div>
                <p className="text-sm text-charcoal-600 dark:text-gray-400">Email</p>
                <p className="font-medium text-charcoal-900 dark:text-white">{member.email}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Phone size={18} className="text-accent-teal" />
              <div>
                <p className="text-sm text-charcoal-600 dark:text-gray-400">Phone</p>
                <p className="font-medium text-charcoal-900 dark:text-white">{member.phone}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <MapPin size={18} className="text-accent-teal" />
              <div>
                <p className="text-sm text-charcoal-600 dark:text-gray-400">Location</p>
                <p className="font-medium text-charcoal-900 dark:text-white">{member.location}</p>
              </div>
            </div>
          </div>
          <div className="border-t border-sand-200 dark:border-dark-600 my-6" />
          <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-6">Work Information</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <Briefcase size={18} className="text-accent-teal" />
              <div>
                <p className="text-sm text-charcoal-600 dark:text-gray-400">Role</p>
                <p className="font-medium text-charcoal-900 dark:text-white">{member.role}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Users size={18} className="text-accent-teal" />
              <div>
                <p className="text-sm text-charcoal-600 dark:text-gray-400">Department</p>
                <p className="font-medium text-charcoal-900 dark:text-white">{member.department}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
