export default function OrnamentDivider({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "light";
}) {
  const c = tone === "gold" ? "#bf9b49" : "currentColor";
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden>
      <span
        className="h-px w-16 sm:w-24"
        style={{ background: `linear-gradient(90deg, transparent, ${c})` }}
      />
      <svg width="34" height="18" viewBox="0 0 34 18" fill="none">
        <path
          d="M17 1l4 8-4 8-4-8 4-8z"
          stroke={c}
          strokeWidth="1.2"
          fill="none"
        />
        <circle cx="17" cy="9" r="1.6" fill={c} />
        <path d="M1 9h7M26 9h7" stroke={c} strokeWidth="1.2" />
      </svg>
      <span
        className="h-px w-16 sm:w-24"
        style={{ background: `linear-gradient(270deg, transparent, ${c})` }}
      />
    </div>
  );
}
