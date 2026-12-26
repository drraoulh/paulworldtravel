import { Fragment } from 'react';

/** Renders **bold** markers in course text. */
export default function Rich({ text }: { text: string }) {
  return <>{text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i} className="font-bold text-navy">{part}</strong> : <Fragment key={i}>{part}</Fragment>))}</>;
}
