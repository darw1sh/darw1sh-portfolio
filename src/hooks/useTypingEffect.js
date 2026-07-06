import { useEffect, useState } from 'react';

export default function useTypingEffect(words, { typingSpeed = 70, deletingSpeed = 40, pause = 1400 } = {}) {
  const [displayText, setDisplayText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentWord.slice(0, displayText.length + 1));
        if (displayText === currentWord) {
          setIsDeleting(true);
        }
      } else {
        setDisplayText(currentWord.slice(0, displayText.length - 1));
        if (displayText === '') {
          setIsDeleting(false);
          setWordIndex((index) => index + 1);
        }
      }
    }, isDeleting ? deletingSpeed : displayText === currentWord ? pause : typingSpeed);

    return () => clearTimeout(timeout);
  }, [deletingSpeed, displayText, isDeleting, pause, typingSpeed, wordIndex, words]);

  return displayText;
}