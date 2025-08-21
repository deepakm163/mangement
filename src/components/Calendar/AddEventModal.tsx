import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Type, User, AlignLeft } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { TeamMember, CalendarEvent } from '../../types';
import { mockTeamMembers } from '../../data/mockData';

interface AddEventModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDate: Date | null;
  onAddEvent: (event: CalendarEvent) => void;
  eventsForDay: CalendarEvent[];
}

export const AddEventModal: React.FC<AddEventModalProps> = ({
  isOpen,
  onClose,
  selectedDate,
  onAddEvent,
  eventsForDay,
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<CalendarEvent['type']>('task');
  const [assigneeId, setAssigneeId] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setDescription('');
      setType('task');
      setAssigneeId('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !assigneeId || !selectedDate) return;

    const assignee = mockTeamMembers.find(m => m.id === assigneeId);
    if (!assignee) return;

    const newEvent: CalendarEvent = {
      id: uuidv4(),
      title,
      description,
      start: selectedDate.toISOString(),
      end: selectedDate.toISOString(),
      type,
      attendees: [assignee],
    };

    onAddEvent(newEvent);
    onClose();
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'meeting': return 'bg-blue-500';
      case 'deadline': return 'bg-red-500';
      case 'review': return 'bg-yellow-500';
      case 'task': return 'bg-purple-500';
      default: return 'bg-accent-teal';
    }
  };

  if (!selectedDate) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft w-full max-w-2xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-sand-200 dark:border-dark-600 flex items-center justify-between">
              <div>
                <h2 className="text-section font-semibold text-charcoal-900 dark:text-white">
                  Events for {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </h2>
                <p className="text-charcoal-600 dark:text-gray-400 text-sm">View existing events or add a new one.</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
              >
                <X size={20} className="text-charcoal-600 dark:text-gray-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {/* Existing Events */}
              <div>
                <h3 className="font-semibold text-charcoal-900 dark:text-white mb-4">Scheduled Events</h3>
                {eventsForDay.length > 0 ? (
                  <div className="space-y-3">
                    {eventsForDay.map(event => (
                      <div key={event.id} className="flex items-center space-x-3 p-3 bg-sand-50 dark:bg-dark-700 rounded-xl">
                        <div className={`w-2 h-10 rounded-full ${getEventColor(event.type)}`} />
                        <div className="flex-1">
                          <p className="font-medium text-charcoal-900 dark:text-white">{event.title}</p>
                          <p className="text-sm text-charcoal-600 dark:text-gray-400">{event.description}</p>
                        </div>
                        <div className="flex -space-x-2">
                          {event.attendees.map(attendee => (
                            <img key={attendee.id} src={attendee.avatar} alt={attendee.name} title={attendee.name} className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-800" />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-center text-charcoal-500 dark:text-gray-500 py-4 bg-sand-50 dark:bg-dark-700 rounded-xl">
                    No events scheduled for this day.
                  </p>
                )}
              </div>

              {/* Add New Event Form */}
              <form onSubmit={handleSubmit} className="space-y-4 border-t border-sand-200 dark:border-dark-600 pt-6">
                <h3 className="font-semibold text-charcoal-900 dark:text-white">Add New Event</h3>
                <div>
                  <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Finalize project proposal"
                    className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Description (Optional)</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add more details..."
                    rows={3}
                    className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Type</label>
                    <select
                      value={type}
                      onChange={(e) => setType(e.target.value as CalendarEvent['type'])}
                      className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                    >
                      <option value="task">Task</option>
                      <option value="meeting">Meeting</option>
                      <option value="deadline">Deadline</option>
                      <option value="review">Review</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-charcoal-900 dark:text-white mb-2">Assignee</label>
                    <select
                      value={assigneeId}
                      onChange={(e) => setAssigneeId(e.target.value)}
                      className="w-full px-4 py-3 bg-sand-50 dark:bg-dark-700 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal dark:focus:ring-accent-teal-dark focus:border-transparent transition-all text-charcoal-900 dark:text-white"
                      required
                    >
                      <option value="" disabled>Select a team member</option>
                      {mockTeamMembers.map(member => (
                        <option key={member.id} value={member.id}>{member.name}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="flex justify-end space-x-3 pt-4">
                  <motion.button
                    type="button"
                    onClick={onClose}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 rounded-xl font-medium bg-sand-100 dark:bg-dark-700 text-charcoal-900 dark:text-white hover:bg-sand-200 dark:hover:bg-dark-600 transition-colors"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-2 rounded-xl font-medium hover:shadow-hover dark:hover:shadow-dark-hover transition-all shadow-soft dark:shadow-dark-soft"
                  >
                    Add Event
                  </motion.button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
