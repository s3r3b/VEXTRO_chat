import type { ComponentPropsWithoutRef } from 'react';
import { cn } from './cn';

export type SurfaceTone = 'matte' | 'graphite' | 'elevated';

export interface SurfaceProps extends ComponentPropsWithoutRef<'div'> {
  readonly tone?: SurfaceTone;
}

const TONE_CLASSES: Record<SurfaceTone, string> = {
  matte: 'bg-[#09090C] border-white/[0.08]',
  graphite: 'bg-[#111116] border-white/[0.08]',
  elevated: 'bg-[#16161D] border-white/[0.11]',
};

export function Surface({
  tone = 'graphite',
  className,
  ...props
}: SurfaceProps) {
  return (
    <div
      className={cn('rounded-xl border transition-colors duration-200', TONE_CLASSES[tone], className)}
      {...props}
    />
  );
}
