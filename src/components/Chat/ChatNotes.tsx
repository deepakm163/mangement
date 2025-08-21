import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Plus, Search, MessageSquare, FileText, Pin, Edit2, Trash2, X } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { mockTeamMembers, mockChatMessages, mockNotes } from '../../data/mockData';
import { TeamMember, ChatMessage, Note } from '../../types';

const CURRENT_USER_ID = '1'; // Assuming Sarah Chen is the logged-in user

export const ChatNotes: React.FC = () => {
  const { memberId } = useParams<{ memberId: string }>();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState<'chat' | 'notes'>('chat');
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  
  const [messages, setMessages] = useLocalStorage<ChatMessage[]>('chatMessages', mockChatMessages);
  const [notes, setNotes] = useLocalStorage<Note[]>('notes', mockNotes);
  
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (memberId) {
      setActiveTab('chat');
      setSelectedConversationId(memberId);
      setSelectedNoteId(null);
    }
  }, [memberId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedConversationId]);

  useEffect(() => {
    if (selectedNoteId && selectedNoteId !== 'new') {
      const note = notes.find(n => n.id === selectedNoteId);
      if (note) {
        setNoteTitle(note.title);
        setNoteContent(note.content);
      }
    } else {
      setNoteTitle('');
      setNoteContent('');
    }
  }, [selectedNoteId, notes]);

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversationId) {
      const newMsg: ChatMessage = {
        id: uuidv4(),
        senderId: CURRENT_USER_ID,
        recipientId: selectedConversationId,
        content: newMessage,
        timestamp: new Date().toISOString(),
      };
      setMessages(prev => [...prev, newMsg]);
      setNewMessage('');
    }
  };

  const handleSaveNote = () => {
    if (noteTitle.trim() && noteContent.trim()) {
      if (selectedNoteId === 'new') {
        const newNote: Note = {
          id: uuidv4(),
          title: noteTitle,
          content: noteContent,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          pinned: false,
        };
        setNotes(prev => [newNote, ...prev]);
        setSelectedNoteId(newNote.id);
      } else if (selectedNoteId) {
        setNotes(prev => prev.map(n => n.id === selectedNoteId ? { ...n, title: noteTitle, content: noteContent, updatedAt: new Date().toISOString() } : n));
      }
    }
  };

  const handleDeleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    if (selectedNoteId === id) {
      setSelectedNoteId(null);
    }
  };

  const filteredTeamMembers = mockTeamMembers.filter(member => 
    member.id !== CURRENT_USER_ID && member.name.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const filteredNotes = notes.filter(note => 
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) || note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const selectedConversationPartner = mockTeamMembers.find(m => m.id === selectedConversationId);
  const conversationMessages = messages.filter(
    msg => (msg.senderId === CURRENT_USER_ID && msg.recipientId === selectedConversationId) || (msg.senderId === selectedConversationId && msg.recipientId === CURRENT_USER_ID)
  ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());

  return (
    <div className="p-6 h-full">
      <div className="bg-white dark:bg-dark-800 rounded-2xl shadow-soft dark:shadow-dark-soft border border-transparent dark:border-dark-600 h-[calc(100vh-140px)] flex">
        {/* Left Pane: Sidebar */}
        <div className="w-1/3 border-r border-sand-200 dark:border-dark-600 flex flex-col">
          <div className="p-4 border-b border-sand-200 dark:border-dark-600">
            <div className="flex bg-sand-100 dark:bg-dark-700 rounded-lg p-1 mb-4">
              <button onClick={() => setActiveTab('chat')} className={`w-1/2 px-4 py-2 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${activeTab === 'chat' ? 'bg-white dark:bg-dark-600 shadow-soft' : 'text-charcoal-600 dark:text-gray-400'}`}><MessageSquare size={16} /><span>Chat</span></button>
              <button onClick={() => setActiveTab('notes')} className={`w-1/2 px-4 py-2 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 ${activeTab === 'notes' ? 'bg-white dark:bg-dark-600 shadow-soft' : 'text-charcoal-600 dark:text-gray-400'}`}><FileText size={16} /><span>Notes</span></button>
            </div>
            <div className="relative"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400 dark:text-gray-500" /><input type="text" placeholder={`Search ${activeTab}...`} value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 bg-sand-50 dark:bg-dark-900 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal" /></div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'chat' ? (
              <ul className="p-2 space-y-1">
                {filteredTeamMembers.map(member => (
                  <li key={member.id} onClick={() => { setSelectedConversationId(member.id); navigate(`/chat/${member.id}`); }} className={`p-3 flex items-center space-x-3 rounded-xl cursor-pointer transition-colors ${selectedConversationId === member.id ? 'bg-accent-teal/10 dark:bg-accent-teal/20' : 'hover:bg-sand-50 dark:hover:bg-dark-700'}`}>
                    <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <p className="font-medium text-charcoal-900 dark:text-white">{member.name}</p>
                      <p className="text-sm text-charcoal-500 dark:text-gray-400">{member.role}</p>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div>
                <div className="p-4"><button onClick={() => setSelectedNoteId('new')} className="w-full flex items-center justify-center space-x-2 py-2 bg-accent-teal text-white rounded-lg font-medium hover:bg-opacity-90 transition-opacity"><Plus size={16} /><span>New Note</span></button></div>
                <ul className="p-2 space-y-1">
                  {filteredNotes.map(note => (
                    <li key={note.id} onClick={() => setSelectedNoteId(note.id)} className={`p-3 rounded-xl cursor-pointer transition-colors ${selectedNoteId === note.id ? 'bg-accent-teal/10 dark:bg-accent-teal/20' : 'hover:bg-sand-50 dark:hover:bg-dark-700'}`}>
                      <div className="flex justify-between items-center">
                        <p className="font-medium text-charcoal-900 dark:text-white truncate">{note.title}</p>
                        {note.pinned && <Pin size={14} className="text-accent-orange" />}
                      </div>
                      <p className="text-sm text-charcoal-500 dark:text-gray-400 truncate">{note.content}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Content */}
        <div className="w-2/3 flex flex-col">
          <AnimatePresence mode="wait">
            {activeTab === 'chat' ? (
              selectedConversationId && selectedConversationPartner ? (
                <motion.div key={selectedConversationId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col">
                  <div className="p-4 border-b border-sand-200 dark:border-dark-600 flex items-center space-x-3">
                    <img src={selectedConversationPartner.avatar} alt={selectedConversationPartner.name} className="w-10 h-10 rounded-full" />
                    <div>
                      <h2 className="font-semibold text-charcoal-900 dark:text-white">{selectedConversationPartner.name}</h2>
                      <p className="text-sm text-charcoal-500 dark:text-gray-400">{selectedConversationPartner.status}</p>
                    </div>
                  </div>
                  <div className="flex-1 overflow-y-auto p-6 space-y-4">
                    {conversationMessages.map(msg => (
                      <div key={msg.id} className={`flex items-end gap-2 ${msg.senderId === CURRENT_USER_ID ? 'justify-end' : 'justify-start'}`}>
                        {msg.senderId !== CURRENT_USER_ID && <img src={selectedConversationPartner.avatar} alt={selectedConversationPartner.name} className="w-8 h-8 rounded-full" />}
                        <div className={`max-w-md p-3 rounded-2xl ${msg.senderId === CURRENT_USER_ID ? 'bg-accent-teal text-white rounded-br-lg' : 'bg-sand-100 dark:bg-dark-700 rounded-bl-lg'}`}>
                          <p>{msg.content}</p>
                          <p className={`text-xs mt-1 ${msg.senderId === CURRENT_USER_ID ? 'text-white/70' : 'text-charcoal-500 dark:text-gray-500'}`}>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                  <div className="p-4 border-t border-sand-200 dark:border-dark-600">
                    <div className="flex items-center space-x-3">
                      <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Type a message..." className="flex-1 px-4 py-3 bg-sand-50 dark:bg-dark-900 border border-sand-200 dark:border-dark-600 rounded-xl focus:outline-none focus:ring-2 focus:ring-accent-teal" />
                      <button onClick={handleSendMessage} className="p-3 bg-accent-teal text-white rounded-xl hover:bg-opacity-90 transition-opacity"><Send size={20} /></button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full flex items-center justify-center text-charcoal-500 dark:text-gray-500">Select a conversation to start chatting</div>
              )
            ) : (
              selectedNoteId ? (
                <motion.div key={selectedNoteId} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="h-full flex flex-col">
                  <div className="p-4 border-b border-sand-200 dark:border-dark-600 flex items-center justify-between">
                    <h2 className="font-semibold text-charcoal-900 dark:text-white">{selectedNoteId === 'new' ? 'Create New Note' : 'Edit Note'}</h2>
                    <div>
                      {selectedNoteId !== 'new' && <button onClick={() => handleDeleteNote(selectedNoteId)} className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg text-red-500"><Trash2 size={16} /></button>}
                      <button onClick={() => setSelectedNoteId(null)} className="p-2 hover:bg-sand-100 dark:hover:bg-dark-700 rounded-lg"><X size={16} /></button>
                    </div>
                  </div>
                  <div className="flex-1 p-6 space-y-4">
                    <input type="text" value={noteTitle} onChange={(e) => setNoteTitle(e.target.value)} placeholder="Note Title" className="w-full text-xl font-semibold bg-transparent focus:outline-none border-b border-sand-200 dark:border-dark-600 pb-2" />
                    <textarea value={noteContent} onChange={(e) => setNoteContent(e.target.value)} placeholder="Start writing your note here..." className="w-full h-full bg-transparent focus:outline-none resize-none" />
                  </div>
                  <div className="p-4 border-t border-sand-200 dark:border-dark-600 flex justify-end">
                    <button onClick={handleSaveNote} className="px-6 py-2 bg-accent-teal text-white rounded-lg font-medium hover:bg-opacity-90 transition-opacity">Save Note</button>
                  </div>
                </motion.div>
              ) : (
                <div className="h-full flex items-center justify-center text-charcoal-500 dark:text-gray-500">Select a note to view or create a new one</div>
              )
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
