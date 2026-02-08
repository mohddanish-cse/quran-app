import { ChapterResponse, VersesResponse } from './types';

const BASE_URL = 'https://api.quran.com/api/v4';

export async function getAllChapters() {
  const res = await fetch(`${BASE_URL}/chapters`);
  const data: ChapterResponse = await res.json();
  return data.chapters;
}

export async function getChapterVerses(id: string) {
  // Fetching Sahih International (resource_id 131) + Indopak & Uthmani scripts
  const res = await fetch(
    `${BASE_URL}/verses/by_chapter/${id}?language=en&words=false&translations=131&fields=text_uthmani,text_indopak&per_page=286`
  );
  const data: VersesResponse = await res.json();
  return data.verses;
}

export async function getChapterInfo(id: string) {
  const res = await fetch(`${BASE_URL}/chapters/${id}`);
  const data = await res.json();
  return data.chapter;
}