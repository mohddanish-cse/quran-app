import { getAllChapters } from '@/lib/api';
import { SurahCard } from '@/components/quran/surah-card';
import { BottomNav } from '@/components/layout/bottom-nav';

export default async function Home() {
  const chapters = await getAllChapters();

  return (
    <main className="min-h-screen bg-slate-950 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/80 px-6 py-6 backdrop-blur-xl">
        <h1 className="text-2xl font-bold text-slate-100">Al-Quran</h1>
        <p className="text-sm text-slate-500">Read, Listen, Reflect</p>
      </div>

      {/* Grid */}
      <div className="grid gap-3 p-4 md:grid-cols-2 lg:grid-cols-3">
        {chapters.map((surah) => (
          <SurahCard key={surah.id} surah={surah} />
        ))}
      </div>

      <BottomNav surahs={chapters} />
    </main>
  );
}