/*
  Plain wrappers. They used to fade and slide every block up as it arrived, which made each section feel the same.
  The movement now lives in the pieces that mean something: the vineyard, the sheets, the ticks and the totals.
*/
type Box = { className?: string; children: React.ReactNode };

export function RiseRow({ className, children }: Box) {
  return <li className={className}>{children}</li>;
}

export function RisePart({ as: Tag = 'p', className, children }: Box & { as?: 'h3' | 'p' | 'div' }) {
  return <Tag className={className}>{children}</Tag>;
}

export function RiseGroup({ as: Tag = 'div', className, children }: Box & { as?: 'div' | 'ul' | 'ol' }) {
  return <Tag className={className}>{children}</Tag>;
}

export function Rise({ as: Tag = 'div', className, children }: Box & { as?: 'div' | 'li'; mask?: boolean }) {
  return <Tag className={className}>{children}</Tag>;
}
