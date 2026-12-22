import { CSSProperties, ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li' | 'article' | 'header' | 'footer';
}

const tags = {
  div: 'div',
  section: 'section',
  li: 'li',
  article: 'article',
  header: 'header',
  footer: 'footer',
} as const;

export default function Reveal({ children, delay = 0, className = '', as = 'div' }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const Tag = tags[as];
  const style: CSSProperties = { transitionDelay: `${delay}ms` };
  return (
    <Tag ref={ref as never} style={style} className={`reveal ${inView ? 'is-visible' : ''} ${className}`}>
      {children}
    </Tag>
  );
}
