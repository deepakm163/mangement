import { Project, TeamMember, Task, CalendarEvent, Activity, ChatMessage, Note, FileResource, Client } from '../types';

export const mockTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Creative Director',
    avatar: 'https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=150&h=150&fit=crop&crop=face',
    email: 'sarah.chen@studio.com',
    phone: '+1-202-555-0104',
    location: 'San Francisco, CA',
    status: 'online',
    department: 'Design'
  },
  {
    id: '2',
    name: 'Marcus Rodriguez',
    role: 'Lead Developer',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face',
    email: 'marcus.r@studio.com',
    phone: '+1-202-555-0162',
    location: 'Austin, TX',
    status: 'online',
    department: 'Development'
  },
  {
    id: '3',
    name: 'Emma Thompson',
    role: 'UX Designer',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face',
    email: 'emma.t@studio.com',
    phone: '+1-202-555-0185',
    location: 'New York, NY',
    status: 'away',
    department: 'Design'
  },
  {
    id: '4',
    name: 'James Wilson',
    role: 'Project Manager',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face',
    email: 'james.w@studio.com',
    phone: '+1-202-555-0121',
    location: 'Chicago, IL',
    status: 'online',
    department: 'Management'
  },
  {
    id: '5',
    name: 'Olivia Martinez',
    role: 'Senior Designer',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    email: 'olivia.m@studio.com',
    phone: '+1-202-555-0143',
    location: 'Miami, FL',
    status: 'online',
    department: 'Design'
  },
  {
    id: '6',
    name: 'David Kim',
    role: 'Frontend Developer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    email: 'david.kim@studio.com',
    phone: '+1-202-555-0199',
    location: 'Seattle, WA',
    status: 'away',
    department: 'Development'
  },
  {
    id: '7',
    name: 'Lisa Zhang',
    role: 'Product Designer',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b9f72136?w=150&h=150&fit=crop&crop=face',
    email: 'lisa.z@studio.com',
    phone: '+1-202-555-0138',
    location: 'Boston, MA',
    status: 'online',
    department: 'Design'
  },
  {
    id: '8',
    name: 'Alex Johnson',
    role: 'Backend Developer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    email: 'alex.j@studio.com',
    phone: '+1-202-555-0177',
    location: 'Denver, CO',
    status: 'offline',
    department: 'Development'
  }
];

export const mockClients: Client[] = [
  {
    id: '1',
    name: 'Ocean Vista Resorts',
    contactPerson: 'Isabella Rossi',
    email: 'isabella.rossi@oceanvista.com',
    phone: '+1-202-555-0110',
    companyLogo: 'https://logo.clearbit.com/oceanvistaresorts.com',
    address: '123 Paradise Lane, Maldives',
    since: '2023-05-20'
  },
  {
    id: '2',
    name: 'NextGen Financial',
    contactPerson: 'Ben Carter',
    email: 'ben.carter@nextgen.fi',
    phone: '+1-202-555-0112',
    companyLogo: 'https://logo.clearbit.com/stripe.com',
    address: '456 Innovation Drive, Silicon Valley, CA',
    since: '2023-01-15'
  },
  {
    id: '3',
    name: 'Style Collective',
    contactPerson: 'Chloe Dubois',
    email: 'chloe.d@stylecollective.com',
    phone: '+1-202-555-0115',
    companyLogo: 'https://logo.clearbit.com/chanel.com',
    address: '789 Fashion Ave, Paris, France',
    since: '2022-11-01'
  },
  {
    id: '4',
    name: 'TechCorp Solutions',
    contactPerson: 'Daniel Grant',
    email: 'daniel.g@techcorp.com',
    phone: '+1-202-555-0118',
    companyLogo: 'https://logo.clearbit.com/oracle.com',
    address: '101 Data Center Blvd, Austin, TX',
    since: '2024-01-10'
  }
];

