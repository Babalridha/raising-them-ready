export interface AudioEntry {
  number: number;
  title: string;
  description: string;
  url: string;
  duration: string;
}

export const audioEntries: AudioEntry[] = Array.from({ length: 381 }, (_, number) => {
  const episodeNumber = number + 1;
  return {
    number,
    title: `Episode #${episodeNumber}`,
    description: 'A short reflection from the Raising Them Ready audio archive for parents and educators.',
    url: `https://media.raisingthemready.babalridha.com/${String(number).padStart(3, '0')}.mp3`,
    duration: 'Audio reflection',
  };
});
