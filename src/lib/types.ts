export interface Profile {
  id: string;
  full_name: string;
  email: string | null;
  avatar_url: string | null;
  avatar_id: string | null;
  bio: string | null;
  created_at: string;
}

export interface Playlist {
  id: string;
  youtube_url: string;
  title: string;
  creator: string;
  thumbnail: string;
  category: string;
  skill_level: 'Beginner' | 'Intermediate' | 'Advanced';
  description: string;
  submitted_by: string | null;
  created_at: string;
}

export interface Rating {
  id: string;
  playlist_id: string;
  user_id: string;
  score: number;
  review_text: string;
  created_at: string;
}

export interface UserPlaylist {
  id: string;
  user_id: string;
  playlist_id: string;
  status: 'want-to-watch' | 'watching' | 'completed';
  progress_percent: number | null;
  created_at: string;
}

export interface PlaylistWithStats extends Playlist {
  avg_rating?: number | null;
  review_count?: number;
}

export interface RatingWithProfile extends Rating {
  profiles?: Profile;
}