export const mockFiles: FileResource[] = [
  {
    id: '1',
    name: 'Logo_Concepts_v3.figma',
    description: 'Third iteration of logo concepts for the Ocean Vista rebrand. Includes variations for different media.',
    type: 'document',
    size: 2.5 * 1024 * 1024,
    uploadedBy: mockTeamMembers[0],
    uploadedAt: '2025-02-01T10:30:00',
    version: 3,
    url: '',
    projectId: '1'
  },
  {
    id: '2',
    name: 'Resort_Photos_Collection.zip',
    description: 'High-resolution photos from the latest photoshoot at the resort. For use in web and print materials.',
    type: 'archive',
    size: 45.2 * 1024 * 1024,
    uploadedBy: mockTeamMembers[2],
    uploadedAt: '2025-01-28T14:20:00',
    version: 1,
    url: '',
    projectId: '1'
  },
  {
    id: '3',
    name: 'Brand_Guidelines.pdf',
    description: 'Official brand guidelines document, including color palette, typography, and logo usage rules.',
    type: 'document',
    size: 1.8 * 1024 * 1024,
    uploadedBy: mockTeamMembers[0],
    uploadedAt: '2025-01-25T09:15:00',
    version: 2,
    url: '',
    projectId: '1'
  },
  {
    id: '4',
    name: 'Hero_Banner_Mockup.jpg',
    description: 'Visual mockup for the new homepage hero banner. Awaiting client feedback.',
    type: 'image',
    size: 3.2 * 1024 * 1024,
    uploadedBy: mockTeamMembers[2],
    uploadedAt: '2025-01-30T16:45:00',
    version: 1,
    url: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    projectId: '2'
  },
  {
    id: '5',
    name: 'App_Demo_Video.mp4',
    description: 'Short video demonstrating the core features of the NextGen Financial mobile app.',
    type: 'video',
    size: 1 * 1024 * 1024,
    uploadedBy: mockTeamMembers[1],
    uploadedAt: '2025-01-29T11:30:00',
    version: 1,
    url: 'https://test-videos.co.uk/vids/bigbuckbunny/mp4/h264/360/Big_Buck_Bunny_360_10s_1MB.mp4',
    projectId: '2'
  },
  {
    id: '6',
    name: 'Project_Brief.txt',
    description: 'Initial project brief for the TechCorp Solutions website redesign. This document outlines the main goals, target audience, key features, and technical requirements. The primary objective is to create a modern, responsive, and user-friendly website that reflects TechCorp\'s innovative brand identity.',
    type: 'document',
    size: 15 * 1024,
    uploadedBy: mockTeamMembers[4],
    uploadedAt: '2025-02-02T11:00:00',
    version: 1,
    url: 'data:text/plain;base64,SW5pdGlhbCBwcm9qZWN0IGJyaWVmIGZvciB0aGUgVGVjaENvcnAgU29sdXRpb25zIHdlYnNpdGUgcmVkZXNpZ24uIFRoaXMgZG9jdW1lbnQgb3V0bGluZXMgdGhlIG1haW4gZ29hbHMsIHRhcmdldCBhdWRpZW5jZSwga2V5IGZlYXR1cmVzLCBhbmQgdGVjaG5pY2FsIHJlcXVpcmVtZW50cy4gVGhlIHByaW1hcnkgb2JqZWN0aXZlIGlzIHRvIGNyZWF0ZSBhIG1vZGVybiwgcmVzcG9uc2l2ZSwgYW5kIHVzZXItZnJpZW5kbHkgd2Vic2l0ZSB0aGF0IHJlZmxlY3RzIFRlY2hDb3JwJ3MgaW5ub3ZhdGl2ZSBicmFuZCBpZGVudGl0eS4=',
    projectId: '4'
  }
];

