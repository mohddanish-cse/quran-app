export type ArabicScript = 'uthmani' | 'indopak';

export interface QuranApiResponse {
  code: number;
  status: string;
  data: {
    number: number;         // Surah Number
    name: string;           // "Al-Fatihah"
    englishName: string;    // "The Opening"
    englishNameTranslation: string;
    revelationType: string; // "Meccan"
    numberOfAyahs: number;
    ayahs: Array<{
      number: number;       // Global Ayah Number (1-6236)
      numberInSurah: number; // 1-7
      text: string;         // The Arabic or English text
    }>;
  };
}

export interface UnifiedVerse {
  id: number;              // numberInSurah
  text_uthmani: string;
  text_indopak: string;
  translation: string;
}

export interface Surah {
  id: number;
  name_simple: string;
  name_arabic: string;
  verses_count: number;
  revelation_place: string;
}