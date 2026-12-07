// =========================================================================
// 1. OFFICIAL LAGAAM CHANNEL & SOCIAL LINKS
// =========================================================================
export const CHANNEL = {
  name: 'Lagaam',
  tagline: "Stories Pakistan Doesn't Tell",
  url: 'https://lagaam.tv', // The website
  email: 'rabta@lagaam.tv',
  // THE FIX: Ensure this is the full YouTube URL
  youtube: 'https://www.youtube.com/@LagaamtvOfficial', 
  youtubeHandle: '@LagaamtvOfficial',
  subscribeUrl: 'https://www.youtube.com/@LagaamtvOfficial?sub_confirmation=1',
  instagram: 'https://instagram.com/lagaam.tv',
  tiktok: 'https://tiktok.com/@lagaam.tv',
  facebook: 'https://facebook.com/lagaam.tv',
  twitter: 'https://twitter.com/lagaamtv',
  patreon: 'https://patreon.com/lagaam',
};

// =========================================================================
// 2. SISTER CHANNELS (Used in About.jsx)
// =========================================================================
export const sisterChannels = [
  { name: 'Lagaam Clips', subs: '120K' },
  { name: 'Lagaam Conversations', subs: '85K' },
  { name: 'Lagaam Sports', subs: '45K' },
];

// =========================================================================
// 3. TOPICS & TOPIC BLURBS (Works as both object and function)
// =========================================================================
export const TOPICS = [
  'Power & Politics',
  'Underworld & Crime',
  'Untold History',
  'Economic Realities',
  'Investigative Journalism',
  'Culture & Society',
];

export const topicBlurb = {
  'Power & Politics': 'Investigations into institutions, elections, intelligence, and political history.',
  'Underworld & Crime': 'Katcha dacoits, smuggling corridors, cyber gangs, and organised crime.',
  'Untold History': 'Declassified files, forgotten archives, and the origins of modern Pakistan.',
  'Economic Realities': 'Inflation, cartels, resource politics, and the cost of living.',
  'Investigative Journalism': 'Deep-dive reporting on corruption, public funds, and accountability.',
  'Culture & Society': 'Subcultures, forgotten traditions, and the stories shaping everyday life.',
};

export const TOPIC_BLURBS = topicBlurb;

export const TYPE_LABEL = {
  short: 'Short',
  doc: 'Documentary',
  podcast: 'Podcast',
  video: 'Video',
};

// =========================================================================
// 4. STATS & PREVIEWS
// =========================================================================
export const previewRange = Object.assign(
  (v) => [10, 25],
  { start: 10, end: 25, 0: 10, 1: 25 }
);

export const stats = [
  { value: 0, suffix: '', decimals: 0, label: 'YouTube subscribers' },
  { value: 0, suffix: '+', decimals: 0, label: 'Videos published' },
  { value: 0, suffix: '+', decimals: 0, label: 'Total Channel Views' },
  { value: 1, suffix: 'K', decimals: 0, label: 'Instagram followers' },
];

export const videos = [];

// =========================================================================
// 5. THUMBNAILS & URL HELPERS
// =========================================================================
export function thumb(v, quality = 'maxresdefault') {
  if (!v) return '';
  const id = typeof v === 'string' ? v : v?.id;
  if (!id) return '';
  return `https://i.ytimg.com/vi/${id}/${quality}.jpg`;
}

export function thumbSmall(v) {
  return thumb(v, 'mqdefault');
}

export function youtubeUrl(v) {
  if (!v) return CHANNEL.youtube;
  const id = typeof v === 'string' ? v : v?.id;
  return `https://www.youtube.com/watch?v=${id}`;
}

export function watchHref(v) {
  const id = typeof v === 'string' ? v : v?.id;
  return id ? `/watch/${id}` : '/videos';
}

// =========================================================================
// 6. VIDEO QUERY HELPERS & ALIASES
// =========================================================================
export function getVideos(list = videos) {
  return list || [];
}
export const allVideos = getVideos;

export function getVideo(id, list = videos) {
  return (list || []).find((v) => v?.id === id);
}
export const byId = getVideo;

export function getFeaturedVideos(list = videos) {
  return (list || []).filter((v) => v?.featured);
}
export const featured = getFeaturedVideos;

export function getLatestVideos(limit = 4, list = videos) {
  return (list || []).slice(0, limit);
}
export const latest = getLatestVideos;

export function getVideosByType(type, list = videos) {
  return (list || []).filter((v) => v?.type === type);
}
export const byType = getVideosByType;

export function getVideosByTopic(topic, list = videos) {
  return (list || []).filter((v) => v?.topic === topic);
}
export const byTopic = getVideosByTopic;

export function getRelatedVideos(id, limit = 4, list = videos) {
  const current = getVideo(id, list);
  if (!current) return getLatestVideos(limit, list);
  return (list || [])
    .filter((v) => v?.id !== id && (v?.type === current?.type || v?.topic === current?.topic))
    .slice(0, limit);
}
export const related = getRelatedVideos;