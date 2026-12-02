export default function CornerOrnaments({ className = '' }) {
  return (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t border-l border-[#E8C766]/65 rounded-tl-sm ${className}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t border-r border-[#E8C766]/65 rounded-tr-sm ${className}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b border-l border-[#E8C766]/65 rounded-bl-sm ${className}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b border-r border-[#E8C766]/65 rounded-br-sm ${className}`}
      />
    </>
  );
}
