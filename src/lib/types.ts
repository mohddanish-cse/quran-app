// src/lib/types.ts

export type ArabicScript = 'uthmani' | 'indopak';

// 1. A Single Verse (Ayah)
export interface Verse {
  id: number;
  verse_key: string; // "1:1"
  text_uthmani?: string; // Standard (Middle East)
  text_indopak?: string; // South Asian style
  translations?: {
    resource_id: number;
    text: string;
  }[];
}

// 2. A Surah Summary (for the Home Page grid)
export interface Surah {
  id: number;
  name_simple: string;  // "Al-Fatihah"
  name_arabic: string;  // "الفاتحة"
  verses_count: number;
  revelation_place: string; // "makkah" | "madinah"
}

// 3. The Full Chapter Data (for the Reader Page)
export interface ChapterData {
  surah: Surah;
  verses: Verse[];
}