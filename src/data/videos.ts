import videoData from './videos.json';
import { videoMetadata } from './videoMetadata';

export interface VideoEntry {
  episodeNumber: number;
  title: string;
  slug: string;
  description: string;
  tags: string[];
  duration: string;
  link: string;
  playerEmbedUrl: string;
  thumbnail: string;
}

function getEpisodeNumber(name: string) {
  const episodeMatch = name.match(/(?:episode|ep)\s*(\d+)/i);
  const trailingNumberMatch = name.match(/(\d+)$/);
  return Number(episodeMatch?.[1] ?? trailingNumberMatch?.[1] ?? Number.MAX_SAFE_INTEGER);
}

function formatDuration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${minutes} min${remainingSeconds ? ` ${remainingSeconds} sec` : ''}`;
}

export const videos: VideoEntry[] = videoData
  .map((video) => {
    const episodeNumber = getEpisodeNumber(video.name);
    const metadata = videoMetadata[episodeNumber];

    return {
      episodeNumber,
      title: metadata?.title ?? `Episode ${episodeNumber}`,
      slug: `episode-${episodeNumber}`,
      description: metadata?.description ?? (video.description?.trim() || 'Watch this episode from the Raising Them Ready video library.'),
      tags: metadata?.tags ?? [],
      duration: formatDuration(video.duration),
      link: video.link,
      playerEmbedUrl: video.player_embed_url,
      thumbnail: video.thumbnail ?? '/images/placeholder-image-27.png',
    };
  })
  .filter((video) => Number.isFinite(video.episodeNumber))
  .sort((a, b) => a.episodeNumber - b.episodeNumber);
