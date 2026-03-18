export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
  link?: string;
  requirements?: string[];
  benefits?: string[];
  eligibility?: string;
  steps?: string[];
}

export interface ToolItem {
  id: string;
  title: string;
  description: string;
  category: 'daily' | 'document';
  icon: string;
  path: string;
  requirements?: string[];
  steps?: string[];
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName?: string;
  photoURL?: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export interface Bookmark {
  id: string;
  userId: string;
  itemId: string;
  itemType: 'tool' | 'form' | 'scheme' | 'certificate';
  title: string;
  path: string;
  createdAt: string;
}
