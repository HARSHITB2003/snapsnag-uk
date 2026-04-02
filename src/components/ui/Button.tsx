import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "relative overflow-hidden inline-flex items-center justify-center rounded-[10px] font-general font-medium transition-all duration-300 active:scale-[0.97]",
          "group group-hover:border-scanner-red",
          {
            'bg-scanner text-void': variant === 'primary',
            'bg-transparent text-snow border border-snow hover:border-scanner hover:text-scanner': variant === 'outline',
            'bg-transparent text-zinc hover:text-snow': variant === 'ghost',
            'px-4 py-2 text-sm': size === 'sm',
            'px-6 py-3 text-base': size === 'md',
            'px-8 py-4 text-lg': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {/* Hover Scanline effect */}
        {variant === 'primary' && (
          <span className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden rounded-[10px]">
            <span className="absolute top-0 left-[-100%] w-full h-full bg-gradient-to-r from-transparent via-electric/30 to-transparent group-hover:left-[100%] transition-all duration-700 ease-in-out" />
          </span>
        )}
        <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
      </button>
    );
  }
);
Button.displayName = 'Button';
