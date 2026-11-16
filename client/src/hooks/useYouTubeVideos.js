import { useEffect, useState } from 'react';
import { videos as defaultVideos, stats as defaultStats } from '../data/data.js';

// =========================================================================
// ⚙️ REPLACE WITH YOUR REAL YOUTUBE DETAILS
// =========================================================================
const YOUTUBE_CHANNEL_ID = 'UCDpJU6XpQmbiYb7fZdFQQDA'; // e.g., UC...
const YOUTUBE_API_KEY = 'AIzaSyC0Zi17YbyIFlkIy8QO8705sS9q72Xofi4';       // e.g., AIzaSy...
// =========================================================================

function parseISO8601Duration(durationString) {
  if (!durationString) return 0;
  const regex = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/;
  const matches = durationString.match(regex);
  if (!matches) return 0;
  const hours = parseInt(matches[1] || 0, 10);
  const minutes = parseInt(matches[2] || 0, 10);
  const seconds = parseInt(matches[3] || 0, 10);
  return hours * 3600 + minutes * 60 + seconds;
}

export function useYouTubeVideos() {
  const [videos, setVideos] = useState(defaultVideos);
  const [channelStats, setChannelStats] = useState(defaultStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLiveData() {
      if (
        !YOUTUBE_CHANNEL_ID ||
        YOUTUBE_CHANNEL_ID === 'YOUR_YOUTUBE_CHANNEL_ID' ||
        !YOUTUBE_API_KEY ||
        YOUTUBE_API_KEY === 'YOUR_YOUTUBE_API_KEY'
      ) {
        setLoading(false);
        return;
      }

      try {
        // 1. FETCH LIVE CHANNEL STATISTICS (Subscribers, Total Videos, Total Views)
        const channelUrl = `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${YOUTUBE_CHANNEL_ID}&key=${YOUTUBE_API_KEY}`;
        const channelRes = await fetch(channelUrl);
        const channelData = await channelRes.json();

        if (channelData.items && channelData.items.length > 0) {
          const statsData = channelData.items[0].statistics;
          const subCount = Number(statsData.subscriberCount || 0);
          const videoCount = Number(statsData.videoCount || 0);
          const viewCount = Number(statsData.viewCount || 0);

          // Format Channel Stats for Counter
          const liveStats = [
            {
              value: subCount >= 1000000 ? subCount / 1000000 : subCount >= 1000 ? subCount / 1000 : subCount,
              suffix: subCount >= 1000000 ? 'M' : subCount >= 1000 ? 'K' : '',
              decimals: subCount >= 1000000 ? 2 : subCount >= 1000 ? 1 : 0,
              label: 'YouTube subscribers',
            },
            {
              value: videoCount,
              suffix: '+',
              decimals: 0,
              label: 'Videos published',
            },
            {
              value: viewCount >= 1000000 ? viewCount / 1000000 : viewCount >= 1000 ? viewCount / 1000 : viewCount,
              suffix: viewCount >= 1000000 ? 'M+' : viewCount >= 1000 ? 'K+' : '+',
              decimals: viewCount >= 1000000 ? 1 : viewCount >= 1000 ? 1 : 0,
              label: 'Total Channel Views',
            },
            {
              value: 1, // Instagram followers placeholder / manual value
              suffix: 'K',
              decimals: 0,
              label: 'Instagram followers',
            },
          ];

          setChannelStats(liveStats);
        }

        // 2. FETCH LIVE VIDEOS & SHORTS
        const uploadsPlaylistId = YOUTUBE_CHANNEL_ID.replace(/^UC/, 'UU');
        const playlistUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&key=${YOUTUBE_API_KEY}`;
        const playlistRes = await fetch(playlistUrl);
        const playlistData = await playlistRes.json();

        if (playlistData.items && playlistData.items.length > 0) {
          const videoIds = playlistData.items
            .map((item) => item.snippet?.resourceId?.videoId)
            .filter(Boolean)
            .join(',');

          const detailsUrl = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails&id=${videoIds}&key=${YOUTUBE_API_KEY}`;
          const detailsRes = await fetch(detailsUrl);
          const detailsData = await detailsRes.json();

          if (detailsData.items && detailsData.items.length > 0) {
            const fetchedVideos = detailsData.items.map((item, index) => {
              const snippet = item.snippet;
              const title = snippet.title || '';
              const lowerTitle = title.toLowerCase();
              const durationSec = parseISO8601Duration(item.contentDetails?.duration);

              const isShort =
                (durationSec > 0 && durationSec <= 61) ||
                lowerTitle.includes('#shorts') ||
                lowerTitle.includes('short') ||
                lowerTitle.includes('reel');

              return {
                id: item.id,
                type: isShort ? 'short' : 'doc',
                featured: index < 3,
                topic: isShort ? 'Gilgit-Baltistan' : 'Travel',
                title,
                desc: snippet.description || 'Watch the full video on North Way Guide Official.',
              };
            });

            setVideos(fetchedVideos);
          }
        }
      } catch (error) {
        console.error('Error fetching live YouTube data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchLiveData();
  }, []);

  return { videos, channelStats, loading };
}