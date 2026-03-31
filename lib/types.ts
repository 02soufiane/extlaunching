export type BrowserType = 'Chrome' | 'Firefox' | 'Both';
export type ExtensionStatus = 'approved' | 'pending' | 'rejected' | 'draft';

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  role: 'maker' | 'admin';
};

export type ExtensionItem = {
  id: string;
  name: string;
  description: string;
  tagline: string;
  storeLink: string;
  websiteUrl: string;
  iconUrl: string;
  browserType: BrowserType;
  category: string;
  status: ExtensionStatus;
  launchDate: string;
  createdAt: string;
  userId: string;
  views: number;
  installClicks: number;
};

export type Upvote = {
  userId: string;
  extensionId: string;
  createdAt: string;
};

export type CommentItem = {
  id: string;
  content: string;
  userId: string;
  extensionId: string;
  createdAt: string;
};

export type CollectionItem = {
  id: string;
  title: string;
  description: string;
  slug: string;
  extensionIds: string[];
};

export type ActivityItem = {
  id: string;
  type: 'upvote' | 'launch' | 'milestone' | 'submission';
  text: string;
  createdAt: string;
};

export type AppData = {
  currentUserId: string;
  users: UserProfile[];
  extensions: ExtensionItem[];
  upvotes: Upvote[];
  comments: CommentItem[];
  collections: CollectionItem[];
  categories: string[];
  activities: ActivityItem[];
  newsletterEmails: string[];
};
