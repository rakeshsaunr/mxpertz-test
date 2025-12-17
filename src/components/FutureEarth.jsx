import React from "react";

/**
 * FutureEarth.jsx (Tailwind version)
 * Replaces inline styles with Tailwind CSS classes.
 *
 * Make sure Tailwind is set up in your project (PostCSS / craco / Vite config).
 */

export default function FutureEarth() {
    const placeholder =
        "data:image/svg+xml;utf8," +
        encodeURIComponent(`
            <svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'>
                <rect width='100%' height='100%' fill='#091127'/>
                <g fill='#27406b' font-family='Arial' font-size='28'>
                    <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#7fb7ff'>Image</text>
                </g>
            </svg>
        `);

    const cards = new Array(10).fill(0).map((_, i) => ({
        id: i,
        title: "Card title " + (i + 1),
        img: placeholder,
    }));

    return (
        <div className="min-h-screen px-16 py-10 box-border font-sans bg-gradient-to-b from-[#0b1630] via-[#0b0b1a] to-black text-sky-100">

            <div className="text-center mt-2 mb-4">
                <h1 className="m-0 text-3xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-sky-400">
                    The Lost City of Future Earth
                </h1>
            </div>

            <div className="flex gap-4 justify-center mb-3">
                <div className="px-6 py-3 rounded-full bg-gradient-to-r from-sky-300 to-purple-400 text-slate-900 flex items-center gap-2 cursor-pointer">
                    Word Explorer
                </div>
                <div className="px-4 py-3 rounded-full bg-white/5 border border-white/4 text-sky-100 flex items-center gap-2 cursor-pointer">
                    Story Adventure
                </div>
                <div className="px-4 py-3 rounded-full bg-white/5 border border-white/4 text-sky-100 flex items-center gap-2 cursor-pointer">
                    Brain Quest
                </div>
            </div>

            <div className="text-center text-slate-200/80 text-sm mb-4">
                Drag Pictures to the matching Words, light up correct pairs, shake for a retry
            </div>

            <div className="flex gap-5 mt-2">
                <aside className="w-[390px] rounded-lg border-dashed border border-sky-200/20 p-4 bg-gradient-to-b from-white/2 to-transparent min-h-[420px] box-border">
                    <div className="flex justify-between items-baseline mb-2">
                        <div>
                            <div className="text-sky-300 font-bold text-lg">
                                Correction{" "}
                                <span className="font-normal text-xs text-slate-200/60">(Noun)</span>
                            </div>
                            <div className="text-slate-200/80 text-sm leading-tight mb-2">
                                The Story is about a city where we assume that a city known as vanzella. The story is about a city where we assume that a city known as vanzella.
                            </div>
                        </div>
                        <div className="text-xs text-slate-200/50">#01</div>
                    </div>

                    <img src={placeholder} alt="large visual" className="w-full h-52 rounded-md object-cover mb-3 bg-gradient-to-r from-slate-900 to-slate-800" />

                    <div className="flex gap-2 mt-2 text-sm">
                        <div className="px-3 py-1 rounded-md bg-white/5 border border-white/5">Synonyms: hustle, free, joy, step forward</div>
                    </div>

                    <div className="flex gap-2 mt-2 text-sm">
                        <div className="px-3 py-1 rounded-md bg-white/5 border border-white/5">Antonyms: hustle, free, joy, step forward</div>
                    </div>

                    <div className="flex gap-2 mt-4 justify-center">
                        <div className="w-9 h-9 rounded-full bg-white/5 border border-white/4 flex items-center justify-center cursor-pointer">{'<'}</div>
                        <div className="w-9 h-9 rounded-full bg-white/5 border border-white/4 flex items-center justify-center cursor-pointer">{'>'}</div>
                    </div>
                </aside>

                <main className="flex-1 grid gap-3 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                    {cards.map((c) => (
                        <article key={c.id} className="rounded-lg overflow-hidden bg-[#071228] min-h-[130px] shadow-lg border border-white/4 flex flex-col" aria-label={c.title}>
                            <img src={c.img} alt={c.title} className="w-full h-20 object-cover bg-gradient-to-r from-slate-900 to-slate-800" />
                            <div className="p-2 text-slate-200 text-sm flex-1">
                                <div className="font-bold mb-1">{c.title}</div>
                                <div className="text-slate-200/60">Lorem ipsum dolor sit amet, consectetur.</div>
                            </div>
                        </article>
                    ))}
                </main>
            </div>
        </div>
    );
}
