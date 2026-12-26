import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  children?: ReactNode;
}

const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
  children,
}: SectionHeadingProps) => {
  return (
    <div
      className={cn(
        'flex flex-col gap-3',
        align === 'center' ? 'items-center text-center' : 'items-start text-left',
        className,
      )}
    >
      {eyebrow ? (
        <span className="neu-pill text-xs font-semibold text-primary">{eyebrow}</span>
      ) : null}
      <h2 className="text-balance text-2xl font-bold text-foreground md:text-3xl">{title}</h2>
      {description ? (
        <p className="max-w-prose text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
          {description}
        </p>
      ) : null}
      {children}
    </div>
  );
};

export default SectionHeading;
