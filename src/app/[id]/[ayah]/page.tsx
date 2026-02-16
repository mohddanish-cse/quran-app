"use client";

import { useEffect, useState, use } from 'react';
import { getSingleVerse } from '@/lib/api'; // <--- Importing our smart function
import { UnifiedVerse } from '@/lib/types';
import { useSettings } from '@/store/use-settings';
import { ArrowLeft, Settings2 } from 'lucide-react';
import Link from 'next/link';

export default function AyahPage({ params }: { params: Promise<{ id: string; ayah: string }> }) {
    const { id, ayah } = use(params);
    const [verse, setVerse] = useState<UnifiedVerse | null>(null);

    // Settings Hook
    const { script, fontSize, showTranslation, setScript, setFontSize, toggleTranslation } = useSettings();
    const [showSettings, setShowSettings] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 1. Use the API function (which strips Bismillah)
        getSingleVerse(id, ayah).then((data) => {
            setVerse(data);
            setLoading(false);
        });
    }, [id, ayah]);

    if (loading) return <div className="flex h-screen items-center justify-center bg-slate-950 text-slate-500">Loading Verse...</div>;
    if (!verse) return <div className="flex h-screen items-center justify-center bg-slate-950 text-red-400">Verse not found</div>;

    return (
        <main className="flex min-h-screen flex-col bg-slate-950 text-slate-100">

            {/* Navbar */}
            <div className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800 bg-slate-950/90 px-4 py-4 backdrop-blur-md">
                <Link href={`/${id}`} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                    <ArrowLeft size={20} />
                    <span className="text-sm font-medium">Back</span>
                </Link>

                <div className="flex items-center gap-4">
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-emerald-500 border border-slate-800">
                        {id}:{ayah}
                    </span>
                    <button onClick={() => setShowSettings(!showSettings)} className="text-slate-400 hover:text-white">
                        <Settings2 size={24} />
                    </button>
                </div>
            </div>

            {/* Settings Drawer */}
            {showSettings && (
                <div className="sticky top-16 z-20 border-b border-slate-800 bg-slate-900 p-4 shadow-xl mb-4 animate-in slide-in-from-top-2">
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
                            <input
                                type="range" min="24" max="80" step="2"
                                value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))}
                                className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                            />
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

            {/* Centered Verse Card */}
            <div className="flex flex-1 items-center justify-center px-6 pb-20 pt-10">
                <div className="w-full max-w-2xl space-y-12 text-center">

                    {/* Arabic */}
                    <p
                        className={`leading-[2.5] text-slate-100 ${script === 'indopak' ? 'font-indopak' : 'font-(family-name:--font-uthmani)'}                            `}
                        style={{ fontSize: `${fontSize}px` }}
                    >
                        {script === 'indopak' ? verse.text_indopak : verse.text_uthmani}
                    </p>

                    {/* Translation */}
                    {showTranslation && (
                        <div className="mx-auto max-w-lg border-t border-slate-800 pt-8 animate-in fade-in duration-700">
                            <p className="font-sans text-xl leading-relaxed text-slate-400">
                                {verse.translation}
                            </p>
                        </div>
                    )}

                </div>
            </div>

        </main>
    );
}