/**
 * Inline approximation of the Space 3 wordmark.
 * Swap for the real logo file (public/logo.png) when available.
 */
export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-end gap-1 select-none">
      <span
        className={`text-xl font-black uppercase tracking-widest ${
          light ? "text-white" : "text-carbon"
        }`}
      >
        Space
      </span>
      <span className="relative text-2xl font-black italic leading-none text-brand">
        3
        <svg
          viewBox="0 0 24 24"
          className="absolute -top-2 ltr:-right-2 rtl:-left-2 h-3 w-3 fill-brand"
          aria-hidden
        >
          <ellipse cx="12" cy="14" rx="6" ry="8" />
          <line x1="9" y1="4" x2="6" y2="0" stroke="currentColor" strokeWidth="2" />
          <line x1="15" y1="4" x2="18" y2="0" stroke="currentColor" strokeWidth="2" />
        </svg>
      </span>
      <span
        className={`mb-0.5 rounded-sm bg-brand px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wider text-white`}
      >
        Coworking-Space
      </span>
    </span>
  );
}
