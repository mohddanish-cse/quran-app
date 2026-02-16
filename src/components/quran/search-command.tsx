"use client";

import * as React from "react";
import { Dispatch, SetStateAction } from 'react';
import { useRouter } from "next/navigation";
import {
    CommandDialog,
    CommandEmpty,
    CommandGroup,
    CommandInput,
    CommandItem,
    CommandList,
} from "@/components/ui/command";
import { Search } from "lucide-react";
import { Surah } from "@/lib/types";

interface SearchCommandProps {
    open: boolean;
    setOpen: Dispatch<SetStateAction<boolean>>;
    surahs: Surah[];
}

export function SearchCommand({ open, setOpen, surahs = [] }: SearchCommandProps) {
    const router = useRouter();

    React.useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault();
                setOpen((open) => !open);
            }
        };
        document.addEventListener("keydown", down);
        return () => document.removeEventListener("keydown", down);
    }, [setOpen]);

    const runCommand = React.useCallback((command: () => unknown) => {
        setOpen(false);
        command();
    }, [setOpen]);

    return (
        <CommandDialog open={open} onOpenChange={setOpen}>
            <div className="bg-slate-950 border-slate-800">
                <CommandInput
                    placeholder="Type a Surah name or number..."
                    className="text-slate-100 placeholder:text-slate-500"
                />
                <CommandList className="bg-slate-950 text-slate-100 max-h-96">
                    <CommandEmpty className="py-6 text-center text-sm text-slate-500">
                        No Surah found.
                    </CommandEmpty>
                    <CommandGroup heading="Surahs" className="text-slate-500">
                        {surahs.map((surah) => (
                            <CommandItem
                                key={surah.id}
                                value={`${surah.id} ${surah.name_simple} ${surah.name_arabic}`}
                                onSelect={() => {
                                    runCommand(() => router.push(`/${surah.id}`));
                                }}
                                className="flex items-center justify-between px-4 py-3 aria-selected:bg-emerald-900/20 aria-selected:text-emerald-400 cursor-pointer"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="flex h-6 w-6 items-center justify-center rounded bg-slate-800 text-xs font-medium text-slate-400">
                                        {surah.id}
                                    </span>
                                    <span className="font-medium text-slate-200">{surah.name_simple}</span>
                                </div>
                                <span className="font-(family-name:--font-uthmani) text-lg text-slate-500 opacity-50">
                                    {surah.name_arabic}
                                </span>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
            </div>
        </CommandDialog>
    );
}