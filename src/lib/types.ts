export type ArabicScript = 'uthmani' | 'indopak';

export interface Surah {
  id: number;
  name_simple: string;
  name_arabic: string;
  verses_count: number;
  revelation_place: string;
}

export interface Verse {
  id: number;
  verse_key: string;
  text_uthmani?: string;
  text_indopak?: string;
  translations?: Array<{
    id: number;
    resource_id: number;
    text: string;
  }>;
}

export interface ChapterResponse {
  chapters: Surah[];
}

export interface VersesResponse {
  verses: Verse[];
}