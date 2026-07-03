import { useEffect, useRef } from 'react';

/**
 * Adds the `is-visible` class to an element once it scrolls into view,
 * used together with the `.reveal` CSS class for lightweight fade-up animations.
 */
const useReveal = (options = { threshold: 0.15 }) => {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        node.classList.add('is-visible');
        observer.unobserve(node);
      }
    }, options);

    observer.observe(node);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
};

export default useReveal;