export const mockProjects: Project[] = [
  {
    id: '1',
    name: 'Luxury Resort Rebrand',
    description: 'Complete brand identity redesign for premium resort chain',
    status: 'active',
    client: 'Ocean Vista Resorts',
    clientId: '1',
    team: [mockTeamMembers[0], mockTeamMembers[2]],
    progress: 65,
    deadline: '2025-03-15',
    budget: 85000,
    tags: ['Branding', 'Luxury', 'Hospitality'],
    createdAt: '2025-01-10'
  },
  {
    id: '2',
    name: 'FinTech Mobile App',
    description: 'User-friendly mobile banking application for modern users',
    status: 'active',
    client: 'NextGen Financial',
    clientId: '2',
    team: [mockTeamMembers[1], mockTeamMembers[3]],
    progress: 45,
    deadline: '2025-04-20',
    budget: 120000,
    tags: ['Mobile', 'FinTech', 'UX'],
    createdAt: '2025-01-05'
  },
  {
    id: '3',
    name: 'E-commerce Platform',
    description: 'Custom e-commerce solution for fashion retailer',
    status: 'completed',
    client: 'Style Collective',
    clientId: '3',
    team: [mockTeamMembers[1], mockTeamMembers[2]],
    progress: 100,
    deadline: '2025-01-30',
    budget: 95000,
    tags: ['E-commerce', 'Fashion', 'Web'],
    createdAt: '2024-11-15'
  },
  {
    id: '4',
    name: 'Corporate Website Redesign',
    description: 'Modern website redesign for technology company',
    status: 'active',
    client: 'TechCorp Solutions',
    clientId: '4',
    team: [mockTeamMembers[4], mockTeamMembers[5]],
    progress: 30,
    deadline: '2025-05-10',
    budget: 75000,
    tags: ['Web', 'Corporate', 'Responsive'],
    createdAt: '2025-01-20'
  }
];

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Design logo concepts',
    description: 'Create 3 initial logo concepts for the resort rebrand',
    status: 'completed',
    assignee: mockTeamMembers[0],
    priority: 'high',
    dueDate: '2025-02-01',
    projectId: '1',
    comments: [],
    attachments: []
  },
  {
    id: '2',
    title: 'Develop color palette',
    description: 'Establish brand color system and guidelines',
    status: 'in-progress',
    assignee: mockTeamMembers[2],
    priority: 'medium',
    dueDate: '2025-02-10',
    projectId: '1',
    comments: [],
    attachments: []
  },
  {
    id: '3',
    title: 'Mobile app wireframes',
    description: 'Create wireframes for key app screens',
    status: 'todo',
    assignee: mockTeamMembers[2],
    priority: 'high',
    dueDate: '2025-02-15',
    projectId: '2',
    comments: [],
    attachments: []
  },
  {
    id: '4',
    title: 'User research analysis',
    description: 'Analyze user feedback and create insights report',
    status: 'review',
    assignee: mockTeamMembers[4],
    priority: 'medium',
    dueDate: '2025-02-12',
    projectId: '2',
    comments: [],
    attachments: []
  },
  {
    id: '5',
    title: 'Database schema design',
    description: 'Design database structure for the new platform',
    status: 'in-progress',
    assignee: mockTeamMembers[1],
    priority: 'high',
    dueDate: '2025-02-08',
    projectId: '3',
    comments: [],
    attachments: []
  },
  {
    id: '6',
    title: 'API documentation',
    description: 'Create comprehensive API documentation',
    status: 'todo',
    assignee: mockTeamMembers[7],
    priority: 'low',
    dueDate: '2025-02-20',
    projectId: '4',
    comments: [],
    attachments: []
  }
];

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Client Review Meeting',
    description: 'Present logo concepts to Ocean Vista team',
    start: '2025-02-05T10:00:00',
    end: '2025-02-05T11:30:00',
    type: 'meeting',
    attendees: [mockTeamMembers[0], mockTeamMembers[3]],
    projectId: '1'
  },
  {
    id: '2',
    title: 'Design System Deadline',
    description: 'Complete design system documentation',
    start: '2025-02-10T17:00:00',
    end: '2025-02-10T17:00:00',
    type: 'deadline',
    attendees: [mockTeamMembers[2]],
    projectId: '1'
  },
  {
    id: '3',
    title: 'Team Standup',
    description: 'Weekly team sync meeting',
    start: '2025-02-07T09:00:00',
    end: '2025-02-07T10:00:00',
    type: 'meeting',
    attendees: [mockTeamMembers[0], mockTeamMembers[1], mockTeamMembers[2], mockTeamMembers[3]]
  }
];

export const mockActivities: Activity[] = [
  {
    id: '1',
    type: 'task',
    text: 'completed task "Design logo concepts"',
    user: mockTeamMembers[0],
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    projectName: 'Luxury Resort Rebrand',
    projectId: '1'
  },
  {
    id: '2',
    type: 'comment',
    text: 'added a comment to "User research analysis"',
    user: mockTeamMembers[3],
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    projectName: 'FinTech Mobile App',
    projectId: '2'
  },
  {
    id: '3',
    type: 'project',
    text: 'created a new project',
    user: mockTeamMembers[4],
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    projectName: 'Corporate Website Redesign',
    projectId: '4'
  }
];

export const mockChatMessages: ChatMessage[] = [
  {
    id: '1',
    senderId: '1',
    recipientId: '2',
    content: 'Hey Marcus, how is the FinTech app development going?',
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    senderId: '2',
    recipientId: '1',
    content: 'Hey Sarah! Going well. We just pushed the new wireframes to the staging server.',
    timestamp: new Date(Date.now() - 8 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    senderId: '1',
    recipientId: '2',
    content: 'Awesome! I will check them out this afternoon.',
    timestamp: new Date(Date.now() - 7 * 60 * 1000).toISOString()
  },
  {
    id: '4',
    senderId: '3',
    recipientId: '1',
    content: 'Hi Sarah, I have a question about the resort rebrand project.',
    timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString()
  }
];

export const mockNotes: Note[] = [
  {
    id: '1',
    title: 'Project Kickoff Meeting Notes',
    content: 'Key takeaways from the kickoff meeting: Client wants a modern, clean aesthetic. Focus on user experience and mobile-first design. Timeline is tight, need to be efficient.',
    createdAt: '2025-01-15T09:00:00Z',
    updatedAt: '2025-01-15T09:30:00Z',
    pinned: true,
  },
  {
    id: '2',
    title: 'Q3 Brainstorming Ideas',
    content: 'Ideas for the next quarter: Gamification features for the mobile app, exploring new animation libraries, and a potential partnership with a local coffee shop for a promotional campaign.',
    createdAt: '2025-02-01T14:00:00Z',
    updatedAt: '2025-02-01T14:00:00Z',
    pinned: false,
  }
];
