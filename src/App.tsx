import React, { useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './contexts/ThemeContext';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { Dashboard } from './components/Dashboard/Dashboard';
import { ProjectList } from './components/Projects/ProjectList';
import { ProjectDetail } from './components/Projects/ProjectDetail';
import { TaskBoard } from './components/Tasks/TaskBoard';
import { TeamDirectory } from './components/Team/TeamDirectory';
import { TeamMemberDetail } from './components/Team/TeamMemberDetail';
import { ChatNotes } from './components/Chat/ChatNotes';
import { FilesResources } from './components/Files/FilesResources';
import { FileDetail } from './components/Files/FileDetail';
import { FileViewer } from './components/Files/FileViewer';
import { Calendar } from './components/Calendar/Calendar';
import { Settings } from './components/Settings/Settings';
import { ClientList } from './components/Clients/ClientList';
import { ClientDetail } from './components/Clients/ClientDetail';
import { ProfilePage } from './components/Profile/ProfilePage';

const App: React.FC = () => {
  const [sidebarExpanded, setSidebarExpanded] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const currentUser = {
    id: '1', // Assuming Sarah Chen is the logged-in user
    name: 'Sarah Chen',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face'
  };

  const isFileViewer = location.pathname.startsWith('/view/file');

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-sand-50 dark:bg-dark-950 flex transition-colors duration-300">
        {!isFileViewer && (
          <>
            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                  onClick={() => setIsMobileMenuOpen(false)}
                />
              )}
            </AnimatePresence>

            <div className={`${isMobileMenuOpen ? 'fixed' : 'hidden'} lg:relative lg:block inset-y-0 left-0 z-50 lg:z-0`}>
              <Sidebar
                onLinkClick={() => setIsMobileMenuOpen(false)}
                isExpanded={sidebarExpanded}
                onToggle={() => setSidebarExpanded(!sidebarExpanded)}
              />
            </div>
          </>
        )}

        <div className="flex-1 flex flex-col overflow-hidden">
          {!isFileViewer && (
            <Header
              onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              currentUser={currentUser}
            />
          )}
          
          <main className="flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, x: isFileViewer ? 0 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: isFileViewer ? 0 : -20 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                <Routes location={location}>
                  <Route path="/" element={<Dashboard />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/projects" element={<ProjectList />} />
                  <Route path="/projects/:projectId" element={<ProjectDetail />} />
                  <Route path="/tasks" element={<TaskBoard />} />
                  <Route path="/team" element={<TeamDirectory />} />
                  <Route path="/team/:memberId" element={<TeamMemberDetail />} />
                  <Route path="/chat" element={<ChatNotes />} />
                  <Route path="/chat/:memberId" element={<ChatNotes />} />
                  <Route path="/files" element={<FilesResources />} />
                  <Route path="/files/:fileId" element={<FileDetail />} />
                  <Route path="/view/file/:fileId" element={<FileViewer />} />
                  <Route path="/calendar" element={<Calendar />} />
                  <Route path="/clients" element={<ClientList />} />
                  <Route path="/clients/:clientId" element={<ClientDetail />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/profile" element={<ProfilePage />} />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
