/** Illustrative phone mock of the guest flow. Swap for a real screenshot when available. */
const tiles = [
  "from-[#3b3a44] to-[#16151a]",
  "from-[#6d6a73] to-[#2a2930]",
  "from-[#2c47c7] to-[#141a3f]",
  "from-[#4a4852] to-[#1d1c22]",
  "from-[#8b8790] to-[#3a3940]",
  "from-[#25242b] to-[#0e0d11]",
];

export function PrintStationMock() {
  return (
    <div className="absolute inset-0 grid place-items-center p-8" aria-hidden>
      <div className="relative w-[15rem] rotate-[-4deg] rounded-[2.4rem] border border-white/15 bg-[#0b0a0d] p-3 shadow-[0_40px_80px_-20px_rgba(0,0,0,0.8)]">
        <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/15" />
        <div className="rounded-[1.8rem] bg-[#18171c] p-3">
          <div className="flex items-center justify-between px-1">
            <span className="font-mono text-[0.6rem] tracking-widest text-white/50 uppercase">My photos</span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[0.55rem] text-white/60">6 new</span>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1.5">
            {tiles.map((t, i) => (
              <div key={i} className={`relative aspect-[4/5] rounded-md bg-gradient-to-br ${t}`}>
                <div className="absolute inset-x-[30%] top-[22%] aspect-square rounded-full bg-white/10" />
                <div className="absolute inset-x-[18%] bottom-0 h-[38%] rounded-t-full bg-white/10" />
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-full bg-white py-2 text-center text-xs font-medium text-ink">Print this photo</div>
        </div>
      </div>
      <div className="absolute right-6 bottom-10 rotate-[3deg] rounded-xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-md md:right-8">
        <p className="font-mono text-[0.6rem] tracking-widest text-white/50 uppercase">Printer log</p>
        <p className="mt-1 flex items-center gap-2 text-sm text-white">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Print confirmed · 9s
        </p>
      </div>
      <span className="eyebrow absolute top-5 right-6 text-white/30">Illustration</span>
    </div>
  );
}
