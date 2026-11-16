// Content for Northway Guide. Shapes mirror the "Video" model.

export const CHANNEL = {
  name: 'Lagaam',
  handle: '@lagaamtv',
  url: 'https://www.youtube.com/@northwayguidepk',          // YouTube
  playlistPodcasts: 'https://www.youtube.com/@northwayguidepk/playlists',
  shortsUrl: 'https://www.youtube.com/@northwayguidepk/shorts',
  patreon: '',  // Patreon
  instagram: 'https://www.instagram.com',  // instagram
  tiktok: 'https://www.tiktok.com', // tiktok
  facebook: 'https://www.facebook.com', // Facebook
  email: 'rabta@lagaam.tv',                          // Contact email
};

export const thumb = (id) => `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
export const thumbSmall = (id) => `https://img.youtube.com/vi/${id}/mqdefault.jpg`;
export const watchHref = (v) => `/watch/${v.id}`;
export const youtubeUrl = (v) =>
  v.type === 'short' ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;

export const TYPE_LABEL = { doc: 'Documentary', podcast: 'Podcast', short: 'Short' };

export const PREVIEW_SECONDS = { doc: 45, podcast: 45, short: 15 };
export const previewRange = (v) => v.preview ?? [0, PREVIEW_SECONDS[v.type] ?? 45];

export const TOPICS = ['Travel', 'Culture', 'Gilgit-Baltistan', 'Tourism', 'Reviews'];

const GENERIC = 'Watch the full video on North Way Guide Official.';

export const videos = [
  // ---- Long Videos / Documentaries (7 items) ----
  { 
    id: 'A5wjOYes6Zs', // 👈 YOUR REAL VIDEO ID FROM SCREENSHOT!
    type: 'doc', 
    featured: true, 
    topic: 'Reviews', 
    title: 'A wonderful review from @sam.bedz, our guest from England!', 
    desc: 'Sam shares his unforgettable experience exploring Gilgit-Baltistan with North Way Guide.' 
  },
  { id: 'A5wjOYes6Zs', type: 'doc', featured: true, topic: 'Travel', title: 'Exploring Gilgit Baltistan Valleys', desc: GENERIC },
  { id: 'A5wjOYes6Zs', type: 'doc', featured: true, topic: 'Tourism', title: 'Northern Pakistan Travel Experience', desc: GENERIC },
  { id: 'A5wjOYes6Zs', type: 'doc', topic: 'Culture', title: 'Hospitality and Traditions in Northern Pakistan', desc: GENERIC },
  { id: 'A5wjOYes6Zs', type: 'doc', topic: 'Gilgit-Baltistan', title: 'Scenic Mountain Treks & Tours', desc: GENERIC },
  { id: 'A5wjOYes6Zs', type: 'doc', topic: 'Tourism', title: 'Guided Tours in Pakistan', desc: GENERIC },
  { id: 'A5wjOYes6Zs', type: 'doc', topic: 'Reviews', title: 'Guest Testimonials & Highlights', desc: GENERIC },

  // ---- Podcasts / Conversations (4 items) ----
  { id: 'A5wjOYes6Zs', type: 'podcast', featured: true, topic: 'Travel', title: 'Travel Stories & Guest Experiences', desc: 'Hear real stories from travelers visiting Pakistan.' },
  { id: 'A5wjOYes6Zs', type: 'podcast', topic: 'Tourism', title: 'Essential Tips for Visiting Gilgit-Baltistan', desc: GENERIC },
  { id: 'A5wjOYes6Zs', type: 'podcast', topic: 'Gilgit-Baltistan', title: 'Exploring Pakistan Safely with Guides', desc: GENERIC },
  { id: 'A5wjOYes6Zs', type: 'podcast', topic: 'Culture', title: 'Preserving Culture through Tourism', desc: GENERIC },

  // ---- Shorts (6 items) ----
  { id: 'A5wjOYes6Zs', type: 'short', topic: 'Travel', title: 'Guest Review Snippet' },
  { id: 'A5wjOYes6Zs', type: 'short', topic: 'Culture', title: 'Northern Pakistan Views' },
  { id: 'A5wjOYes6Zs', type: 'short', topic: 'Tourism', title: 'Beautiful Mountains of GB' },
  { id: 'A5wjOYes6Zs', type: 'short', topic: 'Gilgit-Baltistan', title: 'Tour Highlights' },
  { id: 'A5wjOYes6Zs', type: 'short', topic: 'Travel', title: 'Traveler Testimonial' },
  { id: 'A5wjOYes6Zs', type: 'short', topic: 'Reviews', title: 'Visit North Way Guide' },
];

export const byType = (t) => videos.filter((v) => v.type === t);
export const getVideo = (id) => videos.find((v) => v.id === id);
export const related = (v, n = 5) =>
  videos
    .filter((x) => x.id !== v.id && x.type === v.type)
    .sort((a, b) => (b.topic === v.topic) - (a.topic === v.topic))
    .slice(0, n);

export const topicBlurb = {
  Travel: 'Guided tours and mountain adventures in Pakistan.',
  Culture: 'Local hospitality, traditions, and heritage.',
  'Gilgit-Baltistan': 'High-altitude valleys, lakes, and mountain peaks.',
  Tourism: 'Safe and memorable travel itineraries.',
  Reviews: 'Honest reviews and experiences from international guests.',
};

export const stats = [
  { value: 89, suffix: '', decimals: 0, label: 'YouTube subscribers' },
  { value: 15, suffix: '+', decimals: 0, label: 'Videos published' },
  { value: 5, suffix: 'K+', decimals: 0, label: 'Monthly Viewers' },
  { value: 1, suffix: 'K', decimals: 0, label: 'Instagram followers' },
];

export const sisterChannels = [];