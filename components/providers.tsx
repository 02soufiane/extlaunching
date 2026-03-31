'use client';

import { ReactNode, createContext, useContext, useEffect, useMemo, useState } from 'react';
import { seedData } from '@/lib/seed';
import {
  addComment as addCommentAction,
  addExtension as addExtensionAction,
  addNewsletterEmail,
  getCurrentUser,
  incrementInstall,
  incrementView,
  readData,
  resetData,
  setCurrentUser,
  toggleUpvote as toggleUpvoteAction,
  updateExtensionStatus,
  writeData
} from '@/lib/storage';
import { AppData, ExtensionItem, UserProfile } from '@/lib/types';

const AppContext = createContext<{
  data: AppData;
  currentUser: UserProfile;
  refresh: () => void;
  switchUser: (userId: string) => void;
  toggleUpvote: (extensionId: string) => void;
  addComment: (extensionId: string, content: string) => void;
  addExtension: (input: Omit<ExtensionItem, 'id' | 'createdAt' | 'views' | 'installClicks' | 'userId' | 'status'>) => void;
  changeStatus: (extensionId: string, status: ExtensionItem['status']) => void;
  trackView: (extensionId: string) => void;
  trackInstall: (extensionId: string) => void;
  joinNewsletter: (email: string) => void;
  resetDemo: () => void;
} | null>(null);

export function Providers({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(seedData);

  const refresh = () => setData(readData());

  useEffect(() => {
    refresh();
  }, []);

  const value = useMemo(() => ({
    data,
    currentUser: getCurrentUser(data),
    refresh,
    switchUser: (userId: string) => {
      setCurrentUser(userId);
      refresh();
    },
    toggleUpvote: (extensionId: string) => {
      toggleUpvoteAction(extensionId);
      refresh();
    },
    addComment: (extensionId: string, content: string) => {
      addCommentAction(extensionId, content);
      refresh();
    },
    addExtension: (input: Omit<ExtensionItem, 'id' | 'createdAt' | 'views' | 'installClicks' | 'userId' | 'status'>) => {
      addExtensionAction(input);
      refresh();
    },
    changeStatus: (extensionId: string, status: ExtensionItem['status']) => {
      updateExtensionStatus(extensionId, status);
      refresh();
    },
    trackView: (extensionId: string) => {
      incrementView(extensionId);
      refresh();
    },
    trackInstall: (extensionId: string) => {
      incrementInstall(extensionId);
      refresh();
    },
    joinNewsletter: (email: string) => {
      addNewsletterEmail(email);
      refresh();
    },
    resetDemo: () => {
      resetData();
      refresh();
    }
  }), [data]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside Providers');
  }
  return context;
}
