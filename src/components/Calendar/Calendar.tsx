import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, Users } from 'lucide-react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockCalendarEvents, mockTeamMembers } from '../../data/mockData';
import { CalendarEvent } from '../../types';
import { AddEventModal } from './AddEventModal';

export const Calendar: React.FC = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<'month' | 'week' | 'day'>('month');
  const [events, setEvents] = useLocalStorage<CalendarEvent[]>('calendarEvents', mockCalendarEvents);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      newDate.setMonth(prev.getMonth() + (direction === 'next' ? 1 : -1));
      return newDate;
    });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const days = [];
    const current = new Date(startDate);
    
    while (days.length < 42) { // 6 weeks * 7 days
      days.push(new Date(current));
      current.setDate(current.getDate() + 1);
    }
    
    return days;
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

  const getEventsForDate = (date: Date) => {
    return events.filter(event => {
      const eventDate = new Date(event.start);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const handleDayClick = (day: Date) => {
    setSelectedDate(day);
    setIsModalOpen(true);
  };

  const handleAddEvent = (newEvent: CalendarEvent) => {
    setEvents(prevEvents => [...prevEvents, newEvent]);
  };

  const today = new Date();
  const days = getDaysInMonth(currentDate);

  const upcomingEvents = events
    .filter(event => new Date(event.start) >= today)
    .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime());

  return (
    <>
      <AddEventModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        selectedDate={selectedDate}
        onAddEvent={handleAddEvent}
        eventsForDay={selectedDate ? getEventsForDate(selectedDate) : []}
      />
      <div className="p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-header font-semibold text-charcoal-900 dark:text-white mb-2">Calendar</h1>
            <p className="text-charcoal-600 dark:text-gray-400">Manage your schedule and team meetings</p>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleDayClick(new Date())}
            className="bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white px-6 py-3 rounded-xl font-medium hover:shadow-hover dark:hover:shadow-dark-hover transition-all shadow-soft dark:shadow-dark-soft flex items-center space-x-2"
          >
            <Plus size={20} />
            <span>New Event</span>
          </motion.button>
        </div>

        {/* Calendar Header */}
        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
              >
                <ChevronLeft size={20} className="text-charcoal-600 dark:text-gray-400" />
              </button>
              
              <h2 className="text-xl font-semibold text-charcoal-900 dark:text-white">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h2>
              
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
              >
                <ChevronRight size={20} className="text-charcoal-600 dark:text-gray-400" />
              </button>
            </div>
            
            <div className="flex items-center space-x-2">
              {(['month', 'week', 'day'] as const).map((viewType) => (
                <button
                  key={viewType}
                  onClick={() => setView(viewType)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    view === viewType
                      ? 'bg-gradient-to-r from-accent-teal to-accent-teal-dark text-white'
                      : 'text-charcoal-600 dark:text-gray-400 hover:bg-sand-100 dark:hover:bg-dark-700'
                  }`}
                >
                  {viewType.charAt(0).toUpperCase() + viewType.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7 gap-1">
            {/* Day Headers */}
            {daysOfWeek.map(day => (
              <div key={day} className="p-3 text-center text-sm font-medium text-charcoal-600 dark:text-gray-400">
                {day}
              </div>
            ))}
            
            {/* Calendar Days */}
            {days.map((day, index) => {
              const isCurrentMonth = day.getMonth() === currentDate.getMonth();
              const isToday = day.toDateString() === today.toDateString();
              const dayEvents = getEventsForDate(day);
              
              return (
                <motion.div
                  key={index}
                  onClick={() => handleDayClick(day)}
                  whileHover={{ scale: 1.02 }}
                  className={`relative min-h-[100px] p-2 border border-sand-200 dark:border-dark-600 rounded-lg cursor-pointer transition-all group ${
                    isCurrentMonth
                      ? 'bg-white dark:bg-dark-700 hover:bg-sand-50 dark:hover:bg-dark-600'
                      : 'bg-sand-50 dark:bg-dark-900 text-charcoal-400 dark:text-gray-600'
                  } ${
                    isToday ? 'ring-2 ring-accent-teal dark:ring-accent-teal-dark' : ''
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className={`text-sm font-medium mb-2 ${
                      isToday ? 'text-accent-teal dark:text-accent-teal-dark' : 
                      isCurrentMonth ? 'text-charcoal-900 dark:text-white' : 'text-charcoal-400 dark:text-gray-600'
                    }`}>
                      {day.getDate()}
                    </span>
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <Plus size={14} className="text-charcoal-500 dark:text-gray-500" />
                    </span>
                  </div>
                  
                  <div className="space-y-1">
                    {dayEvents.slice(0, 2).map(event => (
                      <div
                        key={event.id}
                        className={`text-xs p-1 rounded ${getEventColor(event.type)} text-white truncate`}
                        title={event.title}
                      >
                        {event.title}
                      </div>
                    ))}
                    
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-charcoal-500 dark:text-gray-500">
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft p-6 border border-transparent dark:border-dark-600">
          <h3 className="text-section font-semibold text-charcoal-900 dark:text-white mb-4">Upcoming Events</h3>
          
          <div className="space-y-4">
            {upcomingEvents.slice(0, 3).map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start space-x-4 p-4 border border-sand-200 dark:border-dark-600 rounded-xl hover:bg-sand-50 dark:hover:bg-dark-700 transition-colors"
              >
                <div className={`w-3 h-3 rounded-full mt-2 ${getEventColor(event.type)}`} />
                
                <div className="flex-1">
                  <h4 className="font-medium text-charcoal-900 dark:text-white mb-1">{event.title}</h4>
                  <p className="text-sm text-charcoal-600 dark:text-gray-400 mb-2">{event.description}</p>
                  
                  <div className="flex items-center space-x-4 text-xs text-charcoal-500 dark:text-gray-500">
                    <div className="flex items-center space-x-1">
                      <CalendarIcon size={12} />
                      <span>{new Date(event.start).toLocaleDateString()}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Clock size={12} />
                      <span>{new Date(event.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                    
                    <div className="flex items-center space-x-1">
                      <Users size={12} />
                      <span>{event.attendees.length} attendees</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex -space-x-2">
                  {event.attendees.slice(0, 3).map((attendee) => (
                    <img
                      key={attendee.id}
                      src={attendee.avatar}
                      alt={attendee.name}
                      className="w-8 h-8 rounded-full border-2 border-white dark:border-dark-800"
                      title={attendee.name}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
            {upcomingEvents.length === 0 && (
              <p className="text-center text-charcoal-500 dark:text-gray-500 py-4">No upcoming events.</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
};
