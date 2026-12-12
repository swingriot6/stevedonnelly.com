/** A strip of masking tape, for photos taped to the board. */
export function Tape({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 h-6 w-20 bg-[#e6dcc2]/85 shadow-[0_1px_2px_rgb(0_0_0/0.35)] [clip-path:polygon(2%_8%,98%_0,100%_88%,4%_100%,0_52%)] ${className}`}
    />
  );
}
