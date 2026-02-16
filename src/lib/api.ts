import { Surah, UnifiedVerse, QuranApiResponse } from './types';

const BASE_URL = 'https://api.alquran.cloud/v1'; 

export async function getAllChapters(): Promise<Surah[]> {
  const res = await fetch(`${BASE_URL}/surah`);
  const data = await res.json();
  
  return data.data.map((s: any) => ({
    id: s.number,
    name_simple: s.englishName,
    name_arabic: s.name,
    verses_count: s.numberOfAyahs,
    revelation_place: s.revelationType.toLowerCase(),
  }));
}

export async function getChapterVerses(id: string): Promise<UnifiedVerse[]> {
  const [uthmaniRes, indopakRes, transRes] = await Promise.all([
    fetch(`${BASE_URL}/surah/${id}/quran-simple`),
    fetch(`${BASE_URL}/surah/${id}/quran-indopak`), 
    fetch(`${BASE_URL}/surah/${id}/en.hilali`),
  ]);

  if (!uthmaniRes.ok || !transRes.ok) throw new Error("Failed to fetch data");

  const uthmaniData: QuranApiResponse = await uthmaniRes.json();
  const indopakData: QuranApiResponse = await indopakRes.json();
  const transData: QuranApiResponse = await transRes.json();

  return uthmaniData.data.ayahs.map((ayah, index) => {
    let textUthmani = ayah.text;
    let textIndopak = indopakData.data?.ayahs[index]?.text || ayah.text;

    // CLEANUP: Remove Bismillah from Verse 1 (except Surah Fatihah)
    if (Number(id) !== 1 && ayah.numberInSurah === 1) {
      // Regex matches start of string (^), the specific Arabic phrase, and any following spaces (\s*)
      textUthmani = textUthmani.replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\s*/, "");
      textIndopak = textIndopak.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\s*/, ""); // IndoPak spelling 1
      textIndopak = textIndopak.replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\s*/, ""); // IndoPak spelling 2
    }

    return {
      id: ayah.numberInSurah,
      text_uthmani: textUthmani,
      text_indopak: textIndopak,
      translation: transData.data?.ayahs[index]?.text || "Translation loading...",
    };
  });
}

export async function getSingleVerse(surahId: string, ayahNumber: string): Promise<UnifiedVerse | null> {
  const url = `${BASE_URL}/ayah/${surahId}:${ayahNumber}/editions/quran-simple,quran-indopak,en.hilali`;
  const res = await fetch(url);
  
  if (!res.ok) return null;

  const data = await res.json();
  const editions = data.data;

  let textUthmani = editions[0].text;
  let textIndopak = editions[1].text;

  // CLEANUP: Apply the exact same logic here
  if (Number(surahId) !== 1 && Number(ayahNumber) === 1) {
     textUthmani = textUthmani.replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\s*/, "");
     textIndopak = textIndopak.replace(/^بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ\s*/, "");
     textIndopak = textIndopak.replace(/^بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ\s*/, "");
  }

  return {
    id: Number(ayahNumber),
    text_uthmani: textUthmani,
    text_indopak: textIndopak,
    translation: editions[2].text,
  };
}