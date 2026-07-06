import useTypingEffect from '@/hooks/useTypingEffect';

export default function TypingText({ words, className = '' }) {
  const text = useTypingEffect(words);

  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span>{text}</span>
      <span className="inline-block h-6 w-[2px] animate-pulse bg-accent" aria-hidden="true" />
    </span>
  );
}