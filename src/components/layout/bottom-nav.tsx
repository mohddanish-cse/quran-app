"use client";

import Link from 'next/link';
import { Home, Search, BookOpen, Settings } from 'lucide-react';
import { useState } from 'react';
import { SearchCommand } from '@/components/quran/search-command';
import { Surah } from '@/lib/types';

// We need to pass the list of Surahs to the search component
export function BottomNav({ surahs }: { surahs: Surah[] }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <SearchCommand open={searchOpen} setOpen={setSearchOpen} surahs={surahs} />

      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-800 bg-slate-950/80 backdrop-blur-lg pb-safe">
        <div className="flex justify-around p-3">
          <Link href="/" className="flex flex-col items-center gap-1 text-slate-500 hover:text-emerald-500 transition-colors">
            <Home size={20} />
            <span className="text-[10px] font-medium">Home</span>
          </Link>

          <button
            onClick={() => setSearchOpen(true)}
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-emerald-500 transition-colors"
          >
            <Search size={20} />
            <span className="text-[10px] font-medium">Search</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-emerald-500 transition-colors">
            <BookOpen size={20} />
            <span className="text-[10px] font-medium">Library</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-slate-500 hover:text-emerald-500 transition-colors">
            <Settings size={20} />
            <span className="text-[10px] font-medium">Settings</span>
          </button>
        </div>
      </div>
    </>
  );
}