export function SurahSkeleton() {
    return (
        <div className="w-full max-w-4xl mx-auto space-y-12 px-4 py-10 animate-pulse">

            {/* Fake Bismillah */}
            <div className="mx-auto h-12 w-48 rounded-lg bg-slate-800/50" />

            {/* Fake Verses */}
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="space-y-6">
                    {/* Arabic Line (Right aligned) */}
                    <div className="ml-auto h-8 w-3/4 rounded-md bg-slate-800/50" />
                    <div className="ml-auto h-8 w-1/2 rounded-md bg-slate-800/50" />

                    {/* English Line (Left aligned) */}
                    <div className="mr-auto h-4 w-full rounded-md bg-slate-800/30" />
                    <div className="mr-auto h-4 w-2/3 rounded-md bg-slate-800/30" />
                </div>
            ))}
        </div>
    );
}