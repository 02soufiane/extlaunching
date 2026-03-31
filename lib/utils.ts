import { AppData, ExtensionItem } from './types';

export const formatDate = (value: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(new Date(value));

export const formatShortDateTime = (value: string) =>
  new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit'
  }).format(new Date(value));

export const getUpvoteCount = (data: AppData, extensionId: string) =>
  data.upvotes.filter((upvote) => upvote.extensionId === extensionId).length;

export const hasUpvoted = (data: AppData, extensionId: string) =>
  data.upvotes.some(
    (upvote) => upvote.extensionId === extensionId && upvote.userId === data.currentUserId
  );

export const approvedExtensions = (data: AppData) =>
  data.extensions.filter((item) => item.status === 'approved');

export const pendingExtensions = (data: AppData) =>
  data.extensions.filter((item) => item.status === 'pending');

export const sortByUpvotes = (data: AppData, extensions: ExtensionItem[]) =>
  [...extensions].sort((a, b) => getUpvoteCount(data, b.id) - getUpvoteCount(data, a.id));

export const todayExtensions = (data: AppData) => {
  const today = new Date().toDateString();
  return approvedExtensions(data).filter(
    (item) => new Date(item.launchDate).toDateString() === today
  );
};

export const upcomingCountDownTarget = () => {
  const now = new Date();
  const target = new Date(now);
  const daysUntilMonday = (8 - now.getDay()) % 7 || 7;
  target.setDate(now.getDate() + daysUntilMonday);
  target.setHours(9, 0, 0, 0);
  return target.toISOString();
};
