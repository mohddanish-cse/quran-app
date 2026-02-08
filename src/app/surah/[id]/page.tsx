"use client";

import { useEffect, useState, use } from 'react';
import { getChapterVerses } from '@/lib/api';
import { Verse } from '@/lib/types';
import { useSettings } from '@/store/use-settings';
import { ArrowLeft, Settings2 } from 'lucide-react';
import Link from 'next/link';

export default function SurahPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [mounted, setMounted] = useState(false);

  const [verses, setVerses] = useState<Verse[]>([]);
  const { script, fontSize, showTranslation, setScript, setFontSize, toggleTranslation } = useSettings();
  const [showSettings, setShowSettings] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    getChapterVerses(id).then(setVerses);
  }, [id]);

  if (!verses.length) return <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-500">Loading Surah...</div>;

  if (!mounted) return <div className="min-h-screen bg-slate-950"></div>;
  return (
    <main className="min-h-screen bg-slate-950 pb-10">

      {/* Reader Header */}
      <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-3 backdrop-blur-md">
        <Link href="/" className="text-slate-400 hover:text-white"><ArrowLeft size={24} /></Link>
        <button onClick={() => setShowSettings(!showSettings)} className="text-slate-400 hover:text-white">
          <Settings2 size={24} />
        </button>
      </div>

      {/* Quick Settings Drawer (Conditional) */}
      {showSettings && (
        <div className="sticky top-14 z-20 border-b border-slate-800 bg-slate-900 p-4">
          <div className="space-y-4">
            <div className="flex justify-between">
              <span className="text-slate-400">Script</span>
              <div className="flex gap-2">
                <button onClick={() => setScript('uthmani')} className={`px-3 py-1 rounded ${script === 'uthmani' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>Uthmani</button>
                <button onClick={() => setScript('indopak')} className={`px-3 py-1 rounded ${script === 'indopak' ? 'bg-emerald-600 text-white' : 'bg-slate-800 text-slate-400'}`}>IndoPak</button>
              </div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Font Size</span>
              <input type="range" min="20" max="60" value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))} className="w-32" />
            </div>
          </div>
        </div>
      )}

      {/* Verses List */}
      <div className="divide-y divide-slate-900 px-4 py-6">
        {verses.map((verse) => (
          <div key={verse.id} className="py-6 space-y-4">
            {/* Arabic Text */}
            <p
              className={`text-right leading-[2.5] text-slate-100 ${script === 'indopak' ? 'font-indopak' : 'font-amiri'
                }`}
              style={{ fontSize: `${fontSize}px` }}
            >
              {script === 'indopak' ? verse.text_indopak : verse.text_uthmani}
            </p>

            {/* Translation */}
            {showTranslation && (
              <p className="text-slate-400 text-lg leading-relaxed">
                {verse.translations?.[0]?.text.replace(/<[^>]*>/g, '')}
              </p>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}