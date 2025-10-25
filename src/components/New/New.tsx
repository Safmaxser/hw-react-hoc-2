import type { PropsWithChildren } from 'react';

export type NewProps = PropsWithChildren;

export function New({ children }: NewProps) {
  return (
    <div className="wrap-item wrap-item-new">
      <span className="label">New!</span>
      {children}
    </div>
  );
}
