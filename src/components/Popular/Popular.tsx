import type { PropsWithChildren } from 'react';

export type PopularProps = PropsWithChildren;

export function Popular({ children }: PopularProps) {
  return (
    <div className="wrap-item wrap-item-popular">
      <span className="label">Popular!</span>
      {children}
    </div>
  );
}
