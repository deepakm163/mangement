import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  FolderOpen, 
  CheckSquare, 
  Users, 
  MessageSquare, 
  FileText, 
  Calendar, 
  Settings,
  Briefcase,
  ChevronLeft
} from 'lucide-react';

interface SidebarProps {
  onLinkClick: () => void;
  isExpanded: boolean;
  onToggle: () => void;
}

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home, path: '/dashboard' },
  { id: 'projects', label: 'Projects', icon: FolderOpen, path: '/projects' },
  { id: 'tasks', label: 'Task Board', icon: CheckSquare, path: '/tasks' },
  { id: 'team', label: 'Team', icon: Users, path: '/team' },
  { id: 'clients', label: 'Clients', icon: Briefcase, path: '/clients' },
  { id: 'chat', label: 'Chat & Notes', icon: MessageSquare, path: '/chat' },
  { id: 'files', label: 'Files', icon: FileText, path: '/files' },
  { id: 'calendar', label: 'Calendar', icon: Calendar, path: '/calendar' },
  { id: 'settings', label: 'Settings', icon: Settings, path: '/settings' },
];

export const Sidebar: React.FC<SidebarProps> = ({ 
  onLinkClick,
  isExpanded, 
  onToggle 
}) => {
  return (
    <motion.div 
      initial={false}
      animate={{ width: isExpanded ? 280 : 80 }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="bg-white dark:bg-dark-800 border-r border-sand-200 dark:border-dark-600 h-full flex flex-col shadow-soft dark:shadow-dark-soft transition-colors duration-300"
    >
      <div className="p-6 border-b border-sand-200 dark:border-dark-600 flex items-center justify-between">
          <motion.div 
            animate={{ opacity: isExpanded ? 1 : 0, width: isExpanded ? 'auto' : 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center space-x-3 overflow-hidden"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-accent-teal to-accent-teal-dark rounded-lg flex items-center justify-center shadow-soft flex-shrink-0">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-header font-semibold text-charcoal-900 dark:text-white whitespace-nowrap">StudioBoard</span>
          </motion.div>
          <button
            onClick={onToggle}
            className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
          >
            <motion.div
              animate={{ rotate: isExpanded ? 0 : 180 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronLeft size={20} className="text-charcoal-600 dark:text-gray-400" />
            </motion.div>
          </button>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          
          return (
            <NavLink
              key={item.id}
              to={item.path}
              onClick={onLinkClick}
              title={isExpanded ? '' : item.label}
              className={({ isActive }) => `w-full flex items-center p-3 rounded-xl transition-all duration-200 overflow-hidden ${isExpanded ? 'justify-start space-x-3' : 'justify-center space-x-0'} ${
                isActive 
                  ? 'bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white shadow-soft dark:shadow-dark-soft' 
                  : 'text-charcoal-600 dark:text-gray-400 hover:bg-sand-100 dark:hover:bg-dark-700 hover:text-charcoal-900 dark:hover:text-white'
              }`}
            >
              <Icon size={20} className="flex-shrink-0" />
              <motion.span
                animate={{ opacity: isExpanded ? 1 : 0, width: isExpanded ? 'auto' : 0 }}
                transition={{ duration: 0.2 }}
                className="font-medium whitespace-nowrap"
              >
                {item.label}
              </motion.span>
            </NavLink>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sand-200 dark:border-dark-600">
        <motion.div
          animate={{ opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-center overflow-hidden"
        >
          <p className="text-xs text-charcoal-500 dark:text-gray-500 whitespace-nowrap">
            StudioBoard v2.2
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
};
