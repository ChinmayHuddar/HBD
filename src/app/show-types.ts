export interface ShowEpisode {
  id: string;
  number: number;
  title: string;
  description: string;
  image?: string;
  video?: string;
  videoRotation?: 90;
}

export interface MemoryShow {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  heroImage: string;
  episodes: ShowEpisode[];
}
