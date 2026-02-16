export function BismillahHeader() {
    return (
        <div className="flex w-full items-center justify-center py-10">
            <span
                className="text-4xl md:text-5xl text-white text-center leading-[1.6] font-(family-name:--font-uthmani)"
                style={{ fontFamily: 'var(--font-uthmani)' }}
            >
                بِسْمِ ٱللَّهِ ٱلرَّحْمَـٰنِ ٱلرَّحِيمِ
            </span>
        </div>
    );
}