import type { Database } from './database.types';

export type DownloadRow = Database['public']['Tables']['downloads']['Row'];
export type FeedbackRow = Database['public']['Tables']['feedback']['Row'];
export type FeedbackInsert = Database['public']['Tables']['feedback']['Insert'];
