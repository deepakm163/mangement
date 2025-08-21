import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Briefcase, Users, Circle, Edit, Trash2, LogOut, Save, XCircle } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockTeamMembers } from '../../data/mockData';
import { TeamMember } from '../../types';

export const ProfilePage: React.FC = () => {
  const [teamMembers, setTeamMembers] = useLocalStorage<TeamMember[]>('teamMembers', mockTeamMembers);
  const [isEditing, setIsEditing] = useState(false);
  
  // Assuming the current user is the first member in the mock data
  const currentUser = teamMembers[0];
  const [formData, setFormData] = useState<TeamMember>(currentUser);

  useEffect(() => {
    setFormData(currentUser);
  }, [currentUser]);

  if (!currentUser) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold text-charcoal-900 dark:text-white">Profile not found</h2>
        <Link to="/dashboard" className="text-accent-teal dark:text-accent-teal-dark mt-4 inline-block">
          Back to Dashboard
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    setTeamMembers(prev => prev.map(member => member.id === currentUser.id ? formData : member));
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(currentUser);
    setIsEditing(false);
  };

  const ProfileView = () => (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="lg:col-span-1 bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600 text-center"
      >
        <div className="relative inline-block mb-4">
          <img src={currentUser.avatar} alt={currentUser.name} className="w-32 h-32 rounded-2xl object-cover mx-auto" />
          <div className={`absolute -bottom-1 -right-1 w-8 h-8 rounded-full border-4 border-white dark:border-dark-800 flex items-center justify-center ${getStatusColor(currentUser.status)}`}>
            <Circle size={12} fill="currentColor" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-charcoal-900 dark:text-white">{currentUser.name}</h1>
        <p className="text-charcoal-600 dark:text-gray-400">{currentUser.role}</p>
        <div className="flex justify-center space-x-4 mt-6">
          <a href={`mailto:${currentUser.email}`} className="p-3 bg-sand-100 dark:bg-dark-700 rounded-xl hover:bg-accent-teal hover:text-white transition-colors"><Mail size={20} /></a>
          <a href={`tel:${currentUser.phone}`} className="p-3 bg-sand-100 dark:bg-dark-700 rounded-xl hover:bg-accent-teal hover:text-white transition-colors"><Phone size={20} /></a>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="lg:col-span-2 bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600"
      >
        <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-6">Contact Information</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4"><Mail size={18} className="text-accent-teal" /><div><p className="text-sm text-charcoal-600 dark:text-gray-400">Email</p><p className="font-medium text-charcoal-900 dark:text-white">{currentUser.email}</p></div></div>
          <div className="flex items-center space-x-4"><Phone size={18} className="text-accent-teal" /><div><p className="text-sm text-charcoal-600 dark:text-gray-400">Phone</p><p className="font-medium text-charcoal-900 dark:text-white">{currentUser.phone}</p></div></div>
          <div className="flex items-center space-x-4"><MapPin size={18} className="text-accent-teal" /><div><p className="text-sm text-charcoal-600 dark:text-gray-400">Location</p><p className="font-medium text-charcoal-900 dark:text-white">{currentUser.location}</p></div></div>
        </div>
        <div className="border-t border-sand-200 dark:border-dark-600 my-6" />
        <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-6">Work Information</h2>
        <div className="space-y-4">
          <div className="flex items-center space-x-4"><Briefcase size={18} className="text-accent-teal" /><div><p className="text-sm text-charcoal-600 dark:text-gray-400">Role</p><p className="font-medium text-charcoal-900 dark:text-white">{currentUser.role}</p></div></div>
          <div className="flex items-center space-x-4"><Users size={18} className="text-accent-teal" /><div><p className="text-sm text-charcoal-600 dark:text-gray-400">Department</p><p className="font-medium text-charcoal-900 dark:text-white">{currentUser.department}</p></div></div>
        </div>
      </motion.div>
    </div>
  );

  const ProfileEdit = () => (
    <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
      <h2 className="text-section font-semibold text-charcoal-900 dark:text-white mb-6">Edit Profile</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div><label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Name</label><input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full input-style" /></div>
        <div><label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Role</label><input type="text" name="role" value={formData.role} onChange={handleInputChange} className="w-full input-style" /></div>
        <div><label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Email</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full input-style" /></div>
        <div><label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Phone</label><input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full input-style" /></div>
        <div><label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Location</label><input type="text" name="location" value={formData.location} onChange={handleInputChange} className="w-full input-style" /></div>
        <div><label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Department</label><input type="text" name="department" value={formData.department} onChange={handleInputChange} className="w-full input-style" /></div>
      </div>
      <div className="border-t border-sand-200 dark:border-dark-600 mt-6 pt-6">
        <h3 className="text-lg font-semibold text-charcoal-900 dark:text-white mb-2">Danger Zone</h3>
        <div className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/30 rounded-xl">
          <div>
            <h4 className="font-medium text-red-800 dark:text-red-300">Delete Account</h4>
            <p className="text-sm text-red-600 dark:text-red-400">Permanently remove your account and all data. This action cannot be undone.</p>
          </div>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-red-500 text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2 flex-shrink-0">
            <Trash2 size={16} />
            <span>Delete</span>
          </motion.button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-header font-semibold text-charcoal-900 dark:text-white mb-2">My Profile</h1>
          <p className="text-charcoal-600 dark:text-gray-400">View and manage your personal information</p>
        </div>
        <div className="flex items-center space-x-3">
          {isEditing ? (
            <>
              <motion.button onClick={handleCancel} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-sand-100 dark:bg-dark-700 text-charcoal-900 dark:text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2">
                <XCircle size={16} />
                <span>Cancel</span>
              </motion.button>
              <motion.button onClick={handleSave} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2">
                <Save size={16} />
                <span>Save Changes</span>
              </motion.button>
            </>
          ) : (
            <>
              <motion.button onClick={() => setIsEditing(true)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-sand-100 dark:bg-dark-700 text-charcoal-900 dark:text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2">
                <Edit size={16} />
                <span>Edit Profile</span>
              </motion.button>
              <motion.button onClick={() => alert('Logged out!')} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="bg-sand-100 dark:bg-dark-700 text-charcoal-900 dark:text-white px-4 py-2 rounded-xl font-medium flex items-center space-x-2">
                <LogOut size={16} />
                <span>Logout</span>
              </motion.button>
            </>
          )}
        </div>
      </div>
      {isEditing ? <ProfileEdit /> : <ProfileView />}
    </div>
  );
};
