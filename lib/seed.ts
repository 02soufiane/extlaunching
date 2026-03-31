import { AppData } from './types';

const now = new Date();
const iso = (daysOffset = 0) => new Date(now.getTime() + daysOffset * 24 * 60 * 60 * 1000).toISOString();

export const seedData: AppData = {
  currentUserId: 'u1',
  users: [
    {
      id: 'u1',
      name: 'Sofian',
      email: 'sofian@example.com',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80',
      bio: 'Indie maker building practical browser extensions.',
      role: 'maker'
    },
    {
      id: 'u2',
      name: 'Emma Chen',
      email: 'emma@example.com',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80',
      bio: 'Founder shipping privacy and productivity tools.',
      role: 'maker'
    },
    {
      id: 'u3',
      name: 'Admin',
      email: 'admin@extlaunch.local',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80',
      bio: 'Platform curator.',
      role: 'admin'
    }
  ],
  categories: ['AI & Productivity', 'Privacy', 'Dev Tools', 'Design', 'Social', 'Email', 'Shopping', 'Writing', 'Productivity'],
  extensions: [
    {
      id: 'e1',
      name: 'PromptPad',
      description: 'Save, organize, and reuse your best prompts across AI tools.',
      tagline: 'Your prompt vault for daily AI work.',
      storeLink: 'https://chromewebstore.google.com/',
      websiteUrl: 'https://example.com/promptpad',
      iconUrl: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&q=80',
      browserType: 'Chrome',
      category: 'AI & Productivity',
      status: 'approved',
      launchDate: iso(0),
      createdAt: iso(-3),
      userId: 'u2',
      views: 422,
      installClicks: 90
    },
    {
      id: 'e2',
      name: 'Tab Fortress',
      description: 'Blocks trackers, kills tab clutter, and protects your browsing sessions.',
      tagline: 'Privacy with calmer tabs.',
      storeLink: 'https://addons.mozilla.org/',
      websiteUrl: 'https://example.com/tabfortress',
      iconUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=200&q=80',
      browserType: 'Both',
      category: 'Privacy',
      status: 'approved',
      launchDate: iso(-2),
      createdAt: iso(-7),
      userId: 'u1',
      views: 350,
      installClicks: 72
    },
    {
      id: 'e3',
      name: 'SnippetJet',
      description: 'Clip code and save reusable snippets directly from docs and GitHub.',
      tagline: 'A faster way to keep useful code.',
      storeLink: 'https://chromewebstore.google.com/',
      websiteUrl: 'https://example.com/snippetjet',
      iconUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=200&q=80',
      browserType: 'Chrome',
      category: 'Dev Tools',
      status: 'pending',
      launchDate: iso(4),
      createdAt: iso(-1),
      userId: 'u1',
      views: 40,
      installClicks: 8
    }
  ],
  upvotes: [
    { userId: 'u1', extensionId: 'e1', createdAt: iso(0) },
    { userId: 'u2', extensionId: 'e2', createdAt: iso(-1) },
    { userId: 'u3', extensionId: 'e1', createdAt: iso(0) },
    { userId: 'u3', extensionId: 'e2', createdAt: iso(-1) }
  ],
  comments: [
    {
      id: 'c1',
      content: 'Clean UI and very useful for prompt workflows.',
      userId: 'u1',
      extensionId: 'e1',
      createdAt: iso(0)
    },
    {
      id: 'c2',
      content: 'Love the privacy angle here.',
      userId: 'u2',
      extensionId: 'e2',
      createdAt: iso(-1)
    }
  ],
  collections: [
    {
      id: 'col1',
      title: 'Best AI Extensions 2026',
      description: 'A curated list of AI tools worth installing this year.',
      slug: 'best-ai-extensions-2026',
      extensionIds: ['e1']
    },
    {
      id: 'col2',
      title: 'Privacy Essentials',
      description: 'Tools that make browsing safer and cleaner.',
      slug: 'privacy-essentials',
      extensionIds: ['e2']
    }
  ],
  activities: [
    { id: 'a1', type: 'launch', text: 'PromptPad is now live on ExtLaunch.', createdAt: iso(0) },
    { id: 'a2', type: 'upvote', text: 'Tab Fortress reached 20 upvotes this month.', createdAt: iso(-1) },
    { id: 'a3', type: 'submission', text: 'SnippetJet was submitted for review.', createdAt: iso(-1) },
    { id: 'a4', type: 'milestone', text: 'Top Makers board just updated.', createdAt: iso(0) }
  ],
  newsletterEmails: []
};
