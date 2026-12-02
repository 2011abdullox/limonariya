export default function Skeleton({ className = '', style }) {
  return (
    <div
      aria-hidden="true"
      style={style}
      className={`skeleton ${className}`}
    />
  );
}
