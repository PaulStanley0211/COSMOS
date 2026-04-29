type SplitTextProps = {
  text: string;
  className?: string;
  wordClassName?: string;
};

export function SplitText({ text, className = '', wordClassName = '' }: SplitTextProps) {
  const words = text.split(' ');
  return (
    <span className={`flex flex-wrap ${className}`} style={{ rowGap: '0.1em' }}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className={wordClassName}
          style={{ display: 'inline-block', marginRight: '0.28em' }}
        >
          {word}
        </span>
      ))}
    </span>
  );
}
