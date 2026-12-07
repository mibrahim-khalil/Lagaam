import { useEffect, useState } from 'react';
import { videos as defaultVideos, stats as defaultStats } from '../data/data.js';

const CHANNEL_INPUT = import.meta.env.VITE_YOUTUBE_CHANNEL_ID || 'UCpDXYaO0T1tAYFzMjh7lFsw';
const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY || '';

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
      if (!YOUTUBE_API_KEY) {
        console.warn('[YouTube API] No VITE_YOUTUBE_API_KEY found in .env');
        setLoading(false);
        return;
      }

      try {
        // Support both Channel ID (UC...) and Channel Handle (@LagaamtvOfficial)
        const isChannelId = CHANNEL_INPUT.startsWith('UC');
        const channelQuery = isChannelId
          ? `id=${CHANNEL_INPUT}`
          : `forHandle=${CHANNEL_INPUT.replace('@', '')}`;

        const channelUrl = `https://www.googleapis.com/youtube/v3/channels?part=statistics,contentDetails&${channelQuery}&key=${YOUTUBE_API_KEY}`;
        
        const channelRes = await fetch(channelUrl);
        const channelData = await channelRes.json();

        if (channelData.error) {
          console.error('[YouTube API Error]:', channelData.error.message);
          setLoading(false);
          return;
        }

        if (channelData.items && channelData.items.length > 0) {
          const channelItem = channelData.items[0];
          const statsData = channelItem.statistics || {};
          const subCount = Number(statsData.subscriberCount || 0);
          const videoCount = Number(statsData.videoCount || 0);
          const viewCount = Number(statsData.viewCount || 0);

          console.log('[YouTube API Live Stats]:', { subCount, videoCount, viewCount });

          setChannelStats([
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
              value: 1,
              suffix: 'K',
              decimals: 0,
              label: 'Instagram followers',
            },
          ]);

          // Fetch uploads
          const uploadsPlaylistId = channelItem.contentDetails?.relatedPlaylists?.uploads;
          if (uploadsPlaylistId) {
            const playlistUrl = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=${uploadsPlaylistId}&maxResults=50&key=${YOUTUBE_API_KEY}`;
            const playlistRes = await fetch(playlistUrl);
            const playlistData = await playlistRes.json();

            if (playlistData.items && playlistData.items.length > 0) {
              const videoIds = playlistData.items
                .map((item) => item.snippet?.resourceId?.videoId)
                .filter(Boolean)
                .join(',');

              if (videoIds) {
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
                      topic: isShort ? 'Short' : 'Documentary',
                      title,
                      desc: snippet.description || 'Watch on Lagaam Official.',
                    };
                  });

                  setVideos(fetchedVideos);
                }
              }
            }
          }
        } else {
          console.warn('[YouTube API] No channel found for:', CHANNEL_INPUT);
        }
      } catch (error) {
        console.error('[YouTube API Exception]:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchLiveData();
  }, []);

  return { videos, channelStats, loading };
}