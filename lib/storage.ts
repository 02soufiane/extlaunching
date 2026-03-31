'use client';

import { seedData } from './seed';
import { ActivityItem, AppData, CommentItem, ExtensionItem, UserProfile } from './types';

const STORAGE_KEY = 'extlaunch-local-data-v1';

export const createId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

export function readData(): AppData {
  if (typeof window === 'undefined') return seedData;
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
    return seedData;
  }

  try {
    return JSON.parse(raw) as AppData;
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedData));
    return seedData;
  }
}

export function writeData(data: AppData) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function resetData() {
  writeData(seedData);
}

export function getCurrentUser(data: AppData): UserProfile {
  return data.users.find((user) => user.id === data.currentUserId) ?? data.users[0];
}

export function setCurrentUser(userId: string) {
  const data = readData();
  data.currentUserId = userId;
  writeData(data);
}

export function addActivity(data: AppData, item: Omit<ActivityItem, 'id' | 'createdAt'>): AppData {
  data.activities = [
    { id: createId('act'), createdAt: new Date().toISOString(), ...item },
    ...data.activities
  ].slice(0, 20);
  return data;
}

export function toggleUpvote(extensionId: string) {
  const data = readData();
  const existing = data.upvotes.find(
    (upvote) => upvote.extensionId === extensionId && upvote.userId === data.currentUserId
  );

  if (existing) {
    data.upvotes = data.upvotes.filter(
      (upvote) => !(upvote.extensionId === extensionId && upvote.userId === data.currentUserId)
    );
  } else {
    data.upvotes.unshift({
      userId: data.currentUserId,
      extensionId,
      createdAt: new Date().toISOString()
    });
    const extension = data.extensions.find((item) => item.id === extensionId);
    if (extension) {
      addActivity(data, {
        type: 'upvote',
        text: `${extension.name} received a new upvote.`
      });
    }
  }

  writeData(data);
  return data;
}

export function addComment(extensionId: string, content: string) {
  const data = readData();
  const comment: CommentItem = {
    id: createId('comment'),
    content,
    userId: data.currentUserId,
    extensionId,
    createdAt: new Date().toISOString()
  };
  data.comments.unshift(comment);
  writeData(data);
  return data;
}

export function addExtension(input: Omit<ExtensionItem, 'id' | 'createdAt' | 'views' | 'installClicks' | 'userId' | 'status'>) {
  const data = readData();
  const extension: ExtensionItem = {
    id: createId('ext'),
    createdAt: new Date().toISOString(),
    userId: data.currentUserId,
    status: 'pending',
    views: 0,
    installClicks: 0,
    ...input
  };

  data.extensions.unshift(extension);
  addActivity(data, {
    type: 'submission',
    text: `${extension.name} was submitted for admin review.`
  });
  writeData(data);
  return extension;
}

export function updateExtensionStatus(extensionId: string, status: ExtensionItem['status']) {
  const data = readData();
  data.extensions = data.extensions.map((extension) =>
    extension.id === extensionId ? { ...extension, status } : extension
  );

  const extension = data.extensions.find((item) => item.id === extensionId);
  if (extension) {
    const message =
      status === 'approved'
        ? `${extension.name} was approved and is ready to launch.`
        : `${extension.name} was rejected by admin.`;

    addActivity(data, {
      type: status === 'approved' ? 'launch' : 'submission',
      text: message
    });
  }

  writeData(data);
  return data;
}

export function incrementView(extensionId: string) {
  const data = readData();
  data.extensions = data.extensions.map((extension) =>
    extension.id === extensionId ? { ...extension, views: extension.views + 1 } : extension
  );
  writeData(data);
}

export function incrementInstall(extensionId: string) {
  const data = readData();
  data.extensions = data.extensions.map((extension) =>
    extension.id === extensionId ? { ...extension, installClicks: extension.installClicks + 1 } : extension
  );
  writeData(data);
}

export function addNewsletterEmail(email: string) {
  const data = readData();
  if (!data.newsletterEmails.includes(email)) {
    data.newsletterEmails.unshift(email);
  }
  writeData(data);
}
