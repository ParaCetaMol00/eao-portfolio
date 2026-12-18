import { useEffect, useRef, useState } from 'react';

// Fades an element in the first time it scrolls into view (IntersectionObserver).
export default function Reveal({ as: Tag = 'div', delay = 0, threshold = 0.1, className = '', children, ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  const classes = ['reveal', delay ? `reveal-delay-${delay}` : '', visible ? 'visible' : '', className]
    .filter(Boolean)
    .join(' ');

  return (
    <Tag ref={ref} className={classes} {...rest}>
      {children}
    </Tag>
  );
}
