export interface Project {
  id: string;
  name: string;
  description: string;
  status: 'active' | 'completed' | 'on-hold' | 'draft';
  client: string;
  clientId: string;
  team: TeamMember[];
  progress: number;
  deadline: string;
  budget: number;
  tags: string[];
  createdAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  assignee: TeamMember;
  priority: 'low' | 'medium' | 'high';
  dueDate: string;
  projectId: string;
  comments: Comment[];
  attachments: FileResource[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  avatar: string;
  email: string;
  phone: string;
  location: string;
  status: 'online' | 'offline' | 'away';
  department: string;
}

export interface Client {
  id: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  companyLogo: string;
  address: string;
  since: string;
}

export interface Comment {
  id: string;
  content: string;
  author: TeamMember;
  createdAt: string;
  replies?: Comment[];
}

export interface FileResource {
  id: string;
  name: string;
  description?: string;
  type: 'document' | 'image' | 'video' | 'archive' | 'other';
  size: number;
  url: string;
  uploadedBy: TeamMember;
  uploadedAt: string;
  version: number;
  projectId?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  description: string;
  start: string;
  end: string;
  type: 'meeting' | 'deadline' | 'review' | 'other' | 'task';
  attendees: TeamMember[];
  projectId?: string;
}

export interface Activity {
  id: string;
  type: 'project' | 'task' | 'comment' | 'deadline';
  text: string;
  user: {
    name: string;
    avatar: string;
  };
  timestamp: string;
  projectId?: string;
  projectName?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  timestamp: string;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  pinned: boolean;
}
