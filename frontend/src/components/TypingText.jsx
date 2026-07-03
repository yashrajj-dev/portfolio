import { useEffect, useState } from 'react';
import './TypingText.css';

/**
 * Cycles through a list of roles with a typewriter effect.
 * No external animation library — plain setTimeout-driven state.
 */
const TypingText = ({ words = [], typingSpeed = 90, deletingSpeed = 45, pause = 1400 }) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return undefined;
    const currentWord = words[wordIndex % words.length];

    let timeout;

    if (!deleting && text.length < currentWord.length) {
      timeout = setTimeout(() => setText(currentWord.slice(0, text.length + 1)), typingSpeed);
    } else if (!deleting && text.length === currentWord.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(currentWord.slice(0, text.length - 1)), deletingSpeed);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, typingSpeed, deletingSpeed, pause]);

  return (
    <span className="typing-text">
      {text}
      <span className="typing-text__cursor" aria-hidden="true" />
    </span>
  );
};

export default TypingText;
