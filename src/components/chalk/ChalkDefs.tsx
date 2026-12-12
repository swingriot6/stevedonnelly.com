/** SVG filters shared by every chalk mark on the page. */
export function ChalkDefs() {
  return (
    <svg aria-hidden width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        {/* roughen the edges and knock grain out of the strokes, like chalk on slate */}
        <filter id="chalk" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="1.6" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feComponentTransfer in="grain" result="holes">
            <feFuncA type="discrete" tableValues="1 1 1 1 1 0.55 1 1 0.35 1" />
          </feComponentTransfer>
          <feComposite in="rough" in2="holes" operator="in" />
        </filter>
        <filter id="chalk-stroke" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="1" seed="3" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="2.2" xChannelSelector="R" yChannelSelector="G" result="rough" />
          <feComponentTransfer in="grain" result="holes">
            <feFuncA type="discrete" tableValues="1 1 0.4 1 1 1 0.6 1" />
          </feComponentTransfer>
          <feComposite in="rough" in2="holes" operator="in" />
        </filter>
      </defs>
    </svg>
  );
}
