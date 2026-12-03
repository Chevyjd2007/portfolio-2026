import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import Roll from './Roll';
import Arrow from './Arrow';
import { scrollToTarget } from '../lib/smooth';

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'children'> {
  label: string;
  variant?: 'outline' | 'solid';
  arrow?: 'down' | 'right' | 'up' | 'ne' | 'se' | 'left';
}

export default function Button({ label, variant = 'outline', arrow, className = '', href, onClick, ...rest }: Props) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (href?.startsWith('#') && href.length > 1) {
      const el = document.querySelector<HTMLElement>(href);
      if (el) {
        e.preventDefault();
        scrollToTarget(el);
      }
    }
  };
  if (!href) {
    return (
      <button
        type="button"
        className={`btn btn--${variant} rollable ${className}`}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLButtonElement>}
        {...(rest as Record<string, unknown>)}
      >
        <Roll>{label}</Roll>
        {arrow ? <Arrow dir={arrow} className="btn__arrow" /> : null}
      </button>
    );
  }
  return (
    <a className={`btn btn--${variant} rollable ${className}`} href={href} onClick={handle} {...rest}>
      <Roll>{label}</Roll>
      {arrow ? <Arrow dir={arrow} className="btn__arrow" /> : null}
    </a>
  );
}
