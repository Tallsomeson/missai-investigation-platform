export interface Sighting {
  id: string;
  case_id: string;
  contributor_id: string | null;
  photo_url: string | null;
  latitude: number | null;
  longitude: number | null;
  location_description: string | null;
  description: string;
  anonymous: boolean;
  status: string;
  verification_notes: string | null;
  miss_tokens_earned: number;
  created_at: string;
}
