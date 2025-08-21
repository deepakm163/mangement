import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Lock, Palette, Globe, Shield, Download, Trash2 } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';

export const Settings: React.FC = () => {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const [activeTab, setActiveTab] = useState('profile');
  
  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'language', label: 'Language', icon: Globe },
    { id: 'privacy', label: 'Privacy', icon: Shield },
  ];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-6">
              <img
                src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face"
                alt="Profile"
                className="w-24 h-24 rounded-2xl object-cover"
              />
              <div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-4 py-2 rounded-lg font-medium mb-2"
                >
                  Change Photo
                </motion.button>
                <p className="text-sm text-charcoal-600 dark:text-gray-400">JPG, GIF or PNG. 1MB max.</p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">First Name</label>
                <input
                  type="text"
                  defaultValue="Sarah"
                  className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Last Name</label>
                <input
                  type="text"
                  defaultValue="Chen"
                  className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="sarah@studio.com"
                  className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Role</label>
                <input
                  type="text"
                  defaultValue="Creative Director"
                  className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Bio</label>
              <textarea
                rows={4}
                defaultValue="Passionate creative director with 8+ years of experience in brand design and digital strategy."
                className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
              />
            </div>
          </div>
        );
        
      case 'notifications':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              {[
                { title: 'Email Notifications', description: 'Receive notifications via email' },
                { title: 'Push Notifications', description: 'Receive push notifications in browser' },
                { title: 'Project Updates', description: 'Get notified about project changes' },
                { title: 'Task Assignments', description: 'Receive notifications for new task assignments' },
                { title: 'Team Messages', description: 'Get notified about team chat messages' },
                { title: 'Weekly Reports', description: 'Receive weekly progress reports' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-sand-200 dark:border-dark-600 rounded-xl">
                  <div>
                    <h4 className="font-medium text-charcoal-900 dark:text-white">{item.title}</h4>
                    <p className="text-sm text-charcoal-600 dark:text-gray-400">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent-teal/20 dark:peer-focus:ring-accent-teal/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent-teal"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        );
        
      case 'security':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Current Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">New Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Confirm New Password</label>
                <input
                  type="password"
                  className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                />
              </div>
            </div>
            
            <div className="border-t border-sand-200 dark:border-dark-600 pt-6">
              <h4 className="font-medium text-charcoal-900 dark:text-white mb-4">Two-Factor Authentication</h4>
              <div className="flex items-center justify-between p-4 border border-sand-200 dark:border-dark-600 rounded-xl">
                <div>
                  <p className="font-medium text-charcoal-900 dark:text-white">Enable 2FA</p>
                  <p className="text-sm text-charcoal-600 dark:text-gray-400">Add an extra layer of security</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-4 py-2 rounded-lg font-medium"
                >
                  Enable
                </motion.button>
              </div>
            </div>
          </div>
        );
        
      case 'appearance':
        return (
          <div className="space-y-6">
            <div>
              <h4 className="font-medium text-charcoal-900 dark:text-white mb-4">Theme</h4>
              <div className="flex items-center justify-between p-4 border border-sand-200 dark:border-dark-600 rounded-xl">
                <div>
                  <p className="font-medium text-charcoal-900 dark:text-white">Dark Mode</p>
                  <p className="text-sm text-charcoal-600 dark:text-gray-400">Switch between light and dark themes</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={isDarkMode}
                    onChange={toggleDarkMode}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent-teal/20 dark:peer-focus:ring-accent-teal/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent-teal"></div>
                </label>
              </div>
            </div>
            
            <div>
              <h4 className="font-medium text-charcoal-900 dark:text-white mb-4">Accent Color</h4>
              <div className="grid grid-cols-6 gap-3">
                {[
                  'bg-accent-teal', 'bg-blue-500', 'bg-purple-500', 
                  'bg-pink-500', 'bg-green-500', 'bg-orange-500'
                ].map((color, index) => (
                  <button
                    key={index}
                    className={`w-12 h-12 rounded-xl ${color} hover:scale-110 transition-transform ${
                      index === 0 ? 'ring-2 ring-charcoal-900 dark:ring-white' : ''
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        );
        
      case 'language':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Language</label>
              <select className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white">
                <option>English (US)</option>
                <option>English (UK)</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
                <option>Chinese</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Timezone</label>
              <select className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white">
                <option>UTC-8 (Pacific Time)</option>
                <option>UTC-5 (Eastern Time)</option>
                <option>UTC+0 (London)</option>
                <option>UTC+1 (Paris)</option>
                <option>UTC+8 (Singapore)</option>
              </select>
            </div>
          </div>
        );
        
      case 'privacy':
        return (
          <div className="space-y-6">
            <div className="space-y-4">
              {[
                { title: 'Profile Visibility', description: 'Control who can see your profile' },
                { title: 'Activity Status', description: 'Show when you\'re online' },
                { title: 'Data Analytics', description: 'Allow usage analytics collection' },
                { title: 'Marketing Emails', description: 'Receive promotional content' },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 border border-sand-200 dark:border-dark-600 rounded-xl">
                  <div>
                    <h4 className="font-medium text-charcoal-900 dark:text-white">{item.title}</h4>
                    <p className="text-sm text-charcoal-600 dark:text-gray-400">{item.description}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" defaultChecked={index < 2} className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-accent-teal/20 dark:peer-focus:ring-accent-teal/20 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-accent-teal"></div>
                  </label>
                </div>
              ))}
            </div>
            
            <div className="border-t border-sand-200 dark:border-dark-600 pt-6">
              <h4 className="font-medium text-charcoal-900 dark:text-white mb-4">Data Management</h4>
              <div className="space-y-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-2 p-3 border border-sand-200 dark:border-dark-600 rounded-xl hover:bg-sand-50 dark:hover:bg-dark-700 transition-colors text-charcoal-900 dark:text-white"
                >
                  <Download size={16} />
                  <span>Download My Data</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-2 p-3 border border-red-200 dark:border-red-600 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors text-red-600 dark:text-red-400"
                >
                  <Trash2 size={16} />
                  <span>Delete Account</span>
                </motion.button>
              </div>
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-header font-semibold text-charcoal-900 dark:text-white mb-2">Settings</h1>
        <p className="text-charcoal-600 dark:text-gray-400">Manage your account settings and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-4 border border-transparent dark:border-dark-600">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 p-3 rounded-xl text-left transition-all ${
                      activeTab === tab.id
                        ? 'bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white'
                        : 'text-charcoal-600 dark:text-gray-400 hover:bg-sand-100 dark:hover:bg-dark-700'
                    }`}
                  >
                    <Icon size={20} />
                    <span className="font-medium">{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-section font-semibold text-charcoal-900 dark:text-white">
                {tabs.find(tab => tab.id === activeTab)?.label}
              </h2>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-2 rounded-xl font-medium hover:shadow-hover dark:hover:shadow-dark-hover transition-all shadow-soft dark:shadow-dark-soft"
              >
                Save Changes
              </motion.button>
            </div>
            
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  );
};
