import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Surah } from '@/lib/types';

export function SurahCard({ surah }: { surah: Surah }) {
  return (
    <Link href={`/${surah.id}`}>
      <Card className="group relative overflow-hidden border-0 bg-slate-900/50 p-4 hover:bg-slate-800/50 transition-all">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-sm font-bold text-slate-400 group-hover:bg-emerald-500/20 group-hover:text-emerald-400">
              {surah.id}
            </div>
            <div>
              <h3 className="font-semibold text-slate-100">{surah.name_simple}</h3>
              <p className="text-xs text-slate-500">{surah.revelation_place} • {surah.verses_count} Ayahs</p>
            </div>
          </div>

          <div className="font-(family-name:--font-uthmani) text-xl text-slate-400 group-hover:text-emerald-400">
            {surah.name_arabic}
          </div>
        </div>
      </Card>
    </Link>
  );
}