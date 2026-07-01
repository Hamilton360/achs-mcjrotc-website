import { useScrollReveal } from '../../hooks/useScrollReveal';

// Wraps any content and fades/slides it into view as the user scrolls to it.
// `delay` (ms) staggers groups of items (e.g. cards in a grid).
function Reveal({ children, as: Tag = 'div', delay = 0, className = '' }) {
  const ref = useScrollReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`.trim()}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

export default Reveal;
