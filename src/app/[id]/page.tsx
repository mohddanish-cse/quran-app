"use client";

import { useEffect, useState, use } from 'react';
import { getChapterVerses } from '@/lib/api';
import { UnifiedVerse } from '@/lib/types';
import { useSettings } from '@/store/use-settings';
import { ArrowLeft, Settings2 } from 'lucide-react';
import Link from 'next/link';
import { BismillahHeader } from '@/components/quran/bismillah';
import { SurahSkeleton } from '@/components/quran/surah-skeleton'; // Import Skeleton

export default function SurahPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [verses, setVerses] = useState<UnifiedVerse[]>([]);

  // Settings
  const { script, fontSize, showTranslation, setScript, setFontSize, toggleTranslation } = useSettings();
  const [showSettings, setShowSettings] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    getChapterVerses(id).then((data) => {
      setVerses(data);
    });
  }, [id]);

  // Logic: Show Bismillah if NOT Surah 1 (Fatihah) and NOT Surah 9 (Tawbah)
  const showBismillah = Number(id) !== 1 && Number(id) !== 9;
  const isLoading = !mounted || !verses.length;

  return (
    <main className="min-h-screen bg-slate-950 pb-20">

      {/* Header (Always Visible) */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-3 backdrop-blur-md">
        <Link href="/" className="text-slate-400 hover:text-white"><ArrowLeft size={24} /></Link>
        <div className="text-sm font-semibold text-slate-300">Surah {id}</div>
        <button onClick={() => setShowSettings(!showSettings)} className="text-slate-400 hover:text-white">
          <Settings2 size={24} />
        </button>
      </div>

      {/* Settings Drawer */}
      {showSettings && (
        <div className="sticky top-14 z-20 border-b border-slate-800 bg-slate-900 p-4 shadow-xl animate-in slide-in-from-top-2">
          <div className="space-y-6">

            {/* Script Toggle */}
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm font-medium">Arabic Script</span>
              <div className="flex bg-slate-800 rounded-lg p-1">
                <button onClick={() => setScript('uthmani')} className={`px-4 py-1.5 rounded-md text-sm transition-all ${script === 'uthmani' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}>Uthmani</button>
                <button onClick={() => setScript('indopak')} className={`px-4 py-1.5 rounded-md text-sm transition-all ${script === 'indopak' ? 'bg-slate-700 text-white shadow' : 'text-slate-400 hover:text-slate-200'}`}>IndoPak</button>
              </div>
            </div>

            {/* Font Size */}
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 font-medium">Font Size</span>
                <span className="text-slate-500">{fontSize}px</span>
              </div>
              <input type="range" min="24" max="60" step="2" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer" />
            </div>

            {/* Translation Toggle */}
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-sm font-medium">Show English</span>
              <button onClick={toggleTranslation} className={`w-11 h-6 rounded-full transition-colors ${showTranslation ? 'bg-emerald-600' : 'bg-slate-700'}`}>
                <div className={`w-4 h-4 bg-white rounded-full transition-transform transform ${showTranslation ? 'translate-x-6' : 'translate-x-1'}`} />
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CONTENT AREA: Switch between Skeleton and Verses */}
      {isLoading ? (
        <SurahSkeleton />
      ) : (
        <div className="divide-y divide-slate-800/50 px-4">

          {/* DECORATIVE BISMILLAH */}
          {showBismillah && <BismillahHeader />}

          {verses.map((verse) => (
            <div key={verse.id} className="py-8 space-y-6">

              {/* Arabic Text */}
              <p
                className={`text-right leading-[2.2] text-slate-100 ${script === 'indopak'
                  ? 'font-indopak'
                  : 'font-(family-name:--font-uthmani)'
                  }`}
                style={{ fontSize: `${fontSize}px` }}
              >
                {script === 'indopak' ? verse.text_indopak : verse.text_uthmani}

                {/* Verse End Symbol */}
                <span className="mr-3 text-emerald-600 text-[0.6em] align-middle font-sans opacity-80 border border-emerald-600/30 rounded-full px-2 py-0.5 select-none">
                  {verse.id}
                </span>
              </p>

              {/* English Translation */}
              {showTranslation && (
                <div className="text-left animate-in fade-in duration-500">
                  <p className="text-slate-400 text-lg leading-relaxed font-sans opacity-90">
                    {verse.translation}
                  </p>
                </div>
              )}

            </div>
          ))}
        </div>
      )}
    </main>
  );
}