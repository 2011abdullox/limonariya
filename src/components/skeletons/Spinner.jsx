export default function Spinner({ size = 'md', className = '' }) {
  const sizes = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-9 h-9 border-[3px]',
  };

  return (
    <span
      className={`inline-block rounded-full border-[#E8C766]/25 border-t-[#E8C766] animate-spin ${sizes[size] || sizes.md} ${className}`}
      role="status"
      aria-label="Yuklanmoqda"
    />
  );
}
