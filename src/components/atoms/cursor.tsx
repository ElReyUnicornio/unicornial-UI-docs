export default function Cursor({
  name,
  color,
  className = "",
}: {
  name: string;
  color: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`absolute flex items-start gap-0.5 pointer-events-none ${className}`}
    >
      <svg width="16" height="18" viewBox="0 0 16 18">
        <path
          d="M1 1l13 7-6 1.5L5 16z"
          fill={color}
          stroke="#fff"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{
          marginTop: 12,
          padding: "3px 8px",
          borderRadius: 999,
          background: color,
          color: "#fff",
          fontSize: 12,
          fontWeight: 600,
        }}
      >
        {name}
      </span>
    </span>
  );
}
