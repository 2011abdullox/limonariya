import { forwardRef } from 'react';

const VARIANT_CLASSES = {
  gold: 'bg-gradient-to-b from-[#F5D77A] via-[#E8C766] to-[#C9A227] text-[#071F18] font-semibold border border-[#F5D77A]/70 shadow-gold hover:shadow-gold-strong hover:brightness-105',
  outline:
    'bg-[#071F18]/75 text-[#E8C766] border border-[#E8C766]/45 hover:border-[#E8C766] hover:bg-[#0B3D2E]/85 hover:shadow-gold',
  ghost:
    'bg-transparent text-[#F5EBC8] border border-transparent hover:border-[#E8C766]/30 hover:bg-[#0B3D2E]/50',
};

const SIZE_CLASSES = {
  sm: 'min-h-[44px] px-4 py-2 text-sm',
  md: 'min-h-[46px] px-5 py-2.5 text-sm sm:text-base',
  lg: 'min-h-[52px] px-7 py-3.5 text-base sm:text-lg',
};

const Button = forwardRef(function Button(
  {
    as = 'button',
    variant = 'gold',
    size = 'md',
    className = '',
    children,
    ...props
  },
  ref
) {
  const Component = as;
  const classes = [
    'inline-flex items-center justify-center gap-2.5 rounded-xl transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer',
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.gold,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    className,
  ].join(' ');

  return (
    <Component ref={ref} className={classes} {...props}>
      {children}
    </Component>
  );
});

export default Button;
